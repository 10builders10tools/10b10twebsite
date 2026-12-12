/* Christmas theme (temporary). Turns on html.xmas, which christmas.css styles, and adds the falling
   pixel snow, the string of lights, the Santa hat on the logo, and turns the splash line red and green.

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

    // ---------- falling pixel snow ----------
    function startSnow() {
        if (reduceMotion) return;
        const canvas = document.createElement('canvas');
        canvas.className = 'xmas-snow';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let flakes = [];
        let w = 0, h = 0, dpr = 1;

        function makeFlake(anywhere) {
            const size = 2 + Math.floor(Math.random() * 3); // 2 to 4 px squares, like Minecraft particles
            return {
                x: Math.random() * w,
                y: anywhere ? Math.random() * h : -size,
                size: size,
                speed: 0.35 + Math.random() * 0.9 + size * 0.12,
                sway: Math.random() * Math.PI * 2,
                swaySpeed: 0.004 + Math.random() * 0.01,
                alpha: 0.45 + Math.random() * 0.5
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
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#ffffff';
            for (const f of flakes) {
                f.sway += f.swaySpeed * step;
                f.y += f.speed * step;
                f.x += Math.sin(f.sway) * 0.35 * step;
                if (f.y > h + 4) Object.assign(f, makeFlake(false));
                if (f.x < -4) f.x = w + 2;
                else if (f.x > w + 4) f.x = -2;
                ctx.globalAlpha = f.alpha;
                ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
            }
            ctx.globalAlpha = 1;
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

    // ---------- the site's own splash line, Christmas version, in candy-cane colours ----------
    // The site picks one of its own lines (Script.js). If there's a Christmas version of it below, that
    // shows instead; any other line shows as it is. Either way its letters turn red and green. The
    // originals are untouched and come back by themselves when the theme ends.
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

        const line = document.createElement('span');
        let n = 0;
        for (const ch of text) {
            if (ch.trim() === '') {
                line.append(ch);
                continue;
            }
            const letter = document.createElement('span');
            letter.className = n++ % 2 === 0 ? 'xmas-red' : 'xmas-green';
            letter.textContent = ch;
            line.appendChild(letter);
        }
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
