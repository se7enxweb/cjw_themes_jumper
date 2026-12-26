/*
 * Bootstrap 5: the components the starter uses. Their data API (data-bs-toggle ...) starts by itself; the templates
 * use it. Content still written for Bootstrap 4 (data-toggle, data-target, data-parent, data-dismiss in rich text or
 * HTML blocks) is translated on the click, before Bootstrap sees it. data-toggle="offcanvas" is the starter's own menu (page.js), not Bootstrap's.
 */
import 'bootstrap/js/dist/alert';
import 'bootstrap/js/dist/button';
import 'bootstrap/js/dist/collapse';
import 'bootstrap/js/dist/dropdown';
import 'bootstrap/js/dist/modal';
import 'bootstrap/js/dist/tab';

const BS4_TOGGLES = ['collapse', 'dropdown', 'modal', 'tab', 'pill', 'button', 'buttons', 'list'];

function translate(element) {
    ['toggle', 'target', 'parent', 'dismiss'].forEach((name) => {
        const value = element.getAttribute('data-' + name);
        if (value !== null && !element.hasAttribute('data-bs-' + name)) {
            element.setAttribute('data-bs-' + name, value);
        }
    });
}

function translateCollapseTargets(trigger) {
    const selector = trigger.getAttribute('data-target') || trigger.getAttribute('href');
    if (!selector || selector.charAt(0) !== '#') {
        return;
    }
    try {
        document.querySelectorAll(selector).forEach(translate);
    } catch (e) {
        // not a selector
    }
}

document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-toggle], [data-dismiss]');
    if (!trigger) {
        return;
    }
    const toggle = trigger.getAttribute('data-toggle');
    if (toggle !== null && BS4_TOGGLES.indexOf(toggle) === -1) {
        return;
    }
    translate(trigger);
    if (toggle === 'collapse') {
        translateCollapseTargets(trigger);
    }
}, true);
