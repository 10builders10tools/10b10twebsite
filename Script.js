function copyIP(event) {
    const btn = (event && event.currentTarget) || document.querySelector('.copy-btn');

    const flash = (msg) => {
        if (!btn) return;
        const original = btn.dataset.label || btn.textContent;
        btn.dataset.label = original;
        btn.textContent = msg;
        setTimeout(() => { btn.textContent = btn.dataset.label; }, 2000);
    };

    // navigator.clipboard is undefined outside a secure context (e.g. file://)
    if (!navigator.clipboard) {
        flash('Copy failed');
        return;
    }

    navigator.clipboard.writeText('10b10t.com')
        .then(() => flash('Copied!'))
        .catch(() => flash('Copy failed'));
}

const serverMOTDs = [
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">a rubber room with a singular rat</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Im so lonely</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">what did someone steal your sweet roll?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">what rhymes with hug me?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">hen tie or smth</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">ShitBob?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Crazy?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">What are you crying?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">You already know what time it is</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Eat shit asshole, fall of your horse</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Like an abuisive relationship</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #fbbf24;">10B</span> <span style="color: #fbbf24;">An Aternos server</span><br> <span style="color: #60a5fa;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">furry nigga ass</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">What did Osama do wrong?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">A 2b2t Clone</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">FAGGOT!</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">/kill yourself (wittawwawy)</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">JOIN. BUILD. SUFFER. LEAVE</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #16a1b5;">Just like 2b2t.</span> <span style="color: #ef4444;">But mentally ill</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #ef4444;">2b2t is dead.</span> <span style="color: #f1f5f9;">10b10t killed it and fucked the corpse.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #f1f5f9;">Your base will burn. Your logs will be read.</span> <span style="color: #ef4444;">Smile for the audit.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Abandon hope, ye who play here.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">blackcatsneaky56 is the owner</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">An SMP server</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">swiftesz is the best player (hes not a swifte)</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">X: -67676 Z: 67676</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">as_s loves you ❤️</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">An LGBT smp</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Fernando exists in a pocket dimension</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">how do i make donkeys fuck again? -BeetenMC</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">real men dont rape? oh shit must have been toast then.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #ef4444;">FORTNITE BALLS IM GAY I LIKE BOYS LIL MOSEY IS WHITE</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">TOAST, HELP! LAZ IS STUCK ON THE ROOF AGAIN!</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Severe miscount</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">cell wall simplicity player versus player</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">youtube watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Bart more like Fart</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">wheres the original highway crew</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Aiden is a tranny</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">grief this, bitch!</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">The Youngest Anarchy Server, EVER! - fitmc</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">let me get uhhhhhhhhhh</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">soek eats sand</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #ef4444;">i have no idea bruh</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">like 2b2t but just a bit more soft spoken</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">slow children at play</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">ali has a hot sister</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">808 mafia</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">The F students are invetors</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #ef4444;">No /tpa no /sethome just pure gay sex</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">?kit</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">nonprofit weed factory</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">all donations go towards toasted avacodos addiction to marijauana</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">dont feed the griefers</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #8b0000;">Repetition is the father of learning.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Is Fit innocent?</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Stay.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Ye - HH</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Ye - Cousins</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Try the cactus dupe.</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Do Not Fuck The Animals, Thank You!</span><br> <span style="color: #fbbf24;">10T</span>',
    '<span style="color: #60a5fa;">10B</span> <span style="color: #fbbf24;">Dont turn left</span><br> <span style="color: #fbbf24;">10T</span>'
];

function updateHeroMOTD() {
    const randomMOTD = serverMOTDs[Math.floor(Math.random() * serverMOTDs.length)];
    const subtitleEl = document.querySelector('.hero-subtitle');
    if (subtitleEl) {
        subtitleEl.innerHTML = randomMOTD;
    }
}

// The "not found" page picks a death message for the missing page
const DEATH_MESSAGES = [
    'This page fell out of the world',
    'This page was blown up by a creeper',
    'This page tried to swim in lava',
    'This page was slain by a broken link',
    'This page hit the ground too hard',
    'This page was griefed',
    'This page was killed by an end crystal',
    'This page drowned',
    'This page went off with a bang',
    'This page starved to death',
    'This page was pricked to death',
    'This page walked into the void'
];

function updateDeathMessage() {
    const el = document.getElementById('death-message');
    if (el) el.textContent = DEATH_MESSAGES[Math.floor(Math.random() * DEATH_MESSAGES.length)];
}

// Built-in images, then any uploaded from the admin page (listed in
// /uploads/gallery.json, which the admin service maintains on the VPS)
const builtInGallery = [
    'spawn_render.png',
    'portal.png',
    'spawn.png',
    'cave.png',
    'chamber.png',
    'theend.png'
];

let galleryImages = builtInGallery.map(name => ({
    src: `/images/${name}`,
    thumb: `/images/${name}`,
    alt: name.replace('.png', '').replace('_', ' '),
    caption: ''
}));

const UPLOAD_PATH = /^\/uploads\/gallery\/[0-9a-f]{24}(-t)?\.webp$/;

function renderGallery() {
    const container = document.getElementById('gallery-container');
    if (!container) return;
    container.textContent = '';

    galleryImages.forEach((img, index) => {
        // Still a real link, so ctrl/middle-click can open the file in a tab on purpose
        const item = document.createElement('a');
        item.href = img.src;
        item.className = 'gallery-item';
        item.addEventListener('click', e => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            openViewer(index, item);
        });

        const image = document.createElement('img');
        image.src = img.thumb;
        image.alt = img.alt;
        image.loading = 'lazy';

        item.appendChild(image);
        container.appendChild(item);
    });
}

async function loadUploadedImages() {
    try {
        const response = await fetch('/uploads/gallery.json', { cache: 'no-cache' });
        if (!response.ok) return;
        const data = await response.json();
        const uploaded = (Array.isArray(data.images) ? data.images : [])
            .filter(img => img && UPLOAD_PATH.test(img.url) && UPLOAD_PATH.test(img.thumb))
            .map(img => {
                const caption = typeof img.caption === 'string' ? img.caption.slice(0, 140) : '';
                return { src: img.url, thumb: img.thumb, alt: caption || 'Gallery image', caption };
            });
        if (!uploaded.length) return;
        galleryImages = galleryImages.concat(uploaded);
        renderGallery();
    } catch (e) {
        /* no uploads list (e.g. local preview): the built-in images are enough */
    }
}

// ---------- News posted from the admin page ----------
// /uploads/news.json is written by the admin service on the VPS. Its posts go
// above the ones built into the page. Plain text only.

const NEWS_ICONS = {
    server: '⚙', protection: '⛨', website: '▦', dupe: '⧉', change: '⧨', rules: '§', general: '✎'
};
const NEWS_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function newsDate(ymd) {
    // Built from the parts, so a visitor's time zone cannot move the day
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
    if (!m || Number(m[2]) < 1 || Number(m[2]) > 12) return null;
    return `${NEWS_MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`;
}

async function loadNews() {
    const list = document.querySelector('#news .toast-list');
    if (!list) return;
    try {
        const response = await fetch('/uploads/news.json', { cache: 'no-cache' });
        if (!response.ok) return;
        const data = await response.json();
        const posts = (Array.isArray(data.posts) ? data.posts : []).slice(0, 200);
        const fragment = document.createDocumentFragment();
        for (const post of posts) {
            const date = newsDate(post && post.date);
            const glyph = post && NEWS_ICONS[post.icon];
            if (!date || !glyph || typeof post.title !== 'string' || typeof post.body !== 'string') continue;

            const article = document.createElement('article');
            article.className = 'toast';
            const icon = document.createElement('span');
            icon.className = 'toast-icon';
            icon.textContent = glyph;
            const body = document.createElement('div');
            body.className = 'toast-body';
            const title = document.createElement('h3');
            title.textContent = post.title.slice(0, 100);
            const text = document.createElement('p');
            text.className = 'toast-text';
            text.textContent = post.body.slice(0, 2000);
            body.append(title, text);
            const when = document.createElement('span');
            when.className = 'toast-date';
            when.textContent = date;
            article.append(icon, body, when);
            fragment.appendChild(article);
        }
        list.prepend(fragment);
    } catch (e) {
        /* no news file (e.g. local preview): the built-in posts are enough */
    }
}

function initGallery() {
    if (!document.getElementById('gallery-container')) return;
    renderGallery();
    loadUploadedImages();
}

// ---------- Image viewer ----------

let viewer = null;
let viewerIndex = 0;
let viewerReturnFocus = null;

