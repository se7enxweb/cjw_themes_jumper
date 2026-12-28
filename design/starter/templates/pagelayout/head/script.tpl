{* Head: scripts. v2: themes/cjw_app/page_head_script.html.twig.

   In <head>, blocking, in v2's order, packed by ezjscore into one file at pack level 1 (concatenated, not
   minified): v2's webpack runtime and photoswipe-init.js, app.js (built from assets/starter/ by `npm run build`: Bootstrap 5,
   the sliders, the lightbox, Leaflet and the page script) and the two Exponential Layouts scripts. Not deferred. Then cjw_jumper_page.js: v2's inline page script, now a file (no inline code).
   No script of the page needs jQuery, so it is not loaded.
   Last, cjw_gallery_fixed.js: the layout of JAC's fixed grid galleries (not in v2's app.js).
   v2's third-party script (optimale-praesentation "boot") is JAC's own account and is not carried (plan D-10). *}
{ezscript_load( array( 'runtime.js',
                       'photoswipe-init.js',
                       'app.js',
                       'nglayouts.js',
                       'nglayouts-standard.js',
                       'cjw_jumper_page.js',
                       'cjw_gallery_fixed.js',
                       'exp-offcanvas-a11y.js',
                       'exp-searchbox.js' ), 'text/javascript', '', 'utf-8', 1 )}
