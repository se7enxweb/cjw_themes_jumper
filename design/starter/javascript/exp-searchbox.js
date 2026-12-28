/*
 * The search box and the language selector of the base navigation (pagelayout/header/base_menu.tpl): each button
 * opens and closes the panel below it and keeps aria-expanded in step. Opening the search box puts the focus into
 * its text field; the language list keeps it on the button, the list follows it. Esc closes the panel and gives
 * the focus back to the button; a click outside or Tab out of the box closes it as well.
 * The tooltips of the base navigation hide on Esc until the pointer leaves their control or it loses the focus; a
 * click on a tooltip does nothing.
 */
document.addEventListener( 'DOMContentLoaded', function () {
    document.querySelectorAll( '.base-navigation .has-tooltip' ).forEach( function ( control ) {
        var tooltip = control.querySelector( '.nav-tooltip' );
        var show = function () {
            control.classList.remove( 'tooltip-dismissed' );
        };
        control.addEventListener( 'mouseleave', show );
        control.addEventListener( 'blur', show );
        if ( tooltip ) {
            tooltip.addEventListener( 'click', function ( event ) {
                event.preventDefault();
                event.stopPropagation();
            } );
        }
    } );
    document.addEventListener( 'keydown', function ( event ) {
        if ( event.key === 'Escape' ) {
            document.querySelectorAll( '.base-navigation .has-tooltip' ).forEach( function ( control ) {
                if ( control.matches( ':hover' ) || control === document.activeElement ) {
                    control.classList.add( 'tooltip-dismissed' );
                }
            } );
        }
    } );
    var setup = function ( box, toggle, panel, field ) {
        var setOpen = function ( open, returnFocus ) {
            panel.hidden = !open;
            toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
            if ( open && field ) {
                field.focus();
            } else if ( !open && returnFocus ) {
                toggle.focus();
            }
        };
        toggle.addEventListener( 'click', function () {
            setOpen( panel.hidden, false );
        } );
        box.addEventListener( 'keydown', function ( event ) {
            if ( event.key === 'Escape' && !panel.hidden ) {
                event.preventDefault();
                setOpen( false, true );
            }
        } );
        box.addEventListener( 'focusout', function ( event ) {
            if ( !panel.hidden && event.relatedTarget && !box.contains( event.relatedTarget ) ) {
                setOpen( false, false );
            }
        } );
        document.addEventListener( 'click', function ( event ) {
            if ( !panel.hidden && !box.contains( event.target ) ) {
                setOpen( false, false );
            }
        } );
    };

    var search = document.querySelector( '.header-searchbox' );
    if ( search ) {
        var form = search.querySelector( '.header-searchbox-form' );
        setup( search, search.querySelector( '.header-searchbox-toggle' ), form, form.querySelector( 'input' ) );
    }
    var language = document.querySelector( '.language-selector' );
    if ( language ) {
        setup( language, language.querySelector( '.language-selector-toggle' ), language.querySelector( '.language-selector-menu' ), null );
    }
} );