function buildViewer() {
    const el = document.createElement('div');
    el.className = 'viewer';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Image viewer');
    el.hidden = true;
    el.innerHTML = `
        <div class="viewer-frame">
            <img class="viewer-img" alt="">
            <p class="viewer-caption" hidden></p>
            <div class="viewer-bar">
                <button type="button" class="viewer-btn viewer-prev" aria-label="Previous image">&#9664;</button>
                <span class="viewer-count"></span>
                <button type="button" class="viewer-btn viewer-next" aria-label="Next image">&#9654;</button>
                <button type="button" class="viewer-btn viewer-close" aria-label="Close">&#10005;</button>
            </div>
        </div>`;
    document.body.appendChild(el);

    el.querySelector('.viewer-prev').addEventListener('click', () => stepViewer(-1));
    el.querySelector('.viewer-next').addEventListener('click', () => stepViewer(1));
    el.querySelector('.viewer-close').addEventListener('click', closeViewer);
    // Tapping the dark backdrop (not the picture or the buttons) closes it
    el.addEventListener('click', e => { if (e.target === el) closeViewer(); });

    // Swipe left/right on touch screens
    let startX = null, startY = 0;
    el.addEventListener('touchstart', e => {
        if (e.touches.length !== 1) { startX = null; return; }
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', e => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        startX = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) stepViewer(dx < 0 ? 1 : -1);
    });

    document.addEventListener('keydown', e => {
        if (!viewer || viewer.hidden) return;
        if (e.key === 'Escape') closeViewer();
        else if (e.key === 'ArrowLeft') stepViewer(-1);
        else if (e.key === 'ArrowRight') stepViewer(1);
        else if (e.key === 'Tab') {
            // keep keyboard focus inside the viewer while it is open
            const buttons = [...viewer.querySelectorAll('button')];
            const i = buttons.indexOf(document.activeElement);
            const next = e.shiftKey ? (i <= 0 ? buttons.length - 1 : i - 1) : (i + 1) % buttons.length;
            buttons[next].focus();
            e.preventDefault();
        }
    });

    return el;
}

function showViewerImage() {
    const entry = galleryImages[viewerIndex];
    const img = viewer.querySelector('.viewer-img');
    img.src = entry.src;
    img.alt = entry.alt;
    const caption = viewer.querySelector('.viewer-caption');
    caption.textContent = entry.caption;
    caption.hidden = !entry.caption;
    viewer.querySelector('.viewer-count').textContent = `${viewerIndex + 1} / ${galleryImages.length}`;
}

function openViewer(index, returnFocus) {
    if (!viewer) viewer = buildViewer();
    viewerIndex = index;
    viewerReturnFocus = returnFocus || null;
    showViewerImage();
    viewer.hidden = false;
    document.body.classList.add('viewer-open');
    viewer.querySelector('.viewer-close').focus();
}

function stepViewer(delta) {
    viewerIndex = (viewerIndex + delta + galleryImages.length) % galleryImages.length;
    showViewerImage();
}

function closeViewer() {
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    document.body.classList.remove('viewer-open');
    if (viewerReturnFocus) viewerReturnFocus.focus();
}

function setStatusDot(state) {
    const dot = document.getElementById('status-dot');
    if (dot) dot.className = `dot ${state}`;

    const bars = document.getElementById('ping-bars');
    if (bars) bars.className = `ping-bars ${state}`;
}

// Accounts left out of the public player list and online count
const HIDDEN_PLAYERS = ['toastedavacado'];

function isHiddenPlayer(name) {
    return HIDDEN_PLAYERS.includes(String(name || '').toLowerCase());
}

function visiblePlayerCount(data) {
    const hidden = Array.isArray(data.players_list)
        ? data.players_list.filter(p => p && isHiddenPlayer(p.name)).length
        : 0;
    return Math.max(0, (data.players_online || 0) - hidden);
}

async function updateServerStatus() {
    const API = 'https://api.10b10t.com';

    // terms.html / privacy.html share this script but have no status readout
    const statusEl = document.getElementById('server-status');
    if (!statusEl) return;

    try {
        const response = await fetch(`${API}/api/stats`);
        const data = await response.json();

        const playerCountEl = document.getElementById('player-count');
        const tpsEl = document.getElementById('server-tps');

        // The API answered: show or clear the outage notice. A failed request
        // (below) leaves it alone, so a network hiccup never looks like an outage.
        const outage = document.getElementById('outage');
        if (outage) outage.hidden = data.online !== false;

        if (data.online) {
            statusEl.textContent = 'Online';
            statusEl.className = 'status-value online';
            setStatusDot('online');

            if (playerCountEl) {
                playerCountEl.textContent = `${visiblePlayerCount(data)} / ${data.players_max}`;
            }

            recordSample(visiblePlayerCount(data));

            if (tpsEl) {
                const tps = data.tps.toFixed(1);
                tpsEl.textContent = `${tps} TPS`;
                
                if (data.tps >= 19.5) {
                    tpsEl.style.color = '#00ff00';
                } else if (data.tps >= 18) {
                    tpsEl.style.color = '#ffaa00';
                } else {
                    tpsEl.style.color = '#ff0000';
                }
            }
            
            const stats = document.querySelectorAll('.stat');
            stats.forEach(stat => {
                const label = stat.querySelector('.stat-label');
                if (label && label.textContent === 'World Size') {
                    const valueEl = stat.querySelector('.stat-value');
                    if (valueEl && data.world_size_gb) {
                        valueEl.textContent = `${data.world_size_gb.toFixed(1)}GB`;
                    }
                }
                if (label && label.textContent === 'Unique Players') {
                    const valueEl = stat.querySelector('.stat-value');
                    if (valueEl && data.players_total) {
                        valueEl.textContent = `${data.players_total.toLocaleString()}+`;
                    }
                }
                if (label && label.textContent === 'Uptime') {
                    const valueEl = stat.querySelector('.stat-value');
                    if (valueEl && data.total_uptime_days) {
                        valueEl.textContent = `${data.total_uptime_days} days`;
                    }
                }
            });
            
        } else {
            statusEl.textContent = 'Offline';
            statusEl.className = 'status-value offline';
            setStatusDot('offline');
            if (playerCountEl) playerCountEl.textContent = '0 / 0';
            if (tpsEl) tpsEl.textContent = '-';
            recordSample(0);
        }

        await updatePlayerList(API);

    } catch (error) {
        console.error('Failed to fetch server status:', error);
        const statusEl = document.getElementById('server-status');
        if (statusEl) {
            statusEl.textContent = 'Error';
            statusEl.className = 'status-value offline';
        }
        setStatusDot('offline');
    }
}

// ---------- Player graph ----------
// History comes from the API's /api/history when it is available. If it is
// not (older API, or a failed request), history is built up in the visitor's
// browser from the regular status polls instead. Either way it covers 24 hours
// and new samples from the status poll are added live.
// A sample is { t, n }: time and visible player count.

const GRAPH_API = 'https://api.10b10t.com';
const GRAPH_KEY = '10b10t-player-history';
const GRAPH_WINDOW = 24 * 60 * 60 * 1000;
const GRAPH_GAP = 5 * 60 * 1000;      // longer than this between samples = no data in between
const GRAPH_MIN_SPAN = 10 * 60 * 1000;
const SVG_NS = 'http://www.w3.org/2000/svg';

const GRAPHS = [
    {
        plotId: 'player-graph',
        prefix: 'graph',
        name: 'Online players',
        value: s => s.n,
        format: v => String(Math.round(v)),
        tip: v => `${v} ${v === 1 ? 'player' : 'players'}`
    }
];

function validSample(s) {
    return s && Number.isFinite(s.t) && Number.isFinite(s.n);
}

function loadLocalHistory() {
    try {
        const raw = JSON.parse(localStorage.getItem(GRAPH_KEY) || '[]');
        const cutoff = Date.now() - GRAPH_WINDOW;
        return Array.isArray(raw) ? raw.filter(s => validSample(s) && s.t >= cutoff) : [];
    } catch (e) {
        return [];
    }
}

// Set once /api/history answers; null means the browser-recorded fallback is in use
let serverHistory = null;

function currentHistory() {
    return serverHistory || loadLocalHistory();
}

async function loadServerHistory() {
    try {
        const response = await fetch(`${GRAPH_API}/api/history?range=24h`);
        if (!response.ok) return;
        const data = await response.json();
        if (!data || !Array.isArray(data.points)) return;

        const cutoff = Date.now() - GRAPH_WINDOW;
        const points = data.points
            .filter(p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]) && p[0] >= cutoff)
            .map(p => ({ t: p[0], n: p[1] }))
            .sort((a, b) => a.t - b.t);

        // Keep any live samples that arrived while the request was in flight
        const newest = points.length ? points[points.length - 1].t : 0;
        const pending = serverHistory ? serverHistory.filter(s => s.t > newest) : [];
        serverHistory = points.concat(pending);

        GRAPHS.forEach(cfg => {
            const plot = document.getElementById(cfg.plotId);
            const note = plot && plot.parentElement.querySelector('.graph-note');
            if (note && points.some(s => Number.isFinite(cfg.value(s)))) {
                note.textContent = 'Last 24 hours, updated every minute.';
            }
        });
        renderGraphs();
    } catch (e) {
        /* API without history support: stay on the browser-recorded graph */
    }
}

function recordSample(count) {
    if (!Number.isFinite(count)) return;
    const now = Date.now();
    const sample = { t: now, n: count };

    if (serverHistory) {
        const last = serverHistory[serverHistory.length - 1];
        if (last && now - last.t < 30000) {
            serverHistory[serverHistory.length - 1] = { ...sample, t: last.t };
        } else {
            serverHistory.push(sample);
        }
        const cutoff = now - GRAPH_WINDOW;
        while (serverHistory.length && serverHistory[0].t < cutoff) serverHistory.shift();
        renderGraphs();
        return;
    }

    const history = loadLocalHistory();
    const last = history[history.length - 1];

    // Several open tabs poll independently; fold near-duplicate samples together
    if (last && now - last.t < 20000) {
        history[history.length - 1] = sample;
    } else {
        history.push(sample);
    }

    try {
        localStorage.setItem(GRAPH_KEY, JSON.stringify(history));
    } catch (e) { /* storage full or disabled: graph still works for this visit */ }

    renderGraphs();
}

