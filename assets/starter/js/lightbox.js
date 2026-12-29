/*
 * The lightbox of the starter design, with GLightbox: it opens the links the templates and the content mark for
 * fancyBox, which v2 used, so their markup stays as it is:
 *
 *  - a[data-fancybox="<group>"]: the links of one group open together, in the order of the page; an empty value opens
 *    the link alone. Links in the copies an endless slider adds (.swiper-slide-duplicate) are left out of a group, and
 *    a click on one opens its original.
 *  - data-caption: the caption under the picture.
 *  - data-type="iframe", a.fancybox-pdf and every link that is not a picture or a video: the page in a frame.
 *  - Vimeo and YouTube links: the service's player in a frame (vimeo.com with dnt=1, YouTube without cookies). No
 *    player script or stylesheet is loaded from elsewhere.
 *
 * GLightbox's own buttons are replaced by fancyBox's: a counter at the top left; zoom, slideshow, thumbnails and close
 * at the top right; previous and next at the sides; the thumbnails in a panel on the right. After closing, the
 * carousel a picture came from goes to the picture shown last.
 *
 * The lightbox is a modal dialog named by the page ("Larger view"); its buttons carry the page's labels
 * (data-label-* of the body, translated by the page layout), English without them. On opening, the focus goes to its
 * close button; on closing, back to the link it was opened with, or in a carousel to the picture shown last.
 */
import GLightbox from 'glightbox';

const LINKS = 'a[data-fancybox], a.fancybox-pdf';
const SLIDESHOW_DELAY = 3000;

const ICONS = {
    zoom: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.7 17.3l-3-3a5.9 5.9 0 0 0-.6-7.6 5.9 5.9 0 0 0-8.4 0 5.9 5.9 0 0 0 0 8.4 5.9 5.9 0 0 0 7.7.7l3 3a1 1 0 0 0 1.3 0c.4-.5.4-1 0-1.5zM8.1 13.8a4 4 0 0 1 0-5.7 4 4 0 0 1 5.7 0 4 4 0 0 1 0 5.7 4 4 0 0 1-5.7 0z"/></svg>',
    play: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5.4v13.2l11-6.6z"/></svg>',
    pause: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.33 5.75h2.2v12.5h-2.2V5.75zm5.15 0h2.2v12.5h-2.2V5.75z"/></svg>',
    thumbs: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.59 14.59h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76H5.65v-3.76zm8.94-4.47h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76H5.65v-3.76zm8.94-4.47h3.76v3.76h-3.76V5.65zm-4.47 0h3.76v3.76h-3.76V5.65zm-4.47 0h3.76v3.76H5.65V5.65z"/></svg>',
    close: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 10.6L6.6 5.2 5.2 6.6l5.4 5.4-5.4 5.4 1.4 1.4 5.4-5.4 5.4 5.4 1.4-1.4-5.4-5.4 5.4-5.4-1.4-1.4-5.4 5.4z"/></svg>',
    prev: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.28 15.7l-1.34 1.37L5 12l4.94-5.07 1.34 1.38-2.68 2.72H19v1.94H8.6z"/></svg>',
    next: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 12.97l-2.68 2.72 1.34 1.38L19 12l-4.94-5.07-1.34 1.38 2.68 2.72H5v1.94z"/></svg>',
};

