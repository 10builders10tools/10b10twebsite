/* Christmas theme (temporary). Turns on html.xmas, which christmas.css styles, and adds the falling
   pixel snow, the string of lights, the Santa hat on the logo, and swaps the splash line for its
   Christmas version.

   It switches itself off after XMAS_END, so it can't be forgotten into February. To remove it early,
   delete the christmas.css and christmas.js lines from index.html. Nothing else depends on it. */
(function () {
    'use strict';

    const XMAS_END = new Date(2027, 0, 2); // local midnight, January 2 2027
    if (Date.now() >= XMAS_END.getTime()) return;

    const root = document.documentElement;
    root.classList.add('xmas');

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;


    function ready(fn) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
        else fn();
    }

    // ---------- falling pixel snow that piles up on the buttons and the hotbar ----------
    // Flakes land on the buttons and boxes (and the hotbar) they fall onto and stay there, so the snow on top
    // starts as a few specks and builds into a lumpy layer over a few minutes. Each flake picks how many
    // buttons it falls past (in front of them) before it lands, so every row of buttons gets its share
    // instead of the top one catching it all. Each surface keeps a row of 3 px columns; a landing flake
    // makes a small mound, and a column much taller than its neighbour slides a pixel over, so the
    // snow spreads into lumps instead of spikes.
    const COL = 3;           // column width, px
    const LAYERS = 5;        // a flake falls past 0 to LAYERS-1 buttons before landing on the next
    const MAX_BUTTON = 9;    // most snow a button holds, px
    const MAX_HOTBAR = 8;

    function startSnow() {
        if (reduceMotion) {
            root.classList.add('xmas-still'); // no falling snow, so show the finished snow layer instead
            return;
        }
        const canvas = document.createElement('canvas');
        canvas.className = 'xmas-snow';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let flakes = [];
        let w = 0, h = 0, dpr = 1;

        // surfaces snow can land on, and the snow on each
        const piles = new WeakMap();
        let targets = [];
        // every box-like thing on the site: buttons, panels, server entries, news posts, the dupes
        // inventory, stat boxes, gallery pictures, leaderboard rows, the IP bar
        const SURFACES = '.mc-btn, .mc-panel, .server-entry, .inv-slots, .inv-details, .toast, .stat, '
            + '.gallery-item, .board-row, .ip-bar';
        function findTargets() {
            // only what is on screen now (other screens are hidden), so the list stays short
            const list = Array.from(document.querySelectorAll(SURFACES))
                .filter(el => el.getClientRects().length > 0)
                .map(el => ({ el: el, max: MAX_BUTTON, always: false }));
            const hotbar = document.querySelector('.hotbar');
            if (hotbar) list.push({ el: hotbar, max: MAX_HOTBAR, always: true });
            targets = list;
            readGraph();
        }

        function pileFor(el, width) {
            const cols = Math.max(1, Math.ceil(width / COL));
            let p = piles.get(el);
            if (!p) {
                p = new Array(cols).fill(0);
                piles.set(el, p);
            } else if (p.length !== cols) {
                // the surface changed width (window resized): stretch the snow to fit
                const old = p.slice();
                p.length = cols;
                for (let i = 0; i < cols; i++) p[i] = old[Math.min(old.length - 1, Math.floor(i * old.length / cols))] || 0;
            }
            return p;
        }

        // The player graph's line: snow settles on the line itself. Its height under each column is
        // read from the line's points (re-read when the graph redraws, about once a minute), and the
        // snow it holds survives those redraws. Steep stretches hold only a dusting, like real slopes.
        const graph = { plot: null, d: '', lineY: [], cap: [], pile: [] };
        function readGraph() {
            const plot = document.getElementById('player-graph');
            const paths = plot ? plot.querySelectorAll('path.graph-line') : [];
            if (!plot || paths.length === 0 || plot.getClientRects().length === 0) {
                graph.plot = null;
                return;
            }
            graph.plot = plot;
            const d = Array.from(paths).map(p => p.getAttribute('d')).join('|');
            const width = plot.clientWidth;
            const cols = Math.max(1, Math.ceil(width / COL));
            if (d === graph.d && graph.lineY.length === cols) return;
            graph.d = d;
            // every stretch of line, as lists of [x, y] in the graph's own pixels
            const strokes = Array.from(paths).map(p => Array.from((p.getAttribute('d') || '')
                .matchAll(/[ML]\s*(-?[\d.]+)[ ,](-?[\d.]+)/g), m => [parseFloat(m[1]), parseFloat(m[2])]));
            const lineY = new Array(cols).fill(null);
            for (const pts of strokes) {
                for (let i = 1; i < pts.length; i++) {
                    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
                    const from = Math.max(0, Math.ceil((Math.min(x0, x1) - COL / 2) / COL));
                    const to = Math.min(cols - 1, Math.floor((Math.max(x0, x1) - COL / 2) / COL));
                    for (let c = from; c <= to; c++) {
                        const cx = c * COL + COL / 2;
                        const t = x1 === x0 ? 0 : (cx - x0) / (x1 - x0);
                        const yy = y0 + (y1 - y0) * t;
                        lineY[c] = lineY[c] === null ? yy : Math.min(lineY[c], yy);
                    }
                }
            }
            const cap = lineY.map((yy, c) => {
                if (yy === null) return 0;
                const a = lineY[Math.max(0, c - 1)], b = lineY[Math.min(cols - 1, c + 1)];
                const slope = (a === null || b === null) ? 9 : Math.abs(b - a) / (2 * COL);
                return slope > 1.5 ? 1 : slope > 0.8 ? 2 : slope > 0.4 ? 4 : 6;
            });
            const old = graph.pile;
            graph.pile = new Array(cols).fill(0).map((_, c) => Math.min(cap[c], old[Math.floor(c * old.length / cols)] || 0));
            graph.lineY = lineY;
            graph.cap = cap;
        }

        function depositGraph(c) {
            for (const d of [0, 0, -1, 1, -2, 2]) {
                const i = c + d;
                if (i >= 0 && i < graph.pile.length && graph.pile[i] < graph.cap[i]) graph.pile[i]++;
            }
        }

        function deposit(pile, c, amount, max) {
            for (let k = 0; k < amount; k++) {
                let i = c;
                // a full or towering column passes the flake to its lower neighbour
                for (let tries = 0; tries < 6; tries++) {
                    const left = i > 0 ? pile[i - 1] : Infinity;
                    const right = i < pile.length - 1 ? pile[i + 1] : Infinity;
                    if (pile[i] < max && pile[i] <= Math.min(left, right) + 1) break;
                    const next = left < right ? i - 1 : (right < left ? i + 1 : (Math.random() < 0.5 ? i - 1 : i + 1));
                    if (next < 0 || next >= pile.length || pile[next] >= max) break;
                    i = next;
                }
                if (pile[i] < max) pile[i]++;
            }
        }

        function makeFlake(anywhere) {
            const size = 2 + Math.floor(Math.random() * 3); // 2 to 4 px squares, like Minecraft particles
            return {
                x: Math.random() * w,
                y: anywhere ? Math.random() * h : -size,
                size: size,
                speed: 0.35 + Math.random() * 0.9 + size * 0.12,
                sway: Math.random() * Math.PI * 2,
                swaySpeed: 0.004 + Math.random() * 0.01,
                alpha: 0.45 + Math.random() * 0.5,
                skip: Math.floor(Math.random() * LAYERS)
            };
        }

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const want = Math.min(160, Math.round((w * h) / 9000));
            while (flakes.length < want) flakes.push(makeFlake(true));
            flakes.length = want;
        }

        let last = performance.now();
        let running = true;
        function frame(now) {
            if (!running) return;
            const step = Math.min(3, (now - last) / 16.7); // frames of 60 fps that passed, capped after a stall
            last = now;

            // where each surface is right now (they move with scrolling and screen changes)
            const live = [];
            for (const t of targets) {
                const r = t.el.getBoundingClientRect();
                if (r.width === 0 || r.bottom < 0 || r.top > h + 20) continue;
                live.push({ t: t, left: r.left, right: r.right, top: r.top, pile: pileFor(t.el, r.width) });
            }

            let graphRect = null;
            if (graph.plot) {
                const r = graph.plot.getBoundingClientRect();
                if (r.width > 0 && r.bottom > 0 && r.top < h) graphRect = r;
            }

            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#ffffff';
            for (const f of flakes) {
                const before = f.y + f.size;
                f.sway += f.swaySpeed * step;
                f.y += f.speed * step;
                f.x += Math.sin(f.sway) * 0.35 * step;
                const after = f.y + f.size;
                const mid = f.x + f.size / 2;
                let landed = false;
                for (const s of live) {
                    if (mid < s.left || mid >= s.right) continue;
                    const c = Math.min(s.pile.length - 1, Math.floor((mid - s.left) / COL));
                    const surface = s.top - s.pile[c];
                    if (before < surface && after >= surface) { // crossed the top of the snow this frame
                        if (f.skip > 0 && !s.t.always) {
                            f.skip--; // falls past this one, in front of it
                            continue;
                        }
                        // a small mound: two on its column, one on each of the two either side
                        deposit(s.pile, c, 2, s.t.max);
                        for (const d of [-2, -1, 1, 2]) {
                            if (c + d >= 0 && c + d < s.pile.length) deposit(s.pile, c + d, 1, s.t.max);
                        }
                        landed = true;
                        break;
                    }
                }
                if (!landed && graphRect) {
                    const c = Math.floor((mid - graphRect.left) / COL);
                    const ly = c >= 0 && c < graph.lineY.length ? graph.lineY[c] : null;
                    if (ly !== null) {
                        const surface = graphRect.top + ly - 1 - graph.pile[c];
                        if (before < surface && after >= surface) {
                            if (f.skip > 0) {
                                f.skip--;
                            } else {
                                depositGraph(c);
                                landed = true;
                            }
                        }
                    }
                }
                if (landed || f.y > h + 4) {
                    Object.assign(f, makeFlake(false));
                    continue;
                }
                if (f.x < -4) f.x = w + 2;
                else if (f.x > w + 4) f.x = -2;
                ctx.globalAlpha = f.alpha;
                ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
            }

            // the snow that has collected
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#f8fafc';
            for (const s of live) {
                const top = Math.round(s.top);
                const left = Math.round(s.left);
                for (let c = 0; c < s.pile.length; c++) {
                    const ph = s.pile[c];
                    if (ph <= 0) continue;
                    const x = left + c * COL;
                    const wcol = Math.min(COL, Math.round(s.right) - x);
                    if (wcol > 0) ctx.fillRect(x, top - ph, wcol, ph);
                }
            }
            if (graphRect) {
                const left = Math.round(graphRect.left), top = graphRect.top;
                for (let c = 0; c < graph.pile.length; c++) {
                    const ph = graph.pile[c], ly = graph.lineY[c];
                    if (ph <= 0 || ly === null) continue;
                    ctx.fillRect(left + c * COL, Math.round(top + ly - 1 - ph), COL, ph);
                }
            }
            requestAnimationFrame(frame);
        }

        // Stop drawing while the tab is hidden, so it costs nothing in the background.
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                running = false;
            } else if (!running) {
                running = true;
                last = performance.now();
                requestAnimationFrame(frame);
            }
        });
        window.addEventListener('resize', resize);
        resize();
        findTargets();
        setInterval(findTargets, 1000); // follow screen changes and boxes that appear later
        document.addEventListener('click', () => setTimeout(findTargets, 50)); // a click usually switches screens
        requestAnimationFrame(frame);
    }

    // ---------- string of lights along the top ----------
    function addLights() {
        const strip = document.createElement('div');
        strip.className = 'xmas-lights';
        strip.setAttribute('aria-hidden', 'true');
        const colours = ['red', 'green', 'gold', 'blue'];
        const count = Math.ceil(Math.max(window.screen.width, window.innerWidth) / 38) + 1;
        for (let i = 0; i < count; i++) {
            const bulb = document.createElement('span');
            bulb.className = 'xmas-bulb ' + colours[i % colours.length];
            bulb.style.animationDelay = (-(i * 0.37) % 1.6).toFixed(2) + 's';
            strip.appendChild(bulb);
        }
        document.body.appendChild(strip);
    }

    // ---------- Santa hat on the logo ----------
    function addHat() {
        const logo = document.querySelector('.title-logo');
        const first = logo && logo.querySelector('span');
        if (!first) return;
        first.classList.add('xmas-hat-host');
        const hat = document.createElement('span');
        hat.className = 'xmas-hat';
        hat.setAttribute('aria-hidden', 'true');
        first.appendChild(hat);
    }

    // ---------- the site's own splash line, Christmas version ----------
    // The site picks one of its own lines (Script.js). If there's a Christmas version of it below, that
    // shows instead, in the line's usual colour; any other line shows exactly as it is. The originals are
    // untouched and come back by themselves when the theme ends.
    const XMAS_VERSIONS = new Map([
        ['a rubber room with a singular rat', 'a rubber room with a singular rat in a santa hat'],
        ['Im so lonely', 'Im so lonely this christmas'],
        ['what did someone steal your sweet roll?', 'what, did someone steal your christmas cookies?'],
        ['what rhymes with hug me?', 'what rhymes with hug me under the mistletoe?'],
        ['hen tie or smth', 'turkey tie or smth'],
        ['ShitBob?', 'ShitBob SantaPants?'],
        ['Crazy?', 'Crazy? I was crazy once. They locked me in a gingerbread house.'],
        ['What are you crying?', 'What are you crying? Santa skipped your base?'],
        ['You already know what time it is', 'You already know what time it is. Christmas time.'],
        ['Eat shit asshole, fall of your horse', 'Eat shit asshole, fall off your sleigh'],
        ['Like an abuisive relationship', 'Like an abusive relationship, but with presents'],
        ['An Aternos server', 'An Aternos server, now with snow'],
        ['A 2b2t Clone', 'A 2b2t Clone, gift wrapped'],
        ['JOIN. BUILD. SUFFER. LEAVE', 'JOIN. BUILD. SUFFER. OPEN PRESENTS. LEAVE'],
        ['Just like 2b2t. But mentally ill', 'Just like 2b2t. But on the naughty list'],
        ['2b2t is dead. 10b10t killed it and fucked the corpse.', '2b2t is dead. 10b10t killed it and stuffed it in a stocking.'],
        ['Your base will burn. Your logs will be read. Smile for the audit.', 'Your base will burn. Your logs will be read. Santa is watching.'],
        ['Abandon hope, ye who play here.', 'Abandon hope, ye who play here. Merry Christmas.'],
        ['blackcatsneaky56 is the owner', 'blackcatsneaky56 is santa'],
        ['An SMP server', 'A Christmas SMP server'],
        ['swiftesz is the best player (hes not a swifte)', 'swiftesz is on the nice list (hes not a swifte)'],
        ['X: -67676 Z: 67676', "Santa's workshop: X: -67676 Z: 67676"],
        ['as_s loves you ❤️', 'as_s got you a present ❤️'],
        ['An LGBT smp', 'An LGBT christmas smp'],
        ['Fernando exists in a pocket dimension', 'Fernando spends christmas in a pocket dimension'],
        ['TOAST, HELP! LAZ IS STUCK ON THE ROOF AGAIN!', 'TOAST, HELP! LAZ IS STUCK IN THE CHIMNEY AGAIN!'],
        ['Severe miscount', 'Severe miscount of presents'],
        ['cell wall simplicity player versus player', 'cell wall simplicity snowball versus snowball'],
        ['youtube watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1', 'youtube watch?v=dQw4w9WgXcQ (christmas edition)'],
        ['Bart more like Fart', 'Bart more like Fart the red-nosed reindeer'],
        ['wheres the original highway crew', 'wheres the original highway crew? home for christmas'],
        ['grief this, bitch!', 'grief this, bitch! (merry christmas)'],
        ['let me get uhhhhhhhhhh', 'let me get uhhhhhhhhhh a christmas tree'],
        ['soek eats sand', 'soek eats snow'],
        ['i have no idea bruh', 'i have no idea what to get you for christmas bruh'],
        ['like 2b2t but just a bit more soft spoken', 'like 2b2t but just a bit more festive'],
        ['slow children at play', 'slow elves at play'],
        ['808 mafia', '808 mafia on the naughty list'],
        ['The F students are invetors', 'The F students are elves now'],
        ['?kit', '?kit (it\'s a present)'],
        ['nonprofit weed factory', 'nonprofit weed factory, now with candy canes'],
        ['all donations go towards toasted avacodos addiction to marijauana', 'all donations go towards toasted avacodos christmas weed'],
        ['dont feed the griefers', 'dont feed the griefers, they get coal'],
        ['Repetition is the father of learning.', 'Repetition is the father of learning. So is Christmas, every year.'],
        ['Is Fit innocent?', 'Is Fit on the nice list?'],
        ['Stay.', 'Stay for christmas.'],
        ['Try the cactus dupe.', 'Try the cactus dupe. Its a christmas tree.'],
        ['Dont turn left', 'Dont turn left, Rudolph']
    ]);

    function christmasifySplash() {
        const el = document.querySelector('.hero-subtitle');
        if (!el) return;
        const spans = el.querySelectorAll(':scope > span');
        if (spans.length < 3) return;
        const first = spans[0], last = spans[spans.length - 1];
        const middle = Array.from(spans).slice(1, -1).map(sp => sp.textContent.trim()).join(' ');
        const text = XMAS_VERSIONS.get(middle) || middle;

        if (text === middle) return; // no Christmas version: leave the site's line exactly as it is
        const line = document.createElement('span');
        line.style.color = spans[1].style.color; // the line's usual colour (gold for almost all of them)
        line.textContent = text;
        el.textContent = '';
        el.append(first, ' ', line, document.createElement('br'), ' ', last);
    }

    ready(function () {
        addLights();
        addHat();
        startSnow();
        // Loaded right after Script.js, so this runs after the site has picked its own random splash.
        christmasifySplash();
    });
})();
