/*
 * The starter design's page script (v2: themes/cjw_app/page_head_script.html.twig, an inline script), a file so the
 * pages work under a Content Security Policy without 'unsafe-inline'. Without jQuery: toggle blocks (their controls also by keyboard, with aria-expanded), the chess teaser hover (also on keyboard focus), the speech bubble of the header (links with
 * data-cjw-bubble="close" / "open"; closeBubble() and showBubble() stay global), the Leaflet map of a location field
 * (content/parts/leaflet_map_single.tpl, data-cjw-leaflet), the navigation of an article's gallery, the focus on the
 * error summary of a feedback form and the screen reader note on links that open a new window. Loaded in the
 * page head by pagelayout/head/script.tpl.
 */
( function() {
    'use strict';

    function ready( callback ) {
        if ( document.readyState === 'loading' ) {
            document.addEventListener( 'DOMContentLoaded', callback );
        } else {
            callback();
        }
    }

    function forEach( selector, callback ) {
        Array.prototype.forEach.call( document.querySelectorAll( selector ), callback );
    }

    // Toggle blocks: a click on the control (or the section control) opens the block or closes it; a block with
    // close-others closes every other toggle block when it opens. Blocks marked hide-me start closed. Enter and space
    // on a control work as a click, and each control tells whether its block is open (aria-expanded).
    var CONTROLS = '.toggle-block .control, .toggle-block .control-section';

    function setState( block, open ) {
        block.classList.toggle( 'state-opened', open );
        block.classList.toggle( 'state-closed', !open );
        Array.prototype.forEach.call( block.querySelectorAll( ':scope > .control, :scope > .control-section' ), function( control ) {
            control.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
        } );
    }

    document.addEventListener( 'keydown', function( event ) {
        var control = ( event.key === 'Enter' || event.key === ' ' ) ? event.target.closest( CONTROLS ) : null;
        if ( control ) {
            event.preventDefault();
            control.click();
        }
    } );

    document.addEventListener( 'click', function( event ) {
        var control = event.target.closest( CONTROLS );
        if ( !control ) {
            return;
        }
        var block = control.parentElement;
        if ( block.classList.contains( 'state-opened' ) ) {
            setState( block, false );
            return;
        }
        if ( block.classList.contains( 'close-others' ) ) {
            forEach( '.toggle-block', function( other ) {
                setState( other, false );
            } );
        }
        setState( block, true );
    } );

    // The chess teasers: the text part grows while the pointer is over the teaser or the focus is in it (its 10rem
    // height is in app.css)
    var CHESS = '.view-type-teaser_bg_matrix.chess, .view-type-teaser_bg_white.chess';

    function hoverChess( teaser, on ) {
        if ( on && teaser.classList.contains( 'ng-author' ) ) {
            return;
        }
        Array.prototype.forEach.call( teaser.querySelectorAll( '.bottom' ), function( bottom ) {
            bottom.classList.toggle( 'full-size', on );
        } );
    }

    // The speech bubble of the header: closed with a fade, opened again with the icon (as jQuery's fadeOut and
    // fadeIn did: hidden with display none at the end, shown with the stylesheet's display or else block)
    function fade( element, show ) {
        if ( show ) {
            element.style.display = '';
            if ( window.getComputedStyle( element ).display === 'none' ) {
                element.style.display = 'block';
            }
        }
        var done = function() {
            if ( !show ) {
                element.style.display = 'none';
            }
        };
        if ( !element.animate ) {
            done();
            return;
        }
        element.animate( [ { opacity: show ? 0 : 1 }, { opacity: show ? 1 : 0 } ], { duration: 400, easing: 'ease' } )
            .onfinish = done;
    }

    window.closeBubble = function() {
        forEach( '.speechbubble', function( bubble ) {
            fade( bubble, false );
        } );
    };

    window.showBubble = function() {
        forEach( '.speechbubble-icon', function( icon ) {
            fade( icon, false );
        } );
        forEach( '.speechbubble', function( bubble ) {
            fade( bubble, true );
        } );
    };

    document.addEventListener( 'click', function( event ) {
        var link = event.target.closest( '[data-cjw-bubble]' );
        if ( !link ) {
            return;
        }
        event.preventDefault();
        if ( link.getAttribute( 'data-cjw-bubble' ) === 'close' ) {
            window.closeBubble();
        } else {
            window.showBubble();
        }
    } );

    // The Leaflet map of a location field (content/parts/leaflet_map_single.tpl): one marker with a popup of the
    // title and the address (data-popup, escaped for HTML by the template); zoom levels, marker icon and the tile
    // layer from the map's data attributes. The map and its element stay reachable as window['map_<id>'] and
    // window['obj_<id>'].
    function startMaps() {
        if ( typeof L === 'undefined' ) {
            return;
        }
        forEach( '.leaflet-map[data-cjw-leaflet]', function( element ) {
            var data = element.dataset;
            if ( data.cjwLeafletReady ) {
                return;
            }
            data.cjwLeafletReady = '1';

            var map = L.map( element, { zoom: parseInt( data.zoom, 10 ), center: [ data.latitude, data.longitude ] } );
            var markerIcon = L.icon( {
                iconUrl: data.iconUrl,
                iconSize: [ 38, 58 ],
                iconAnchor: [ 22, 54 ],
                popupAnchor: [ 0, -56 ]
            } );
            L.tileLayer( data.tileUrl + '?x={x}{and}y={y}{and}z={z}', {
                and: '&',
                attribution: '&copy; <a href="http://openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
                minZoom: parseInt( data.minZoom, 10 ),
                maxZoom: parseInt( data.maxZoom, 10 )
            } ).addTo( map );
            L.marker( [ data.latitude, data.longitude ], { icon: markerIcon } )
                .addTo( map )
                .bindPopup( L.popup().setContent( data.popup ) );

            window[ 'obj_' + element.id ] = element;
            window[ 'map_' + element.id ] = map;
        } );
    }

    ready( function() {
        forEach( '.toggle-block.hide-me.state-opened', function( block ) {
            setState( block, false );
        } );
        forEach( CHESS, function( teaser ) {
            teaser.addEventListener( 'mouseenter', function() {
                hoverChess( teaser, true );
            } );
            teaser.addEventListener( 'mouseleave', function() {
                hoverChess( teaser, false );
            } );
            teaser.addEventListener( 'focusin', function() {
                hoverChess( teaser, true );
            } );
            teaser.addEventListener( 'focusout', function( event ) {
                if ( !teaser.contains( event.relatedTarget ) ) {
                    hoverChess( teaser, false );
                }
            } );
        } );
        startMaps();
    } );
}() );