// GLightbox's frame with fancyBox's buttons. GLightbox wires the ones with its classes (gclose, gprev, gnext); the
// others are wired below.
function lightboxHtml(t) {
    const button = (classes, label, order, content) => '<button type="button" class="' + classes + ' gbtn" title="' + escapeHtml(label)
        + '" aria-label="' + escapeHtml(label) + '" data-taborder="' + order + '">' + content + '</button>';
    return '<div id="glightbox-body" class="glightbox-container lightbox" tabindex="-1" role="dialog" aria-modal="true" aria-label="'
        + escapeHtml(t.dialog) + '" aria-hidden="false">'
        + '<div class="gloader visible"></div><div class="goverlay"></div>'
        + '<div class="gcontainer">'
        + '<div id="glightbox-slider" class="gslider"></div>'
        + '<div class="lightbox-infobar" aria-live="polite"><span class="lightbox-current"></span>&nbsp;/&nbsp;<span class="lightbox-total"></span></div>'
        + '<div class="lightbox-toolbar">'
        + button('lightbox-button lightbox-zoom', t.zoom, 4, ICONS.zoom)
        + button('lightbox-button lightbox-play', t.play, 5, ICONS.play + ICONS.pause)
        + button('lightbox-button lightbox-thumbs-toggle', t.thumbs, 6, ICONS.thumbs)
        + button('lightbox-button gclose', t.close, 3, '{closeSVG}')
        + '</div>'
        + button('lightbox-arrow lightbox-arrow-prev gprev', t.previous, 2, '<span>{prevSVG}</span>')
        + button('lightbox-arrow lightbox-arrow-next gnext', t.next, 1, '<span>{nextSVG}</span>')
        // gbtn: GLightbox does not take a click in the panel for a click outside the picture, which closes it
        + '<div class="lightbox-thumbs gbtn"><ul class="lightbox-thumbs-list"></ul></div>'
        + '</div></div>';
}

function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// The texts of the lightbox, translated by the page layout (data-label-* of the body)
function texts() {
    const page = document.body.dataset;
    return {
        dialog: page.labelLightbox || 'Larger view',
        zoom: page.labelZoom || 'Zoom',
        play: page.labelSlideshowStart || 'Start slideshow',
        pause: page.labelSlideshowPause || 'Pause slideshow',
        thumbs: page.labelThumbnails || 'Thumbnails',
        close: page.labelClose || 'Close',
        previous: page.labelPrevious || 'Previous',
        next: page.labelNext || 'Next',
    };
}

const IMAGE = /\.(jpe?g|jpe|gif|png|apng|webp|avif|svg)(\?|#|$)/i;

function isCopy(link) {
    return !!link.closest('.swiper-slide-duplicate');
}

// The links that open together with the one clicked, and its place among them
function group(link) {
    const name = link.getAttribute('data-fancybox');
    let links = [link];
    if (name) {
        links = Array.from(document.querySelectorAll('a[data-fancybox]'))
            .filter((candidate) => candidate.getAttribute('data-fancybox') === name && !isCopy(candidate));
    }
    let index = links.indexOf(link);
    if (index < 0) {
        // a copy in an endless slider: its original
        index = Math.max(0, links.findIndex((candidate) => candidate.getAttribute('href') === link.getAttribute('href')));
    }
    return { links, index };
}

function playerUrl(href) {
    let match = href.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (match) {
        return 'https://player.vimeo.com/video/' + match[1] + '?dnt=1&autoplay=1';
    }
    match = href.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/i);
    if (match) {
        return 'https://www.youtube-nocookie.com/embed/' + match[1] + '?autoplay=1&rel=0';
    }
    return null;
}

// One GLightbox element for a link, as fancyBox read it
function element(link) {
    const href = link.getAttribute('data-src') || link.getAttribute('href') || '';
    const caption = link.getAttribute('data-caption') || '';
    const thumb = link.querySelector('img');
    const item = {
        href,
        description: caption,
        thumb: thumb ? (thumb.getAttribute('src') || thumb.getAttribute('data-src') || '') : '',
    };
    const player = playerUrl(href);
    if (player) {
        item.href = player;
        item.type = 'external';
        item.width = '960px';
        item.height = '540px';
    } else if (link.getAttribute('data-type') === 'iframe' || link.classList.contains('fancybox-pdf') || !IMAGE.test(href)) {
        item.type = 'external';
        item.width = '90vw';
        item.height = '90vh';
    } else {
        item.type = 'image';
        item.thumb = item.thumb || href;
        item.alt = thumb ? thumb.getAttribute('alt') || '' : '';
    }
    return item;
}

