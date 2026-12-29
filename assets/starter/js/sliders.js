/*
 * The sliders of the starter design, with Swiper: the header images (pagelayout/header.tpl), the gallery views
 * "Slider" (explayouts/block/gallery/slider.tpl) and "Carousel" (explayouts/block/gallery/carousel.tpl).
 *
 * Markup: <div class="slider" data-slider='{...}'><div class="slider-frame"><div class="swiper-wrapper">...
 * </div></div></div>. The carousel carries data-carousel instead of settings. Every element in the wrapper is an item
 * and gets its slide here, as slick made one of every child of the slider: <div class="swiper-slide"> around the item,
 * which gets the class slider-item (an inline block of the slide's width, as slick drew it). An item template that
 * draws nothing makes no empty slide.
 *
 * The header and the gallery slider keep their settings in data-slider in slick's terms, as explayouts writes them
 * (explayouts_slider_settings): slidesToShow, arrows, dots, infinite, fade, autoplay, autoplaySpeed, speed and
 * responsive (settings up to a window width). They are translated to Swiper's here, with slick's defaults for what
 * is not given, so the sliders behave as they did with slick. The buttons and the dots are added to the slider by
 * the script, with the classes the theme styles (.slider-prev, .slider-next, .slider-dots): the previous button before
 * the slides, the next button after them, so the Tab key meets them in the order they are seen.
 *
 * Swiper is the one the page has as window.Swiper (js/libraries.js), which nglayouts-standard.js uses as well. The
 * frame is not a .swiper-container: nglayouts-standard.css sizes every element in the slides of those (for its
 * sliders of one image each), which the items of these sliders must not get.
 */
import Swiper from 'swiper/dist/js/swiper';

const SLICK_DEFAULTS = {
    slidesToShow: 1,
    arrows: true,
    dots: false,
    infinite: true,
    fade: false,
    autoplay: false,
    autoplaySpeed: 3000,
    speed: 300,
    responsive: [],
};

function label(slider, name, fallback) {
    return slider.getAttribute('data-label-' + name) || fallback;
}

function addButton(slider, direction, text) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'slider-' + direction;
    element.setAttribute('aria-label', text);
    element.textContent = text;
    const frame = slider.querySelector(':scope > .slider-frame');
    if (direction === 'prev' && frame) {
        slider.insertBefore(element, frame);
    } else {
        slider.appendChild(element);
    }
    return element;
}

function navigation(slider) {
    return {
        prevEl: addButton(slider, 'prev', label(slider, 'prev', 'Previous')),
        nextEl: addButton(slider, 'next', label(slider, 'next', 'Next')),
        disabledClass: 'slider-disabled',
    };
}

// slick pauses the autoplay while the pointer is over the slider
function pauseOnHover(slider, swiper) {
    if (!swiper.params.autoplay || !swiper.params.autoplay.enabled) {
        return;
    }
    slider.addEventListener('mouseenter', () => swiper.autoplay.stop());
    slider.addEventListener('mouseleave', () => swiper.autoplay.start());
}

function readSettings(slider) {
    try {
        return { ...SLICK_DEFAULTS, ...JSON.parse(slider.getAttribute('data-slider') || '{}') };
    } catch (e) {
        return { ...SLICK_DEFAULTS };
    }
}

// slick's settings to Swiper's. Both take the responsive settings up to a window width (Swiper 4's breakpoints:
// up to and including the width; slick's: below it).
function sliderOptions(slider, s, count) {
    const fade = s.fade && s.slidesToShow === 1;
    // the gallery slider has 1rem between its items (.5rem on each side of each in v2), the header none
    const gap = slider.classList.contains('head-image-slider') ? 0 : 16;
    const loop = !!s.infinite && count > s.slidesToShow;
    const options = {
        slidesPerView: s.slidesToShow,
        slidesPerGroup: 1,
        spaceBetween: fade ? 0 : gap,
        loop,
        loopedSlides: loop ? count : null,
        speed: s.speed,
        watchOverflow: true,
        roundLengths: false,
    };
    if (fade) {
        options.effect = 'fade';
        options.fadeEffect = { crossFade: true };
    }
    if (Array.isArray(s.responsive) && s.responsive.length) {
        options.breakpoints = {};
        s.responsive.forEach((entry) => {
            const settings = entry.settings || {};
            options.breakpoints[entry.breakpoint - 1] = {
                slidesPerView: settings.slidesToShow || s.slidesToShow,
            };
        });
    }
    if (s.arrows) {
        options.navigation = navigation(slider);
    }
    if (s.dots) {
        const dots = document.createElement('ul');
        dots.className = 'slider-dots';
        slider.appendChild(dots);
        options.pagination = {
            el: dots,
            clickable: true,
            bulletClass: 'slider-dot',
            bulletActiveClass: 'slider-dot-active',
            renderBullet: (index, className) => '<li class="' + className + '"><button type="button">' + (index + 1) + '</button></li>',
        };
    }
    if (s.autoplay) {
        options.autoplay = { delay: s.autoplaySpeed, disableOnInteraction: false };
    }
    return options;
}

// Every element in the slider's wrapper gets its slide; the number of slides
function markSlides(container) {
    const items = container.querySelectorAll(':scope > .swiper-wrapper > *');
    items.forEach((item) => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        item.parentNode.insertBefore(slide, item);
        slide.appendChild(item);
        item.classList.add('slider-item');
    });
    return items.length;
}

function startSlider(slider) {
    const container = slider.querySelector(':scope > .slider-frame');
    if (!container || container.swiper) {
        return;
    }
    const count = markSlides(container);
    const swiper = new Swiper(container, sliderOptions(slider, readSettings(slider), count));
    pauseOnHover(slider, swiper);
}

// The carousel: one image in the middle, a part of its neighbors on both sides (20% of the width each; 15% up to
// 767px wide, without the buttons; none up to 575px), endless.
function startCarousel(carousel) {
    const container = carousel.querySelector(':scope > .slider-frame');
    if (!container || container.swiper) {
        return;
    }
    const count = markSlides(container);
    // eslint-disable-next-line no-new
    new Swiper(container, {
        loop: count > 1,
        loopedSlides: count,
        centeredSlides: true,
        slidesPerView: 1 / 0.6,
        speed: 300,
        watchOverflow: true,
        navigation: navigation(carousel),
        breakpoints: {
            767: { slidesPerView: 1 / 0.7 },
            575: { slidesPerView: 1 },
        },
    });
}

function startAll() {
    document.querySelectorAll('.slider[data-slider]').forEach(startSlider);
    document.querySelectorAll('.slider[data-carousel]').forEach(startCarousel);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startAll);
} else {
    startAll();
}