function formatClock(t) {
    return new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
}

function graphStep(peak) {
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500];
    return steps.find(s => peak / s <= 3) || 1000;
}

function setGraphText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function renderGraphs() {
    const history = currentHistory();
    GRAPHS.forEach(cfg => renderGraph(cfg, history));
}

function renderGraph(cfg, history) {
    const plot = document.getElementById(cfg.plotId);
    if (!plot) return;

    const series = history
        .filter(s => Number.isFinite(cfg.value(s)))
        .map(s => ({ t: s.t, v: cfg.value(s) }));
    const id = name => `${cfg.prefix}-${name}`;

    // Stats
    if (series.length) {
        let peak = series[0], low = series[0], sum = 0;
        series.forEach(s => {
            sum += s.v;
            if (s.v >= peak.v) peak = s;
            if (s.v <= low.v) low = s;
        });
        const avg = sum / series.length;
        const latestV = series[series.length - 1].v;
        setGraphText(id('now'), cfg.format(latestV));
        setGraphText(id('avg'), cfg.format(avg));
        setGraphText(id('peak'), cfg.format(peak.v));
        setGraphText(id('peak-when'), `at ${formatClock(peak.t)}`);
        setGraphText(id('low'), cfg.format(low.v));
        setGraphText(id('low-when'), `at ${formatClock(low.t)}`);

        const span = Date.now() - series[0].t;
        const mins = Math.max(1, Math.round(span / 60000));
        setGraphText(id('range'), span >= GRAPH_WINDOW - 60000 ? 'last 24h'
            : mins < 60 ? `last ${mins}m` : `last ${Math.floor(mins / 60)}h ${mins % 60}m`);

        plot.setAttribute('aria-label',
            `${cfg.name} over time. Now ${cfg.format(latestV)}, average ${cfg.format(avg)}, peak ${cfg.format(peak.v)}, low ${cfg.format(low.v)}.`);
    }

    const w = plot.clientWidth;
    const h = plot.clientHeight;
    plot.innerHTML = '';
    if (!w || !h) return;   // hidden view; ResizeObserver redraws when it is shown

    if (series.length < 2) {
        const msg = document.createElement('div');
        msg.className = 'graph-empty';
        msg.textContent = 'Collecting data, check back in a few minutes';
        plot.appendChild(msg);
        if (!series.length) return;
    }

    const m = { top: 10, right: 44, bottom: 20, left: 30 };
    const iw = w - m.left - m.right;
    const ih = h - m.top - m.bottom;

    const t1 = Date.now();
    let t0 = Math.max(series[0].t, t1 - GRAPH_WINDOW);
    if (t1 - t0 < GRAPH_MIN_SPAN) t0 = t1 - GRAPH_MIN_SPAN;

    const peakV = Math.max(...series.map(s => s.v));
    const step = graphStep(Math.max(peakV, 3));
    const yMax = step * (Math.floor(peakV / step) + 1);

    const x = t => m.left + ((t - t0) / (t1 - t0)) * iw;
    const y = v => m.top + ih - (Math.min(v, yMax) / yMax) * ih;

    const svg = svgEl('svg', { class: 'graph-svg', width: w, height: h, viewBox: `0 0 ${w} ${h}` });

    // Grid and y labels
    for (let v = 0; v <= yMax; v += step) {
        svg.appendChild(svgEl('line', { class: 'graph-grid', x1: m.left, x2: m.left + iw, y1: y(v), y2: y(v) }));
        const label = svgEl('text', { x: m.left - 6, y: y(v) + 3, 'text-anchor': 'end' });
        label.textContent = v;
        svg.appendChild(label);
    }

    // X labels: start, middle, now
    [[t0, 'start'], [(t0 + t1) / 2, 'middle']].forEach(([t, anchor]) => {
        const label = svgEl('text', { x: x(t), y: h - 4, 'text-anchor': anchor });
        label.textContent = formatClock(t);
        svg.appendChild(label);
    });
    const nowLabel = svgEl('text', { x: m.left + iw, y: h - 4, 'text-anchor': 'end' });
    nowLabel.textContent = 'now';
    svg.appendChild(nowLabel);

    // Split into segments wherever there is no data, so gaps are not drawn as data
    const segments = [];
    series.forEach((s, i) => {
        if (i === 0 || s.t - series[i - 1].t > GRAPH_GAP) segments.push([]);
        segments[segments.length - 1].push(s);
    });

    segments.forEach(seg => {
        if (seg.length === 1) {
            svg.appendChild(svgEl('circle', { class: 'graph-dot', cx: x(seg[0].t), cy: y(seg[0].v), r: 3 }));
            return;
        }
        const line = seg.map((s, i) => `${i ? 'L' : 'M'}${x(s.t).toFixed(1)},${y(s.v).toFixed(1)}`).join('');
        const area = `${line}L${x(seg[seg.length - 1].t).toFixed(1)},${y(0)}L${x(seg[0].t).toFixed(1)},${y(0)}Z`;
        svg.appendChild(svgEl('path', { class: 'graph-area', d: area }));
        svg.appendChild(svgEl('path', { class: 'graph-line', d: line }));
    });

    // Average line, labelled in the right gutter
    const avg = series.reduce((a, s) => a + s.v, 0) / series.length;
    svg.appendChild(svgEl('line', { class: 'graph-avg', x1: m.left, x2: m.left + iw, y1: y(avg), y2: y(avg) }));
    const avgLabel = svgEl('text', { class: 'graph-avg-label', x: m.left + iw + 6, y: y(avg) + 3 });
    avgLabel.textContent = 'avg';
    svg.appendChild(avgLabel);

    // Latest point
    const latest = series[series.length - 1];
    svg.appendChild(svgEl('circle', { class: 'graph-latest', cx: x(latest.t), cy: y(latest.v), r: 4 }));

    // Hover crosshair
    const cross = svgEl('line', { class: 'graph-cross', y1: m.top, y2: m.top + ih, visibility: 'hidden' });
    const crossDot = svgEl('circle', { class: 'graph-latest', r: 4, visibility: 'hidden' });
    svg.appendChild(cross);
    svg.appendChild(crossDot);

    const tip = document.createElement('div');
    tip.className = 'graph-tip';
    const tipVal = document.createElement('strong');
    const tipTime = document.createElement('span');
    tip.append(tipVal, tipTime);

    const showAt = e => {
        const rect = svg.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const t = t0 + ((px - m.left) / iw) * (t1 - t0);
        let best = series[0];
        for (const s of series) if (Math.abs(s.t - t) < Math.abs(best.t - t)) best = s;

        const cx = x(best.t), cy = y(best.v);
        cross.setAttribute('x1', cx);
        cross.setAttribute('x2', cx);
        crossDot.setAttribute('cx', cx);
        crossDot.setAttribute('cy', cy);
        cross.setAttribute('visibility', 'visible');
        crossDot.setAttribute('visibility', 'visible');

        tipVal.textContent = cfg.tip(best.v);
        tipTime.textContent = formatClock(best.t);
        tip.style.display = 'block';
        const left = Math.min(Math.max(cx - tip.offsetWidth / 2, 0), w - tip.offsetWidth);
        tip.style.left = `${left}px`;
        tip.style.top = `${Math.max(cy - tip.offsetHeight - 10, 0)}px`;
    };
    // pointerdown so a tap on a phone shows the value too
    svg.addEventListener('pointermove', showAt);
    svg.addEventListener('pointerdown', showAt);
    svg.addEventListener('pointerleave', () => {
        cross.setAttribute('visibility', 'hidden');
        crossDot.setAttribute('visibility', 'hidden');
        tip.style.display = 'none';
    });

    plot.appendChild(svg);
    plot.appendChild(tip);
}

function initGraphs() {
    const plots = GRAPHS.map(cfg => document.getElementById(cfg.plotId)).filter(Boolean);
    if (!plots.length) return;
    renderGraphs();
    loadServerHistory();
    if ('ResizeObserver' in window) {
        let lastW = 0;
        new ResizeObserver(entries => {
            const cw = Math.round(entries[0].contentRect.width);
            if (cw !== lastW) {
                lastW = cw;
                renderGraphs();
            }
        }).observe(plots[0]);
    }
}

