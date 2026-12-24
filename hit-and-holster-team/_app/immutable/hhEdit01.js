/* Layout editor bridge for the team build (2026-12-12, the designer: "inside layout editing give me full control over each
   element of the betting UI"). The Layouts tab loads team/play.html?size=<id> in frames; this script answers its
   window.__hhEdit calls and talks back through parent.__hhFrame, the same protocol the older "My build" used.
   Edits are offsets on the game's HUD layout (design units: 1920 wide landscape, 1080 wide upright), kept per size in
   localStorage 'hh.layouts' under hud.t, and applied through the game's hudLayout hook (globalThis.__hhHud). */
(function () {
	const qs = new URLSearchParams(location.search);
	const SIZE = qs.get('size');
	const inEditor = !!SIZE && window.parent !== window && !!window.parent.__hhFrame;
	const post = (m) => { try { window.parent.__hhFrame(Object.assign({ size: SIZE }, m)); } catch (e) {} };
	const clone = (o) => JSON.parse(JSON.stringify(o || {}));

	// the size's saved or draft layout
	let hud = {};
	try {
		const st = JSON.parse(localStorage.getItem('hh.layouts') || '{}');
		const v = (st.drafts && st.drafts[SIZE]) || (st.sizes && st.sizes[SIZE]) || {};
		hud = clone(v.hud);
	} catch (e) {}
	const T = () => (hud.t = hud.t || {});

	// ---- edits built into the game, per screen size, from the designer's Copy layout (2026-12-13 01:35) ----
	// Real play has no ?size=, so it uses the preset matching the screen exactly (±3 px), else the nearest one of the same
	// orientation by shape, then by width. stake-desktop's "Bet − / +" move (188, −372) is left out: it would lift the
	// buttons off the desktop bar into the reels.
	const BUILT = {"stake-mobile-l":{"w":425,"h":812,"t":{"bet":{"x":11,"y":-34},"betBtns":{"y":-52},"turbo":{"y":-52},"auto":{"y":-52},"spin":{"y":-52},"sound":{"x":-14,"y":-15},"info":{"x":-14,"y":-58,"s":0.8187}}},"stake-mobile-m":{"w":375,"h":667,"t":{"info":{"y":-1},"logo":{"y":56},"win":{"x":1,"y":15},"bet":{"y":-1},"dock0":{"y":13},"balance":{"y":12},"buy":{"y":6},"extra":{"y":6},"sound":{"y":3}}},"stake-mobile-s":{"w":320,"h":568,"t":{"sound":{"y":21},"dock0":{"y":25},"win":{"y":26},"balance":{"y":17},"extra":{"y":18},"buy":{"y":21},"board":{"y":11}}},"stake-popout-s":{"w":400,"h":225,"t":{}},"stake-popout-l":{"w":800,"h":450,"t":{}},"desktop":{"w":1280,"h":720,"t":{"win":{"x":60,"y":-1}}},"stake-desktop":{"w":1200,"h":675,"t":{"winValue":{"x":1}}},"fhd":{"w":1920,"h":1080,"t":{}},"stake-laptop":{"w":1024,"h":576,"t":{}},"iphone-15":{"w":393,"h":852,"t":{"betBtns":{"y":-91},"turbo":{"y":-91},"auto":{"y":-91},"spin":{"y":-91},"bet":{"x":31,"y":-39},"sound":{"y":-44},"info":{"x":-2,"y":-65},"dock0":{"x":-2,"y":-24},"win":{"y":-13},"winValue":{"y":-13},"winLabel":{"y":-13},"balValue":{"y":-21},"balLabel":{"y":-25},"balance":{"y":-13}}},"iphone-pro-max":{"w":430,"h":932,"t":{}},"iphone-mini":{"w":375,"h":812,"t":{"betValue":{"x":6},"betLabel":{"x":6,"y":2},"bet":{"x":6,"y":-46},"betBtns":{"y":-86},"turbo":{"y":-86},"auto":{"y":-86},"spin":{"y":-86},"winValue":{"x":2,"y":-19},"winLabel":{"x":2,"y":-19},"balValue":{"x":2,"y":-19},"balLabel":{"x":2,"y":-19},"balance":{"x":2,"y":-19},"win":{"x":2,"y":-19},"dock0":{"x":2,"y":-19},"sound":{"y":-43},"info":{"y":-78}}},"pixel-8":{"w":412,"h":915,"t":{"extra":{"s":1.1052},"balValue":{"y":-38},"balLabel":{"y":-38},"winLabel":{"y":-38},"winValue":{"y":-38},"dock0":{"y":-38},"win":{"sy":0.76},"betBtns":{"x":7,"y":-60},"turbo":{"x":7,"y":-60},"auto":{"x":7,"y":-60},"spin":{"x":7,"y":-60},"bet":{"x":5,"y":-35},"sound":{"y":-21},"info":{"y":-49}}},"galaxy-s23":{"w":360,"h":780,"t":{"dock0":{"x":2,"y":-24},"balance":{"y":-32},"winLabel":{"x":-2},"winValue":{"x":-2},"win":{"x":-2,"y":-28},"sound":{"y":-37},"info":{"y":-65},"betBtns":{"y":-79},"turbo":{"y":-79},"auto":{"y":-79},"spin":{"y":-79}}},"iphone-15-l":{"w":852,"h":393,"t":{}},"pixel-8-l":{"w":915,"h":412,"t":{}},"stake-mobile-l-l":{"w":812,"h":425,"t":{}},"ipad-mini":{"w":768,"h":1024,"t":{}},"ipad-air":{"w":820,"h":1180,"t":{}},"iphone-17":{"w":402,"h":874,"t":{"dock0":{"x":-2,"y":-21},"balance":{"y":-30},"win":{"y":-20},"turbo":{"y":-91},"betBtns":{"y":-91},"auto":{"y":-91},"spin":{"y":-91},"sound":{"y":-33},"info":{"y":-65},"bet":{"y":-48},"buy":{"y":-2},"logo":{"y":67}}},"iphone-17-pro-max":{"w":440,"h":956,"t":{"buy":{"y":-63},"extra":{"y":-63},"dock0":{"y":-46},"balLabel":{"y":-30},"balance":{"y":-23},"win":{"x":-1,"y":-35},"balValue":{"y":-24},"winLabel":{"y":-22},"winValue":{"y":-24},"sound":{"y":-50},"bet":{"y":-60},"info":{"y":-79},"betBtns":{"y":-92},"turbo":{"y":-92},"auto":{"y":-92},"spin":{"y":-92}}},"iphone-17-l":{"w":874,"h":402,"t":{}},"iphone-17-pro-max-l":{"w":956,"h":440,"t":{}},"iphone-pro-max-l":{"w":932,"h":430,"t":{}},"iphone-mini-l":{"w":812,"h":375,"t":{}},"galaxy-s23-l":{"w":780,"h":360,"t":{}},"stake-mobile-m-l":{"w":667,"h":375,"t":{}},"stake-mobile-s-l":{"w":568,"h":320,"t":{}}};
	function pickPreset(w, h) {
		let best = null, bd = 1e9;
		for (const id in BUILT) {
			const p = BUILT[id];
			if ((p.w > p.h) !== (w > h)) continue;
			if (Math.abs(p.w - w) <= 3 && Math.abs(p.h - h) <= 3) return id;
			const d = Math.abs(Math.log((h / w) / (p.h / p.w))) * 20 + Math.abs(Math.log(w / p.w));
			if (d < bd) { bd = d; best = id; }
		}
		return best;
	}
	if (SIZE && !(hud.t && Object.keys(hud.t).length) && BUILT[SIZE]) hud.t = clone(BUILT[SIZE].t);
	let playT = {}, playKey = '';
	function curT() {
		if (SIZE) return hud.t || {};
		const w = innerWidth, h = innerHeight, k = w + 'x' + h;
		if (k !== playKey) { playKey = k; const id = pickPreset(w, h); playT = (id && BUILT[id].t) || {}; globalThis.__hhPreset = id; }
		return playT;
	}

	// elements: id, name, and how an edit maps onto the layout
	const EL = [
		['balance', 'Balance'],
		['win', 'Win'],
		['bet', 'Bet box'],
		['betLabel', 'Bet – "BET" text'],
		['betValue', 'Bet – number'],
		['balLabel', 'Balance – "BALANCE" text'],
		['balValue', 'Balance – number'],
		['winLabel', 'Win – "WIN" text'],
		['winValue', 'Win – number'],
		['betBtns', 'Bet − / +'],
		['spin', 'Spin'],
		['auto', 'Autoplay'],
		['turbo', 'Turbo'],
		['sound', 'Sound'],
		['info', 'Info'],
		['buy', 'Buy Bonus sign'],
		['extra', 'Extra Bets sign'],
		['dock0', 'Panel 1 (background)'],
		['dock1', 'Panel 2 (background)'],
		['board', 'Reels & frame'],
		['logo', 'Logo'],
	];
	const KEY = { info: 'menu' };
	const HIDE = 100000;

	function apply(L0) {
		const L = clone(L0);
		const t = curT();
		// sideways phones: the right-hand betting panel and everything on it clear the notch / rounded edge
		try { safeShift(L); } catch (e) {}
		// desktop bar: WIN sits centred, label over amount, in the space between SPIN and the first button on its right
		if (L.bet && L.bet.plain && L.win && L.spin) {
			const left = L.spin.x + L.spin.size / 2;
			const rs = [L.auto, L.turbo, L.sound, L.menu].filter((o) => o && o.x > L.spin.x).map((o) => o.x - (o.size || L.icon || 0) / 2);
			if (rs.length) { L.win.x = (left + Math.min(...rs)) / 2; L.win.align = 'center'; }
		}
		const off = (o, v) => { if (!o) return; o.x += v.x || 0; o.y += v.y || 0; if (v.h) o.y += HIDE; };
		for (const id in t) {
			const v = t[id] || {};
			const s = v.s ?? 1, sx = v.sx ?? 1, sy = v.sy ?? 1;
			if (id === 'betBtns') {
				if (!L.bet) continue;
				if (L.bet.upAt) { off(L.bet.upAt, v); off(L.bet.downAt, v); }
				else { L.bet.spread = (L.bet.spread || 0) * sx; L.bet.btnDx = v.x || 0; L.bet.btnDy = v.y || 0; if (v.h) L.bet.step = 0.001; }
				L.bet.step = (L.bet.step || 0) * s;
				continue;
			}
			if (id === 'dock0' || id === 'dock1') {
				const d = L.docks && L.docks[+id.slice(-1)];
				if (!d) continue;
				off(d, v); d.w *= sx * s; d.h *= sy * s;
				if (v.h) { d.w = 0; d.h = 0; }
				continue;
			}
			const o = L[KEY[id] || id];
			if (!o) continue;
			off(o, v);
			if (id === 'spin' || id === 'auto' || id === 'turbo') o.size *= s;
			if (id === 'bet') { o.font *= s; o.pill *= sx; o.height *= sy; }
			if (id === 'info' || id === 'sound') { if (s !== 1) L.icon *= s; }
			if (id === 'balance' || id === 'win') { if (s !== 1) { L.label *= s; L.value *= s; } }
			if (id === 'buy' || id === 'extra') { if (s !== 1) L.card *= s; }
		}
		// upright phones (2026-12-15, the designer: "in every mobile version make sure bet panel is exactly in between
		// height of sound and info icon"): the BET pill's centre sits midway between the two icons, whatever was moved
		if (L.bet && L.bet.upAt && L.sound && L.menu) L.bet.y = (L.sound.y + L.menu.y) / 2;
		// upright phones: the Free Spins Left plaque stays clear of the Balance panel under it (review 2026-12-23)
		if (L.freeSpins && L.balance && L.bet && L.bet.upAt) {
			const hh = 146 * (L.freeSpins.scale || 1) / 2;
			let top = null;
			for (const d of L.docks || []) if (d && d.w > 0 && L.balance.x >= d.x - d.w / 2 - 4 && L.balance.x <= d.x + d.w / 2 + 4 && Math.abs(L.balance.y - d.y) <= d.h / 2 + 4) top = Math.min(top ?? 1e9, d.y - d.h / 2);
			if (top == null) top = L.balance.y - (L.label || 30) * 1.8;
			if (L.freeSpins.y + hh > top - 12) L.freeSpins.y = top - 12 - hh;
		}
		return L;
	}
	globalThis.__hhHud = (L) => { globalThis.__hhRaw = L; const out = apply(L); globalThis.__hhOut = out; return out; };
	const bump = () => { try { globalThis.__hhBump && globalThis.__hhBump(); } catch (e) {} };
	// turning the phone: the layout is first worked out while the canvas still has its old shape, so lay out again once it settles
	{ let rt = []; const again = () => { rt.forEach(clearTimeout); rt = [120, 400, 900, 1800].map((ms) => setTimeout(bump, ms)); }; addEventListener('resize', again); addEventListener('orientationchange', again);
		// a fresh launch has the same problem: the first layout runs before the HUD is on screen, which left the side panel
		// of a wide sideways phone in a different place than after a resize (review 2026-12-24, F16)
		const first = setInterval(() => { try { if (hudParent && hudParent.parent) { clearInterval(first); again(); setTimeout(again, 2500); } } catch (e) {} }, 300); }

	// ---- where the HUD is on screen: the spin button's parent maps design units to canvas pixels ----
	let hudParent = null;
	// inset (CSS px) a sideways phone covers at its long edges; the notch can be on either side, so the larger one
	const SAFE_SIDE = { 'iphone-15-l': 59, 'iphone-pro-max-l': 59, 'iphone-17-l': 62, 'iphone-17-pro-max-l': 62, 'iphone-mini-l': 50, 'pixel-8-l': 48, 'galaxy-s23-l': 40, 'stake-mobile-l-l': 44, 'stake-mobile-m-l': 0, 'stake-mobile-s-l': 0 };
	function sideInset() {
		if (SIZE) return SAFE_SIDE[SIZE] || 0;
		const w = innerWidth, h = innerHeight;
		if (!(w > h && h <= 500 && matchMedia('(pointer: coarse)').matches)) return 0;
		return w / h >= 1.95 ? 56 : 0;	// tall modern phones have a notch or island; 16:9 phones (iPhone 8 / SE) do not
	}
	// sideways phones and Stake popouts: the right-hand betting panel sits twice its own gap in from the edge,
	// and on notch phones twice the safe inset
	const SIDE_SIZES = /-l$|^stake-popout-/;
	function sideLayout() {
		if (SIZE) return SIDE_SIZES.test(SIZE);
		return innerWidth > innerHeight && innerHeight <= 500;
	}
	function safeShift(L) {
		const hp = hudParent, app = window.__PIXI_APP__;
		if (!sideLayout() || !hp || !app || !L.docks || L.docks.length < 2) return;
		const d = L.docks.reduce((a, b) => (b.x > a.x ? b : a));
		const a = hp.worldTransform.a || 1;
		const right = hp.toLocal({ x: app.screen.width, y: 0 }).x;
		const gap = right - (d.x + d.w / 2);	// the game's own gap, design units
		const inset = sideInset() / a;
		const want = 2 * Math.max(gap, inset);
		const need = want - gap;
		if (need <= 0) return;
		const inside = (o) => o && typeof o.x === 'number' && Math.abs(o.x - d.x) <= d.w / 2 && Math.abs(o.y - d.y) <= d.h / 2;
		const on = ['spin', 'auto', 'turbo', 'bet', 'sound', 'menu', 'balance', 'win'].filter((k) => inside(L[k]));
		d.x -= need;
		for (const k of on) L[k].x -= need;
	}
	function findHud() {
		const app = window.__PIXI_APP__, L = globalThis.__hhOut;
		if (!app || !L || !L.spin) return null;
		if (!hudParent || !hudParent.parent) {
			hudParent = null;
			const walk = (o) => {
				if (hudParent) return;
				if (Math.abs(o.x - L.spin.x) < 0.6 && Math.abs(o.y - L.spin.y) < 0.6 && o.parent) { hudParent = o.parent; return; }
				(o.children || []).forEach(walk);
			};
			walk(app.stage);
			if (hudParent) setTimeout(() => { try { globalThis.__hhBump && globalThis.__hhBump(); } catch (e) {} }, 0);
		}
		return hudParent;
	}

	// ---- single texts (labels and numbers): moved on the drawn text itself, every frame, on top of where the game puts it ----
	const TXT = { betLabel: ['BET', 0], betValue: ['BET', 1], balLabel: ['BALANCE', 0], balValue: ['BALANCE', 1], winLabel: ['WIN', 0], winValue: ['WIN', 1], board: ['@board', 0], logo: ['@logo', 0] };
	const extra = {};	// further layers moved with an element (the board's symbol, win-line and effect layers)
	const near = (a, b) => Math.abs(a - b) < 0.5;
	const base = (o) => (o._hh ? { x: o._hh.bx, y: o._hh.by, s: o._hh.bs } : { x: o.x, y: o.y, s: o.scale.x });
	function findScene() {
		const app = window.__PIXI_APP__; if (!app) return;
		let cab = null, logo = null;
		const walk = (o) => {
			if (!cab && o.texture && /(^|\/)cabinet(\.|$)/.test(o.texture.label || '') && o.parent) cab = o.parent;
			if (!logo && o.label === 'logo') logo = o;
			(o.children || []).forEach(walk);
		};
		walk(app.stage);
		nodes.logo = logo; extra.logo = [];
		nodes.board = cab; extra.board = [];
		if (!cab || !cab.parent) return;
		// every layer laid out exactly like the cabinet (same place, scale and parent placement) is part of the board
		const b0 = base(cab), pp = cab.parent, pb = { x: pp.x, y: pp.y, s: pp.scale.x };
		const walk2 = (o) => {
			if (o !== cab && o.parent && o.parent !== pp && o.parent !== cab) {
				const b = base(o), q = o.parent;
				if (near(b.x, b0.x) && near(b.y, b0.y) && Math.abs(b.s - b0.s) < 0.001 && near(q.x, pb.x) && near(q.y, pb.y) && Math.abs(q.scale.x - pb.s) < 0.001) { extra.board.push(o); return; }
			}
			(o.children || []).forEach(walk2);
		};
		walk2(app.stage);
	}
	const nodes = {}; let lastFind = 0;
	const isMoney = (t) => /^[^A-Za-z]*\d/.test(t) && !/[A-Za-z]{3,}/.test(t);
	function findTexts() {
		try { findScene(); } catch (e) {}
		const hp = findHud(); if (!hp) return;
		const all = [];
		const walk = (o) => { if (typeof o.text === 'string' && o.visible !== false) all.push(o); (o.children || []).forEach(walk); };
		walk(hp);
		const used = new Set();
		for (const word of ['BALANCE', 'WIN', 'BET']) {
			const lab = all.find((o) => { const t = o.text.trim().toUpperCase(); return t === word || (word === 'WIN' && t === 'TOTAL WIN'); });   // free spins label the field TOTAL WIN
			if (!lab) continue;
			const lb = lab.getBounds();
			let best = null, bd = 1e9;
			for (const o of all) {
				if (used.has(o) || !isMoney(o.text)) continue;
				const b = o.getBounds();
				if (b.y < lb.y) continue;
				const d = Math.hypot(b.x - lb.x, b.y - (lb.y + lb.height));
				if (d < bd) { bd = d; best = o; }
			}
			if (best) used.add(best);
			for (const id in TXT) if (TXT[id][0] === word) nodes[id] = TXT[id][1] ? best : lab;
		}
	}
	// − / + on bar and side-panel layouts: the game places them from the pill, so they are moved as drawn buttons
	let btnNodes = [], btnFound = 0;
	function findBtns() {
		const hp = findHud(), L = globalThis.__hhOut; btnNodes = [];
		if (!hp || !L || !L.bet || L.bet.upAt) return;
		const b = L.bet, want = [-1, 1].map((k) => hp.toGlobal({ x: b.x + k * (b.spread || 0), y: b.y }));
		const tol = Math.max(2, hp.worldTransform.a * 3);
		for (const w of want) {
			let best = null, bd = 1e9;
			const walk = (o, d) => {
				if (o !== hp && o.parent && !(o._hh && o._hh.btn)) {
					const g = o.parent.toGlobal({ x: o._hh && o._hh.btn ? o._hh.bx : o.x, y: o._hh && o._hh.btn ? o._hh.by : o.y });
					const e = Math.hypot(g.x - w.x, g.y - w.y);
					if (e < tol && d < bd) { bd = d; best = o; }
				}
				if (d < 6) (o.children || []).forEach((c) => walk(c, d + 1));
			};
			walk(hp, 0);
			if (best) btnNodes.push(best);
		}
	}
	function btnTick(t) {
		const L = globalThis.__hhOut, hp = hudParent;
		const v = t.betBtns;
		if (!L || !L.bet || L.bet.upAt || !hp) { btnNodes.forEach((n) => { if (n._hh && n._hh.btn) { n.x = n._hh.bx; n.y = n._hh.by; n._hh = null; } }); btnNodes = []; return; }
		if (!v && !btnNodes.length) return;
		const now = performance.now();
		if ((inEditor && now - btnFound > 1500) || (!btnNodes.length || btnNodes.some((n) => !n.parent)) && now - btnFound > 1500) {
			btnFound = now;
			btnNodes.forEach((n) => { if (n._hh && n._hh.btn && n.parent) { n.x = n._hh.bx; n.y = n._hh.by; n._hh = null; } });
			try { findBtns(); } catch (e) {}
		}
		for (const n of btnNodes) {
			if (!n.parent) continue;
			const st = n._hh || (n._hh = { btn: 1, bx: n.x, by: n.y });
			if (n.x !== st.lx) st.bx = n.x;
			if (n.y !== st.ly) st.by = n.y;
			const k = hp.worldTransform.a / (n.parent.worldTransform.a || 1);
			n.x = st.bx + ((v && v.x) || 0) * k; n.y = st.by + ((v && v.y) || 0) * k;
			n.renderable = !(v && v.h);
			st.lx = n.x; st.ly = n.y;
		}
	}
	// The game's own writes to a text's x / y are caught as they happen and kept as the base, with our nudge added on
	// top. Comparing with the last value we wrote missed a write that happened to equal it, which left the amount on
	// top of its label after some resizes (review 2026-12-23, "Balance collides with its label").
	function track(n) {
		const st = { bx: n.x, by: n.y, bs: n.scale.x, bsy: n.scale.y, ox: 0, oy: 0 };
		try {
			Object.defineProperty(n, 'x', { configurable: true, get() { return this.position.x; }, set(v) { st.bx = v; this.position.x = v + st.ox; st.lx = this.position.x; } });
			Object.defineProperty(n, 'y', { configurable: true, get() { return this.position.y; }, set(v) { st.by = v; this.position.y = v + st.oy; st.ly = this.position.y; } });
		} catch (e) {}
		return st;
	}
	function textTick() {
		const t = curT();
		if (!hudParent && sideLayout()) findHud();
		try { btnTick(t); } catch (e) {}
		const ids = Object.keys(TXT).filter((id) => t[id] || (nodes[id] && nodes[id]._hh));
		const now = performance.now();
		const bar = innerWidth > innerHeight && innerHeight >= 540 && !(t.betValue && t.betValue.x) && !(t.betLabel && t.betLabel.x);
		if (inEditor || ids.length || bar) {
			if (lastFind === 0 || now - lastFind > (inEditor ? 1500 : 4000) || (now - lastFind > 500 && ids.some((id) => !nodes[id] || !nodes[id].parent))) { lastFind = now; try { findTexts(); } catch (e) {} }
		}
		const hp = hudParent; if (!hp) return;
		for (const id of ids) {
			if (!nodes[id] || !nodes[id].parent) continue;
			const v = t[id] || {};
			for (const n of [nodes[id], ...(extra[id] || [])]) { if (!n.parent) continue;
			const st = n._hh || (n._hh = track(n));
			if (n.x !== st.lx) st.bx = n.x;
			if (n.y !== st.ly) st.by = n.y;
			if (n.scale.x !== st.ls) { st.bs = n.scale.x; st.bsy = n.scale.y; }
			const k = hp.worldTransform.a / (n.parent.worldTransform.a || 1);
			st.ox = (v.x || 0) * k; st.oy = (v.y || 0) * k; n.position.set(st.bx + st.ox, st.by + st.oy);
			const s = v.s ?? 1; n.scale.set(st.bs * s, st.bsy * s);
			n.renderable = !v.h;
			st.lx = n.x; st.ly = n.y; st.ls = n.scale.x;
			}
		}
		// Bottom-bar layouts: the bet number starts exactly under the "BET" label on every window size
		// (this used to be a hand nudge per preset, which left other sizes a few pixels off).
		const L = nodes.betLabel, V = nodes.betValue;
		if (bar && L && V && L.parent && V.parent) {
			const st = V._hh || (V._hh = track(V));
			if (V.x !== st.lx) st.bx = V.x;
			// measured on every frame: a cached offset went stale when the amount changed (the text's new width is
			// only known a frame later), which pushed "$1.40", "$20.00" and so on into the minus button
			const wa = V.parent.worldTransform.a || 1;
			V.position.x = st.bx; st.ax = (L.getBounds().x - V.getBounds().x) / wa;
			st.ox = (st.ax || 0) + ((t.betValue && t.betValue.x) || 0); V.position.x = st.bx + st.ox; st.lx = V.position.x;
		}
	}
	(function hook() {
		const app = window.__PIXI_APP__;
		if (app && app.ticker) { app.ticker.add(textTick, null, 10); return; }
		setTimeout(hook, 300);
	})();

	if (!inEditor) return;

	function mapper() {
		if (!findHud()) return null;
		const app = window.__PIXI_APP__;
		const m = hudParent.worldTransform, r = app.canvas.getBoundingClientRect(), k = r.width / app.canvas.width;
		return (x, y) => ({ x: r.left + (m.a * x + m.tx) * k, y: r.top + (m.d * y + m.ty) * k, s: m.a * k });
	}
	function box(id) {
		const L = globalThis.__hhOut; if (!L) return null;
		const c = (x, y, w, h) => ({ x, y, w, h });
		switch (id) {
			case 'spin': case 'auto': case 'turbo': { const o = L[id]; return o && c(o.x, o.y, o.size, o.size); }
			case 'info': case 'sound': { const o = L[KEY[id] || id]; return o && c(o.x, o.y, L.icon, L.icon); }
			case 'bet': { const o = L.bet; return o && c(o.x, o.y, o.pill || o.step * 2, o.height || o.step); }
			case 'betBtns': { const b = L.bet; if (!b) return null; if (b.upAt) { const x0 = Math.min(b.upAt.x, b.downAt.x), x1 = Math.max(b.upAt.x, b.downAt.x), y0 = Math.min(b.upAt.y, b.downAt.y), y1 = Math.max(b.upAt.y, b.downAt.y); return c((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0 + b.step, y1 - y0 + b.step); } return c(b.x + (b.btnDx || 0), b.y + (b.btnDy || 0), (b.spread || 0) * 2 + b.step, b.step); }
			case 'balance': case 'win': { const o = L[id]; if (!o) return null; const w = L.value * 5.2, h = L.label + L.value; return c(o.align === 'left' ? o.x + w / 2 : o.align === 'center' ? o.x : o.x - w / 2, o.y, w, h * 1.1); }
			case 'buy': case 'extra': { const o = L[id]; return o && c(o.x, o.y, 400 * (L.card || 1), 190 * (L.card || 1)); }
			case 'dock0': case 'dock1': { const d = L.docks && L.docks[+id.slice(-1)]; return d && d.w > 0 && c(d.x, d.y, d.w, d.h); }
		}
		return null;
	}
	function textRect(id) {
		const n = nodes[id]; if (!n || !n.parent) return null;
		const app = window.__PIXI_APP__, r = app.canvas.getBoundingClientRect(), k = r.width / app.canvas.width, b = n.getBounds();
		return { x: r.left + b.x * k - 3, y: r.top + b.y * k - 2, w: b.width * k + 6, h: b.height * k + 4 };
	}
	const present = () => EL.filter(([id]) => (TXT[id] ? !!(nodes[id] && nodes[id].parent) : box(id)) || (hud.t && hud.t[id] && hud.t[id].h));

	// ---- overlay ----
	let mode = 'edit', sel = null, group = new Set();
	const ov = document.createElement('div');
	ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none';
	if (document.body) document.body.appendChild(ov); else addEventListener('DOMContentLoaded', () => document.body.appendChild(ov));
	const boxes = new Map();
	function drawBoxes() {
		const map = mapper();
		const show = mode === 'edit' && map;
		ov.style.display = show ? '' : 'none';
		if (!show) return;
		const ids = present().map((e) => e[0]);
		for (const [id, el] of boxes) if (!ids.includes(id)) { el.remove(); boxes.delete(id); }
		for (const id of ids) {
			const b = TXT[id] ? null : box(id); let el = boxes.get(id);
			if (!el) {
				el = document.createElement('div');
				el.style.cssText = 'position:absolute;box-sizing:border-box;border-radius:6px;cursor:move;pointer-events:auto';
				el.title = (EL.find((e) => e[0] === id) || [])[1] || id;
				el.addEventListener('pointerdown', (e) => startDrag(e, id));
				el.addEventListener('wheel', (e) => { e.preventDefault(); if (!(group.has(id) && group.size > 1)) select(id, true); const f = Math.exp(-e.deltaY * 0.001); post({ type: 'begin' }); for (const g of targets(id, true)) { const v = getV(g); v.s = Math.max(0.2, Math.min(4, (v.s ?? 1) * f)); setV(g, v, true); } post({ type: 'end', hud: clone(hud) }); }, { passive: false });
				ov.appendChild(el); boxes.set(id, el);
			}
			let p, q;
			if (TXT[id]) { const tr = textRect(id); if (!tr) { el.style.display = 'none'; continue; } p = { x: tr.x, y: tr.y }; q = { x: tr.x + tr.w, y: tr.y + tr.h }; }
			else { if (!b) { el.style.display = 'none'; continue; } p = map(b.x - b.w / 2, b.y - b.h / 2); q = map(b.x + b.w / 2, b.y + b.h / 2); }
			el.style.display = '';
			const on = group.has(id), prim = id === sel;
			// background panels sit under the buttons: only their outline takes clicks, so the buttons on them stay reachable
			const isDock = id.startsWith('dock');
			Object.assign(el.style, {
				left: p.x + 'px', top: p.y + 'px', width: Math.max(8, q.x - p.x) + 'px', height: Math.max(8, q.y - p.y) + 'px',
				border: on ? (prim ? '2px solid #ffb43a' : '2px solid #ffd98a') : isDock ? '1px dashed rgba(255,214,140,.45)' : '1px dashed rgba(255,214,140,.7)',
				background: on ? 'rgba(255,180,58,.12)' : 'transparent',
				zIndex: isDock || id === 'board' ? 1 : TXT[id] && id !== 'logo' ? 3 : 2,
			});
			el.style.pointerEvents = isDock && !on ? 'none' : 'auto';
			if (isDock) { el.style.pointerEvents = 'auto'; el.style.clipPath = on ? '' : 'polygon(0 0,100% 0,100% 100%,0 100%,0 0,8px 8px,8px calc(100% - 8px),calc(100% - 8px) calc(100% - 8px),calc(100% - 8px) 8px,8px 8px)'; }
		}
	}
	(function loop() { try { drawBoxes(); } catch (e) {} requestAnimationFrame(loop); })();

	let drag = null;
	// the elements an action applies to: the whole Shift-selection when id is part of it, else just id
	// a background panel carries the buttons and texts sitting on it (Alt = the panel alone)
	function onPanel(id) {
		const d = box(id); if (!d) return [];
		return EL.map((e) => e[0]).filter((k) => !/^dock|^board$|^logo$/.test(k) && !TXT[k]).filter((k) => { const b = box(k); return b && Math.abs(b.x - d.x) <= d.w / 2 && Math.abs(b.y - d.y) <= d.h / 2; });
	}
	const targets = (id, alt) => {
		const base = group.has(id) && group.size > 1 ? [...group] : [id];
		if (alt) return base;
		const out = new Set(base);
		for (const g of base) if (/^dock[01]$/.test(g)) onPanel(g).forEach((k) => out.add(k));
		return [...out];
	};
	function startDrag(e, id) {
		if (mode !== 'edit') return;
		e.preventDefault(); e.stopPropagation();
		if (e.shiftKey) { select(id, true, true); return; }	// Shift-click: add to / take out of the selection
		if (group.has(id) && group.size > 1) { sel = id; post({ type: 'select', id, group: [...group] }); }
		else select(id, true);
		const map = mapper(); if (!map) return;
		const v0 = {}; for (const g of targets(id, e.altKey)) v0[g] = clone(getV(g));
		drag = { id, x: e.clientX, y: e.clientY, v0, k: map(0, 0).s, moved: false };
		post({ type: 'begin' });
		try { e.target.setPointerCapture(e.pointerId); } catch (_) {}
	}
	addEventListener('pointermove', (e) => {
		if (!drag) return;
		let dx = (e.clientX - drag.x) / drag.k, dy = (e.clientY - drag.y) / drag.k;
		if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }
		if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 1) return;
		drag.moved = true;
		for (const g in drag.v0) { const v = clone(drag.v0[g]); v.x = Math.round((v.x || 0) + dx); v.y = Math.round((v.y || 0) + dy); setV(g, v, true); }
		post({ type: 'hud', hud: clone(hud) });
	});
	addEventListener('pointerup', () => { if (!drag) return; post({ type: 'end', hud: clone(hud) }); drag = null; });

	// keys typed while the game frame has focus
	addEventListener('keydown', (e) => {
		const c = e.ctrlKey || e.metaKey;
		if (c && e.key.toLowerCase() === 'z') { e.preventDefault(); post({ type: 'undo' }); return; }
		if (c && e.key.toLowerCase() === 's') { e.preventDefault(); post({ type: 'save' }); return; }
		if (!c && (e.key === 'e' || e.key === 'E')) { post({ type: 'toggle' }); return; }
		if (mode !== 'edit' || !sel) return;
		if (e.key === 'Escape' && group.size > 1) { select(sel, true); return; }
		const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
		if (k) { e.preventDefault(); e.stopPropagation(); post({ type: 'begin' }); for (const g of targets(sel, e.altKey)) nudge(g, k[0], k[1], e.shiftKey); post({ type: 'end', hud: clone(hud) }); return; }
		if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); post({ type: 'begin' }); for (const g of targets(sel, true)) hide(g, true); post({ type: 'end', hud: clone(hud) }); }
	}, true);

	function getV(id) { const v = (hud.t && hud.t[id]) || {}; return { x: v.x || 0, y: v.y || 0, s: v.s ?? 1, sx: v.sx ?? 1, sy: v.sy ?? 1 }; }
	function setV(id, v, quiet) {
		const t = T(), h = t[id] && t[id].h;
		t[id] = { x: +v.x || 0, y: +v.y || 0, s: +(v.s ?? 1) || 1, sx: +(v.sx ?? 1) || 1, sy: +(v.sy ?? 1) || 1 };
		if (h) t[id].h = 1;
		bump();
		return clone(hud);
	}
	function nudge(id, dx, dy, big) { const v = getV(id), st = big ? 10 : 1; v.x += dx * st; v.y += dy * st; return setV(id, v); }
	function isHidden(id) { return !!(hud.t && hud.t[id] && hud.t[id].h); }
	function hide(id, on) { const t = T(); t[id] = t[id] || {}; if (on) t[id].h = 1; else delete t[id].h; bump(); sendEls(); return clone(hud); }
	function select(id, tell, add) {
		if (add) {
			if (!group.size && sel) group.add(sel);
			if (group.has(id) && group.size > 1) { group.delete(id); if (sel === id) sel = [...group].pop(); }
			else { group.add(id); sel = id; }
		} else { group = new Set(id ? [id] : []); sel = id; }
		if (tell) post({ type: 'select', id: sel, group: [...group] });
	}
	function setMode(m) { mode = m; if (m !== 'edit') drag = null; }
	function applyHud(h) { hud = clone(h); bump(); sendEls(); }

	window.__hhEdit = { setMode, select: (id, add) => select(id, !!add, !!add), group: () => [...group], targets: (id, alt) => targets(id, !!alt), nudge, getV, setV: (id, v) => setV(id, v), isHidden, hide, applyHud };

	let lastEls = '';
	function sendEls() {
		const list = present().map(([id, n]) => [id, n]);
		const s = JSON.stringify(list);
		if (s === lastEls) return; lastEls = s;
		post({ type: 'els', list, mode: 'team' });
	}
	(function wait() {
		if (globalThis.__hhOut && mapper()) { post({ type: 'loaded' }); sendEls(); setInterval(sendEls, 1500); return; }
		setTimeout(wait, 300);
	})();
})();

