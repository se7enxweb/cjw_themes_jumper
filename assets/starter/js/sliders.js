/*
 * The sliders of v2: the header images and the gallery slider (data-slick settings) and the carousel, with slick on
 * the page's jQuery; and fancyBox, which opens the [data-fancybox] links by itself.
 */
import 'slick-carousel';
import '@fancyapps/fancybox';

const $ = window.jQuery;

$(() => {
    $('.carousel').slick({
        infinite: true,
        centerMode: true,
        slidesToShow: 1,
        centerPadding: '20%',
        responsive: [
            { breakpoint: 768, settings: { arrows: false, centerPadding: '15%' } },
            { breakpoint: 576, settings: { arrows: false, centerPadding: '0' } },
        ],
    });
    $('.slick-slider:not(.slick-initialized):not(.carousel)').slick();
});