async function updatePlayerList(api) {
    try {
        const response = await fetch(`${api}/api/players`);
        const data = await response.json();
        
        const playerListEl = document.getElementById('player-list');
        if (!playerListEl) return;
        
        const players = Array.isArray(data.players)
            ? data.players.filter(p => p && !isHiddenPlayer(p.name))
            : [];

        if (data.online && players.length > 0) {
            playerListEl.innerHTML = '';
            players.forEach(player => {
                // Each name opens that player's page
                const playerItem = document.createElement('a');
                playerItem.className = 'player-item';
                playerItem.href = `/player/${encodeURIComponent(player.name)}`;
                
                const head = document.createElement('img');
                head.src = `https://crafatar.com/avatars/${player.uuid}?size=48&overlay`;
                head.alt = player.name;
                head.className = 'player-head';
                head.onerror = function() {
                    this.src = `https://mc-heads.net/avatar/${player.name}/48`;
                };
                
                const name = document.createElement('div');
                name.className = 'player-name';
                name.textContent = player.name;
                
                const ping = document.createElement('div');
                ping.className = 'player-ping';
                ping.textContent = `${player.ping}ms`;
                ping.style.fontSize = '0.75rem';
                ping.style.color = 'var(--text-muted)';
                
                playerItem.appendChild(head);
                playerItem.appendChild(name);
                playerItem.appendChild(ping);
                playerListEl.appendChild(playerItem);
            });
        } else {
            playerListEl.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 1rem;">No players online</div>';
        }
    } catch (error) {
        console.error('Failed to fetch player list:', error);
    }
}

function scrollChatToBottom() {
    const chatContainer = document.getElementById('live-chat');
    if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
}

async function updateLiveChat() {
    const API = 'https://api.10b10t.com';

    const chatContainer = document.getElementById('live-chat');
    if (!chatContainer) return;

    try {
        const response = await fetch(`${API}/api/chat`);
        const data = await response.json();

        if (data.online && data.messages && data.messages.length > 0) {
            chatContainer.innerHTML = '';
            
            data.messages.slice(0, 20).reverse().forEach(msg => {
                const msgEl = document.createElement('div');
                msgEl.className = 'chat-message';
                
                const timestamp = new Date(msg.timestamp);
                const timeStr = timestamp.toLocaleTimeString('en-US', { 
                    hour12: false,
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                });
                
                // Everything from the API is escaped, names and ids included
                const player = escapeHtml(String(msg.player));
                const uuid = encodeURIComponent(String(msg.uuid));
                msgEl.innerHTML = `
                    <span class="chat-time">[${escapeHtml(timeStr)}]</span>
                    <img src="https://mc-heads.net/avatar/${uuid}/16" class="chat-head" alt="${player}">
                    <span class="chat-player">&lt;${player}&gt;</span>
                    <span class="chat-text">${escapeHtml(String(msg.message))}</span>
                `;
                
                chatContainer.appendChild(msgEl);
            });
            
            scrollChatToBottom();
        } else {
            chatContainer.innerHTML = '<div style="color: #888888; padding: 1rem; font-family: Courier New, monospace;">[INFO] No recent chat messages</div>';
        }
    } catch (error) {
        console.error('Failed to fetch chat:', error);
        chatContainer.innerHTML = '<div style="color: #FF5555; padding: 1rem; font-family: Courier New, monospace;">[ERROR] Failed to connect to server console</div>';
    }
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/* View router. One view is visible at a time; the hash is the source of
   truth so inbound links from terms.html/privacy.html land correctly. */
const VIEW_TITLES = {
    home: 'Main Menu',
    server: 'Multiplayer',
    dupes: 'Dupes',
    news: 'News',
    gallery: 'Gallery',
    about: 'Statistics',
    leaderboard: 'Leaderboard',
    community: 'Community',
    player: 'Player',
    donate: 'Support the Server'
};

// Old anchors that no longer have their own screen
const VIEW_ALIASES = {
    chat: 'server'
};

// Clean URLs: www.10b10t.com/news instead of index.html#news.
// The VPS serves index.html for exactly these paths.
const ROUTES = {
    '/': 'home',
    '/server': 'server',
    '/dupes': 'dupes',
    '/news': 'news',
    '/gallery': 'gallery',
    '/stats': 'about',
    '/leaderboard': 'leaderboard',
    '/community': 'community',
    '/donate': 'donate'
};
// What search engines show for each screen
const VIEW_DESCRIPTIONS = {
    home: '10b10t - A Minecraft anarchy server with a never-ending world since May 2025',
    server: 'Live 10b10t server status: who is online, the player count graph and live chat.',
    dupes: 'Dupes on 10b10t, the Minecraft anarchy server, and how to do them.',
    news: 'News and updates from 10b10t, the Minecraft anarchy server.',
    gallery: 'Screenshots from 10b10t, the Minecraft anarchy server.',
    about: '10b10t statistics: world size, unique players and uptime.',
    leaderboard: 'The 10b10t leaderboard: top playtime, player kills, mob kills and deaths.',
    community: 'Polls, suggestions and bounties from the 10b10t community.',
    donate: 'Support 10b10t, the Minecraft anarchy server, and get cosmetic rewards.'
};
const VIEW_PATHS = Object.fromEntries(Object.entries(ROUTES).map(([path, view]) => [view, path]));
const PATH_ALIASES = { '/about': '/stats', '/chat': '/server', '/index.html': '/', '/home': '/' };

function cleanPath(pathname) {
    let path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    return PATH_ALIASES[path] || path;
}

function showView(id) {
    const target = VIEW_ALIASES[id] || id;
    const view = document.getElementById(target);

    if (!view || !view.classList.contains('view')) {
        if (target !== 'home') showView('home');
        return;
    }

    document.querySelectorAll('.view').forEach(v => {
        v.classList.toggle('active', v === view);
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === VIEW_PATHS[target]);
    });

    document.title = target === 'home'
        ? '10b10t - Minecraft Anarchy Server'
        : `${VIEW_TITLES[target] || target} - 10b10t`;

    // Each screen is its own page to search engines
    const path = VIEW_PATHS[target];
    if (path) {
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = `https://www.10b10t.com${path}`;
        const description = document.querySelector('meta[name="description"]');
        if (description && VIEW_DESCRIPTIONS[target]) description.content = VIEW_DESCRIPTIONS[target];
    }

    const title = document.getElementById('view-title');
    if (title) title.textContent = VIEW_TITLES[target] || target;

    window.scrollTo({ top: 0, behavior: 'auto' });

    // scrollHeight is 0 while a screen is hidden, so pin the chat once visible
    if (target === 'server') { scrollChatToBottom(); loadKills(); }
    if (target === 'leaderboard') loadLeaderboard();
    if (target === 'community' || target === 'gallery') loadCommunity();
}

// /player/Name: one player's page
const PLAYER_PATH = /^\/player\/([A-Za-z0-9_.]{1,16})$/;

function routeFromLocation() {
    const path = cleanPath(location.pathname);
    const player = PLAYER_PATH.exec(path);
    if (player) {
        showView('player');
        loadPlayer(player[1]);
        return;
    }
    showView(ROUTES[path] || 'home');
}

// Moves to a screen without reloading the page
function goTo(path) {
    if (path !== location.pathname) history.pushState(null, '', path);
    routeFromLocation();
}

function initRouter() {
    // Only the main page has screens; the legal pages keep normal links
    if (!document.getElementById('home')) {
        const legal = /^\/(terms|privacy)\.html$/.exec(location.pathname);
        if (legal) history.replaceState(null, '', `/${legal[1]}${location.search}${location.hash}`);
        return;
    }

    // Old links (index.html#news, /#chat, /about, /news/) become the clean address
    const normalize = () => {
        const hashView = location.hash.substring(1);
        let path = cleanPath(location.pathname);
        if (hashView && (VIEW_PATHS[VIEW_ALIASES[hashView] || hashView])) {
            path = VIEW_PATHS[VIEW_ALIASES[hashView] || hashView];
        }
        if (path !== location.pathname || location.hash) {
            history.replaceState(null, '', path + location.search);
        }
    };
    normalize();

    document.addEventListener('click', e => {
        if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const link = e.target.closest('a[href]');
        if (!link || link.target === '_blank' || link.origin !== location.origin) return;
        const target = cleanPath(link.pathname);
        if (!(target in ROUTES || PLAYER_PATH.test(target)) || link.hash) return;
        e.preventDefault();
        goTo(target);
    });
    window.addEventListener('popstate', routeFromLocation);
    // An old #link typed or clicked while the page is already open
    window.addEventListener('hashchange', () => { normalize(); routeFromLocation(); });
    routeFromLocation();
}

/* Phones: keep the pinned hotbar above the browser's toolbar.
   A fixed bottom bar is placed against the page's layout height, but mobile
   Safari's toolbar can grow taller than that and cover the bar's lower part.
   visualViewport reports what is actually visible, so lift the bar by the
   difference. Does nothing on desktop, where the hotbar is not fixed. */
function initHotbarLift() {
    const hotbar = document.querySelector('.hotbar');
    const vv = window.visualViewport;
    if (!hotbar || !vv) return;

    let queued = false;
    const update = () => {
        queued = false;
        let lift = 0;
        if (getComputedStyle(hotbar).position === 'fixed' && vv.scale < 1.01) {
            const visibleBottom = vv.offsetTop + vv.height;
            lift = Math.max(0, Math.round(document.documentElement.clientHeight - visibleBottom));
        }
        hotbar.style.transform = lift ? `translateY(-${lift}px)` : '';
        document.documentElement.style.setProperty('--hotbar-lift', `${lift}px`);
    };
    const queue = () => {
        if (!queued) {
            queued = true;
            requestAnimationFrame(update);
        }
    };

    vv.addEventListener('resize', queue);
    vv.addEventListener('scroll', queue);
    window.addEventListener('resize', queue);
    update();
}

