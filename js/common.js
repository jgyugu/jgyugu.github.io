// js/common.js

// 当前页面是否在 posts/ 目录下
const IN_POSTS = window.location.pathname.includes('/posts/');
// 相对根目录的前缀：首页是 './'，文章页是 '../'
const ROOT = IN_POSTS ? '../' : './';

const SITE = {
    name: 'ethan_648ha的博客',
    footer: '© 2026 · GitHub Pages 搭建',
    github: 'https://github.com/jgyugu/jgyugu.github.io',
    bilibili: 'https://space.bilibili.com/3546691672213847',
    postsDir: 'posts/',
    postsJson: 'posts/posts.json',
    sprite: 'assets/ethan648ha.png'
};

// GitHub mark
const GITHUB_ICON = `
<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
</svg>`;

// 哔哩哔哩（小电视）
const BILIBILI_ICON = `
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M3.73252 2.67094C3.33229 2.28484 3.33229 1.64373 3.73252 1.25764C4.11291 0.890684 4.71552 0.890684 5.09591 1.25764L7.21723 3.30403C7.27749 3.36218 7.32869 3.4261 7.37081 3.49407H10.5789C10.6211 3.4261 10.6723 3.36218 10.7325 3.30403L12.8538 1.25764C13.2342 0.890684 13.8368 0.890684 14.2172 1.25764C14.6175 1.64373 14.6175 2.28484 14.2172 2.67094L13.364 3.49407H14C16.2091 3.49407 18 5.28493 18 7.49407V12.9996C18 15.2087 16.2091 16.9996 14 16.9996H4C1.79086 16.9996 0 15.2087 0 12.9996V7.49406C0 5.28492 1.79086 3.49407 4 3.49407H4.58579L3.73252 2.67094ZM4 5.42343C2.89543 5.42343 2 6.31886 2 7.42343V13.0702C2 14.1748 2.89543 15.0702 4 15.0702H14C15.1046 15.0702 16 14.1748 16 13.0702V7.42343C16 6.31886 15.1046 5.42343 14 5.42343H4ZM5 9.31747C5 8.76519 5.44772 8.31747 6 8.31747C6.55228 8.31747 7 8.76519 7 9.31747V10.2115C7 10.7638 6.55228 11.2115 6 11.2115C5.44772 11.2115 5 10.7638 5 10.2115V9.31747ZM12 8.31747C11.4477 8.31747 11 8.76519 11 9.31747V10.2115C11 10.7638 11.4477 11.2115 12 11.2115C12.5523 11.2115 13 10.7638 13 10.2115V9.31747C13 8.76519 12.5523 8.31747 12 8.31747Z" fill="currentColor"/>
</svg>`;

// 页脚图标链接（要加新平台就往这里塞一条）
const FOOTER_LINKS = [
    { href: SITE.github,   title: 'GitHub 仓库', icon: GITHUB_ICON },
    { href: SITE.bilibili, title: '哔哩哔哩主页', icon: BILIBILI_ICON }
];

// 注入 favicon
function injectFavicon() {
    if (document.querySelector('link[rel~="icon"]')) return;
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = ROOT + 'favicon.ico';
    link.sizes = 'any';
    document.head.appendChild(link);
}

// 渲染页脚
function renderFooter() {
    const footerEl = document.querySelector('footer');
    if (!footerEl) return;

    const icons = FOOTER_LINKS.map(l => `
        <a class="footer-icon"
           href="${l.href}"
           target="_blank"
           rel="noopener noreferrer"
           title="${l.title}"
           aria-label="${l.title}">${l.icon}</a>
    `).join('');

    footerEl.innerHTML = `
        <p class="footer-inner">
            <span>${SITE.footer}</span>
            ${icons}
        </p>
    `;
}

// 渲染首页文章列表
async function renderPosts() {
    const listEl = document.querySelector('.post-list');
    if (!listEl) return;

    try {
        const res = await fetch(SITE.postsJson);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();

        const posts = data.posts.sort((a, b) => b.date.localeCompare(a.date));

        listEl.innerHTML = posts.map(p => `
            <li>
                <a href="${SITE.postsDir}${p.file}">${p.title}</a>
                <span class="date">${p.date}</span>
            </li>
        `).join('');

    } catch (err) {
        listEl.innerHTML = '<li>加载文章失败...</li>';
        console.error('加载文章失败：', err);
    }
}

