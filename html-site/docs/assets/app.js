(function () {
	var root = document.documentElement;

	// theme toggle (light by default to match the marketing site; choice is remembered)
	document.getElementById('themeBtn').addEventListener('click', function () {
		root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
		try { localStorage.setItem('nibbl-docs-theme', root.dataset.theme); } catch (e) {}
	});

	// syntax highlighting
	if (window.hljs) document.querySelectorAll('pre code').forEach(function (el) { hljs.highlightElement(el); });

	// sidebar groups
	document.querySelectorAll('#nav button.nav-row').forEach(function (b) {
		b.addEventListener('click', function () { b.parentElement.classList.toggle('open'); });
	});
	var active = document.querySelector('#nav a.active');
	if (active) active.scrollIntoView({ block: 'center' });

	// mobile menu
	var side = document.getElementById('sidebar');
	var menuBtn = document.getElementById('menuBtn');
	function setMenu(open) { side.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); }
	menuBtn.addEventListener('click', function () { setMenu(!side.classList.contains('open')); });
	document.getElementById('scrim').addEventListener('click', function () { setMenu(false); });

	// sidebar filter ("/" focuses it)
	var filter = document.getElementById('navFilter');
	document.addEventListener('keydown', function (ev) {
		if (ev.key === '/' && document.activeElement !== filter && !/input|textarea/i.test(document.activeElement.tagName)) {
			ev.preventDefault(); filter.focus();
		}
		if (ev.key === 'Escape' && document.activeElement === filter) { filter.value = ''; filter.dispatchEvent(new Event('input')); filter.blur(); }
	});
	filter.addEventListener('input', function () {
		var q = filter.value.trim().toLowerCase();
		document.querySelectorAll('#nav a.nav-row').forEach(function (a) {
			a.classList.toggle('hidden-by-filter', q !== '' && a.textContent.toLowerCase().indexOf(q) === -1);
		});
		document.querySelectorAll('#nav .nav-group').forEach(function (g) {
			var any = g.querySelector('a.nav-row:not(.hidden-by-filter)');
			if (q === '') { g.classList.remove('hidden-by-filter'); return; }
			g.classList.toggle('hidden-by-filter', !any);
			if (any) g.classList.add('open');
		});
	});

	// code language + payment-method tabs
	var panel = document.querySelector('.codepanel:not(.resp)');
	if (panel) {
		var lang = null, key = null;
		try { lang = localStorage.getItem('lang'); } catch (e) {}
		var tabs = panel.querySelectorAll('.lang-tab');
		var mtabs = panel.querySelectorAll('.method-tab');
		if (!Array.prototype.some.call(tabs, function (t) { return t.dataset.lang === lang; })) lang = tabs.length ? tabs[0].dataset.lang : null;
		key = mtabs.length ? mtabs[0].dataset.key : null;

		function show() {
			tabs.forEach(function (t) { var on = t.dataset.lang === lang; t.classList.toggle('active', on); t.setAttribute('aria-selected', String(on)); });
			mtabs.forEach(function (t) { t.classList.toggle('active', t.dataset.key === key); });
			var chosen = null;
			panel.querySelectorAll('.code-pane').forEach(function (p) {
				var ok = p.dataset.lang === lang && (key === null || p.dataset.key === key);
				p.classList.remove('active');
				if (ok && !chosen) chosen = p;
			});
			// fall back to first pane of this language if the method key has no sample in it
			if (!chosen) chosen = panel.querySelector('.code-pane[data-lang="' + lang + '"]');
			if (chosen) chosen.classList.add('active');
		}
		tabs.forEach(function (t) {
			t.addEventListener('click', function () {
				lang = t.dataset.lang;
				try { localStorage.setItem('lang', lang); } catch (e) {}
				show();
			});
		});
		mtabs.forEach(function (t) { t.addEventListener('click', function () { key = t.dataset.key; show(); }); });
		show();
	}

	// copy buttons copy the visible pane of their panel
	document.querySelectorAll('.copy').forEach(function (b) {
		b.addEventListener('click', function () {
			var code = b.closest('.codepanel').querySelector('.code-pane.active code');
			var label = b.querySelector('span');
			var done = function () {
				b.classList.add('done'); label.textContent = 'Copied';
				setTimeout(function () { b.classList.remove('done'); label.textContent = 'Copy'; }, 1400);
			};
			if (code && navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done);
		});
	});
})();