/* Hotbar: number keys 1-7 select a slot, the way they would in game */
function initHotbarKeys() {
    const slots = [...document.querySelectorAll('.hotbar .nav-link')];
    if (!slots.length) return;

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        const tag = document.activeElement && document.activeElement.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (document.body.classList.contains('viewer-open')) return;
        if (document.body.classList.contains('account-open')) return;

        const n = parseInt(e.key, 10);
        if (!n || n < 1 || n > slots.length) return;

        const href = slots[n - 1].getAttribute('href');
        if (!href) return;

        // Screens switch in place; the legal pages (slots 8 and 9) are real page loads
        if (href in ROUTES && document.getElementById('home')) {
            goTo(href);
        } else {
            location.href = href;
        }
    });
}

/* Dupes inventory: picking a slot swaps the detail panel.
   Every dupe is already in the DOM; this only toggles which one shows. */
function initDupePicker() {
    const slotWrap = document.getElementById('inv-slots');
    if (!slotWrap) return;

    slotWrap.addEventListener('click', (e) => {
        const slot = e.target.closest('.slot');
        if (!slot) return;

        const detail = document.getElementById(slot.dataset.target);
        if (!detail) return;

        slotWrap.querySelectorAll('.slot').forEach(s => {
            s.classList.toggle('active', s === slot);
        });
        document.querySelectorAll('.dupe-detail').forEach(d => {
            d.classList.toggle('active', d === detail);
        });
    });
}

function initCopyButton() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', copyIP);
    });
}

function updateDonationMonth() {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    const currentMonth = months[new Date().getMonth()];
    const progressText = document.querySelector('.progress-text');
    
    if (progressText) {
        progressText.textContent = `${currentMonth} Goal: $0 out of $91`;
    }
}

// ---------- Account menu ----------
// Players log in with the same one-time code as the Tickets page (/support in
// game), so one login covers both. The session lives in an HttpOnly cookie that
// this script never sees; it only asks /support/api/me who is logged in.

let account = { me: null, returnFocus: null, mode: 'login', setupTimer: null };

async function accountApi(url, body) {
    const options = { credentials: 'same-origin', cache: 'no-store' };
    if (body !== undefined) {
        options.method = 'POST';
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(body);
    }
    const res = await fetch(url, options);
    let data = {};
    try { data = await res.json(); } catch (e) { /* empty body */ }
    return { ok: res.ok, status: res.status, data };
}

function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
}

// Playtime as hours, the way dupe requirements are written
function formatHours(seconds) {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    if (h === 0) return `${m}m`;
    return m > 0 && h < 10 ? `${h}h ${m}m` : `${h}h`;
}

function formatAgo(ms) {
    const s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 90) return 'just now';
    return `${formatDuration(s)} ago`;
}

// A player's face, cut from their skin by the tickets service (8x8, hat layer
// included). Without a skin it stays a plain block showing their first letter.
function setHead(el, me) {
    el.textContent = '';
    el.classList.toggle('has-skin', Boolean(me && me.skin));
    if (me && me.skin) {
        el.style.backgroundImage = `url("/support/api/skin?h=${encodeURIComponent(me.skin)}")`;
    } else {
        el.style.backgroundImage = '';
        if (me && me.name) el.textContent = me.name.replace(/^\./, '').charAt(0).toUpperCase();
    }
}

function renderAccount() {
    const me = account.me;
    const btn = document.getElementById('account-btn');
    if (!btn) return;
    // Votes and forms on the Community and Gallery screens depend on who is logged in
    if (community.loaded && Boolean(me) !== community.loggedIn) loadCommunity();
    community.loggedIn = Boolean(me);
    const unread = me ? (me.tickets || []).filter(t => t.unreadPlayer).length : 0;

    setHead(btn.querySelector('.mc-head'), me);
    btn.querySelector('.account-btn-name').textContent = me ? me.name : 'Log in';
    btn.classList.toggle('logged-in', Boolean(me));
    const badge = btn.querySelector('.account-badge');
    badge.hidden = unread === 0;
    badge.textContent = String(unread);
    btn.setAttribute('aria-label', me
        ? `Account: ${me.name}${unread ? `, ${unread} new ticket ${unread === 1 ? 'reply' : 'replies'}` : ''}`
        : 'Log in');
    btn.hidden = false;

    const resetting = !me && account.mode === 'reset';
    document.getElementById('account-login').hidden = Boolean(me) || resetting;
    document.getElementById('account-reset').hidden = !resetting;
    document.getElementById('account-me').hidden = !me;
    document.getElementById('account-title').textContent = me ? 'Account' : resetting ? 'New Password' : 'Log in';
    if (!me) return;

    const box = document.getElementById('account-me');
    setHead(box.querySelector('.mc-head'), me);
    box.querySelector('.account-who-name').textContent = me.name;

    // Stats, when the server sent them with the login
    const statsSection = box.querySelector('.account-stats');
    const st = me.stats;
    statsSection.hidden = !st;
    if (st) {
        const rows = [
            ['Playtime', formatDuration(st.playtime)],
            ['First joined', st.firstJoined ? new Date(st.firstJoined).toLocaleDateString([], { dateStyle: 'medium' }) : '-'],
            ['Deaths', Number(st.deaths).toLocaleString()],
            ['Player kills', Number(st.playerKills).toLocaleString()],
            ['Mob kills', Number(st.mobKills).toLocaleString()],
            ['Alive for', formatDuration(st.sinceDeath)]
        ];
        const grid = statsSection.querySelector('.account-stat-grid');
        grid.textContent = '';
        for (const [label, value] of rows) {
            const cell = document.createElement('div');
            const dt = document.createElement('dt');
            const dd = document.createElement('dd');
            dt.textContent = label;
            dd.textContent = value;
            cell.append(dt, dd);
            grid.appendChild(cell);
        }
        statsSection.querySelector('.account-stats-when').textContent =
            me.statsAt ? `Updated ${formatAgo(me.statsAt)}. Type /support in game to refresh them.` : '';
    }

    // Dupes: progress toward each one, easiest first. A dupe with both a kill and a playtime number
    // unlocks on EITHER, so its bar follows whichever is closer to done; a dupe with only one number
    // follows that one (0 means no route). Same rule as the plugin's DupeEconomy.meets.
    const dupeSection = box.querySelector('.account-dupes');
    const goals = st && Array.isArray(me.dupeGoals) ? me.dupeGoals : [];
    const dupes = [...goals].sort((a, b) => (a.kills * 1000 + a.playtime / 3600) - (b.kills * 1000 + b.playtime / 3600));
    dupeSection.hidden = dupes.length === 0;
    const dupeList = dupeSection.querySelector('.dupe-list');
    dupeList.textContent = '';
    const kills = st && Number.isFinite(st.dupeKills) ? st.dupeKills : 0;
    for (const d of dupes) {
        const parts = [];
        const routes = [];
        if (d.kills > 0) {
            parts.push(`${Math.min(kills, d.kills)} of ${d.kills} kills`);
            routes.push(kills / d.kills);
        }
        if (d.playtime > 0) {
            parts.push(`${formatHours(Math.min(st.playtime, d.playtime))} of ${formatHours(d.playtime)}`);
            routes.push(st.playtime / d.playtime);
        }
        const fraction = routes.length ? Math.max(...routes) : 1;
        const done = fraction >= 1;
        const li = document.createElement('li');
        li.className = done ? 'dupe is-done' : 'dupe';
        const name = document.createElement('span');
        name.className = 'dupe-name';
        name.textContent = d.name.replace(/ Dupe$/, '');
        const state = document.createElement('span');
        state.className = 'dupe-state';
        state.textContent = done ? 'Unlocked' : parts.join(' or ');
        const bar = document.createElement('span');
        bar.className = 'dupe-bar';
        const fill = document.createElement('span');
        fill.style.width = `${done ? 100 : Math.floor(Math.max(0, fraction) * 100)}%`;
        bar.appendChild(fill);
        li.append(name, state, bar);
        dupeList.appendChild(li);
    }

    // Leaderboard: everyone is listed unless they hide themselves
    box.querySelector('.account-board-note').textContent = me.leaderboard
        ? 'You are on the public leaderboard, like everyone who plays. Your name, skin and stats can show there.'
        : 'You are hidden from the public leaderboard.';
    box.querySelector('.account-board-toggle').textContent = me.leaderboard ? 'Hide me' : 'Show me again';

    // Tickets: the newest few, newest first
    const list = box.querySelector('.account-tickets');
    list.textContent = '';
    const tickets = me.tickets || [];
    if (tickets.length === 0) {
        const li = document.createElement('li');
        li.className = 'account-empty';
        li.textContent = 'No tickets yet.';
        list.appendChild(li);
    }
    for (const t of tickets.slice(0, 4)) {
        const li = document.createElement('li');
        const subject = document.createElement('span');
        subject.className = 'account-ticket-subject';
        subject.textContent = `#${t.id} ${t.subject}`;
        const status = document.createElement('span');
        status.className = 'account-ticket-status';
        if (t.unreadPlayer) {
            status.textContent = 'New reply';
            status.classList.add('is-new');
        } else {
            status.textContent = t.status === 'closed' ? 'Closed' : 'Open';
        }
        li.append(subject, status);
        list.appendChild(li);
    }
    box.querySelector('.account-tickets-link').textContent = tickets.length ? 'Open Tickets' : 'New Ticket';
}

