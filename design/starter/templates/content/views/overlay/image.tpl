{* Item view "overlay" of an image (v2: app/content/overlay.html.twig, the view for classes without their own).
   As in the other galleries an image is no section of the page: its name is no heading but a paragraph in the
   heading's look (p.title.h2), so it is not listed among the page's headings. The name links as the overlay of
   other classes does (card_link_attributes.tpl: in a sushi bar the large image in fancyBox). *}
<article class="view-type view-type-{first_set( $view_type, 'overlay' )|wash} {$node.class_identifier|explode( '_' )|implode( '-' )} vl2">
    {include uri='design:content/item_parts/image.tpl' ip_node=$node ip_link=$node.url_alias|ezurl( 'no' ) ip_link_class='image-16by9'}
    <header class="article-header">
        <p class="title h2"><a {include uri='design:content/item_parts/card_link_attributes.tpl' cl_node=$node cl_block=first_set( $block, false() )}>{include uri='design:content/item_parts/title.tpl' it_node=$node}</a></p>
    </header>
</article>