// ===== 像素角色：自主游走 / 拖动 / 悬停 / 对话 =====
const BUDDY_ROWS = { down: 0, left: 1, right: 2, up: 3 };
const BUDDY_KEYS = {
    arrowup: 'up', w: 'up',
    arrowdown: 'down', s: 'down',
    arrowleft: 'left', a: 'left',
    arrowright: 'right', d: 'right'
};
const BUDDY_LINES = [
    '你好，我会自己逛逛',
    '今天写点什么…',
    '这里挺安静的',
    '要不要去看看文章',
    '摸鱼中…',
    '代码能跑就别动',
    '我迷路了，但没关系（',
    '欢迎来我的小站！',
    '再往下翻一翻？'
];
const BUDDY_POSITION_KEY = 'ethan648ha:position';
const BUDDY_IDLE_COOLDOWN = 800;
const BUDDY_EASTER_JUMPS = 30;
const BUDDY_EASTER_TIMEOUT = 5000;
const BUDDY_DRAG_LINES = [
    '哎哎哎——轻点！',
    '别拽我，我在呢',
    '手感不错（',
    '放我下来'
];
const BUDDY_DELETE_LINES = [
    '别删我！',
    '不要啊——',
    '我哪里做错了？',
    '手下留情！'
];
const BUDDY_DELETE_CONFIRM_LINES = [
    '再见了…',
    '下次见',
    '就这样吧'
];
const BUDDY_GRAVITY_ON_LINES = [
    '重力启动，我贴地走',
    '只能在底部晃悠了',
    '地心引力，启动！'
];
const BUDDY_GRAVITY_OFF_LINES = [
    '重力解除！',
    '终于自由了'
];
const BUDDY_KEYBOARD_ON_LINES = [
    '键盘交给你了',
    '按方向键试试',
    '我听指挥'
];
const BUDDY_KEYBOARD_OFF_LINES = [
    '键盘控制关闭',
    '我自己走就行',
    '不听了，我自己来'
];
const BUDDY_EASTER_LINES = [
    '你若三冬来',
    '换我一身雪白',
    '相思风中开'
];