async function loadAccount() {
    try {
        const { ok, data } = await accountApi('/support/api/me');
        account.me = ok && data.loggedIn ? data : null;
    } catch (e) {
        account.me = null; // offline or the service is down: offer the login, it will say what's wrong
    }
    renderAccount();
}

function openAccount() {
    const dialog = document.getElementById('account');
    // Safari doesn't focus a clicked button, so fall back to the account button
    const active = document.activeElement;
    account.returnFocus = active && active !== document.body ? active : document.getElementById('account-btn');
    dialog.hidden = false;
    document.body.classList.add('account-open');
    const first = account.me ? dialog.querySelector('.account-close') : dialog.querySelector('#account-code');
    first.focus();
    if (account.me) loadAccount(); // refresh tickets and stats while it's open
}

function closeAccount() {
    const dialog = document.getElementById('account');
    if (dialog.hidden) return;
    dialog.hidden = true;
    document.body.classList.remove('account-open');
    for (const msg of dialog.querySelectorAll('.account-msg')) msg.textContent = '';
    stopSetupWatch();
    if (account.returnFocus && account.returnFocus.focus) account.returnFocus.focus();
}

// ---------- Website password reset ----------
// Setup (logged in): the tickets service makes an authenticator secret and hands
// it to the login plugin, which switches reset on only when the player confirms
// with /webreset confirm in game. Reset (logged out): username + code + new
// password go to the login plugin, which checks the code and sets the password.

const SETUP_STATUS = {
    waiting: 'Waiting for you to confirm in game...',
    delivered: 'Waiting for you to confirm in game...',
    confirmed: 'Done. Password reset is on for your account.',
    'not-eligible': 'Your account is premium, so it has no 10b10t password to reset.',
    expired: 'This setup expired. Press Set up to start again.',
    failed: 'Something went wrong. Press Set up to try again.'
};

const RESET_ERRORS = {
    invalid: 'That didn\'t work. Check your username and the code from your app. Password reset has to be set up and confirmed first.',
    'weak-password': 'That password isn\'t allowed. Use at least 6 characters, and not a common password.',
    'too-long': 'That password is too long.',
    offline: 'The login server didn\'t answer. Try again in a few minutes.'
};

function stopSetupWatch() {
    clearTimeout(account.setupTimer);
    account.setupTimer = null;
}

function watchSetup(statusEl, started = Date.now()) {
    stopSetupWatch();
    account.setupTimer = setTimeout(async () => {
        try {
            const { ok, data } = await accountApi('/support/api/reset/setup');
            if (ok && SETUP_STATUS[data.status]) statusEl.textContent = SETUP_STATUS[data.status];
            if (ok && (data.status === 'waiting' || data.status === 'delivered') && Date.now() - started < 11 * 60 * 1000) {
                watchSetup(statusEl, started);
            }
        } catch (e) {
            watchSetup(statusEl, started); // a dropped request: keep watching
        }
    }, 3000);
}

function initPasswordReset(dialog) {
    // Logged in: set up
    const section = dialog.querySelector('.account-resetup');
    const start = section.querySelector('.account-setup-start');
    const box = section.querySelector('.account-setup');
    const status = section.querySelector('.account-setup-status');
    start.addEventListener('click', async () => {
        start.disabled = true;
        status.textContent = '';
        try {
            const { ok, data } = await accountApi('/support/api/reset/setup', {});
            if (!ok) {
                box.hidden = false;
                section.querySelector('.account-qr').hidden = true;
                status.textContent = data.error || 'Couldn\'t start the setup. Try again in a minute.';
                return;
            }
            section.querySelector('.account-qr').hidden = false;
            section.querySelector('.account-qr').src = data.qr;
            section.querySelector('.account-secret').textContent = data.secret.replace(/(.{4})/g, '$1 ').trim();
            status.textContent = SETUP_STATUS.waiting;
            box.hidden = false;
            start.textContent = 'Start again';
            watchSetup(status);
        } catch (e) {
            box.hidden = false;
            status.textContent = 'The login service can\'t be reached right now. Try again in a minute.';
        } finally {
            start.disabled = false;
        }
    });

    // Logged out: forgot password
    const form = document.getElementById('account-reset');
    const msg = form.querySelector('.account-msg');
    const showMode = mode => {
        account.mode = mode;
        renderAccount();
        msg.textContent = '';
        dialog.querySelector(mode === 'reset' ? '#reset-name' : '#account-code').focus();
    };
    dialog.querySelector('.account-forgot').addEventListener('click', () => showMode('reset'));
    form.querySelector('.account-back').addEventListener('click', () => showMode('login'));

    form.addEventListener('submit', async e => {
        e.preventDefault();
        const name = form.name.value.trim();
        const code = form.code.value.replace(/\s/g, '');
        const password = form.password.value;
        if (!/^[A-Za-z0-9_.]{1,16}$/.test(name)) { msg.textContent = 'Enter your Minecraft username.'; return form.name.focus(); }
        if (!/^\d{6}$/.test(code)) { msg.textContent = 'Enter the 6-digit code from your authenticator app.'; return form.code.focus(); }
        if (password.length < 6) { msg.textContent = 'Use at least 6 characters for the new password.'; return form.password.focus(); }
        if (password !== form.password2.value) { msg.textContent = 'The two passwords don\'t match.'; return form.password2.focus(); }

        const submit = form.querySelector('.account-reset-submit');
        submit.disabled = true;
        msg.textContent = 'Checking...';
        try {
            const { ok, data } = await accountApi('/support/reset', { name, code, password });
            if (!ok) { msg.textContent = data.error || 'That didn\'t work. Try again in a minute.'; return; }
            const started = Date.now();
            for (;;) {
                await new Promise(r => setTimeout(r, 1500));
                const res = await accountApi(`/support/reset/${encodeURIComponent(data.id)}`);
                const state = res.ok ? res.data.state : 'failed';
                if (state === 'done') {
                    form.reset();
                    msg.textContent = 'Password changed. Log in to the server with your new password.';
                    return;
                }
                if (state === 'failed') {
                    msg.textContent = RESET_ERRORS[res.data && res.data.error] || 'That didn\'t work. Try again in a minute.';
                    form.code.value = '';
                    return;
                }
                if (Date.now() - started > 90 * 1000) { msg.textContent = RESET_ERRORS.offline; return; }
            }
        } catch (err) {
            msg.textContent = 'The login service can\'t be reached right now. Try again in a minute.';
        } finally {
            form.password.value = '';
            form.password2.value = '';
            submit.disabled = false;
        }
    });
}

function initAccount() {
    const btn = document.getElementById('account-btn');
    const dialog = document.getElementById('account');
    if (!btn || !dialog) return;

    btn.addEventListener('click', openAccount);
    dialog.querySelector('.account-close').addEventListener('click', closeAccount);
    dialog.addEventListener('click', e => { if (e.target === dialog) closeAccount(); });
    dialog.querySelector('.account-tickets-link').addEventListener('click', closeAccount);

    document.addEventListener('keydown', e => {
        if (dialog.hidden) return;
        if (e.key === 'Escape') {
            closeAccount();
        } else if (e.key === 'Tab') {
            // keep keyboard focus inside the dialog while it is open
            const items = [...dialog.querySelectorAll('button, input, a[href]')].filter(el => el.offsetParent !== null);
            const i = items.indexOf(document.activeElement);
            const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
            items[next].focus();
            e.preventDefault();
        }
    });

    const form = document.getElementById('account-login');
    const loginMsg = form.querySelector('.account-msg');
    form.addEventListener('submit', async e => {
        e.preventDefault();
        const input = form.querySelector('#account-code');
        const submit = form.querySelector('button[type="submit"]');
        if (!input.value.trim()) {
            loginMsg.textContent = 'Type /support in game to get a code.';
            input.focus();
            return;
        }
        submit.disabled = true;
        loginMsg.textContent = 'Checking...';
        try {
            const { ok, data } = await accountApi('/support/login', { code: input.value });
            if (!ok) {
                loginMsg.textContent = data.error || 'Login failed. Try again in a minute.';
                input.select();
                return;
            }
            input.value = '';
            loginMsg.textContent = '';
            await loadAccount();
            if (account.me) dialog.querySelector('.account-close').focus();
        } catch (err) {
            loginMsg.textContent = 'The login service can\'t be reached right now. Try again in a minute.';
        } finally {
            submit.disabled = false;
        }
    });

    const meMsg = dialog.querySelector('.account-me-msg');
    dialog.querySelector('.account-logout').addEventListener('click', async () => {
        meMsg.textContent = '';
        try {
            const { ok } = await accountApi('/support/logout', {});
            if (!ok) throw new Error('logout failed');
            account.me = null;
            renderAccount();
            dialog.querySelector('#account-code').focus();
        } catch (err) {
            meMsg.textContent = 'Couldn\'t log out right now. Try again in a minute.';
        }
    });

    dialog.querySelector('.account-board-toggle').addEventListener('click', async e => {
        const button = e.currentTarget;
        button.disabled = true;
        meMsg.textContent = '';
        try {
            const { ok, data } = await accountApi('/support/api/leaderboard', { show: !account.me.leaderboard });
            if (!ok) throw new Error(data.error || '');
            account.me.leaderboard = data.leaderboard;
            leaderboard.loadedAt = 0; // the board changed
            renderAccount();
        } catch (err) {
            meMsg.textContent = err.message || 'Couldn\'t change that right now. Try again in a minute.';
        } finally {
            button.disabled = false;
        }
    });

    initPasswordReset(dialog);
    loadAccount();
}

