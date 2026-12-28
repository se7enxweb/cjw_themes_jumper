{* One search hit (v2: themes/app/content/search.html.twig, view type "search"). Parameter: node.
   The image is the lazy one of v2 (the cjw_i30 placeholder, cjw_i320 in data-src, loaded by the design's script).
   The hit is a card: the title link covers the whole hit, the image is not linked and has the editor's alternative
   text only.
   "Type:" and "Last updated:" are translated (context design/starter/search); the type is v2's content type name,
   translated in context design/starter/classes. The date is written in the format of the site's locale. *}
{def $si_obj = $node.object
     $si_map = $node.data_map
     $si_url = $node.url_alias|ezurl( 'no' )
     $si_title = $node.name
     $si_image = false()
     $si_types = hash( 'ng_article', 'Article', 'ng_news', 'News', 'ng_banner', 'Banner', 'ng_landing_page', 'Landing page',
                       'ng_gallery', 'Gallery', 'ng_container', 'Container', 'ng_shortcut', 'Shortcut', 'ng_htmlbox', 'HTML box',
                       'ng_category', 'Category', 'file', 'File', 'image', 'Image', 'ng_video', 'Video', 'ng_audio', 'Audio',
                       'ng_frontpage', 'Frontpage', 'ng_feedback_form', 'Feedback form', 'ng_blog_post', 'Blog post',
                       'cjw_feedback_form', 'Advanced feedback form', 'ng_recipe', 'Recipe' )}
{foreach array( 'teaser_title', 'title', 'name' ) as $si_id}
    {if and( is_set( $si_map[$si_id] ), $si_map[$si_id].has_content )}{set $si_title = $si_map[$si_id].content}{break}{/if}
{/foreach}
{foreach array( 'teaser_image', 'image' ) as $si_id}
    {if and( is_set( $si_map[$si_id] ), $si_map[$si_id].data_type_string|eq( 'ezimage' ), $si_map[$si_id].has_content )}{set $si_image = $si_map[$si_id]}{break}{/if}
{/foreach}
{def $si_mod = $si_obj.modified}


<article class="view-type view-type-search {$node.class_identifier|explode( '_' )|implode( '-' )} vl7">
    <div class="row">
        <div class="col-12 col-lg-9">
            <div class="article-content">
                {if $si_image}
            <figure class="image">
            <img
                                            src="{$si_image.content['cjw_i30'].url|ezroot( 'no' )|wash}"
                data-src="{$si_image.content['cjw_i320'].url|ezroot( 'no' )|wash}"
                                                            alt="{first_set( $si_image.content.alternative_text, '' )|wash}"
            class="ezimage-field" />
        </figure>
                {/if}

                <div class="article-content-text">
                    <header class="article-header">
                        <h2 class="title"><a class="card-link" href="{$si_url|wash}">{$si_title|wash}</a></h2>
                        <div class="info">
                            <time datetime="{$si_mod|datetime( 'custom', '%Y-%m-%dT%H:%i' )}">{'Last updated:'|i18n( 'design/starter/search' )} {$si_mod|l10n( 'shortdate' )} {$si_mod|l10n( 'shorttime' )}</time>
                        </div>
                    </header>
                    <div class="short">
                        {if and( is_set( $si_map.teaser_intro ), $si_map.teaser_intro.has_content )}
                            <div class="ezxmltext-field">{$si_map.teaser_intro.content.output.output_text}</div>
                        {elseif and( is_set( $si_map.full_intro ), $si_map.full_intro.has_content )}
                            <div class="ezxmltext-field">{$si_map.full_intro.content.output.output_text}</div>
                        {elseif and( is_set( $si_map.body ), $si_map.body.has_content )}
                            {$si_map.body.content.output.output_text|strip_tags|trim|shorten( 210 )|wash}
                        {/if}
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-3">
            <div class="additional-info">
                <div class="type">
                    <span class="type-label">{'Type:'|i18n( 'design/starter/search' )}</span>
                    {first_set( $si_types[$node.class_identifier], $node.class_name )|i18n( 'design/starter/classes' )|wash}
                </div>

            </div>
        </div>
    </div>
</article>
{undef $si_obj $si_map $si_url $si_title $si_image $si_types $si_mod}
