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

    // ---------- the site's own splash line, in candy-cane colours ----------
    // Keeps whatever line the site picked; only its letters turn red and green, one after another.
    function christmasifySplash() {
        const el = document.querySelector('.hero-subtitle');
        const line = el && el.querySelectorAll(':scope > span')[1];
        if (!line) return;
        const text = line.textContent;
        line.textContent = '';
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
    }

    ready(function () {
        addLights();
        addHat();
        startSnow();
        // Loaded right after Script.js, so this runs after the site has picked its own random splash.
        christmasifySplash();
    });
})();
