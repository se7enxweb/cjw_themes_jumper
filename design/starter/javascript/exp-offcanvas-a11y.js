document.addEventListener( 'DOMContentLoaded', function () {
    var panel = document.getElementById( 'offcanvas-menu' );
    var opener = document.querySelector( '.offcanvas-toggle-container [data-toggle="offcanvas"]' );
    if ( !panel || !opener ) {
        return;
    }
    var focusable = function () {
        return Array.prototype.filter.call(
            panel.querySelectorAll( 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])' ),
            function ( el ) { return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0; }
        );
    };
    var isOpen = function () { return panel.classList.contains( 'open' ); };
    var closer = panel.querySelector( '[data-toggle="offcanvas"]' );

    new MutationObserver( function () {
        opener.setAttribute( 'aria-expanded', isOpen() ? 'true' : 'false' );
        if ( isOpen() ) {
            var first = panel.querySelector( '.navbar-nav .nav-link' ) || focusable()[ 0 ];
            if ( first ) {
                window.setTimeout( function () { first.focus(); }, 50 );
            }
        } else if ( panel.contains( document.activeElement ) || document.activeElement === closer ) {
            opener.focus();
        }
    } ).observe( panel, { attributes: true, attributeFilter: [ 'class' ] } );

    document.addEventListener( 'keydown', function ( event ) {
        if ( !isOpen() ) {
            return;
        }
        if ( event.key === 'Escape' ) {
            event.preventDefault();
            ( closer || opener ).click();
            return;
        }
        if ( event.key !== 'Tab' ) {
            return;
        }
        var items = focusable();
        if ( !items.length ) {
            return;
        }
        var first = items[ 0 ];
        var last = items[ items.length - 1 ];
        if ( !panel.contains( document.activeElement ) ) {
            event.preventDefault();
            first.focus();
        } else if ( event.shiftKey && document.activeElement === first ) {
            event.preventDefault();
            last.focus();
        } else if ( !event.shiftKey && document.activeElement === last ) {
            event.preventDefault();
            first.focus();
        }
    } );
} );