function initPixelBuddy() {
    if (document.getElementById('pixel-buddy')) return;

    const root = document.createElement('div');
    root.id = 'pixel-buddy';

    const sprite = document.createElement('div');
    sprite.className = 'pixel-buddy__sprite';
    sprite.style.backgroundImage = `url("${ROOT}${SITE.sprite}")`;
    sprite.tabIndex = 0;
    sprite.setAttribute('role', 'img');
    sprite.setAttribute('aria-label', 'ethan_648ha');

    const bubble = document.createElement('div');
    bubble.className = 'pixel-buddy__bubble';
    bubble.setAttribute('aria-live', 'polite');

    const nameTag = document.createElement('div');
    nameTag.className = 'pixel-buddy__name';
    nameTag.textContent = 'ethan_648ha';

    const eggHead = document.createElement('div');
    eggHead.className = 'pixel-buddy__egg pixel-buddy__egg--head';
    eggHead.textContent = '😭';

    const eggHandLeft = document.createElement('div');
    eggHandLeft.className = 'pixel-buddy__egg pixel-buddy__egg--hand-left';
    eggHandLeft.textContent = '✋';

    const eggHandRight = document.createElement('div');
    eggHandRight.className = 'pixel-buddy__egg pixel-buddy__egg--hand-right';
    eggHandRight.textContent = '✋';

    root.append(sprite, bubble, nameTag, eggHead, eggHandLeft, eggHandRight);
    document.body.appendChild(root);

    const random = (min, max) => min + Math.random() * (max - min);
    let size = sprite.getBoundingClientRect().width || 96;
    const bottomY = () => Math.max(8, window.innerHeight - size - 8);
    let x = Math.max(8, window.innerWidth - size - 24);
    let y = Math.max(8, window.innerHeight - size - 32);

    const saved = (() => {
        try {
            const raw = localStorage.getItem(BUDDY_POSITION_KEY);
            if (!raw) return null;
            const value = JSON.parse(raw);
            return Number.isFinite(value.x) && Number.isFinite(value.y) ? value : null;
        } catch (err) {
            return null;
        }
    })();
    let direction = 'down';
    let gravityOn = false;
    let keyboardOn = false;
    let muted = false;
    let standStill = false;
    let vy = 0;
    let jumpActive = false;
    let jumpBaseY = 0;
    if (saved) {
        x = saved.x;
        y = saved.y;
        if (Object.prototype.hasOwnProperty.call(BUDDY_ROWS, saved.direction)) {
            direction = saved.direction;
        }
        gravityOn = saved.gravity === true;
        keyboardOn = saved.keyboard === true;
        muted = saved.muted === true;
        standStill = saved.halt === true;
    }

    let lastSave = 0;
    let stateDirty = false;
    let alive = true;
    const saveState = () => {
        try {
            localStorage.setItem(
                BUDDY_POSITION_KEY,
                JSON.stringify({ x, y, direction, gravity: gravityOn, keyboard: keyboardOn, muted, halt: standStill })
            );
        } catch (err) {
            // 存储不可用时静默降级，不影响角色行为
        }
    };

    const menu = document.createElement('div');
    menu.className = 'pixel-buddy__menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = `
        <button type="button" data-action="stand" role="menuitem">${standStill ? '✓ 止步' : '止步'}</button>
        <button type="button" data-action="gravity" role="menuitem">${gravityOn ? '✓ 重力' : '重力'}</button>
        <button type="button" data-action="keyboard" role="menuitem">${keyboardOn ? '✓ 控制' : '控制'}</button>
        <button type="button" data-action="mute" role="menuitem">${muted ? '✓ 闭嘴' : '闭嘴'}</button>
        <button type="button" data-action="delete" role="menuitem">删除</button>
    `;
    document.body.appendChild(menu);

    const closeMenu = () => {
        menu.classList.remove('is-open');
        menuHovered = false;
        if (deleteHoverTimer) {
            clearTimeout(deleteHoverTimer);
            deleteHoverTimer = 0;
        }
    };
    const openMenu = (clientX, clientY) => {
        menu.classList.add('is-open');
        const left = Math.min(clientX, window.innerWidth - menu.offsetWidth - 8);
        const top = Math.min(clientY, window.innerHeight - menu.offsetHeight - 8);
        menu.style.left = `${Math.max(8, left)}px`;
        menu.style.top = `${Math.max(8, top)}px`;
    };

    const showDisconnectOverlay = () => {
        const overlay = document.createElement('div');
        overlay.className = 'disconnect-overlay';
        overlay.innerHTML = `<img src="${ROOT}assets/277.jpg" alt="连接已断开">`;
        document.body.appendChild(overlay);
        requestAnimationFrame(() => overlay.classList.add('is-visible'));
    };

    const startPageCollapse = () => {
        const skipTags = new Set(['SCRIPT', 'STYLE', 'LINK', 'NOSCRIPT', 'TEMPLATE']);
        const nodes = Array.from(document.body.querySelectorAll('*'))
            .filter(el => !skipTags.has(el.tagName) && !el.closest('#pixel-buddy'))
            .map(el => {
                let depth = 0;
                let current = el;
                while (current.parentElement) {
                    depth += 1;
                    current = current.parentElement;
                }
                return { el, depth };
            })
            .sort((a, b) => b.depth - a.depth || Math.random() - 0.5);

        nodes.forEach(({ el }, index) => {
            const delay = index * 26 + Math.random() * 140;
            setTimeout(() => {
                el.classList.add('page-collapse');
                setTimeout(() => {
                    el.style.visibility = 'hidden';
                }, 480);
            }, delay);
        });

        const total = nodes.length * 26 + 700;
        setTimeout(showDisconnectOverlay, total);
    };

    let frame = 1;
    let frameClock = 0;
    let dragging = false;
    let hovered = false;
    let menuHovered = false;
    const pressed = new Set();
    let grabX = 0;
    let grabY = 0;
    let dragStartedAt = 0;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragSpoke = false;
    let last = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let autoTarget = null;
    let autoWait = 1200;
    let manualUntil = 0;
    let nextSpeechAt = last + 1800;
    let speechUntil = 0;
    let pendingSpeech = null;
    let deleteHoverTimer = 0;
    let easterJumps = 0;
    let lastEasterJumpAt = 0;
    let eggActive = false;
    let typewriterActive = false;
    let typewriterLine = 0;
    let typewriterPhase = 'typing';
    let typewriterShown = 0;
    let typewriterLastAt = 0;
    let typewriterPhaseUntil = 0;
    let lastLine = '';

    const pickTarget = () => {
        const minX = window.innerWidth * 0.2;
        if (gravityOn) {
            return {
                x: random(minX, Math.max(minX, window.innerWidth - size - minX)),
                y: bottomY()
            };
        }
        const maxX = Math.max(minX, window.innerWidth - size - minX);
        const minY = window.innerHeight * 0.45;
        const maxY = Math.max(minY, Math.min(window.innerHeight - size - 8, window.innerHeight * 0.9));
        return {
            x: random(minX, maxX),
            y: random(minY, maxY)
        };
    };

    const showSpeech = (now, lines) => {
        let line = lines[Math.floor(Math.random() * lines.length)];
        if (line === lastLine && lines.length > 1) {
            line = lines[(lines.indexOf(line) + 1) % lines.length];
        }
        lastLine = line;
        bubble.textContent = line;
        bubble.classList.add('is-visible');
        speechUntil = now + Math.min(5200, 2300 + line.length * 130);
    };

    const say = (now, lines = BUDDY_LINES) => {
        if (muted || eggActive || typewriterActive) return;
        if (speechUntil > now) {
            pendingSpeech = lines;
            return;
        }
        showSpeech(now, lines);
    };

    const triggerEgg = () => {
        eggActive = true;
        easterJumps = 0;
        root.classList.add('is-egg');
        pendingSpeech = null;
        if (muted) {
            speechUntil = 0;
            setTimeout(() => {
                if (!eggActive) return;
                eggActive = false;
                root.classList.remove('is-egg');
            }, 3000);
            return;
        }
        typewriterActive = true;
        typewriterLine = 0;
        typewriterPhase = 'typing';
        typewriterShown = 0;
        typewriterLastAt = performance.now();
        typewriterPhaseUntil = 0;
        bubble.textContent = '';
        bubble.classList.add('is-visible', 'is-typewriter');
        speechUntil = Number.MAX_SAFE_INTEGER;
    };

    const jump = () => {
        if (jumpActive) return;
        if (gravityOn && y < bottomY() - 1) return;
        jumpActive = true;
        jumpBaseY = gravityOn ? bottomY() : y;
        vy = -520;

        if (!eggActive && keyboardOn && gravityOn && direction === 'down') {
            const now = performance.now();
            if (now - lastEasterJumpAt > BUDDY_EASTER_TIMEOUT) easterJumps = 0;
            easterJumps += 1;
            lastEasterJumpAt = now;
            if (easterJumps >= BUDDY_EASTER_JUMPS) triggerEgg();
        }
    };

    const clickAtFeet = () => {
        const feetX = Math.min(window.innerWidth - 1, Math.max(0, x + size / 2));
        const feetY = Math.min(window.innerHeight - 1, Math.max(0, y + size - 4));
        const stack = document.elementsFromPoint
            ? document.elementsFromPoint(feetX, feetY)
            : [document.elementFromPoint(feetX, feetY)].filter(Boolean);

        for (const el of stack) {
            if (!el || el.closest('#pixel-buddy, .pixel-buddy__menu, .disconnect-overlay')) continue;
            const target = el.closest('a, button, input, select, textarea, label, [role="button"], [onclick]');
            if (!target) continue;

            const options = {
                bubbles: true,
                cancelable: true,
                view: window,
                button: 0,
                clientX: feetX,
                clientY: feetY
            };
            target.dispatchEvent(new MouseEvent('mousedown', options));
            target.dispatchEvent(new MouseEvent('mouseup', options));
            target.dispatchEvent(new MouseEvent('click', options));
            return;
        }
    };

    const clamp = () => {
        x = Math.min(Math.max(x, 8), Math.max(8, window.innerWidth - size - 8));
        y = Math.min(Math.max(y, 8), Math.max(8, window.innerHeight - size - 8));
    };

    const render = () => {
        root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        sprite.style.backgroundPosition =
            `${-frame * size}px ${-BUDDY_ROWS[direction] * size}px`;
    };

    sprite.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        dragging = true;
        autoTarget = null;
        const now = performance.now();
        dragStartedAt = now;
        dragStartX = x;
        dragStartY = y;
        dragSpoke = false;
        manualUntil = now + 2500;
        grabX = event.clientX - x;
        grabY = event.clientY - y;
        sprite.setPointerCapture(event.pointerId);
        sprite.classList.add('is-dragging');
    });

    sprite.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        x = event.clientX - grabX;
        y = event.clientY - grabY;
    });

    const endDrag = (event) => {
        if (!dragging) return;
        dragging = false;
        sprite.classList.remove('is-dragging');
        vy = 0;
        jumpActive = false;
        autoTarget = null;
        manualUntil = performance.now() + BUDDY_IDLE_COOLDOWN;
        if (sprite.hasPointerCapture(event.pointerId)) {
            sprite.releasePointerCapture(event.pointerId);
        }
    };
    sprite.addEventListener('pointerup', endDrag);
    sprite.addEventListener('pointercancel', endDrag);

    sprite.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        openMenu(event.clientX, event.clientY);
    });

    menu.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;
        let keepOpen = false;

        if (button.dataset.action === 'stand') {
            keepOpen = true;
            standStill = !standStill;
            button.textContent = standStill ? '✓ 止步' : '止步';
            if (standStill) {
                autoTarget = null;
                frame = 1;
            }
            stateDirty = true;
            saveState();
        } else if (button.dataset.action === 'gravity') {
            keepOpen = true;
            gravityOn = !gravityOn;
            button.textContent = gravityOn ? '✓ 重力' : '重力';
            vy = 0;
            if (gravityOn) {
                direction = 'down';
                frame = 1;
            }
            say(performance.now(), gravityOn ? BUDDY_GRAVITY_ON_LINES : BUDDY_GRAVITY_OFF_LINES);
            nextSpeechAt = performance.now() + random(6000, 10000);
            stateDirty = true;
            saveState();
        } else if (button.dataset.action === 'keyboard') {
            keepOpen = true;
            keyboardOn = !keyboardOn;
            button.textContent = keyboardOn ? '✓ 控制' : '控制';
            if (!keyboardOn) pressed.clear();
            say(performance.now(), keyboardOn ? BUDDY_KEYBOARD_ON_LINES : BUDDY_KEYBOARD_OFF_LINES);
            nextSpeechAt = performance.now() + random(6000, 10000);
            stateDirty = true;
            saveState();
        } else if (button.dataset.action === 'mute') {
            keepOpen = true;
            muted = !muted;
            button.textContent = muted ? '✓ 闭嘴' : '闭嘴';
            if (muted) {
                bubble.classList.remove('is-visible');
                speechUntil = 0;
                pendingSpeech = null;
                typewriterActive = false;
                if (eggActive) {
                    eggActive = false;
                    root.classList.remove('is-egg');
                }
            } else {
                nextSpeechAt = performance.now() + random(4000, 7000);
            }
            stateDirty = true;
            saveState();
        } else if (button.dataset.action === 'delete') {
            say(performance.now(), BUDDY_DELETE_CONFIRM_LINES);
            alive = false;
            root.classList.add('is-leaving');
            setTimeout(() => {
                root.remove();
                menu.remove();
                setTimeout(startPageCollapse, 1200);
            }, 320);
        }

        if (!keepOpen) closeMenu();
    });

    menu.addEventListener('mouseenter', () => {
        menuHovered = true;
    });

    menu.addEventListener('mouseleave', () => {
        menuHovered = false;
        autoTarget = null;
        manualUntil = performance.now() + BUDDY_IDLE_COOLDOWN;
    });

    const deleteButton = menu.querySelector('[data-action="delete"]');
    deleteButton.addEventListener('mouseenter', () => {
        if (deleteHoverTimer) clearTimeout(deleteHoverTimer);
        deleteHoverTimer = setTimeout(() => {
            deleteHoverTimer = 0;
            const now = performance.now();
            say(now, BUDDY_DELETE_LINES);
            nextSpeechAt = now + random(6000, 10000);
        }, 500);
    });

    deleteButton.addEventListener('mouseleave', () => {
        if (deleteHoverTimer) {
            clearTimeout(deleteHoverTimer);
            deleteHoverTimer = 0;
        }
    });

    document.addEventListener('pointerdown', (event) => {
        if (!menu.contains(event.target)) closeMenu();
    }, true);

    const isTyping = (event) => {
        const target = event.target;
        return target && (
            target.isContentEditable ||
            /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
        );
    };

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
            return;
        }
        if (!keyboardOn || isTyping(event)) return;
        if (event.code === 'Space' || event.key === ' ') {
            event.preventDefault();
            jump();
            return;
        }
        let dir = BUDDY_KEYS[event.key.toLowerCase()];
        if (!dir) return;
        if (gravityOn && dir === 'up') {
            event.preventDefault();
            jump();
            return;
        }
        if (gravityOn && dir === 'down') {
            event.preventDefault();
            direction = 'down';
            frame = 1;
            stateDirty = true;
            return;
        }
        event.preventDefault();
        pressed.add(dir);
        autoTarget = null;
        manualUntil = performance.now() + 2500;
    });

    window.addEventListener('keyup', (event) => {
        const dir = BUDDY_KEYS[event.key.toLowerCase()];
        if (!dir) return;
        pressed.delete(dir);
        if (pressed.size === 0) {
            autoTarget = null;
            manualUntil = performance.now() + BUDDY_IDLE_COOLDOWN;
        }
    });

    window.addEventListener('blur', () => {
        pressed.clear();
        autoTarget = null;
        manualUntil = performance.now() + BUDDY_IDLE_COOLDOWN;
    });
    window.addEventListener('scroll', closeMenu, true);

    sprite.addEventListener('mouseenter', () => {
        hovered = true;
        autoTarget = null;
    });

    sprite.addEventListener('mouseleave', () => {
        hovered = false;
        autoTarget = null;
        manualUntil = performance.now() + BUDDY_IDLE_COOLDOWN;
    });

    window.addEventListener('resize', () => {
        const next = sprite.getBoundingClientRect().width || 96;
        if (Math.abs(next - size) > 0.5) size = next;
        autoTarget = null;
        clamp();
        if (gravityOn && y > bottomY()) y = bottomY();
        closeMenu();
    });

    window.addEventListener('pagehide', saveState);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) saveState();
    });

    clamp();
    render();

    const tick = (now) => {
        if (!alive) return;
        const delta = Math.min(now - last, 64);
        last = now;
        const prevX = x;
        const prevY = y;
        const prevDirection = direction;

        let dx = 0;
        let dy = 0;
        let speed = 75;
        const falling = gravityOn && !dragging && !jumpActive && y < bottomY() - 0.5;

        if (dragging) {
            manualUntil = now + 2500;
            if (!dragSpoke &&
                now - dragStartedAt >= 300 &&
                Math.hypot(x - dragStartX, y - dragStartY) >= 3) {
                dragSpoke = true;
                say(now, BUDDY_DRAG_LINES);
                nextSpeechAt = now + random(5500, 9000);
            }
        } else if (keyboardOn && pressed.size > 0) {
            manualUntil = now + 2500;
            if (pressed.has('left')) dx -= 1;
            if (pressed.has('right')) dx += 1;
            if (!gravityOn) {
                if (pressed.has('up')) dy -= 1;
                if (pressed.has('down')) dy += 1;
            }
            speed = 150;
        } else if (!standStill && !jumpActive && !hovered && !menuHovered && now >= manualUntil && !reducedMotion) {
            if (gravityOn && falling) {
                direction = 'down';
            } else {
                if (!autoTarget) {
                    autoWait -= delta;
                    if (autoWait <= 0) autoTarget = pickTarget();
                }

                if (autoTarget) {
                    const targetDx = autoTarget.x - x;
                    const targetDy = autoTarget.y - y;
                    const distance = Math.hypot(targetDx, targetDy);
                    if (distance < 5) {
                        autoTarget = null;
                        autoWait = random(1400, 3600);
                    } else {
                        dx = targetDx / distance;
                        dy = targetDy / distance;
                    }
                }
            }
        }

        if (dx || dy) {
            const length = Math.hypot(dx, dy);
            const step = (speed * delta) / 1000 / length;
            x += dx * step;
            y += dy * step;
            direction = Math.abs(dy) >= Math.abs(dx)
                ? (dy < 0 ? 'up' : 'down')
                : (dx < 0 ? 'left' : 'right');
            frameClock += delta;
            if (frameClock >= 130) {
                frameClock %= 130;
                frame = (frame + 1) % 3;
            }
        } else {
            if (falling) direction = 'down';
            frame = 1;
            frameClock = 0;
        }

        if (gravityOn && !dragging) {
            vy += 1600 * delta / 1000;
            y += vy * delta / 1000;
            if (y >= bottomY()) {
                y = bottomY();
                vy = 0;
                jumpActive = false;
            }
        } else if (jumpActive) {
            vy += 1600 * delta / 1000;
            y += vy * delta / 1000;
            if (y >= jumpBaseY) {
                y = jumpBaseY;
                vy = 0;
                jumpActive = false;
                if (keyboardOn) clickAtFeet();
            }
        } else {
            vy = 0;
        }

        if (typewriterActive) {
            const line = BUDDY_EASTER_LINES[typewriterLine] || '';
            if (typewriterPhase === 'typing') {
                if (now - typewriterLastAt >= 90) {
                    typewriterShown = Math.min(typewriterShown + 1, line.length);
                    bubble.textContent = line.slice(0, typewriterShown);
                    typewriterLastAt = now;
                    if (typewriterShown >= line.length) {
                        typewriterPhase = 'hold';
                        typewriterPhaseUntil = now + 2200;
                    }
                }
            } else if (typewriterPhase === 'hold') {
                if (now >= typewriterPhaseUntil) {
                    bubble.classList.remove('is-visible');
                    if (typewriterLine < BUDDY_EASTER_LINES.length - 1) {
                        typewriterPhase = 'gap';
                        typewriterPhaseUntil = now + 350;
                    } else {
                        typewriterActive = false;
                        eggActive = false;
                        bubble.classList.remove('is-typewriter');
                        root.classList.remove('is-egg');
                        speechUntil = 0;
                        nextSpeechAt = now + random(5000, 9000);
                    }
                }
            } else if (typewriterPhase === 'gap' && now >= typewriterPhaseUntil) {
                typewriterLine += 1;
                typewriterPhase = 'typing';
                typewriterShown = 0;
                typewriterLastAt = now;
                bubble.textContent = '';
                bubble.classList.add('is-visible');
            }
        }

        if (!eggActive && !typewriterActive && !dragging && !standStill && !pendingSpeech && now >= nextSpeechAt) {
            say(now);
            nextSpeechAt = now + random(7000, 12000);
        }
        if (speechUntil && now >= speechUntil) {
            bubble.classList.remove('is-visible');
            speechUntil = 0;
            if (pendingSpeech && !muted) {
                const lines = pendingSpeech;
                pendingSpeech = null;
                showSpeech(now, lines);
            }
        }

        clamp();
        if (gravityOn && !dragging && y > bottomY()) {
            y = bottomY();
            vy = 0;
            jumpActive = false;
        }
        render();

        if (x !== prevX || y !== prevY || direction !== prevDirection) stateDirty = true;
        if (stateDirty && now - lastSave > 400) {
            saveState();
            lastSave = now;
            stateDirty = false;
        }

        requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
}

injectFavicon();

document.addEventListener('DOMContentLoaded', function() {

    renderPosts();

    const titleEl = document.querySelector('title');
    if (titleEl) {
        const currentTitle = titleEl.textContent;
        if (currentTitle === SITE.name || currentTitle === '首页') {
            titleEl.textContent = SITE.name;
        } else if (!currentTitle.includes(SITE.name)) {
            titleEl.textContent = currentTitle + ' - ' + SITE.name;
        }
    }

    renderFooter();
    initPixelBuddy();

    const backLink = document.querySelector('.back-link');
    if (backLink) {
        backLink.href = ROOT + 'index.html';
    }
});