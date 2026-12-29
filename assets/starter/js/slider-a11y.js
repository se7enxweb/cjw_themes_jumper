/*
 * Screen reader and keyboard use of every Swiper slider of the page: the header images, the gallery slider and the
 * carousel (js/sliders.js), the sushi bars and the thumb gallery (nglayouts-standard.js) and an article's gallery
 * (js/page.js). They start when the page is ready; this follows once the page has loaded.
 *
 * The labels come from the page, translated by the page layout: the body's data-label-previous, data-label-next and
 * data-label-page ("Go to page %number"); a slider with its own data-label-previous and data-label-next (an
 * article's gallery, which holds videos too) or data-label-page uses those, an arrow with its own data-label (the
 * sushi bar's "Previous items") that. They replace Swiper's English ones ("Previous slide",
 * "Go to slide 1"), also in what Swiper announces after a click on an arrow, which is said politely, not by
 * interrupting. A slider that announces its slides itself (an article's gallery) keeps Swiper's announcement silent.
 *
 * A dot of the header and the gallery slider is a list item around a button: the button is the control, named and
 * marked as current; the list item is no second control. Only the slides shown in full can be reached by Tab and
 * are read by screen readers, the copies an endless slider makes of its slides only where they are shown; the
 * others remain for the pointer. A slider without arrows and dots leaves every slide reachable. An arrow that
 * cannot be used is left out of the Tab order and gives the focus to the other one, and space works on an arrow
 * that is no button as Enter does. Enter on an arrow that is a button moves the slider once: Swiper takes the key
 * itself, so the click the browser would add is held back. The autoplay pauses while the focus is in the slider.
 */
const FOCUSABLE = 'a[href], button, input, select, textarea, iframe, [tabindex]';

function labelsOf(container) {
    const page = document.body.dataset;
    const own = container.dataset;
    return {
        previous: own.labelPrevious || page.labelPrevious || '',
        next: own.labelNext || page.labelNext || '',
        page: own.labelPage || page.labelPage || '',
    };
}

function shown(element) {
    return !!element && element.getClientRects().length > 0 && getComputedStyle(element).display !== 'none';
}

function hide(slide, hidden) {
    if (hidden) {
        slide.setAttribute('aria-hidden', 'true');
    } else {
        slide.removeAttribute('aria-hidden');
    }
    slide.querySelectorAll(FOCUSABLE).forEach((element) => {
        if (hidden) {
            if (!element.hasAttribute('data-slider-tabindex')) {
                element.setAttribute('data-slider-tabindex', element.getAttribute('tabindex') || '');
            }
            element.setAttribute('tabindex', '-1');
        } else if (element.hasAttribute('data-slider-tabindex')) {
            const before = element.getAttribute('data-slider-tabindex');
            if (before === '') {
                element.removeAttribute('tabindex');
            } else {
                element.setAttribute('tabindex', before);
            }
            element.removeAttribute('data-slider-tabindex');
        }
    });
}

function improve(container) {
    const swiper = container.swiper;
    const labels = labelsOf(container);
    const arrows = [swiper.navigation && swiper.navigation.prevEl, swiper.navigation && swiper.navigation.nextEl]
        .filter((arrow) => arrow instanceof HTMLElement);
    const dots = swiper.pagination && swiper.pagination.el instanceof HTMLElement ? swiper.pagination.el : null;

    if (swiper.params.a11y) {
        Object.assign(swiper.params.a11y, {
            prevSlideMessage: labels.previous || swiper.params.a11y.prevSlideMessage,
            nextSlideMessage: labels.next || swiper.params.a11y.nextSlideMessage,
            firstSlideMessage: '',
            lastSlideMessage: '',
        });
    }
    const announcesItself = !!container.querySelector(':scope > [aria-live]:not(.swiper-notification)');
    container.querySelectorAll(':scope > .swiper-notification').forEach((region) => {
        region.setAttribute('aria-live', announcesItself ? 'off' : 'polite');
    });

    const labelArrows = () => {
        arrows.forEach((arrow, index) => {
            const text = arrow.dataset.label || (index === 0 ? labels.previous : labels.next);
            if (text) {
                arrow.setAttribute('aria-label', text);
            }
            const disabled = arrow.getAttribute('aria-disabled') === 'true'
                || arrow.classList.contains(swiper.params.navigation.disabledClass);
            arrow.setAttribute('tabindex', disabled ? '-1' : '0');
            if (disabled && document.activeElement === arrow && arrows[1 - index]) {
                arrows[1 - index].focus();
            }
        });
    };

    const labelDots = () => {
        if (!dots) {
            return;
        }
        const active = swiper.params.pagination.bulletActiveClass;
        dots.querySelectorAll('.' + swiper.params.pagination.bulletClass).forEach((bullet, index) => {
            const control = bullet.querySelector('button') || bullet;
            if (control !== bullet) {
                bullet.removeAttribute('role');
                bullet.removeAttribute('tabindex');
                bullet.removeAttribute('aria-label');
            }
            if (labels.page) {
                control.setAttribute('aria-label', labels.page.replace('%number', String(index + 1)));
            }
            if (bullet.classList.contains(active)) {
                control.setAttribute('aria-current', 'true');
            } else {
                control.removeAttribute('aria-current');
            }
        });
    };

    const hideSlides = () => {
        const controlled = arrows.some(shown) || shown(dots);
        const frame = container.getBoundingClientRect();
        const fade = swiper.params.effect === 'fade';
        Array.prototype.forEach.call(swiper.slides, (slide, index) => {
            let visible = true;
            if (fade) {
                visible = index === swiper.activeIndex;
            } else if (controlled || slide.classList.contains('swiper-slide-duplicate')) {
                const box = slide.getBoundingClientRect();
                visible = box.width > 0 && box.left >= frame.left - 1 && box.right <= frame.right + 1;
            }
            hide(slide, !visible);
        });
    };

    const update = () => {
        labelArrows();
        labelDots();
        hideSlides();
    };

    arrows.forEach((arrow) => {
        arrow.addEventListener('keydown', (event) => {
            if (arrow.tagName === 'BUTTON' && event.key === 'Enter') {
                event.preventDefault();
            } else if (arrow.tagName !== 'BUTTON' && event.key === ' ') {
                event.preventDefault();
                arrow.click();
            }
        });
    });

    const root = container.closest('.slider') || container;
    root.addEventListener('focusin', () => {
        if (swiper.autoplay && swiper.autoplay.running) {
            swiper.autoplay.stop();
            container.setAttribute('data-autoplay-paused', '');
        }
    });
    root.addEventListener('focusout', (event) => {
        if (container.hasAttribute('data-autoplay-paused') && !root.contains(event.relatedTarget)) {
            container.removeAttribute('data-autoplay-paused');
            swiper.autoplay.start();
        }
    });

    ['transitionEnd', 'resize', 'breakpoint', 'paginationRender', 'paginationUpdate', 'lazyImageReady'].forEach((name) => {
        swiper.on(name, update);
    });
    update();
}

window.addEventListener('load', () => {
    window.setTimeout(() => {
        document.querySelectorAll('.swiper-wrapper').forEach((wrapper) => {
            const container = wrapper.parentElement;
            if (container.swiper && !container.hasAttribute('data-slider-a11y')) {
                container.setAttribute('data-slider-a11y', '');
                improve(container);
            }
        });
    }, 0);
});
