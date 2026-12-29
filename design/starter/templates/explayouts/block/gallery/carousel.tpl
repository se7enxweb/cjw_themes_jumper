{* v2: nglayouts/themes/cjw_app/block/gallery/carousel.html.twig. A Swiper carousel (app.js; v2: slick): one image in
   the middle and a part of its neighbors. Drawn even without items, as in v2. *}
        <div class="carousel slider container-max" data-carousel
             data-label-prev="{'Previous image'|i18n( 'design/starter/gallery' )|wash}" data-label-next="{'Next image'|i18n( 'design/starter/gallery' )|wash}">
            <div class="slider-frame">
                <div class="swiper-wrapper">{* each item is a slide: app.js puts it into one *}
{foreach first_set( $block.values.items, array() ) as $gc_entry}
{include uri='design:explayouts/block/list/_item.tpl' item=$gc_entry.node ivt=cond( first_set( $block.item_view_type, '' )|ne( '' ), $block.item_view_type, 'carousel' ) block=$block}
{/foreach}
                </div>
            </div>
        </div>
