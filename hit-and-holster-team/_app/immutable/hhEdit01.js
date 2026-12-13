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
	const BUILT = {"stake-mobile-l":{"w":425,"h":812,"t":{"bet":{"x":11,"y":-34},"betBtns":{"y":-52},"turbo":{"y":-52},"auto":{"y":-52},"spin":{"y":-52},"sound":{"x":-14,"y":-15},"info":{"x":-14,"y":-58,"s":0.8187}}},"stake-mobile-m":{"w":375,"h":667,"t":{"info":{"y":-1},"logo":{"y":56},"win":{"x":1,"y":15},"bet":{"y":-1},"dock0":{"y":13},"balance":{"y":12},"buy":{"y":6},"extra":{"y":6},"sound":{"y":3}}},"stake-mobile-s":{"w":320,"h":568,"t":{"sound":{"y":21},"dock0":{"y":25},"win":{"y":26},"balance":{"y":17},"extra":{"y":18},"buy":{"y":21},"board":{"y":11}}},"stake-popout-s":{"w":400,"h":225,"t":{}},"stake-popout-l":{"w":800,"h":450,"t":{}},"desktop":{"w":1280,"h":720,"t":{"betValue":{"x":-7}}},"stake-desktop":{"w":1200,"h":675,"t":{"winValue":{"x":1},"betValue":{"x":-7}}},"fhd":{"w":1920,"h":1080,"t":{}},"stake-laptop":{"w":1024,"h":576,"t":{"betValue":{"x":-8}}},"iphone-15":{"w":393,"h":852,"t":{"betBtns":{"y":-91},"turbo":{"y":-91},"auto":{"y":-91},"spin":{"y":-91},"bet":{"x":31,"y":-39},"sound":{"y":-44},"info":{"x":-2,"y":-65},"dock0":{"x":-2,"y":-24},"win":{"y":-13},"winValue":{"y":-13},"winLabel":{"y":-13},"balValue":{"y":-21},"balLabel":{"y":-25},"balance":{"y":-13}}},"iphone-pro-max":{"w":430,"h":932,"t":{}},"iphone-mini":{"w":375,"h":812,"t":{"betValue":{"x":6},"betLabel":{"x":6,"y":2},"bet":{"x":6,"y":-46},"betBtns":{"y":-86},"turbo":{"y":-86},"auto":{"y":-86},"spin":{"y":-86},"winValue":{"x":2,"y":-19},"winLabel":{"x":2,"y":-19},"balValue":{"x":2,"y":-19},"balLabel":{"x":2,"y":-19},"balance":{"x":2,"y":-19},"win":{"x":2,"y":-19},"dock0":{"x":2,"y":-19},"sound":{"y":-43},"info":{"y":-78}}},"pixel-8":{"w":412,"h":915,"t":{"extra":{"s":1.1052},"balValue":{"y":-38},"balLabel":{"y":-38},"winLabel":{"y":-38},"winValue":{"y":-38},"dock0":{"y":-38},"win":{"sy":0.76},"betBtns":{"x":7,"y":-60},"turbo":{"x":7,"y":-60},"auto":{"x":7,"y":-60},"spin":{"x":7,"y":-60},"bet":{"x":5,"y":-35},"sound":{"y":-21},"info":{"y":-49}}},"galaxy-s23":{"w":360,"h":780,"t":{"dock0":{"x":2,"y":-24},"balance":{"y":-32},"winLabel":{"x":-2},"winValue":{"x":-2},"win":{"x":-2,"y":-28},"sound":{"y":-37},"info":{"y":-65},"betBtns":{"y":-79},"turbo":{"y":-79},"auto":{"y":-79},"spin":{"y":-79}}},"iphone-15-l":{"w":852,"h":393,"t":{}},"pixel-8-l":{"w":915,"h":412,"t":{}},"stake-mobile-l-l":{"w":812,"h":425,"t":{}},"ipad-mini":{"w":768,"h":1024,"t":{}},"ipad-air":{"w":820,"h":1180,"t":{}},"iphone-17":{"w":402,"h":874,"t":{"dock0":{"x":-2,"y":-21},"balance":{"y":-30},"win":{"y":-20},"turbo":{"y":-91},"betBtns":{"y":-91},"auto":{"y":-91},"spin":{"y":-91},"sound":{"y":-33},"info":{"y":-65},"bet":{"y":-48},"buy":{"y":-2},"logo":{"y":67}}},"iphone-17-pro-max":{"w":440,"h":956,"t":{"buy":{"y":-63},"extra":{"y":-63},"dock0":{"y":-46},"balLabel":{"y":-30},"balance":{"y":-23},"win":{"x":-1,"y":-35},"balValue":{"y":-24},"winLabel":{"y":-22},"winValue":{"y":-24},"sound":{"y":-50},"bet":{"y":-60},"info":{"y":-79},"betBtns":{"y":-92},"turbo":{"y":-92},"auto":{"y":-92},"spin":{"y":-92}}},"iphone-17-l":{"w":874,"h":402,"t":{}},"iphone-17-pro-max-l":{"w":956,"h":440,"t":{}},"iphone-pro-max-l":{"w":932,"h":430,"t":{}},"iphone-mini-l":{"w":812,"h":375,"t":{}},"galaxy-s23-l":{"w":780,"h":360,"t":{}},"stake-mobile-m-l":{"w":667,"h":375,"t":{}},"stake-mobile-s-l":{"w":568,"h":320,"t":{}}};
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
		return L;
	}
	globalThis.__hhHud = (L) => { globalThis.__hhRaw = L; const out = apply(L); globalThis.__hhOut = out; return out; };
	const bump = () => { try { globalThis.__hhBump && globalThis.__hhBump(); } catch (e) {} };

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
			const lab = all.find((o) => o.text.trim().toUpperCase() === word);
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
	function textTick() {
		const t = curT();
		if (!hudParent && sideLayout()) findHud();
		try { btnTick(t); } catch (e) {}
		const ids = Object.keys(TXT).filter((id) => t[id] || (nodes[id] && nodes[id]._hh));
		const now = performance.now();
		if (inEditor || ids.length) {
			if (lastFind === 0 || now - lastFind > (inEditor ? 1500 : 4000) || (now - lastFind > 500 && ids.some((id) => !nodes[id] || !nodes[id].parent))) { lastFind = now; try { findTexts(); } catch (e) {} }
		}
		const hp = hudParent; if (!hp) return;
		for (const id of ids) {
			if (!nodes[id] || !nodes[id].parent) continue;
			const v = t[id] || {};
			for (const n of [nodes[id], ...(extra[id] || [])]) { if (!n.parent) continue;
			const st = n._hh || (n._hh = { bx: n.x, by: n.y, bs: n.scale.x, bsy: n.scale.y });
			if (n.x !== st.lx) st.bx = n.x;
			if (n.y !== st.ly) st.by = n.y;
			if (n.scale.x !== st.ls) { st.bs = n.scale.x; st.bsy = n.scale.y; }
			const k = hp.worldTransform.a / (n.parent.worldTransform.a || 1);
			n.x = st.bx + (v.x || 0) * k; n.y = st.by + (v.y || 0) * k;
			const s = v.s ?? 1; n.scale.set(st.bs * s, st.bsy * s);
			n.renderable = !v.h;
			st.lx = n.x; st.ly = n.y; st.ls = n.scale.x;
			}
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