// ---------- Leaderboard ----------
// Everyone who plays is listed, unless they hide themselves in their account menu.

const leaderboard = { data: null, loadedAt: 0, cat: 'playtime', period: 'all' };

// How each board's number is shown
function formatBoardValue(key, value) {
    if (key === 'playtime') return formatHours(value);
    if (key === 'alive') return formatDuration(value);
    if (key === 'oldest') return new Date(value).toLocaleDateString([], { dateStyle: 'medium' });
    if (key === 'kd') return Number(value).toFixed(2);
    return Number(value).toLocaleString();
}

// "#3 in playtime", "#1 oldest player"
function rankText(key, rank, label) {
    const n = `#${rank.toLocaleString()}`;
    if (key === 'oldest') return `${n} oldest player`;
    if (key === 'alive') return `${n} longest alive`;
    return `${n} in ${key === 'kd' ? 'K/D' : label.toLowerCase()}`;
}

function boardButton(label, on, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = on ? 'mini-btn tab-btn is-on' : 'mini-btn tab-btn';
    b.textContent = label;
    b.setAttribute('aria-pressed', String(on));
    b.addEventListener('click', onClick);
    return b;
}

function renderLeaderboard() {
    const pane = document.getElementById('leaderboard');
    if (!pane) return;
    const list = pane.querySelector('.board-list');
    const cats = pane.querySelector('.board-cats');
    const periodsEl = pane.querySelector('.board-periods');
    const sinceEl = pane.querySelector('.board-since');
    const data = leaderboard.data;
    list.textContent = '';
    cats.textContent = '';
    periodsEl.textContent = '';
    sinceEl.textContent = '';
    if (!data) {
        const li = document.createElement('li');
        li.className = 'board-empty';
        li.textContent = 'The leaderboard can\'t be loaded right now.';
        list.appendChild(li);
        return;
    }
    // All time, this week, this month
    const periods = data.periods || {};
    const periodNames = { all: 'All time', ...Object.fromEntries(Object.entries(periods).map(([k, p]) => [k, p.label])) };
    if (!(leaderboard.period in periodNames)) leaderboard.period = 'all';
    for (const [key, label] of Object.entries(periodNames)) {
        periodsEl.appendChild(boardButton(label, key === leaderboard.period, () => { leaderboard.period = key; renderLeaderboard(); }));
    }
    const current = leaderboard.period === 'all' ? null : periods[leaderboard.period];
    const boards = current ? current.boards : data.boards;
    if (!(leaderboard.cat in boards)) leaderboard.cat = 'playtime';
    for (const key of Object.keys(boards)) {
        cats.appendChild(boardButton(data.labels[key] || key, key === leaderboard.cat, () => { leaderboard.cat = key; renderLeaderboard(); }));
    }
    if (current) {
        sinceEl.textContent = `Counting since ${new Date(current.since).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}.`;
    } else if (leaderboard.cat === 'kd') {
        sinceEl.textContent = 'Player kills divided by deaths, for players with at least 10 kills.';
    } else if (leaderboard.cat === 'alive') {
        sinceEl.textContent = 'Playtime since their last death, as of their last update.';
    }
    const rows = boards[leaderboard.cat] || [];
    if (rows.length === 0) {
        const li = document.createElement('li');
        li.className = 'board-empty';
        li.textContent = 'Nobody is listed here yet.';
        list.appendChild(li);
    }
    rows.forEach((row, i) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'board-row';
        link.href = `/player/${encodeURIComponent(row.name)}`;
        const rank = document.createElement('span');
        rank.className = 'board-rank';
        rank.textContent = `#${i + 1}`;
        const head = document.createElement('span');
        head.className = 'mc-head';
        head.setAttribute('aria-hidden', 'true');
        if (row.skin) {
            head.classList.add('has-skin');
            head.style.backgroundImage = `url("/support/leaderboard/face/${encodeURIComponent(row.skin)}")`;
        } else {
            head.textContent = row.name.replace(/^\./, '').charAt(0).toUpperCase();
        }
        const name = document.createElement('span');
        name.className = 'board-name';
        name.textContent = row.name;
        const value = document.createElement('span');
        value.className = 'board-value';
        value.textContent = formatBoardValue(leaderboard.cat, row.value);
        link.append(rank, head, name, value);
        li.appendChild(link);
        list.appendChild(li);
    });
}

// ---------- Player pages ----------

let playerShown = null;

async function loadPlayer(name) {
    const view = document.getElementById('player');
    const card = view.querySelector('.player-card');
    const missing = view.querySelector('.player-missing');
    playerShown = name;
    document.title = `${name} - 10b10t`;
    let data = null;
    try {
        const res = await fetch(`/support/player/${encodeURIComponent(name)}`, { cache: 'no-cache' });
        if (res.ok) data = await res.json();
        else if (res.status !== 404) throw new Error('bad status');
    } catch (e) {
        if (playerShown !== name) return;
        card.hidden = true;
        missing.hidden = false;
        missing.textContent = 'This player page can\'t be loaded right now.';
        return;
    }
    if (playerShown !== name) return; // they moved on while it loaded
    if (!data) {
        card.hidden = true;
        missing.hidden = false;
        missing.textContent = `${name} isn't on the leaderboard. They may not have played yet, or chose to hide.`;
        return;
    }

    document.title = `${data.name} - 10b10t`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = `${data.name} on 10b10t: playtime, kills, deaths and leaderboard ranks.`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `https://www.10b10t.com/player/${encodeURIComponent(data.name)}`;
    if (location.pathname !== `/player/${data.name}`) history.replaceState(null, '', `/player/${encodeURIComponent(data.name)}`);

    const head = card.querySelector('.pp-head');
    head.textContent = '';
    head.classList.toggle('has-skin', Boolean(data.skin));
    if (data.skin) {
        head.style.backgroundImage = `url("/support/leaderboard/face/${encodeURIComponent(data.skin)}")`;
    } else {
        head.style.backgroundImage = '';
        head.textContent = data.name.replace(/^\./, '').charAt(0).toUpperCase();
    }
    card.querySelector('.pp-name').textContent = data.name;

    const ranks = card.querySelector('.player-ranks');
    ranks.textContent = '';
    for (const [key, label] of Object.entries(data.labels)) {
        const rank = data.ranks[key];
        if (!rank) continue;
        const li = document.createElement('li');
        li.className = rank <= 3 ? 'is-top' : '';
        li.textContent = rankText(key, rank, label);
        ranks.appendChild(li);
    }

    const badges = card.querySelector('.player-badges');
    badges.textContent = '';
    for (const text of data.badges || []) {
        const li = document.createElement('li');
        li.textContent = text;
        badges.appendChild(li);
    }
    badges.hidden = badges.children.length === 0;

    const st = data.stats;
    const rows = [
        ['Playtime', formatHours(st.playtime)],
        ['First joined', st.firstJoined ? new Date(st.firstJoined).toLocaleDateString([], { dateStyle: 'medium' }) : '-'],
        ['Deaths', Number(st.deaths).toLocaleString()],
        ['Player kills', Number(st.playerKills).toLocaleString()],
        ['Mob kills', Number(st.mobKills).toLocaleString()],
        ['Alive for', formatDuration(st.sinceDeath)]
    ];
    const grid = card.querySelector('.player-stats');
    grid.textContent = '';
    for (const [label, value] of rows) {
        const cell = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = label;
        dd.textContent = value;
        cell.append(dt, dd);
        grid.appendChild(cell);
    }
    card.querySelector('.player-updated').textContent = `${Number(data.players).toLocaleString()} players on the leaderboard.`;
    missing.hidden = true;
    card.hidden = false;
}

// ---------- Kill feed (Server screen) ----------

async function loadKills() {
    const list = document.getElementById('kill-list');
    if (!list) return;
    let kills;
    try {
        const res = await fetch('/support/kills', { cache: 'no-cache' });
        if (!res.ok) throw new Error('bad status');
        kills = (await res.json()).kills;
    } catch (e) {
        return; // keep whatever was shown
    }
    list.textContent = '';
    if (kills.length === 0) list.append(el('li', 'board-empty', 'No PvP kills yet.'));
    const name = n => {
        if (!n) return el('span', 'kill-someone', 'Someone');
        const a = el('a', 'kill-name', n);
        a.href = `/player/${encodeURIComponent(n)}`;
        return a;
    };
    for (const k of kills.slice(0, 10)) {
        const li = el('li', 'kill');
        li.append(name(k.killer), el('span', 'kill-verb', ' killed '), name(k.victim), el('span', 'kill-when', formatAgo(k.at)));
        list.append(li);
    }
}

// ---------- Community: polls, suggestions, bounties, screenshots ----------
// Everyone can read; voting and posting need the website login (/support code).

const community = { data: null, tab: 'polls', loaded: false };