function open(link) {
    const { links, index } = group(link);
    const items = links.map(element);
    const t = texts();
    const lightbox = GLightbox({
        elements: items,
        lightboxHTML: lightboxHtml(t),
        loop: false,
        openEffect: 'fade',
        closeEffect: 'fade',
        slideEffect: 'slide',
        moreLength: 0,
        autoplayVideos: false,
        plyr: { css: '', js: '' },
        svg: { close: ICONS.close, prev: ICONS.prev, next: ICONS.next },
    });
    let timer = null;
    let container = null;

    const current = () => lightbox.getActiveSlideIndex();
    const stopShow = () => {
        if (timer) {
            window.clearInterval(timer);
            timer = null;
        }
        if (container) {
            container.classList.remove('lightbox-playing');
            const play = container.querySelector('.lightbox-play');
            play.title = t.play;
            play.setAttribute('aria-label', play.title);
        }
    };
    const update = (index) => {
        if (!container) {
            return;
        }
        container.querySelector('.lightbox-current').textContent = String(index + 1);
        container.querySelectorAll('.lightbox-thumbs-list a').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
            if (i === index) {
                thumb.setAttribute('aria-current', 'true');
            } else {
                thumb.removeAttribute('aria-current');
            }
        });
        const isImage = items[index] && items[index].type === 'image';
        container.querySelector('.lightbox-zoom').disabled = !isImage;
    };

    lightbox.on('open', () => {
        container = document.querySelector('.glightbox-container');
        container.classList.toggle('lightbox-single', items.length < 2);
        container.querySelector('.lightbox-total').textContent = String(items.length);
        // the thumbnails are drawn when the panel is opened first
        const drawThumbs = () => {
            const list = container.querySelector('.lightbox-thumbs-list');
            if (list.children.length) {
                return;
            }
            items.forEach((item, i) => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.setAttribute('aria-label', String(i + 1) + ' / ' + items.length);
                if (item.thumb) {
                    const img = document.createElement('img');
                    img.src = item.thumb;
                    img.alt = '';
                    a.appendChild(img);
                }
                a.addEventListener('click', (event) => {
                    event.preventDefault();
                    lightbox.goToSlide(i);
                });
                li.appendChild(a);
                list.appendChild(li);
            });
            update(current());
        };
        container.querySelector('.lightbox-thumbs-toggle').addEventListener('click', () => {
            drawThumbs();
            container.classList.toggle('lightbox-show-thumbs');
        });
        container.querySelector('.lightbox-play').addEventListener('click', (event) => {
            const play = event.currentTarget;
            if (timer) {
                stopShow();
                return;
            }
            container.classList.add('lightbox-playing');
            play.title = t.pause;
            play.setAttribute('aria-label', play.title);
            timer = window.setInterval(() => {
                if (current() >= items.length - 1) {
                    stopShow();
                } else {
                    lightbox.nextSlide();
                }
            }, SLIDESHOW_DELAY);
        });
        container.querySelector('.lightbox-zoom').addEventListener('click', () => {
            const image = container.querySelector('.gslide.current .gslide-image img');
            if (image) {
                image.click();
            }
        });
        update(index);
        window.setTimeout(() => {
            const close = container.querySelector('.gclose');
            close.focus();
            close.classList.add('focused');
        }, 0);
    });
    lightbox.on('slide_changed', ({ current: next }) => update(next.slideIndex));
    lightbox.on('close', () => {
        stopShow();
        const last = current();
        const carousel = link.closest('.carousel');
        const frame = carousel && carousel.querySelector(':scope > .slider-frame');
        const swiper = frame && frame.swiper;
        if (swiper && typeof last === 'number') {
            if (swiper.params.loop) {
                swiper.slideToLoop(last, 0);
            } else {
                swiper.slideTo(last, 0);
            }
            window.setTimeout(() => swiper.update(), 0);
        }
        const back = swiper && typeof last === 'number' && links[last] ? links[last] : link;
        window.setTimeout(() => back.focus(), 0);
        window.setTimeout(() => lightbox.destroy(), 600);
    });
    lightbox.openAt(index);
}

// One handler for the page, also for links added later (paged collections)
document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
    }
    const link = event.target.closest(LINKS);
    if (!link || link.closest('.glightbox-container')) {
        return;
    }
    event.preventDefault();
    open(link);
});
