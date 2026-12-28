{* Item view "standard" of an image (v2: app/content/standard/image.html.twig). As in the other galleries an image is
   no section of the page: its name is no heading but a paragraph in the heading's look (p.title.h2), so it is not
   listed among the page's headings. *}
<article class="view-type view-type-{first_set( $view_type, 'standard' )|wash} image vl1">
    <i class="fas fa-camera article-icon" aria-hidden="true"></i>
    {include uri='design:content/item_parts/image.tpl' ip_node=$node ip_alias='cjw_i480' ip_link=$node.url_alias|ezurl( 'no' ) ip_fields=array( 'image' ) ip_always=true()}

    <header class="article-header">
        <p class="title h2"><a {include uri='design:content/item_parts/card_link_attributes.tpl' cl_node=$node cl_block=first_set( $block, false() )}><span class="ezstring-field">{if is_set( $node.data_map.name )}{$node.data_map.name.content|wash}{else}{$node.name|wash}{/if}</span></a></p>
    </header>
</article>
