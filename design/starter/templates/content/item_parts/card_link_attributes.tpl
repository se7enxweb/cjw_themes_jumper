{* The attributes of the title link of a card (class card-link, which covers the whole card). In a sushi bar an image
   opens its large version (cjw_i1920) in fancyBox, grouped per block (sushi_bar-<block id>) like the other galleries,
   with its caption; any other item links its page. Parameters: cl_node, cl_block. *}
{def $cl_img = false()
     $cl_large = ''
     $cl_alt = ''
     $cl_caption = ''}
{if and( is_set( $cl_block.view_type ), $cl_block.view_type|eq( 'sushi_bar' ), is_set( $cl_node.data_map.image ), $cl_node.data_map.image.data_type_string|eq( 'ezimage' ), $cl_node.data_map.image.has_content )}
    {set $cl_img = $cl_node.data_map.image.content
         $cl_large = first_set( $cl_img['cjw_i1920'].url, '' )}
{/if}
{if $cl_large|ne( '' )}
    {set $cl_alt = cond( $cl_img.alternative_text|ne( '' ), $cl_img.alternative_text, $cl_node.name )}
    {if and( is_set( $cl_node.data_map.caption ), $cl_node.data_map.caption.has_content )}{set $cl_caption = $cl_node.data_map.caption.content.output.output_text|strip_tags|trim}{/if}
class="card-link" href="{$cl_large|ezroot( 'no' )}" data-fancybox="sushi_bar-{$cl_block.id|wash}" aria-label="{'Open larger view: %alt'|i18n( 'design/starter/gallery', , hash( '%alt', $cl_alt ) )|wash}"{if $cl_caption|ne( '' )} data-caption="{$cl_caption|wash}"{/if}
{else}
class="card-link" href={$cl_node.url_alias|ezurl}
{/if}
{undef $cl_img $cl_large $cl_alt $cl_caption}