/* Winning lines (2026-12-14, the designer: "can you add wining lines also", then "give me 7 line examples").
   The game calls __hhLine(win, stepMs) for each counted line win and __hhLineEnd() when the win presentation ends.
   Lines are drawn left to right over the reels in board units (112 per cell, 5 x 5), on a layer right above the
   symbols. Style: ?lines=N, else localStorage 'hh.lineStyle', else 0. 0 basic, 1 rope, 2 gold, 3 fire, 4 tracer,
   5 neon, 6 chain, 7 lightning (faster and denser), 8 Saber-style electric beam (the designer's pick, default),
   9 hot tracer, 10 gunshot + smoke, 11 brass rounds, 12 spark tracer (the designer's pick, default). */
(function () {
	const CELL = 112, N = 5;
	const LINES = {1:[0,0,0,0,0],2:[1,1,1,1,1],3:[2,2,2,2,2],4:[3,3,3,3,3],5:[4,4,4,4,4],6:[0,1,2,3,4],7:[4,3,2,1,0],8:[0,1,0,1,0],9:[1,0,1,0,1],10:[1,2,1,2,1],11:[2,1,2,1,2],12:[2,3,2,3,2],13:[3,2,3,2,3],14:[3,4,3,4,3],15:[4,3,4,3,4]};
	const COLORS = [0xffc93c,0xff5b3a,0x4fd3ff,0x86ff5c,0xff5fd6,0xffa03a,0xb58cff,0x3dffc6,0xff7d7d,0xe4ff4f,0x5b8dff,0xff9fd2,0xc6ff9e,0xffd98a,0x7ef1ff];
	const ANIMATED = { 2: 1, 3: 1, 5: 1, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1 };
	const CANVAS = { 8: 1, 9: 1, 10: 1, 11: 1, 12: 1 };
	let g = null, layer = null, shown = [], fadeT = 0, fadeMs = 350, dirty = false, lastFind = 0;
	function style() {
		const q = new URLSearchParams(location.search).get('lines');
		if (globalThis.__hhLineStyle != null) return +globalThis.__hhLineStyle;
		if (q != null) return +q;
		try { const v = localStorage.getItem('hh.lineStyle'); if (v != null) return +v; } catch (e) {}
		return 12;
	}

	function findLayer() {
		const app = window.__PIXI_APP__; if (!app) return null;
		let best = null;
		(function walk(o) {
			if (o !== g && o.pivot && Math.abs(o.pivot.x - CELL * N / 2) < 1 && Math.abs(o.pivot.y - CELL * N / 2) < 1 && o.children.length >= 20 && (!best || o.children.length > best.children.length)) best = o;
			for (const c of o.children || []) walk(c);
		})(app.stage);
		return best;
	}
	function ensure() {
		if (layer && layer.parent && g && g.parent === layer.parent) return true;
		const now = performance.now(); if (now - lastFind < 500) return false; lastFind = now;
		layer = findLayer(); if (!layer) return false;
		const G = layer.children.find(c => typeof c.moveTo === 'function' && typeof c.stroke === 'function');
		if (!G) return false;
		if (!g) { g = new G.constructor(); g.label = 'winLines'; g.eventMode = 'none'; }
		// right above the reels and under the layer the paying symbols are lifted into: the line runs behind them
		// (review 2026-12-23, the designer: "03 yes move it")
		layer.parent.addChildAt(g, layer.parent.getChildIndex(layer) + 1);
		return true;
	}
	function pts(rows) {
		const a = [[0, (rows[0] + .5) * CELL]];
		rows.forEach((r, i) => a.push([(i + .5) * CELL, (r + .5) * CELL]));
		a.push([N * CELL, (rows[N - 1] + .5) * CELL]);
		return a;
	}
	// 2026-12-15, the designer: "paylines must go only on symbols that pay". The line runs through the winning cells
	// only: from just inside the first paying cell to just inside the last one, not across the whole board.
	function paidPts(cells) {
		const c = (cells || []).filter(q => q[0] >= 0 && q[0] < N && q[1] >= 0 && q[1] < N).sort((p, q) => p[0] - q[0]);
		if (c.length < 2) return null;
		const m = CELL * .14, f = c[0], l = c[c.length - 1], a = [[f[0] * CELL + m, (f[1] + .5) * CELL]];
		for (const q of c) a.push([(q[0] + .5) * CELL, (q[1] + .5) * CELL]);
		a.push([(l[0] + 1) * CELL - m, (l[1] + .5) * CELL]);
		return a;
	}
	function lens(a) { const seg = []; let tot = 0; for (let i = 1; i < a.length; i++) { const d = Math.hypot(a[i][0] - a[i-1][0], a[i][1] - a[i-1][1]); seg.push(d); tot += d; } return { seg, tot }; }
	function partial(a, k) {
		const { seg, tot } = lens(a); let left = tot * k; const out = [a[0]];
		for (let i = 1; i < a.length; i++) {
			if (left >= seg[i-1]) { out.push(a[i]); left -= seg[i-1]; continue; }
			const f = left / seg[i-1]; out.push([a[i-1][0] + (a[i][0] - a[i-1][0]) * f, a[i-1][1] + (a[i][1] - a[i-1][1]) * f]); break;
		}
		return out;
	}
	// points every `step` along the polyline, with direction
	function sample(a, step, off) {
		const out = []; let carry = off || 0;
		for (let i = 1; i < a.length; i++) {
			const dx = a[i][0] - a[i-1][0], dy = a[i][1] - a[i-1][1], d = Math.hypot(dx, dy); if (!d) continue;
			const ux = dx / d, uy = dy / d;
			for (let t = carry; t <= d; t += step) out.push({ x: a[i-1][0] + ux * t, y: a[i-1][1] + uy * t, ux, uy });
			carry = (carry - d) % step; if (carry < 0) carry += step;
		}
		return out;
	}
	// the polyline moved sideways by o (mitred at the corners)
	function offset(a, o) {
		return a.map((p, i) => {
			const p0 = a[Math.max(0, i - 1)], p1 = a[Math.min(a.length - 1, i + 1)];
			let nx = 0, ny = 0;
			const add = (q, r) => { const dx = r[0] - q[0], dy = r[1] - q[1], d = Math.hypot(dx, dy) || 1; nx += -dy / d; ny += dx / d; };
			if (i > 0) add(p0, p); if (i < a.length - 1) add(p, p1);
			const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
			let m = 1; if (i > 0 && i < a.length - 1) { const dx = p[0] - p0[0], dy = p[1] - p0[1], d = Math.hypot(dx, dy) || 1; m = 1 / Math.max(.5, Math.abs((-dy / d) * nx + (dx / d) * ny)); }
			return [p[0] + nx * o * m, p[1] + ny * o * m];
		});
	}
	function path(a) { g.moveTo(a[0][0], a[0][1]); for (let i = 1; i < a.length; i++) g.lineTo(a[i][0], a[i][1]); }
	const ST = (a, w, color, alpha, cap) => { path(a); g.stroke({ width: w, color, alpha, cap: cap || 'round', join: 'round' }); };
	const noise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hashN(i) * (1 - u) + hashN(i + 1) * u; };
	const hashN = (n) => { const x = Math.sin(n * 91.345 + 7.13) * 43758.5453; return x - Math.floor(x); };
	const linN = (x) => { const i = Math.floor(x), f = x - i; return hashN(i) * (1 - f) + hashN(i + 1) * f; };
	const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

	const DRAW = {
		0(a, s, al) { // basic
			ST(a, 22, s.color, .22 * al); ST(a, 12, 0x1a0c04, .7 * al); ST(a, 7, s.color, al); ST(a, 2.5, 0xffffff, .65 * al);
		},
		1(a, s, al) { // rope
			ST(a, 13, 0x1a0c04, .75 * al); ST(a, 10, 0x8a5a2b, al);
			for (const p of sample(a, 7)) { // twist: slanted strands
				const px = -p.uy, py = p.ux, x0 = p.x - p.ux * 3 + px * 4.5, y0 = p.y - p.uy * 3 + py * 4.5, x1 = p.x + p.ux * 3 - px * 4.5, y1 = p.y + p.uy * 3 - py * 4.5;
				g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke({ width: 2.6, color: 0xe0b276, alpha: al, cap: 'round' });
				g.moveTo(x0 + p.ux * 2, y0 + p.uy * 2); g.lineTo(x1 + p.ux * 2, y1 + p.uy * 2); g.stroke({ width: 1.2, color: 0x4a2c10, alpha: .8 * al, cap: 'round' });
			}
		},
		2(a, s, al, now) { // gold bar with a travelling shine
			ST(a, 26, 0xffb300, .18 * al); ST(a, 13, 0x4a2a00, .8 * al); ST(a, 10, 0xb67a10, al); ST(a, 6, 0xf1c242, al); ST(offset(a, -1.6), 2, 0xfff2b0, .9 * al);
			const sm = sample(a, 3), n = sm.length; if (!n) return;
			for (let j = 0; j < 2; j++) {
				const c = ((now / 900 + j * .5) % 1) * n;
				for (let i = Math.max(0, (c | 0) - 14); i < Math.min(n, (c | 0) + 1); i++) {
					const f = 1 - (c - i) / 14; g.circle(sm[i].x, sm[i].y, 3.2 * f + .5).fill({ color: 0xffffff, alpha: .55 * f * al });
				}
				const h = sm[Math.min(n - 1, c | 0)]; star(h.x, h.y, 11, al);
			}
		},
		3(a, s, al, now) { // fire
			const fl = .75 + .25 * Math.sin(now / 70) * Math.sin(now / 113);
			ST(a, 30, 0xff2a00, .16 * al * fl); ST(a, 16, 0xff4a00, .5 * al); ST(a, 10, 0xff8a1c, al); ST(a, 5, 0xffd25a, al); ST(a, 2, 0xfff6d0, .9 * al);
			const sm = sample(a, 9);
			sm.forEach((p, i) => { // embers rising off the line
				const life = ((now / 700) + hash(i + s.id * 31)) % 1, r = hash(i * 7 + 3);
				const x = p.x + (r - .5) * 10 + Math.sin(now / 200 + i) * 3, y = p.y - life * 26;
				g.circle(x, y, 2.2 * (1 - life) + .4).fill({ color: life < .4 ? 0xffe08a : 0xff6a1c, alpha: (1 - life) * .9 * al });
			});
		},
		4(a, s, al) { // bullet tracer, holes on the winning cells
			ST(a, 34, 0xffe0a0, .08 * al); ST(a, 16, 0xffc070, .16 * al); ST(a, 5, 0xffe6b8, .55 * al); ST(a, 2, 0xffffff, al);
		},
		5(a, s, al, now) { // neon double line
			const pulse = .8 + .2 * Math.sin(now / 160 + s.id);
			for (const o of [-5, 5]) { const b = offset(a, o); ST(b, 14, s.color, .18 * al * pulse); ST(b, 4, s.color, al); ST(b, 1.4, 0xffffff, .85 * al); }
		},
		6(a, s, al) { // chain links
			const sm = sample(a, 15, 7);
			sm.forEach((p, i) => {
				const px = -p.uy, py = p.ux, wide = i % 2 ? 3 : 6.5, len = 10, q = [];
				for (let k = 0; k < 18; k++) { const t = k / 18 * Math.PI * 2, cx = Math.cos(t) * len, cy = Math.sin(t) * wide; q.push(p.x + p.ux * cx + px * cy, p.y + p.uy * cx + py * cy); }
				g.poly(q, true); g.stroke({ width: 5.5, color: 0x1a1208, alpha: .8 * al });
				g.poly(q, true); g.stroke({ width: 3.4, color: i % 2 ? 0x8f8576 : 0xb9ad98, alpha: al });
				g.poly(q, true); g.stroke({ width: 1.1, color: 0xf2eadb, alpha: .7 * al });
			});
		},
		7(a, s, al, now) { // lightning
			const seed = Math.floor(now / 35), b = [];
			for (let i = 0; i < a.length - 1; i++) {
				const [x0, y0] = a[i], [x1, y1] = a[i + 1], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(d / 9)), px = -(y1 - y0) / (d || 1), py = (x1 - x0) / (d || 1);
				for (let k = 0; k < n; k++) { const t = k / n, j = (k ? (hash(seed * 13 + i * 97 + k) - .5) * 12 : 0); b.push([x0 + (x1 - x0) * t + px * j, y0 + (y1 - y0) * t + py * j]); }
			}
			b.push(a[a.length - 1]);
			ST(a, 26, 0x6fc8ff, .16 * al); ST(b, 9, 0x2a7dff, .45 * al); ST(b, 4, 0x9fe4ff, al); ST(b, 1.6, 0xffffff, al);
		},
		9() {}, 10() {}, 11() {}, 12() {}, // tracer versions: canvas, see tracerDraw
		8() {}, // Saber beam: drawn on a canvas, see saberGeo / saberDraw
	};
	function saberGeo(a, s, al, now) { // Saber-style electric beam geometry: fractal noise, two strands, forks
		
			const t = now / 1000, ph = s.id * 3.7;
			const fl = .82 + .18 * noise(t * 14 + ph) * noise(t * 23 + ph * 2);
			const bolt = (o, amp, fast) => { // fractal: 6 octaves, the low ones flow, the high ones crackle each frame
				const sm = sample(a, 3.5), out = [], frame = Math.floor(t * 30) * 7.3;
				let d = 0;
				sm.forEach((p, i) => {
					if (i) d += 3.5;
					const edge = Math.min(1, d / 16, (sm.length - 1 - i) * 3.5 / 16);
					let n = 0, f = .03, A = amp;
					for (let k = 0; k < 6; k++) {
						const flow = k < 2 ? -t * (3 + k * 3) : frame * (k - 1);
						const v = k < 2 ? noise(d * f + flow + o + k * 13) : linN(d * f + flow + o + k * 13);
						n += (v - .5) * A; f *= 2.1; A *= k < 2 ? .55 : .62;
					}
					n += (linN(d * .9 + frame + o) - .5) * fast;
					out.push([p.x - p.uy * n * edge, p.y + p.ux * n * edge]);
				});
				const last = a[a.length - 1]; out.push([last[0], last[1]]);
				return out;
			};
			const b1 = bolt(ph, 26, 4), b2 = bolt(ph + 40, 32, 6);
			const forks = [];
			// forks: short branches that spark off the beam and die fast
			const sm = sample(b1.length > 1 ? b1 : a, 4), seed = Math.floor(now / 85);
			for (let f = 0; f < 3; f++) {
				const r = hash(seed * 31 + f * 7 + s.id * 101); if (r < .35 || sm.length < 4) continue;
				const st0 = sm[Math.floor(hash(seed * 17 + f + s.id) * (sm.length - 1))], side = hash(seed + f * 3) < .5 ? -1 : 1;
				let x = st0.x, y = st0.y, ang = Math.atan2(st0.uy, st0.ux) + side * (.5 + hash(seed * 5 + f) * .7);
				const q = [[x, y]];
				for (let k = 0; k < 4; k++) { const len = 6 + hash(seed * 9 + f * 13 + k) * 9; ang += (hash(seed * 11 + f * 3 + k) - .5) * 1.1; x += Math.cos(ang) * len; y += Math.sin(ang) * len; q.push([x, y]); }
				const life = 1 - (now % 85) / 85;
				forks.push({ q, life });
			}
			return { b1, b2, forks, fl };
	}
	function star(x, y, r, al) {
		const q = []; for (let k = 0; k < 8; k++) { const t = k / 8 * Math.PI * 2, rr = k % 2 ? r * .22 : r; q.push(x + Math.cos(t) * rr, y + Math.sin(t) * rr); }
		g.circle(x, y, r * .7).fill({ color: 0xfff2b0, alpha: .35 * al }); g.poly(q, true).fill({ color: 0xffffff, alpha: al });
	}
	function cellMark(st, x, y, s, al, now) {
		if (st === 4) { // bullet hole
			g.circle(x, y, 9).fill({ color: 0x000000, alpha: .35 * al });
			for (let k = 0; k < 6; k++) { const t = k / 6 * Math.PI * 2 + s.id; g.moveTo(x + Math.cos(t) * 6, y + Math.sin(t) * 6); g.lineTo(x + Math.cos(t) * (12 + 4 * hash(k + s.id)), y + Math.sin(t) * (12 + 4 * hash(k + s.id))); }
			g.stroke({ width: 1.5, color: 0x2a1a0a, alpha: .8 * al });
			g.circle(x, y, 6).fill({ color: 0x120a04, alpha: al }); g.circle(x, y, 6).stroke({ width: 1.5, color: 0xc9a777, alpha: al });
			return;
		}
		if (st === 1) { g.circle(x, y, 9).fill({ color: 0x1a0c04, alpha: .8 * al }); g.circle(x, y, 7).fill({ color: 0x9b6a35, alpha: al }); g.circle(x, y, 7).stroke({ width: 1.5, color: 0xe0b276, alpha: al }); return; }
		if (st === 2) { star(x, y, 13, al); return; }
		if (st === 3) { g.circle(x, y, 12).fill({ color: 0xff5a00, alpha: .35 * al }); g.circle(x, y, 6).fill({ color: 0xfff0b0, alpha: al }); return; }
		if (st === 5) { g.circle(x, y, 11).stroke({ width: 3, color: s.color, alpha: al }); g.circle(x, y, 11).stroke({ width: 1, color: 0xffffff, alpha: .8 * al }); return; }
		if (st === 6) { g.circle(x, y, 9).fill({ color: 0x1a1208, alpha: .85 * al }); g.circle(x, y, 6.5).fill({ color: 0xb9ad98, alpha: al }); g.circle(x - 2, y - 2, 2).fill({ color: 0xffffff, alpha: .8 * al }); return; }
		if (CANVAS[st]) return; if (0) { const fl = .8 + .2 * Math.sin(now / 37 + x); for (const [r, a2] of [[22, .08], [15, .14], [10, .25]]) g.circle(x, y, r).fill({ color: 0xffa000, alpha: a2 * al * fl }); g.circle(x, y, 6).fill({ color: 0xfff0a0, alpha: al }); g.circle(x, y, 3.5).fill({ color: 0xffffff, alpha: al }); return; }
		if (st === 7) { g.circle(x, y, 13).fill({ color: 0x6fc8ff, alpha: .3 * al }); g.circle(x, y, 5).fill({ color: 0xffffff, alpha: al }); return; }
		g.circle(x, y, 10).fill({ color: 0x1a0c04, alpha: .75 * al }); g.circle(x, y, 7).fill({ color: s.color, alpha: al }); g.circle(x - 2, y - 2, 2.5).fill({ color: 0xffffff, alpha: .8 * al });
	}
	// Saber glow on a 2D canvas: real blur (shadowBlur) and no self-overlap at the kinks, unlike stacked thick strokes
	let cv = null, cx = null, spr = null, tex = null, cvK = 0, lastCv = 0;
	const PAD = 30;
	function ensureSprite(k) {
		if (spr && cvK === k) return true;
		let SprC = null;
		(function walk(o) { if (SprC) return; if (o.texture && o.anchor && o.texture.constructor && o.texture.constructor.from) SprC = o; for (const c of o.children || []) walk(c); })(window.__PIXI_APP__.stage);
		if (!SprC) return false;
		const size = Math.ceil((CELL * N + PAD * 2) * k);
		// a fresh canvas per size: Texture.from() shares one source per canvas, so destroying the old texture of a reused
		// canvas also killed the new one (black board after resizing while lines were up, review 2026-12-23)
		cv = document.createElement('canvas'); cx = cv.getContext('2d');
		cv.width = cv.height = size;
		const old = tex; tex = SprC.texture.constructor.from(cv);
		if (!spr) { spr = new SprC.constructor(tex); spr.label = 'winLinesGlow'; spr.eventMode = 'none'; spr.blendMode = 'add'; }
		else spr.texture = tex;
		if (old) setTimeout(() => { try { old.destroy(true); } catch (e) {} }, 1000);
		cvK = k; return true;
	}
	function saberDraw(items, now, st) {
		const wt = layer.worldTransform, res = (window.__PIXI_APP__.renderer && window.__PIXI_APP__.renderer.resolution) || 1;
		const k = Math.max(.8, Math.min(1.25, Math.round(Math.hypot(wt.a, wt.b) * res * 10) / 10));
		if (!ensureSprite(k)) return;
		if (spr.parent !== g.parent || spr.parent.getChildIndex(spr) !== spr.parent.getChildIndex(g) + 1) g.parent.addChildAt(spr, g.parent.getChildIndex(g) + 1);
		spr.blendMode = st === 10 || st === 11 ? 'normal' : 'add';
		spr.position.copyFrom(layer.position); spr.rotation = layer.rotation; spr.skew.copyFrom(layer.skew); spr.visible = layer.visible;
		spr.scale.set(layer.scale.x / k, layer.scale.y / k); spr.pivot.set((layer.pivot.x + PAD) * k, (layer.pivot.y + PAD) * k);
		if (now - lastCv < 30) return; lastCv = now;
		const c = cx, t0 = performance.now(), P = (globalThis.__hhLinePerf = globalThis.__hhLinePerf || { n: 0, ms: 0 });
		queueMicrotask(() => { P.n++; P.ms += performance.now() - t0; });
		c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
		c.setTransform(k, 0, 0, k, PAD * k, PAD * k);
		c.globalCompositeOperation = 'lighter'; c.lineJoin = 'round'; c.lineCap = 'round';
		const line = (b) => { c.beginPath(); c.moveTo(b[0][0], b[0][1]); for (let i = 1; i < b.length; i++) c.lineTo(b[i][0], b[i][1]); };
		const pass = (b, w, col, blur, shCol, alpha) => { c.globalAlpha = Math.max(0, Math.min(1, alpha)); c.shadowBlur = blur * k; c.shadowColor = shCol || col; c.strokeStyle = col; c.lineWidth = w; line(b); c.stroke(); };
		if (st !== 8) { tracerDraw(c, items, now, st, pass, line); c.globalAlpha = 1; c.shadowBlur = 0; try { tex.source.update(); } catch (e) {} return; }
		for (const it of items) {
			const { a, al, geo } = it, { b1, b2, forks, fl } = geo;
			pass(a, 10, 'rgba(255,140,0,0.10)', 40, 'rgba(255,140,0,0.55)', al * fl);           // wide soft halo along the line
			for (const [b, m] of [[b2, .45], [b1, 1]]) {
				pass(b, 5, 'rgba(255,160,0,0.45)', 22, 'rgba(255,150,0,0.9)', al * m * fl);  // glow
				pass(b, 2.8, '#ffd23c', 8, 'rgba(255,200,40,1)', al * m);                    // hot rim
				pass(b, 1.3, '#fffbe8', 0, null, al * m);                                     // white core
			}
			for (const f of forks) { pass(f.q, 2.2, 'rgba(255,190,40,0.8)', 10, 'rgba(255,160,0,1)', al * f.life); pass(f.q, 0.9, '#fffbe8', 0, null, al * f.life); }
			c.shadowBlur = 0;
			for (const [x, y] of it.marks) { // orb on each winning cell
				const r = 20, gr = c.createRadialGradient(x, y, 0, x, y, r);
				gr.addColorStop(0, 'rgba(255,255,235,1)'); gr.addColorStop(.18, 'rgba(255,225,110,.95)'); gr.addColorStop(.45, 'rgba(255,160,0,.35)'); gr.addColorStop(1, 'rgba(255,120,0,0)');
				c.globalAlpha = al * (.85 + .15 * Math.sin(now / 37 + x)); c.fillStyle = gr; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
			}
		}
		c.globalAlpha = 1;
		try { tex.source.update(); } catch (e) {}
	}
	// position and direction at fraction f of a polyline; the piece between f0 and f1
	function at(a, f) {
		const { seg, tot } = lens(a); let left = Math.max(0, Math.min(1, f)) * tot;
		for (let i = 1; i < a.length; i++) {
			if (left <= seg[i-1] || i === a.length - 1) { const u = seg[i-1] ? Math.min(1, left / seg[i-1]) : 0, dx = a[i][0] - a[i-1][0], dy = a[i][1] - a[i-1][1], d = seg[i-1] || 1; return { x: a[i-1][0] + dx * u, y: a[i-1][1] + dy * u, ux: dx / d, uy: dy / d }; }
			left -= seg[i-1];
		}
		return { x: a[0][0], y: a[0][1], ux: 1, uy: 0 };
	}
	function piece(a, f0, f1) {
		f0 = Math.max(0, f0); f1 = Math.min(1, f1); if (f1 <= f0) return null;
		const { seg, tot } = lens(a), out = [], A = f0 * tot, B = f1 * tot; let d = 0;
		const p0 = at(a, f0); out.push([p0.x, p0.y]);
		for (let i = 1; i < a.length; i++) { d += seg[i-1]; if (d > A && d < B) out.push(a[i]); }
		const p1 = at(a, f1); out.push([p1.x, p1.y]); return out;
	}
	function tracerDraw(c, items, now, st, pass, line) {
		c.globalCompositeOperation = st === 10 || st === 11 ? 'source-over' : 'lighter';
		for (const it of items) {
			const { a, al, s } = it, age = now - s.t, tot = lens(a).tot;
			if (st === 9) { // HOT TRACER: glowing rail, two white-hot rounds streaking along it with long fading trails
				pass(a, 12, 'rgba(255,120,30,0.22)', 30, 'rgba(255,110,0,0.8)', al);
				pass(a, 3.4, 'rgba(255,200,130,0.9)', 10, 'rgba(255,150,40,1)', al); pass(a, 1.4, '#fff3dc', 0, null, al);
				for (let j = 0; j < 2; j++) {
					const h = ((age / 1000 + j * .5) % 1) * 1.3 - .1, L = .32;
					for (let q = 0; q < 12; q++) { const f0 = h - L * (q + 1) / 12, f1 = h - L * q / 12, b = piece(a, f0, f1); if (!b) continue; const k = 1 - q / 12; pass(b, 2.5 + 6 * k, `rgba(255,${170 + 70 * k | 0},${80 + 150 * k | 0},1)`, 20 * k, 'rgba(255,140,20,1)', al * k * k); }
					if (h > 0 && h < 1) { const p = at(a, h); orb(c, p.x, p.y, 22, al, [[0, '255,255,245,1'], [.25, '255,235,170,.95'], [.6, '255,140,20,.35'], [1, '255,100,0,0']]); }
				}
			} else if (st === 10) { // GUNSHOT + SMOKE: the shot flies once, then a cooling ember line in drifting powder smoke
				const fly = Math.min(1, age / 260), cool = Math.min(1, Math.max(0, (age - 260) / 1600));
				const sm = sample(a, 7), t = now / 1000;
				c.shadowBlur = 0;
				sm.forEach((p, i) => { // smoke puffs, rising and spreading with age
					const f = i / Math.max(1, sm.length - 1); if (f > fly) return;
					const life = Math.min(1, (age - f * 260) / 1800), rise = 4 + life * 14, r = 7 + life * 12 + hash(i + s.id) * 5;
					const x = p.x + (noise(i * .7 + t * .8 + s.id) - .5) * 10 * life, y = p.y - rise * (.5 + hash(i * 3 + s.id) * .5);
					const gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(230,220,205,0.38)'); gr.addColorStop(1, 'rgba(200,190,175,0)');
					c.globalAlpha = al * (1 - life * .55); c.fillStyle = gr; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
				});
				const b = piece(a, 0, fly);
				if (b) {
					const hot = 1 - cool, rr = 255, gg = 120 + 130 * hot | 0, bb = 40 + 190 * hot * hot | 0;
					pass(b, 9, `rgba(255,${90 + 60 * hot | 0},20,${.3 + .4 * hot})`, 18, 'rgba(255,90,0,.9)', al);
					pass(b, 2.8 + 1.6 * hot, `rgba(${rr},${gg},${bb},1)`, 4, 'rgba(255,160,60,1)', al * (.55 + .45 * hot));
				}
				if (fly < 1) { const p = at(a, fly); orb(c, p.x, p.y, 20, al, [[0, '255,255,240,1'], [.3, '255,220,140,.9'], [1, '255,120,0,0']]); }
				if (age < 180) { // muzzle flash at the left edge
					const p = a[0], k = 1 - age / 180; c.globalAlpha = al * k;
					for (let r = 0; r < 7; r++) { const ang = -Math.PI / 2 + (r - 3) * .38, len = (18 + hash(r + s.id) * 16) * (1.2 - k * .4); c.shadowBlur = 10 * cvK; c.shadowColor = 'rgba(255,140,0,1)'; c.strokeStyle = '#ffe6a0'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(ang + Math.PI / 2) * len, p[1] + Math.sin(ang + Math.PI / 2) * len); c.stroke(); }
					orb(c, p[0] + 6, p[1], 22 * k + 6, al, [[0, '255,255,230,1'], [.35, '255,190,80,.8'], [1, '255,90,0,0']]);
				}
			} else if (st === 11) { // BRASS ROUNDS: cartridges streaming along a thin gold sight line
				pass(a, 7, 'rgba(255,190,70,0.28)', 16, 'rgba(255,170,40,0.7)', al);
				pass(a, 2, 'rgba(255,225,150,0.95)', 0, null, al);
				c.shadowBlur = 0;
				const gap = 62, off = (age * .16) % gap;
				for (let d = off; d < tot; d += gap) {
					const p = at(a, d / tot), ang = Math.atan2(p.uy, p.ux), fade = Math.min(1, d / 30, (tot - d) / 30);
					c.save(); c.translate(p.x, p.y); c.rotate(ang); c.scale(1.6, 1.6); c.globalAlpha = al * fade;
					c.shadowBlur = 6 * cvK; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowOffsetY = 1.5 * cvK;
					let gr = c.createLinearGradient(0, -4.5, 0, 4.5); gr.addColorStop(0, '#fff1b8'); gr.addColorStop(.35, '#e0b046'); gr.addColorStop(.75, '#9a6a12'); gr.addColorStop(1, '#5b3a06');
					c.fillStyle = gr; c.beginPath(); c.roundRect(-13, -4.5, 15, 9, 1.5); c.fill(); // brass case
					c.shadowBlur = 0; c.shadowOffsetY = 0;
					c.fillStyle = '#6b4510'; c.fillRect(-13.5, -5, 2.2, 10); // rim
					gr = c.createLinearGradient(0, -4.5, 0, 4.5); gr.addColorStop(0, '#ffd2b0'); gr.addColorStop(.4, '#c8693a'); gr.addColorStop(1, '#6a2c12');
					c.fillStyle = gr; c.beginPath(); c.moveTo(2, -4.2); c.quadraticCurveTo(11, -3.6, 13, 0); c.quadraticCurveTo(11, 3.6, 2, 4.2); c.closePath(); c.fill(); // copper tip
					c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,255,230,.55)'; c.fillRect(-11, -3, 12, 1.4); c.globalCompositeOperation = 'source-over';
					c.restore(); c.globalCompositeOperation = 'source-over';
				}
				c.globalCompositeOperation = 'source-over';
			} else { // 12 SPARK TRACER, cheap version (2026-12-15, "it takes too much performance"): no canvas blur per
				// frame. The glowing rail is rendered once per line and reused; glows are stamped from small ready-made
				// sprites; sparks are drawn in three batches.
				const per = Math.max(700, 1150 * lens(s.pts).tot / (CELL * N)), cyc = age / per + (s.id % 5) * .21, h = (cyc % 1) * 1.2 - .1, round = Math.floor(cyc);
				const dt = Math.min(.05, (now - (s.lt || now)) / 1000); s.lt = now; s.parts = s.parts || [];
				c.shadowBlur = 0; c.globalCompositeOperation = 'lighter';
				// rail: rendered once (with blur) into its own small canvas
				const full = s.pts, k = cvK, W = CELL * N;
				if (!s.rail || s.rail.k !== k) {
					let y0 = 1e9, y1 = -1e9; for (const q of full) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
					const oc = document.createElement('canvas'), ox = oc.getContext('2d');
					oc.width = Math.ceil((W + PAD * 2) * k); oc.height = Math.ceil((y1 - y0 + PAD * 2) * k);
					ox.setTransform(k, 0, 0, k, PAD * k, (PAD - y0) * k); ox.lineJoin = ox.lineCap = 'round'; ox.globalCompositeOperation = 'lighter';
					const rp = (w, col, blur, sh) => { ox.shadowBlur = blur * k; ox.shadowColor = sh; ox.strokeStyle = col; ox.lineWidth = w; ox.beginPath(); ox.moveTo(full[0][0], full[0][1]); for (let q = 1; q < full.length; q++) ox.lineTo(full[q][0], full[q][1]); ox.stroke(); };
					rp(9, 'rgba(255,100,20,0.16)', 22, 'rgba(255,80,0,0.6)'); rp(2.2, 'rgba(255,170,90,0.55)', 6, 'rgba(255,120,30,1)');
					s.rail = { k, oc, y0, h: y1 - y0 + PAD * 2 };
				}
				{ const done = Math.abs(a[a.length - 1][0] - full[full.length - 1][0]) < .5, xe = Math.min(W + PAD, a[a.length - 1][0] + (done ? PAD : 0)), wu = xe + PAD;
					c.globalAlpha = al; c.drawImage(s.rail.oc, 0, 0, Math.max(1, Math.floor(wu * k)), s.rail.oc.height, -PAD, s.rail.y0 - PAD, wu, s.rail.h); }
				// heat behind the round: glow stamps and a few plain strokes
				for (let q = 0; q < 34; q++) {
					const f = h - q * .0145; if (f < 0 || f > 1) continue;
					const kk = Math.pow(1 - q / 34, 1.6), p = at(a, f);
					stamp(c, 'trail', p.x, p.y, 9 + 17 * kk, al * (.18 + .5 * kk));
				}
				for (let q = 0; q < 7; q++) {
					const f1 = h - q * .07, b = piece(a, f1 - .072, f1); if (!b) continue;
					const kk = Math.pow(1 - q / 7, 1.6);
					c.globalAlpha = al * (.3 + .7 * kk); c.strokeStyle = `rgb(255,${130 + 100 * kk | 0},${50 + 160 * kk * kk | 0})`; c.lineWidth = 2 + 6 * kk; line(b); c.stroke();
					c.globalAlpha = al * kk; c.strokeStyle = '#fff6e0'; c.lineWidth = 1 + 2.2 * kk; line(b); c.stroke();
				}
				// sparks: fewer per line when many lines win at once
				const rate = Math.min(240, 560 / items.length), cap = Math.max(90, Math.min(380, 900 / items.length | 0));
				if (h > 0 && h < 1 && dt > 0) {
					const p = at(a, h), n = Math.round(rate * dt);
					for (let q = 0; q < n; q++) {
						const sp = 90 + Math.random() * 220, ang = Math.atan2(-p.uy, -p.ux) + (Math.random() - .5) * 2.2;
						s.parts.push({ x: p.x, y: p.y, vx: Math.cos(ang) * sp + p.ux * 60, vy: Math.sin(ang) * sp - 60 - Math.random() * 80, t: 0, life: .35 + Math.random() * .45 });
					}
					const { seg, tot: T } = lens(a); let d = 0; s.hit = s.hit || {};
					for (let v = 1; v < a.length - 1; v++) {
						d += seg[v - 1]; const fv = d / T, key = round + ':' + v;
						if (h >= fv && !s.hit[key]) { s.hit[key] = 1;
							const nb = Math.round(34 * rate / 240);
							for (let q = 0; q < nb; q++) { const sp = 120 + Math.random() * 280, ang = Math.random() * Math.PI * 2; s.parts.push({ x: a[v][0], y: a[v][1], vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 90, t: 0, life: .3 + Math.random() * .5 }); }
							s.flash = s.flash || []; s.flash.push({ x: a[v][0], y: a[v][1], t: now });
						}
					}
				}
				const P = s.parts; let w = 0; const B = [[], [], []];
				for (const q of P) {
					q.t += dt; if (q.t >= q.life) continue;
					q.vx *= 1 - 1.6 * dt; q.vy = q.vy * (1 - 1.6 * dt) + 620 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
					const kk = 1 - q.t / q.life; B[kk > .7 ? 0 : kk > .4 ? 1 : 2].push(q); P[w++] = q;
				}
				P.length = Math.min(w, cap);
				[['#fffae1', 2.6, 1], ['#ffcd5a', 2, .9], ['#ff6e19', 1.4, .6]].forEach(([col, lw, ga], bi) => {
					if (!B[bi].length) return;
					c.globalAlpha = al * ga; c.strokeStyle = col; c.lineWidth = lw; c.beginPath();
					for (const q of B[bi]) { c.moveTo(q.x, q.y); c.lineTo(q.x - q.vx * .035, q.y - q.vy * .035); }
					c.stroke();
				});
				if (s.flash) s.flash = s.flash.filter(f => { const kk = 1 - (now - f.t) / 220; if (kk <= 0) return false; stamp(c, 'hot', f.x, f.y, 34 * (1.2 - kk * .4), al * kk); return true; });
				if (h > 0 && h < 1) { // the round
					const p = at(a, h);
					stamp(c, 'hot', p.x, p.y, 34, al * .9);
					c.save(); c.translate(p.x, p.y); c.rotate(Math.atan2(p.uy, p.ux)); c.scale(2.6, 1); stamp(c, 'white', 0, 0, 7, al); c.restore();
					c.globalAlpha = al * .55; c.strokeStyle = '#ffe9b0'; c.lineWidth = 1.2;
					c.beginPath(); c.moveTo(p.x - 26, p.y); c.lineTo(p.x + 26, p.y); c.moveTo(p.x, p.y - 12); c.lineTo(p.x, p.y + 12); c.stroke();
				}
			}
		}
	}
	const SPR = {}, SPR_STOPS = { hot: [[0, '255,240,200,1'], [.22, '255,185,70,.6'], [.55, '255,120,20,.2'], [1, '255,90,0,0']], white: [[0, '255,255,255,1'], [.5, '255,245,210,1'], [1, '255,200,120,0']], trail: [[0, '255,175,70,.9'], [.4, '255,110,10,.35'], [1, '255,80,0,0']] };
	function stamp(c, key, x, y, r, alpha) { // a ready-made soft glow, drawn as an image (no gradient or blur per frame)
		let im = SPR[key];
		if (!im) { im = SPR[key] = document.createElement('canvas'); im.width = im.height = 64; const x2 = im.getContext('2d'), gr = x2.createRadialGradient(32, 32, 0, 32, 32, 32); for (const [o, col] of SPR_STOPS[key]) gr.addColorStop(o, `rgba(${col})`); x2.fillStyle = gr; x2.fillRect(0, 0, 64, 64); }
		c.globalAlpha = Math.max(0, Math.min(1, alpha)); c.drawImage(im, x - r, y - r, r * 2, r * 2);
	}
	function orb(c, x, y, r, al, stops) {
		const gr = c.createRadialGradient(x, y, 0, x, y, r); for (const [o, col] of stops) gr.addColorStop(o, `rgba(${col})`);
		c.shadowBlur = 0; c.globalAlpha = al; c.fillStyle = gr; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
	}
	function draw() {
		if (!g) return;
		const now = performance.now(), st = DRAW[style()] ? style() : 0;
		g.clear();
		const fade = fadeT ? Math.max(0, 1 - (now - fadeT) / fadeMs) : 1;
		let moving = (!!fadeT && fade > 0) || (shown.length && !!ANIMATED[st]);
		const items = [];
		for (const s of shown) {
			const k = Math.min(1, (now - s.t) / s.dur), e = 1 - Math.pow(1 - k, 3);
			if (k < 1) moving = true;
			const a = partial(s.pts, e), al = fade * Math.min(1, k * 3);
			if (a.length < 2) continue;
			if (CANVAS[st]) {
				const marks = s.cells.map(c => [(c[0] + .5) * CELL, (c[1] + .5) * CELL]).filter(([x]) => x / (N * CELL) <= e + .02);
				items.push({ a, al, s, geo: st === 8 ? saberGeo(a, s, al, now) : null, marks }); continue;
			}
			DRAW[st](a, s, al, now);
			for (const c of s.cells) {
				const x = (c[0] + .5) * CELL, y = (c[1] + .5) * CELL;
				if (x / (N * CELL) > e + .02) continue;
				cellMark(st, x, y, s, al, now);
			}
		}
		if (CANVAS[st] || spr) { if (CANVAS[st] && items.length) saberDraw(items, now, st); else if (spr) spr.visible = false; }
		if (fadeT && fade <= 0) { shown = []; fadeT = 0; g.clear(); if (spr) spr.visible = false; moving = false; }
		dirty = moving;
	}
	function tick() {
		if (!dirty) return;
		if (!ensure()) return;
		{ const p = g.parent, i = p.getChildIndex(layer) + 1; if (p.children[i] !== g) p.addChildAt(g, Math.min(i, p.children.length - 1)); }
		g.position.copyFrom(layer.position); g.scale.copyFrom(layer.scale); g.pivot.copyFrom(layer.pivot);
		// the paying symbols are lifted into the container right above the lines; once they have dropped back onto the
		// reels the lines would lie on top of them, so the lines go out at that moment (review 2026-12-24, F5)
		if (shown.length && !fadeT) {
			const p = g.parent, top = (typeof spr !== 'undefined' && spr && spr.parent === p) ? spr : g, lift = p.children[p.getChildIndex(top) + 1];
			if (lift && lift.children && !lift.children.some((c) => c.visible) && performance.now() - shown[shown.length - 1].t > 220) { fadeMs = 90; fadeT = performance.now(); }
		}
		g.rotation = layer.rotation; g.skew.copyFrom(layer.skew); g.visible = layer.visible;
		draw();
	}
	globalThis.__hhLine = (w, stepMs) => {
		try {
			const id = w && w.meta && w.meta.lineIndex, rows = LINES[id];
			if (!rows) return;
			if (fadeT) { shown = []; fadeT = 0; }
			if (shown.some(s => s.id === id)) return;
			const cells = (w.positions || []).map(p => [p.reel, p.row - 1]);
			shown.push({ id, pts: paidPts(cells) || pts(rows), cells, color: COLORS[(id - 1) % COLORS.length], t: performance.now(), dur: stepMs ? Math.max(120, Math.min(320, stepMs)) : 1 });
			dirty = true;
			const app = window.__PIXI_APP__; if (app && app.ticker && !tick.on) { app.ticker.add(tick, null, 9); tick.on = true; }
			tick();
		} catch (e) {}
	};
	// fast = called just before the paying symbols drop back onto the reels: the lines must be gone by then, or they
	// are left lying on top of the symbols (review 2026-12-24, F5)
	globalThis.__hhLineEnd = (fast) => { if (shown.length && !fadeT) { fadeMs = fast ? 120 : 350; fadeT = performance.now(); dirty = true; } };
})();

