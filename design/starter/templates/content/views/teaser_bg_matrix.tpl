{* Item view "teaser_bg_matrix" (v2 content_view.yml: cjw_app/content/teaser.html.twig, teaser_design chess):
   headline, title, intro, the "more" button, and the image (cjw_i480) as the chess field's background. The title
   link covers the whole teaser (card-link); "more" stays as its visible sign, without a link of its own.
   Parameters: node, view_type. *}
{def $tz_dm = $node.data_map
     $tz_img = false()}
{if and( is_set( $tz_dm.teaser_image ), $tz_dm.teaser_image.has_content )}
    {set $tz_img = $tz_dm.teaser_image}
{elseif and( is_set( $tz_dm.image ), $tz_dm.image.has_content )}
    {set $tz_img = $tz_dm.image}
{/if}
<article class="view-type view-type-{first_set( $view_type, 'teaser_bg_matrix' )|wash} chess">
    <div class="top">
        {if and( is_set( $tz_dm.headline ), $tz_dm.headline.has_content )}
            <span class="headline">
                <span class="ezstring-field">{$tz_dm.headline.content|wash}</span>
            </span>
        {/if}

        <h2>
            <a class="card-link" href={$node.object.main_node.url_alias|ezurl}>{include uri='design:content/item_parts/title.tpl' it_node=$node}</a>
        </h2>

        {include uri='design:content/item_parts/intro.tpl' in_node=$node}

        <span class="btn-more" aria-hidden="true">{'MORE'|i18n( 'design/starter/content' )}</span>
    </div>

        <div class="bottom"{if $tz_img} style="background-image: url( {$tz_img.content['cjw_i480'].url|ezroot( 'no' )} );"{/if}></div>
</article>
{undef $tz_dm $tz_img}