function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
}

async function communityPost(url, body) {
    try {
        const { ok, data } = await accountApi(url, body);
        if (!ok) return data.error || 'That didn\'t work. Try again in a minute.';
        community.data = data;
        renderCommunity();
        return null;
    } catch (e) {
        return 'The website can\'t be reached right now. Try again in a minute.';
    }
}

function renderPolls(list, d, canAct) {
    list.textContent = '';
    if (d.polls.length === 0) list.append(el('li', 'board-empty', 'No polls yet.'));
    for (const p of d.polls) {
        const li = el('li', 'mc-panel poll');
        li.append(el('h3', 'poll-question', p.question));
        for (const [i, o] of p.options.entries()) {
            const pct = p.total ? Math.round(o.votes / p.total * 100) : 0;
            const btn = el('button', p.myVote === i ? 'poll-option is-mine' : 'poll-option');
            btn.type = 'button';
            btn.disabled = !canAct || !p.open;
            const bar = el('span', 'poll-bar');
            bar.style.width = `${pct}%`;
            btn.append(bar, el('span', 'poll-text', o.text), el('span', 'poll-count', `${pct}% (${o.votes})`));
            btn.addEventListener('click', async () => {
                btn.disabled = true;
                const err = await communityPost(`/support/api/polls/${p.id}/vote`, { option: i });
                if (err) { btn.disabled = false; li.querySelector('.poll-msg').textContent = err; }
            });
            li.append(btn);
        }
        li.append(el('p', 'board-note poll-meta', `${p.total} vote${p.total === 1 ? '' : 's'}${p.open ? '' : ' - closed'}${p.myVote !== null && p.open ? ' - click another answer to change your vote' : ''}`));
        li.append(el('p', 'account-msg poll-msg'));
        list.append(li);
    }
}

function renderSuggestions(list, d, canAct) {
    list.textContent = '';
    if (d.suggestions.length === 0) list.append(el('li', 'board-empty', 'No suggestions yet. Be the first.'));
    for (const s of d.suggestions) {
        const li = el('li', 'mc-panel suggestion');
        const vote = el('button', s.voted ? 'vote-btn is-on' : 'vote-btn', `\u25B2 ${s.votes}`);
        vote.type = 'button';
        vote.disabled = !canAct;
        vote.setAttribute('aria-label', `${s.voted ? 'Take back your upvote' : 'Upvote'} (${s.votes})`);
        vote.addEventListener('click', async () => {
            vote.disabled = true;
            const err = await communityPost(`/support/api/suggestions/${s.id}/vote`, {});
            if (err) { vote.disabled = false; vote.textContent = err; }
        });
        const body = el('div', 'suggestion-body');
        const head = el('div', 'suggestion-head');
        head.append(el('strong', null, s.title));
        if (s.status !== 'open') head.append(el('span', `status-chip is-${s.status}`, d.statuses[s.status] || s.status));
        body.append(head);
        if (s.text) body.append(el('p', 'suggestion-text', s.text));
        body.append(el('p', 'board-note', `From ${s.name}`));
        li.append(vote, body);
        list.append(li);
    }
}

function renderBounties(list, d) {
    list.textContent = '';
    if (d.bounties.length === 0) list.append(el('li', 'board-empty', 'No bounties right now.'));
    for (const b of d.bounties) {
        const li = el('li', b.state === 'claimed' ? 'mc-panel bounty is-claimed' : 'mc-panel bounty');
        const head = el('div', 'suggestion-head');
        const target = el('a', 'bounty-target', b.target);
        target.href = `/player/${encodeURIComponent(b.target)}`;
        head.append(el('span', null, 'Bounty on '), target);
        if (b.state === 'claimed') head.append(el('span', 'status-chip is-done', b.claimedBy ? `Claimed by ${b.claimedBy}` : 'Claimed'));
        li.append(head, el('p', 'bounty-reward', `Reward: ${b.reward}`));
        if (b.note) li.append(el('p', 'suggestion-text', b.note));
        li.append(el('p', 'board-note', `Posted by ${b.name}`));
        list.append(li);
    }
}

function renderCommunity() {
    const d = community.data;
    const loggedIn = Boolean(account.me);
    const blocked = Boolean(d && d.me && d.me.blocked);
    const canAct = loggedIn && !blocked;

    for (const p of document.querySelectorAll('.community-login')) p.hidden = loggedIn;
    const blockedNote = document.querySelector('.community-blocked');
    if (blockedNote) blockedNote.hidden = !blocked;
    for (const id of ['suggest-form', 'bounty-form', 'share-form']) {
        const f = document.getElementById(id);
        if (f) f.hidden = !canAct;
    }
    const view = document.getElementById('community');
    if (!view) return;
    for (const b of view.querySelectorAll('.community-tabs .tab-btn')) {
        const on = b.dataset.tab === community.tab;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', String(on));
    }
    for (const pane of view.querySelectorAll('.community-pane')) pane.hidden = pane.dataset.pane !== community.tab;
    if (!community.loaded) return;
    if (!d) {
        const list = view.querySelector('.poll-list');
        list.textContent = '';
        list.append(el('li', 'board-empty', 'This can\'t be loaded right now.'));
        return;
    }
    renderPolls(view.querySelector('.poll-list'), d, canAct);
    renderSuggestions(view.querySelector('.suggestion-list'), d, canAct);
    renderBounties(view.querySelector('.bounty-list'), d);
}

async function loadCommunity() {
    try {
        const res = await fetch('/support/community', { credentials: 'same-origin', cache: 'no-store' });
        community.data = res.ok ? await res.json() : null;
    } catch (e) {
        community.data = null;
    }
    community.loaded = true;
    renderCommunity();
}

function initCommunity() {
    const view = document.getElementById('community');
    if (!view) return;
    for (const b of view.querySelectorAll('.community-tabs .tab-btn')) {
        b.addEventListener('click', () => { community.tab = b.dataset.tab; renderCommunity(); });
    }
    for (const b of document.querySelectorAll('.community-login-btn')) b.addEventListener('click', openAccount);

    const bindForm = (id, url, fields) => {
        const form = document.getElementById(id);
        form.addEventListener('submit', async e => {
            e.preventDefault();
            const msg = form.querySelector('.account-msg');
            const submit = form.querySelector('button[type="submit"]');
            submit.disabled = true;
            msg.textContent = '';
            const err = await communityPost(url, Object.fromEntries(fields.map(f => [f, form.elements[f].value])));
            submit.disabled = false;
            if (err) { msg.textContent = err; return; }
            form.reset();
        });
    };
    bindForm('suggest-form', '/support/api/suggestions', ['title', 'text']);
    bindForm('bounty-form', '/support/api/bounties', ['target', 'reward', 'note']);

    const share = document.getElementById('share-form');
    share.addEventListener('submit', async e => {
        e.preventDefault();
        const msg = share.querySelector('.account-msg');
        const file = document.getElementById('share-file').files[0];
        if (!file) { msg.textContent = 'Choose an image first.'; return; }
        if (file.size > 10 * 1024 * 1024) { msg.textContent = 'That file is over 10 MB.'; return; }
        const form = new FormData();
        form.append('caption', document.getElementById('share-caption').value);
        form.append('image', file);
        const submit = share.querySelector('button[type="submit"]');
        submit.disabled = true;
        msg.textContent = 'Sending...';
        try {
            const res = await fetch('/support/api/screenshots', { method: 'POST', credentials: 'same-origin', body: form });
            let data = {};
            try { data = await res.json(); } catch (err) { /* empty body */ }
            if (!res.ok) { msg.textContent = data.error || 'That didn\'t work. Try again in a minute.'; return; }
            share.reset();
            msg.textContent = 'Sent. It will show in the gallery once the owner approves it.';
        } catch (err) {
            msg.textContent = 'The website can\'t be reached right now. Try again in a minute.';
        } finally {
            submit.disabled = false;
        }
    });
}

function initPlayerFind() {
    const form = document.getElementById('board-find');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = form.querySelector('input').value.trim();
        if (!/^[A-Za-z0-9_.]{1,16}$/.test(name)) return;
        goTo(`/player/${name}`);
    });
}

async function loadLeaderboard() {
    if (leaderboard.data && Date.now() - leaderboard.loadedAt < 60000) return renderLeaderboard();
    try {
        const res = await fetch('/support/leaderboard', { cache: 'no-cache' });
        if (!res.ok) throw new Error('bad status');
        leaderboard.data = await res.json();
        leaderboard.loadedAt = Date.now();
    } catch (e) {
        leaderboard.data = null;
    }
    renderLeaderboard();
}

document.addEventListener('DOMContentLoaded', () => {
    updateHeroMOTD();
    updateDeathMessage();
    initGallery();
    loadNews();
    initCopyButton();
    initDupePicker();
    initHotbarKeys();
    initRouter();
    initAccount();
    initPlayerFind();
    initCommunity();
    initHotbarLift();
    initGraphs();
    updateServerStatus();
    updateDonationMonth();
    updateLiveChat();

    setInterval(updateServerStatus, 60000);
    // The kill feed refreshes while the Server screen is open
    setInterval(() => { if (document.querySelector('#server.view.active')) loadKills(); }, 30000);
    setInterval(updateLiveChat, 10000);
});
