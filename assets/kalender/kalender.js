/*
 * SPT kalender-overlay
 *
 * Visar en liten flik på sajten de dagar som finns i kalender-data.js.
 * Klick på fliken öppnar dagens budskap.
 *
 * Demoläge (i webbläsarens JavaScript-konsol):
 *   sptKalender.demo('2026-12-01')   // låtsas att det är 1 december 2026 (sparas tills du stänger av)
 *   sptKalender.demo()               // stäng av demoläget, använd dagens riktiga datum
 *   sptKalender.dagar()              // lista alla datum som har budskap
 *
 * Ta bort helt: radera {{> "kalender"}} i default.hbs (samt partials/kalender.hbs och assets/kalender/).
 */
(function () {
    'use strict';

    var DATA = window.SPT_KALENDER_DATA || [];
    var ANGELUS = window.SPT_KALENDER_ANGELUS;
    var DEMO_KEY = 'spt-kalender-demo';
    var HIDDEN_KEY = 'spt-kalender-dold';

    function storage(action, key, value) {
        try {
            if (action === 'get') return window.localStorage.getItem(key);
            if (action === 'set') return window.localStorage.setItem(key, value);
            if (action === 'remove') return window.localStorage.removeItem(key);
        } catch (e) {
            return null;
        }
        return null;
    }

    function pad(n) {
        return (n < 10 ? '0' : '') + n;
    }

    function realToday() {
        var d = new Date();
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function today() {
        return storage('get', DEMO_KEY) || realToday();
    }

    function findDay(iso) {
        for (var i = 0; i < DATA.length; i++) {
            for (var j = 0; j < DATA[i].days.length; j++) {
                if (DATA[i].days[j].date === iso) {
                    return {calendar: DATA[i], day: DATA[i].days[j]};
                }
            }
        }
        return null;
    }

    function formatDate(iso) {
        var parts = iso.split('-');
        var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
        var s = d.toLocaleDateString('sv-SE', {weekday: 'long', day: 'numeric', month: 'long'});
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function paragraphs(parent, list, className) {
        list.forEach(function (t) {
            parent.appendChild(el('p', className, t));
        });
    }

    var root = null;
    var lastFocus = null;
    var watchers = [];

    // Ghost Portals medlemsknapp sitter också nere till höger. Lägg fliken ovanför den.
    var PORTAL_BUTTON = '.gh-portal-triggerbtn-iframe';
    var GAP = 12;

    function positionTab() {
        var tab = root && root.querySelector('.spt-kal-tab');
        if (!tab) return;
        tab.style.bottom = '';
        var btn = document.querySelector(PORTAL_BUTTON);
        if (!btn) return;
        var b = btn.getBoundingClientRect();
        var t = tab.getBoundingClientRect();
        var visible = b.width > 0 && b.height > 0 && getComputedStyle(btn).visibility !== 'hidden';
        var overlapsX = b.left < t.right && b.right > t.left;
        if (visible && overlapsX && b.top < t.bottom) {
            tab.style.bottom = (window.innerHeight - b.top + GAP) + 'px';
        }
    }

    function watchPortal() {
        var scheduled = false;
        function schedule() {
            if (scheduled) return;
            scheduled = true;
            window.requestAnimationFrame(function () {
                scheduled = false;
                positionTab();
            });
        }
        var observed = null;
        var ro = window.ResizeObserver ? new ResizeObserver(schedule) : null;
        var mo = new MutationObserver(function (mutations) {
            var outside = mutations.some(function (m) {
                return !(root && root.contains(m.target));
            });
            if (!outside) return;
            var btn = document.querySelector(PORTAL_BUTTON);
            if (btn !== observed) {
                if (ro && observed) ro.unobserve(observed);
                if (ro && btn) ro.observe(btn);
                observed = btn;
            }
            schedule();
        });
        mo.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class']});
        window.addEventListener('resize', schedule);
        watchers.push(function () {
            mo.disconnect();
            if (ro) ro.disconnect();
            window.removeEventListener('resize', schedule);
        });
        schedule();
    }

    function remove() {
        if (root) {
            root.remove();
            root = null;
        }
        watchers.forEach(function (stop) { stop(); });
        watchers = [];
        document.removeEventListener('keydown', onKey);
        document.documentElement.classList.remove('spt-kal-locked');
    }

    function onKey(e) {
        if (e.key === 'Escape') closeModal();
    }

    function openModal() {
        var modal = root && root.querySelector('.spt-kal-modal');
        if (!modal) return;
        lastFocus = document.activeElement;
        modal.hidden = false;
        document.documentElement.classList.add('spt-kal-locked');
        modal.querySelector('.spt-kal-close').focus();
    }

    function closeModal() {
        var modal = root && root.querySelector('.spt-kal-modal');
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove('spt-kal-locked');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function render() {
        remove();

        var iso = today();
        var hit = findDay(iso);
        if (!hit) return;
        if (storage('get', HIDDEN_KEY) === iso) return;

        var cal = hit.calendar;
        var day = hit.day;

        root = el('div', 'spt-kal');
        root.setAttribute('data-kalender', cal.id);

        // Fliken
        var tab = el('div', 'spt-kal-tab');
        var open = el('button', 'spt-kal-open');
        open.type = 'button';
        open.setAttribute('aria-haspopup', 'dialog');
        open.appendChild(el('span', 'spt-kal-tab-kicker', cal.short));
        open.appendChild(el('span', 'spt-kal-tab-date', formatDate(iso)));
        open.appendChild(el('span', 'spt-kal-tab-cta', 'Dagens budskap →'));
        open.addEventListener('click', openModal);

        var hide = el('button', 'spt-kal-hide', '×');
        hide.type = 'button';
        hide.setAttribute('aria-label', 'Dölj för i dag');
        hide.title = 'Dölj för i dag';
        hide.addEventListener('click', function () {
            storage('set', HIDDEN_KEY, iso);
            remove();
        });

        tab.appendChild(open);
        tab.appendChild(hide);
        root.appendChild(tab);

        // Dialogen
        var modal = el('div', 'spt-kal-modal');
        modal.hidden = true;
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });

        var card = el('div', 'spt-kal-card');
        card.setAttribute('role', 'dialog');
        card.setAttribute('aria-modal', 'true');
        card.setAttribute('aria-labelledby', 'spt-kal-heading');

        var close = el('button', 'spt-kal-close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', 'Stäng');
        close.addEventListener('click', closeModal);
        card.appendChild(close);

        card.appendChild(el('p', 'spt-kal-kicker', cal.title));
        var heading = el('h2', 'spt-kal-heading', formatDate(iso));
        heading.id = 'spt-kal-heading';
        card.appendChild(heading);
        if (day.name) card.appendChild(el('p', 'spt-kal-name', day.name));

        var body = el('div', 'spt-kal-body');
        paragraphs(body, day.text);
        card.appendChild(body);

        if (day.angelus && ANGELUS) {
            var prayer = el('div', 'spt-kal-prayer');
            prayer.appendChild(el('h3', null, ANGELUS.title));
            paragraphs(prayer, ANGELUS.text);
            card.appendChild(prayer);
        }

        if (cal.intro && cal.intro.length) {
            var about = el('details', 'spt-kal-about');
            about.appendChild(el('summary', null, 'Om ' + cal.short.toLowerCase()));
            paragraphs(about, cal.intro);
            if (cal.author) about.appendChild(el('p', 'spt-kal-author', 'Sammanställd av ' + cal.author + '.'));
            card.appendChild(about);
        }

        if (cal.pdfUrl) {
            var download = el('a', 'spt-kal-download', 'Ladda ner hela ' + cal.short.toLowerCase() + ' (PDF)');
            download.href = cal.pdfUrl;
            card.appendChild(download);
        }

        modal.appendChild(card);
        root.appendChild(modal);
        document.body.appendChild(root);
        document.addEventListener('keydown', onKey);
        watchPortal();
    }

    window.sptKalender = {
        demo: function (iso) {
            if (iso === undefined || iso === null || iso === false) {
                storage('remove', DEMO_KEY);
                console.info('[kalender] Demoläge av. Dagens datum: ' + realToday());
            } else {
                if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
                    console.warn('[kalender] Ange datum som ÅÅÅÅ-MM-DD, t.ex. sptKalender.demo(\'2026-12-01\')');
                    return;
                }
                storage('set', DEMO_KEY, iso);
                console.info('[kalender] Demoläge: ' + iso + (findDay(iso) ? '' : ' (inget budskap detta datum)'));
            }
            storage('remove', HIDDEN_KEY);
            render();
        },
        dagar: function () {
            var list = [];
            DATA.forEach(function (c) {
                c.days.forEach(function (d) {
                    list.push(d.date + '  ' + c.short + (d.name ? ' – ' + d.name : ''));
                });
            });
            console.info(list.join('\n'));
            return list.length + ' dagar';
        },
        oppna: openModal
    };

    if (storage('get', DEMO_KEY)) {
        console.info('[kalender] Demoläge aktivt: ' + storage('get', DEMO_KEY) + '. Stäng av med sptKalender.demo()');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
})();