// The gallery of an article (content/parts/related_multimedia.tpl): its navigation (counter and buttons) sits on the
// bottom of the image, not below a caption. The swiper takes the height of the slide shown (autoHeight), caption
// included, and the navigation sits at the swiper's bottom; so it is lifted by what of the slide lies below the image,
// whenever another slide is shown, an image has loaded (lazy) or the size changes. Below a video it sits under the
// player, so it does not cover the player's controls.
// A change is announced to screen readers ("6 of 7: Testvideo 1, video"); which slides can be reached is set by the
// slider script of app.js, as for every slider.
window.addEventListener( 'load', function() {
    Array.prototype.forEach.call( document.querySelectorAll( '.related-multimedia.swiper-container' ), function( gallery ) {
        var nav = gallery.querySelector( ':scope > .swiper-navigation' );
        var swiper = gallery.swiper;
        if ( !nav || !swiper ) {
            return;
        }
        var place = function() {
            var slide = swiper.slides && swiper.slides[ swiper.activeIndex ];
            var image = slide ? slide.querySelector( 'figure img' ) : null;
            var video = slide ? slide.querySelector( '.js-exp-video, iframe' ) : null;
            var below = 0;
            gallery.style.paddingBottom = video ? nav.offsetHeight + 'px' : '';
            if ( image && image.getBoundingClientRect().height > 0 ) {
                below = Math.max( 0, Math.round( gallery.getBoundingClientRect().bottom - image.getBoundingClientRect().bottom ) );
            }
            nav.style.bottom = below + 'px';
        };
        [ 'slideChange', 'slideChangeTransitionEnd', 'lazyImageReady', 'resize' ].forEach( function( event ) {
            swiper.on( event, function() { window.requestAnimationFrame( place ); } );
        } );
        var status = gallery.querySelector( ':scope > .related-multimedia-status' );
        var announce = function() {
            var slide = swiper.slides[ swiper.activeIndex ];
            var video = slide ? slide.querySelector( '[data-exp-video-title]' ) : null;
            var image = slide ? slide.querySelector( 'img[alt]:not([alt=""])' ) : null;
            var template = video ? gallery.dataset.labelVideo : gallery.dataset.labelSlide;
            if ( !status || !template ) {
                return;
            }
            status.textContent = template
                .replace( '%current', swiper.activeIndex + 1 )
                .replace( '%total', swiper.slides.length )
                .replace( '%name', video ? video.getAttribute( 'data-exp-video-title' ) : ( image ? image.getAttribute( 'alt' ) : '' ) );
        };
        swiper.on( 'slideChange', announce );
        place();
    } );
} );

// After a failed submission of a feedback form (content/form/form.tpl) its error summary takes the focus, so a
// screen reader reads it and Tab leads to its links.
document.addEventListener( 'DOMContentLoaded', function() {
    var summary = document.querySelector( '.form-error-summary' );
    if ( summary ) {
        summary.focus();
    }
} );

// A link that opens a new window or tab says so to screen readers (the label in the body's data-label-new-window):
// as hidden text, or in its aria-label when it has one. The click-to-play video poster is left out, as it plays in
// the page.
document.addEventListener( 'DOMContentLoaded', function() {
    var label = document.body.getAttribute( 'data-label-new-window' );
    if ( !label ) {
        return;
    }
    Array.prototype.forEach.call( document.querySelectorAll( 'a[target="_blank"]:not(.js-exp-video-play)' ), function( link ) {
        var named = link.getAttribute( 'aria-label' );
        if ( named ) {
            link.setAttribute( 'aria-label', named + ' (' + label + ')' );
        } else {
            var note = document.createElement( 'span' );
            note.className = 'sr-only';
            note.textContent = ' (' + label + ')';
            link.appendChild( note );
        }
    } );
} );
