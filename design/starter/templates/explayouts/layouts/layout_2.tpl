{* v2: templates/nglayouts/themes/app/layout/layout_2.html.twig. The header zone is inside the header element
   (header.page-header, the header landmark); the pre-footer and footer zones are one footer element
   (footer.page-footer, the footer landmark), outside the main landmark. *}
    <div class="zone-layout-layout2">
        <header class="page-header">
            <section class="zone zone-header">
{if is_set( $zones.header )}{include uri='design:explayouts/zone.tpl' zone=$zones.header}{/if}
            </section>
        </header>

        <main id="main-content" class="main-content-block" tabindex="-1">
            <section class="zone zone-post_header">
{if is_set( $zones.post_header )}{include uri='design:explayouts/zone.tpl' zone=$zones.post_header}{/if}
            </section>

            <section class="zone zone-main">
{if is_set( $zones.main )}{include uri='design:explayouts/zone.tpl' zone=$zones.main}{/if}
            </section>
        </main>

        <footer class="page-footer">
            <section class="zone zone-pre_footer">
{if is_set( $zones.pre_footer )}{include uri='design:explayouts/zone.tpl' zone=$zones.pre_footer}{/if}
            </section>

            <section class="zone zone-footer">
{if is_set( $zones.footer )}{include uri='design:explayouts/zone.tpl' zone=$zones.footer}{/if}
            </section>
        </footer>
    </div>
