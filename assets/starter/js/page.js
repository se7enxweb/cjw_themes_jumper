/*
 * The page script of v2's app.js, without jQuery: the offcanvas menu, lazy images, the posters of Vimeo and
 * Dailymotion videos, the gallery of an article (Swiper), the header's background image and the sign-in form's
 * return hash.
 */
function ready(callback) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', callback);
    } else {
        callback();
    }
}

// Lazy images: img[data-src] / data-srcset.
function loadImage(image) {
    if (image.hasAttribute('data-src')) {
        image.setAttribute('src', image.getAttribute('data-src'));
    }
    if (image.hasAttribute('data-srcset')) {
        image.setAttribute('srcset', image.getAttribute('data-srcset'));
    }
    image.onload = () => {
        image.removeAttribute('data-src');
        image.removeAttribute('data-srcset');
    };
}

function loadAllLazy(root = document) {
    root.querySelectorAll('img[data-src]').forEach(loadImage);
}

// v2 loaded every lazy image once the page was ready, and those added to the page later (its basket script did,
// on every change of #page); the galleries and the full-page views count on it.
function loadLazyAsAdded() {
    loadAllLazy();
    const page = document.getElementById('page');
    if (page && 'MutationObserver' in window) {
        new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType !== 1) {
                        return;
                    }
                    if (node.matches('img[data-src]')) {
                        loadImage(node);
                    }
                    loadAllLazy(node);
                });
            });
        }).observe(page, { childList: true, subtree: true });
    }
}

window.loadAllLazy = () => loadAllLazy();

// The poster of a Vimeo or Dailymotion video, from the video service's API.
function loadPoster(image, service) {
    if (image.getAttribute('src')) {
        return;
    }
    const id = image.getAttribute('data-id');
    const field = image.getAttribute('data-thumbname');
    let url;
    let pick;
    if (service === 'dailymotion') {
        url = 'https://api.dailymotion.com/video/' + encodeURIComponent(id) + '?fields=' + encodeURIComponent(field);
        pick = (data) => data[field];
    } else {
        url = 'https://vimeo.com/api/v2/video/' + encodeURIComponent(id) + '.json';
        pick = (data) => data[0][field];
    }
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            image.setAttribute('src', pick(data));
            const link = image.closest('.js-video-poster');
            if (link) {
                link.href = image.src;
            }
        })
        .catch(() => {});
}

function loadPosters(root = document) {
    root.querySelectorAll('img.vimeo-poster').forEach((image) => loadPoster(image, 'vimeo'));
    root.querySelectorAll('img.dailymotion-poster').forEach((image) => loadPoster(image, 'dailymotion'));
}

// The gallery of an article (content/parts/related_multimedia.tpl).
function startArticleGalleries() {
    document.querySelectorAll('.related-multimedia.swiper-container').forEach((element, index) => {
        const id = 'relatedMultimediaSwiper-' + (index + 1);
        const data = element.dataset;
        element.id = id;
        // eslint-disable-next-line no-new
        new window.Swiper(element, {
            navigation: { nextEl: '#' + id + ' .swiper-button-next', prevEl: '#' + id + ' .swiper-button-prev' },
            pagination: { el: '#' + id + ' .swiper-pagination', type: 'fraction' },
            preloadImages: false,
            loop: data.loop === 'true' || data.loop === '1',
            effect: data.effect,
            autoplay: data.autoplay ? { delay: 1000 * data.autoplay } : false,
            lazy: { loadPrevNext: true, loadPrevNextAmount: 1, loadOnTransitionStart: true },
            autoHeight: true,
            on: {
                lazyImageReady() {
                    this.updateAutoHeight();
                },
            },
        });
    });
}

// The offcanvas menu: the toggles open and close it, a click outside the menu closes it.
function startOffcanvas() {
    const menus = () => document.querySelectorAll('.offcanvas-collapse');
    document.querySelectorAll('[data-toggle="offcanvas"]').forEach((toggle) => {
        toggle.addEventListener('click', (event) => {
            menus().forEach((menu) => menu.classList.toggle('open'));
            document.body.classList.toggle('noscroll');
            event.preventDefault();
        });
    });
    document.body.addEventListener('click', (event) => {
        if (!event.target.closest('.base-navigation, .offcanvas-collapse')) {
            menus().forEach((menu) => menu.classList.remove('open'));
            document.body.classList.remove('noscroll');
        }
    });
}

// A slider with autoHeight takes the height of its slide again when an image in it has loaded (the lazy images are
// loaded by loadAllLazy, not by the slider).
document.addEventListener('load', (event) => {
    const image = event.target;
    if (image.tagName !== 'IMG') {
        return;
    }
    const container = image.closest('.swiper-container, .swiper');
    const swiper = container && container.swiper;
    if (swiper && swiper.params && swiper.params.autoHeight) {
        swiper.updateAutoHeight(0);
    }
}, true);

// The header's background image (pagelayout/header.tpl, data-background-image), which the template does not set
// in a style attribute.
function setBackgroundImages() {
    document.querySelectorAll('[data-background-image]').forEach((element) => {
        element.style.backgroundImage = 'url(' + JSON.stringify(element.getAttribute('data-background-image')) + ')';
    });
}

ready(() => {
    setBackgroundImages();

    const form = document.querySelector('form[name="loginform"]');
    if (form) {
        form.setAttribute('action', form.getAttribute('action') + window.location.hash);
    }

    startArticleGalleries();
    startOffcanvas();
    loadLazyAsAdded();
    loadPosters();

    document.querySelectorAll('.ajax-collection').forEach((collection) => {
        collection.addEventListener('ajax-paging-added', () => {
            loadPosters(collection);
            loadAllLazy(collection);
        });
    });

    document.querySelectorAll('.js-video-poster').forEach((link) => {
        const image = link.querySelector('img');
        if (image && image.getAttribute('src')) {
            link.href = image.getAttribute('src');
        }
    });
});
