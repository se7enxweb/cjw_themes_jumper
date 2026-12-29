{* The base navigation (v2: themes/cjw_app/parts/base_menu.html.twig): the offcanvas toggle, the small logo and,
   on the right, the top links (the ng_shortcut children of the folder named in cjw_jumper.ini [Header]
   TopLinkContainerNodeRemoteID), the search box (a button that opens a small form to content/search) and the
   language selector (a button that opens the list of languages); both open and close by exp-searchbox.js. The folder lives in the hidden
   administration folder, so its children are invisible: visibility is ignored as v2 does, but a link that is
   itself hidden stays out. *}
{def $bm_container = fetch( 'content', 'node', hash( 'remote_id', ezini( 'Header', 'TopLinkContainerNodeRemoteID', 'cjw_jumper.ini' ) ) )
     $bm_links = array()}
{if $bm_container}
    {set $bm_links = fetch( 'content', 'list', hash( 'parent_node_id', $bm_container.node_id, 'class_filter_type', 'include',
                                                   'class_filter_array', array( 'ng_shortcut' ), 'sort_by', $bm_container.sort_array, 'limit', 10,
                                                   'ignore_visibility', true() ) )}
{/if}
<div class="base-navigation">

        <nav class="navbar">

                <ul class="navbar-nav d-flex flex-row">

                        <li class="nav-item desktop-link offcanvas-toggle-container">
                <a class="nav-link has-tooltip" href="#" data-toggle="offcanvas" role="button" aria-controls="offcanvas-menu" aria-expanded="false" aria-label="{'Open the menu containing all topics'|i18n( 'design/starter/pagelayout' )|wash}">
                    <div class="nav-icon">
                        <img src={ezini( 'Header', 'MenuIcon', 'cjw_jumper.ini' )|ezimage} alt="">
                    </div>

                    <span class="nav-tooltip" aria-hidden="true">{'Open the menu containing all topics'|i18n( 'design/starter/pagelayout' )|wash}</span>
                    <span class="nav-text">
                        
                    </span>
                </a>
            </li>

                            <li class="nav-item ">
                    <a class="nav-link has-tooltip" href={'/'|ezurl} >
                        <div class="logo">
                            <img
                                src={ezini( 'Header', 'NavigationLogo', 'cjw_jumper.ini' )|ezimage}
                                height="40"
                                alt="{'Go to home page'|i18n( 'design/starter/pagelayout' )|wash}">

                                                    </div>
                        <span class="nav-tooltip" aria-hidden="true">{'Go to home page'|i18n( 'design/starter/pagelayout' )|wash}</span>
                    </a>
                </li>
            
                    </ul>

        
                    <span class="top-link d-none d-md-block">
{def $bm_shown = array()}
{foreach $bm_links as $bm_link}{if $bm_link.is_hidden|not}{set $bm_shown = $bm_shown|append( $bm_link )}{/if}{/foreach}
{foreach $bm_shown as $bm_index => $bm_link}
                                    {if $bm_index|gt( 0 )}<span aria-hidden="true">|</span>{/if}
                    <a {include uri='design:parts/shortcut_link_attributes.tpl' shortcut=$bm_link}>
                        <span class="ezstring-field">{$bm_link.data_map.title.content|wash}</span>
                    </a>
{/foreach}
                            </span>
                    <div class="header-searchbox">
                        <button type="button" class="header-searchbox-toggle has-tooltip" aria-expanded="false" aria-controls="header-searchbox-form" aria-label="{'Search'|i18n( 'design/starter/search' )|wash}">
                            <i class="fas fa-search" aria-hidden="true"></i>
                            <span class="nav-tooltip" aria-hidden="true">{'Search'|i18n( 'design/starter/search' )|wash}</span>
                        </button>
                        <form class="header-searchbox-form" id="header-searchbox-form" role="search" method="get" action={'/content/search'|ezurl} hidden>
                            <label class="sr-only" for="header-searchbox-text">{'Search'|i18n( 'design/starter/search' )|wash}</label>
                            <input type="search" id="header-searchbox-text" name="SearchText" class="form-control" placeholder="{'Search'|i18n( 'design/starter/search' )|wash}">
                            <button type="submit" class="btn btn-dark">{'Search'|i18n( 'design/starter/search' )|wash}</button>
                        </form>
                    </div>
{include uri='design:pagelayout/header/language_switcher.tpl' variant='dropdown' separator=false()}
            </nav>
</div>
{undef $bm_container $bm_links $bm_shown}