// Character busts beside the logo on upright phones (2026-12-21). The loser of a card duel goes dark for a moment.
(() => {
	const N = 5, CELL = 112, FILES = { player: './assets/ui/bust_g.webp', house: './assets/ui/bust_d.webp' }, ASPECT = 350 / 255, CROP = { player: 232, house: 298 };
	let winAt = -1e9, box = null, layer = null, spr = {}, lose = null, loseAt = 0, hopAt = 0, hopSide = null, dark = { player: 0, house: 0 }, last = 0, imgs = {};
	for (const k in FILES) { const im = new Image(); im.onload = () => { imgs[k] = im; }; im.src = (globalThis.__hhBustData && globalThis.__hhBustData[k]) || FILES[k]; }
	function findLayer(app) {
		let best = null;
		(function walk(o) {
			if (o.pivot && Math.abs(o.pivot.x - CELL * N / 2) < 1 && Math.abs(o.pivot.y - CELL * N / 2) < 1 && o.children && o.children.length >= 20 && (!best || o.children.length > best.children.length)) best = o;
			for (const c of o.children || []) walk(c);
		})(app.stage);
		return best;
	}
	function build(app) {
		let S = null;
		(function walk(o) { if (S) return; if (o.texture && o.anchor && o.texture.constructor && o.texture.constructor.from) S = o; for (const c of o.children || []) walk(c); })(app.stage);
		if (!S || !imgs.player || !imgs.house) return false;
		const C = app.stage.constructor; box = new C(); box.label = 'busts'; box.eventMode = 'none';
		for (const k in FILES) {
			const T = S.texture.constructor, s = new S.constructor(T.from(imgs[k])); s.anchor.set(.5, 1); s.eventMode = 'none'; spr[k] = s; box.addChild(s);
			// head and shoulders only, for headers where the frame hides the hand: without it the revolver (and the
			// dealer's card) hang in the sky with nothing holding them (review 2026-12-24, F13)
			try {
				const cw = CROP[k], cv = document.createElement('canvas'); cv.width = cw; cv.height = imgs[k].naturalHeight || 255;
				const c = cv.getContext('2d'); c.drawImage(imgs[k], 0, 0);
				const gr = c.createLinearGradient(0, 0, cw, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop((cw - 16) / cw, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
				c.globalCompositeOperation = 'destination-in'; c.fillStyle = gr; c.fillRect(0, 0, cw, cv.height);
				s._full = s.texture; s._head = T.from(cv);
			} catch (e) {}
		}
		return true;
	}
	function tick() {
		const app = window.__PIXI_APP__; if (!app) return;
		const now = performance.now(), W = app.screen.width, H = app.screen.height, up = H > W * 1.2, land = W > H && H < 540;
		// upright phones and landscape phones / popouts: the wide desktop layout already shows the full characters
		if (!up && !land) { if (box) box.visible = false; return; }
		if (!layer || !layer.parent) { if (now - last < 500) return; last = now; layer = findLayer(app); if (!layer) return; }
		if (!box && !build(app)) return;
		if (box.parent !== app.stage) app.stage.addChildAt(box, Math.min(app.stage.children.length, 1));
		const a = layer.toGlobal({ x: 0, y: 0 }), b = layer.toGlobal({ x: CELL * N, y: CELL * N }), bw = b.x - a.x;
		if (!(bw > 40) || !layer.visible) { box.visible = false; return; }
		box.visible = true;
		const st = app.stage.worldTransform, sc = Math.hypot(st.a, st.b) || 1;
		const top = a.y - .059 * bw, yb = top + .06 * bw, h = up ? Math.max(30, Math.min(yb - Math.max(2, .045 * H), .26 * bw)) : Math.max(22, Math.min(yb - 2, .2 * bw)), w = h * ASPECT, lx = up ? Math.max(W * .158, w / 2 + 5) : a.x + .13 * bw, rx = up ? W - lx : b.x - .13 * bw;
		// shallow header: only the hats would show above the frame, so no characters at all (review 2026-12-23, item 10)
		if (up && h < .125 * bw) { box.visible = false; return; }
		for (const k in spr) {
			const s = spr[k], x = k === 'player' ? lx : rx, ph = k === 'player' ? 0 : 1.3;
			const breathe = 1 + .015 * Math.sin(now / 580 + ph);
			let hop = hopSide === k && now - hopAt < 480 ? Math.sin((now - hopAt) / 480 * Math.PI) * h * .06 : 0, pop = 1, tilt = 0;
			// a win: a small bounce and nod, the two characters slightly out of step; the dark duel loser sits it out
			const wt = (now - winAt - (k === 'player' ? 0 : 110)) / 760;
			if (wt > 0 && wt < 1 && lose !== k) { const e = Math.sin(wt * Math.PI); hop += e * h * .045; pop = 1 + e * .05; tilt = Math.sin(wt * Math.PI * 3) * (1 - wt) * .05 * (k === 'player' ? 1 : -1); }
			const p = app.stage.toLocal({ x, y: yb - hop });
			const head = !!s._head && .06 * bw > .3 * h, cw = head ? CROP[k] / 350 : 1;
			if (s._head && s.texture !== (head ? s._head : s._full)) s.texture = head ? s._head : s._full;
			s.position.set(p.x - (head ? (.5 - cw / 2) * w / sc : 0), p.y); s.width = w * cw * pop / sc; s.height = h * breathe * pop / sc; s.rotation = tilt;
			const want = lose === k ? 1 : 0; dark[k] += (want - dark[k]) * .14;
			const v = Math.round(255 - 150 * dark[k]); s.tint = (v << 16) | (v << 8) | v;
		}
		if (lose && now - loseAt > 3200) lose = null;
	}
	const line0 = globalThis.__hhLine;
	if (typeof line0 === 'function') globalThis.__hhLine = function () { const n = performance.now(); if (n - winAt > 1500) winAt = n; return line0.apply(this, arguments); };
	globalThis.__hhDuel = (winner) => { try { lose = winner === 'player' ? 'house' : 'player'; hopSide = winner; loseAt = hopAt = performance.now(); } catch (e) {} };
	const wait = setInterval(() => { const app = window.__PIXI_APP__; if (app && app.ticker) { clearInterval(wait); app.ticker.add(tick); } }, 400);
})();

/* Panel artwork is fetched and decoded shortly after the game starts, so a panel opens complete instead of filling
   in its frame, buttons and symbols a moment later (review 2026-12-23, item 09). */
(function () {
	const LIST = ['table/plaque', 'table/tag', 'ui/seal-star', 'ui/medallion', 'ui/win/fs-parchment', 'ui/win/fs-seal', 'ui/win/fs-night', 'ui/win/fs-super',
		'ui/hud/base-round', 'ui/hud/icon-close', 'ui/hud/icon-info', 'ui/hud/icon-minus', 'ui/hud/icon-plus', 'ui/hud/icon-settings', 'ui/hud/icon-autoplay', 'ui/hud/icon-sound-on', 'ui/hud/icon-sound-off',
		...['s', 'ss', 'w', 'ew', 'h1', 'h2', 'h3', 'h4', 'h5', 'l1', 'l2', 'l3', 'l4', 'l5'].map((k) => 'symbols/blackjack/' + k)];
	const keep = (globalThis.__hhPre = []);
	function go() {
		let i = 0;
		(function next() {
			if (i >= LIST.length) return;
			const im = new Image(); keep.push(im);
			const done = () => setTimeout(next, 30);
			im.onload = () => { (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(done); };
			im.onerror = done;
			try { im.src = new URL('assets/' + LIST[i++] + '.webp', document.baseURI).href; } catch (e) { done(); }
		})();
	}
	const start = () => setTimeout(go, 2500);
	if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();

/* Screen-reader layer (review 2026-12-23, item 15). The game is drawn on a canvas, so assistive technology had nothing
   to read. This adds a label on the canvas, a polite live region with balance, bet and last win, and three real
   buttons (spin / stop, bet down, bet up) that send the same keys the game already listens for. The buttons are
   off-screen until they receive keyboard focus. */
(function () {
	const css = '#hh-a11y{position:fixed;left:0;top:0;z-index:2147483000}#hh-a11y .sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}' +
		'#hh-a11y button{position:absolute;left:-9999px;top:6px;font:500 14px/1 Poppins,system-ui,sans-serif;padding:9px 12px;border-radius:8px;border:2px solid #e9c46a;background:#1c0d05;color:#f6e7c8}#hh-a11y button:focus-visible{left:6px}';
	const key = (k) => { for (const t of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(t, { key: k === 'Space' ? ' ' : k, code: k, bubbles: true })); };
	function build() {
		if (document.getElementById('hh-a11y') || !document.body) return;
		const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
		const box = document.createElement('div'); box.id = 'hh-a11y';
		const mk = (label, k) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', () => key(k)); box.appendChild(b); };
		mk('Spin or stop', 'Space'); mk('Lower bet', 'ArrowDown'); mk('Raise bet', 'ArrowUp');
		const live = document.createElement('div'); live.className = 'sr'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite'); box.appendChild(live);
		document.body.appendChild(box);
		let last = '', pend = '', at = 0;
		setInterval(() => {
			const cv = document.querySelector('canvas');
			if (cv && !cv.hasAttribute('aria-label')) { cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Hit and Holster slot game: five reels, five rows, fifteen paylines'); }
			let s; try { s = globalThis.__hhState && globalThis.__hhState(); } catch (e) { return; }
			if (!s) return;
			const msg = 'Balance ' + s.balance + '. Bet ' + s.bet + ' per spin. Win ' + s.win + '.' + (s.auto > 0 ? ' Autoplay, ' + s.auto + ' spins left.' : '');
			const now = performance.now();
			if (msg !== pend) { pend = msg; at = now; }            // wait until the numbers stop counting
			else if (msg !== last && now - at > 900) { last = msg; live.textContent = msg; }
		}, 300);
	}
	if (document.readyState === 'loading') addEventListener('DOMContentLoaded', build); else build();
})();
