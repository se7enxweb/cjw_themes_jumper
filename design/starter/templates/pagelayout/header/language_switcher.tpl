{* The language switcher (new: v2 has none; plan D-08/D-09). One link per other language of the site, to the same
   page in that language's siteaccess (language_switcher(), from [RegionalSettings] TranslationSA, so no siteaccess
   name is written here), labelled with its name there. The switcher carries the class cjw-language-switcher, which
   the pixel gate hides, since v2 has nothing in its place.
   Each language carries its own lang (and hreflang) in the HTTP form (de-DE), so a screen reader speaks it in that
   language; the current one says so to screen readers.
   Input: $variant 'dropdown' (in the base navigation, JAC: language-selector: a button with the current language
   that opens the list of all languages, exp-searchbox.js), 'top-link' (inline, after the top links, $separator: a
   "|" before it) or 'offcanvas' (a list item). *}
{def $ls_translations = language_switcher( concat( '', cond( and( $pl_node, $pl_node.url_alias|ne( '' ) ), $pl_node.url_alias, '' ) ) )
     $ls_locale = ezini( 'RegionalSettings', 'Locale', 'site.ini' )
     $ls_lang = ''}
{if $ls_translations|count|gt( 1 )}
{if $variant|eq( 'offcanvas' )}
    <li class="nav-item cjw-language-switcher">
{foreach $ls_translations as $ls_sa => $ls_t}{set $ls_lang = fetch( 'content', 'locale', hash( 'locale_code', $ls_t.locale ) ).http_locale_code}{if $ls_t.locale|ne( $ls_locale )}
                <a class="nav-link" href={$ls_t.url|ezurl} hreflang="{$ls_lang|wash}" title="{'Change language'|i18n( 'design/starter/pagelayout' )|wash}">
            <span lang="{$ls_lang|wash}">{$ls_t.text|wash}</span>
        </a>
{/if}{/foreach}
    </li>
{elseif $variant|eq( 'dropdown' )}
                    <div class="language-selector cjw-language-switcher">
                        <button type="button" class="language-selector-toggle has-tooltip" aria-expanded="false" aria-controls="language-selector-menu">
                            <span class="sr-only">{'Change language'|i18n( 'design/starter/pagelayout' )|wash}: </span>{foreach $ls_translations as $ls_sa => $ls_t}{set $ls_lang = fetch( 'content', 'locale', hash( 'locale_code', $ls_t.locale ) ).http_locale_code}{if $ls_t.locale|eq( $ls_locale )}{$ls_t.text|wash}{/if}{/foreach}&nbsp;<i class="fas fa-angle-down" aria-hidden="true"></i>
                            <span class="nav-tooltip" aria-hidden="true">{'Change language'|i18n( 'design/starter/pagelayout' )|wash}</span>
                        </button>
                        <ul class="language-selector-menu" id="language-selector-menu" hidden>
{foreach $ls_translations as $ls_sa => $ls_t}{set $ls_lang = fetch( 'content', 'locale', hash( 'locale_code', $ls_t.locale ) ).http_locale_code}
{if $ls_t.locale|eq( $ls_locale )}
                            <li><span class="nav-link is-current" lang="{$ls_lang|wash}">{$ls_t.text|wash}<span class="sr-only"> ({'current language'|i18n( 'design/starter/pagelayout' )|wash})</span></span></li>
{else}
                            <li><a class="nav-link" href={$ls_t.url|ezurl} hreflang="{$ls_lang|wash}" lang="{$ls_lang|wash}">{$ls_t.text|wash}</a></li>
{/if}
{/foreach}
                        </ul>
                    </div>
{else}
                    <span class="cjw-language-switcher">{if $separator}|{/if}
{foreach $ls_translations as $ls_sa => $ls_t}{set $ls_lang = fetch( 'content', 'locale', hash( 'locale_code', $ls_t.locale ) ).http_locale_code}{if $ls_t.locale|ne( $ls_locale )}
                    <a href={$ls_t.url|ezurl} hreflang="{$ls_lang|wash}" title="{'Change language'|i18n( 'design/starter/pagelayout' )|wash}"><span lang="{$ls_lang|wash}">{$ls_t.text|wash}</span></a>
{/if}{/foreach}
                    </span>
{/if}
{/if}
{undef $ls_translations $ls_locale $ls_lang}
