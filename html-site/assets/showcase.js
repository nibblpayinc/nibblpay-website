/*
 * NibblPay product showcases.
 * Each [data-showcase] element plays a scripted phone flow on a loop while it is on screen.
 * Plain JavaScript, no libraries. Works in any page that loads showcase.css and this file.
 */
(function () {
  'use strict';

  // Each script is a list of actions:
  //   ['view', name]          show a screen
  //   ['step', n]             highlight step n in the list beside the phone
  //   ['tap', target]         move the finger to [data-t=target], press it and mark it selected
  //   ['type', target, text]  type text into [data-t=target]
  //   ['on', target]          mark [data-t=target] as done or selected without a tap
  //   ['wait', ms]            pause
  var SCRIPTS = {
    'money-in': [
      ['view', 'deposit'], ['step', 0], ['wait', 900],
      ['tap', 'bank'], ['wait', 500], ['tap', 'continue'],
      ['view', 'consent'], ['step', 1], ['wait', 1400], ['tap', 'agree'],
      ['view', 'banks'], ['wait', 900], ['tap', 'summit'],
      ['view', 'login'], ['wait', 500], ['type', 'user', 'jordan.avery'], ['type', 'pass', '••••••••••'], ['tap', 'signin'],
      ['view', 'otp'], ['wait', 700], ['type', 'code', '482913'], ['tap', 'verify'],
      ['view', 'accounts'], ['step', 2], ['wait', 800], ['tap', 'checking'], ['wait', 300], ['tap', 'use'],
      ['view', 'connected'], ['wait', 1500],
      ['view', 'confirm'], ['step', 3], ['wait', 900], ['tap', 'pay'], ['wait', 1300],
      ['view', 'done'], ['wait', 2600]
    ],
    'money-out': [
      ['view', 'claim'], ['step', 0], ['wait', 1300],
      ['step', 1], ['tap', 'debit'], ['wait', 400], ['tap', 'continue'],
      ['view', 'card'], ['step', 2], ['wait', 500],
      ['type', 'number', '4000 1234 5678 9010'], ['type', 'exp', '11 / 29'], ['type', 'zip', '30301'],
      ['tap', 'send'],
      ['view', 'sending'], ['step', 3], ['wait', 1600],
      ['view', 'done'], ['wait', 2800]
    ],
    'bank-verification': [
      ['view', 'start'], ['step', 0], ['wait', 1000], ['tap', 'instant'], ['wait', 300], ['tap', 'continue'],
      ['view', 'banks'], ['wait', 900], ['tap', 'harbor'],
      ['view', 'login'], ['step', 1], ['wait', 500], ['type', 'user', 'jordan.avery'], ['type', 'pass', '••••••••••'], ['tap', 'signin'],
      ['view', 'accounts'], ['step', 2], ['wait', 800], ['tap', 'checking'], ['wait', 300], ['tap', 'share'],
      ['view', 'checking'], ['wait', 600], ['on', 'c1'], ['wait', 450], ['on', 'c2'], ['wait', 450], ['on', 'c3'], ['wait', 450], ['on', 'c4'], ['wait', 600],
      ['view', 'result'], ['step', 3], ['wait', 3200]
    ],
    'id-verification': [
      ['view', 'intro'], ['step', 0], ['wait', 1000], ['tap', 'country'], ['wait', 200], ['tap', 'license'], ['wait', 300], ['tap', 'agree'], ['tap', 'continue'],
      ['view', 'front'], ['step', 1], ['wait', 1400], ['tap', 'shutter'], ['on', 'captured'], ['wait', 700],
      ['view', 'back'], ['wait', 1400], ['tap', 'shutter'], ['on', 'captured'], ['wait', 700],
      ['view', 'selfie'], ['step', 2], ['wait', 2200], ['on', 'matched'], ['wait', 700],
      ['view', 'checking'], ['wait', 500], ['on', 'c1'], ['wait', 450], ['on', 'c2'], ['wait', 450], ['on', 'c3'], ['wait', 450], ['on', 'c4'], ['wait', 600],
      ['view', 'result'], ['step', 3], ['wait', 3000]
    ]
  };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function Showcase(root) {
    this.root = root;
    this.script = SCRIPTS[root.getAttribute('data-showcase')] || [];
    this.phone = root.querySelector('.sc__phone');
    this.finger = root.querySelector('.sc__finger');
    this.views = root.querySelectorAll('[data-view]');
    this.steps = root.querySelectorAll('.sc__steps li');
    this.token = 0;
    this.visible = false;
    this.restartAt = null;
  }

  Showcase.prototype.wait = function (ms, t) {
    var self = this;
    return new Promise(function (resolve, reject) {
      setTimeout(function () { t === self.token ? resolve() : reject('stop'); }, ms);
    });
  };

  Showcase.prototype.view = function () {
    return this.root.querySelector('[data-view].is-active');
  };

  Showcase.prototype.target = function (name) {
    var current = this.view();
    return (current && current.querySelector('[data-t="' + name + '"]')) || this.root.querySelector('[data-t="' + name + '"]');
  };

  Showcase.prototype.reset = function () {
    this.root.querySelectorAll('.is-on, .is-press, .is-focus').forEach(function (el) {
      el.classList.remove('is-on', 'is-press', 'is-focus');
    });
    this.root.querySelectorAll('[data-type]').forEach(function (el) { el.textContent = ''; });
    this.views.forEach(function (v) { v.classList.remove('is-active', 'is-past'); });
    this.steps.forEach(function (s) { s.classList.remove('is-active', 'is-done'); });
    this.finger.classList.remove('is-shown', 'is-press');
  };

  Showcase.prototype.show = function (name) {
    var found = false;
    this.views.forEach(function (v) {
      var match = v.getAttribute('data-view') === name;
      if (match) found = true;
      v.classList.toggle('is-past', !match && !found);
      v.classList.toggle('is-active', match);
    });
    this.finger.classList.remove('is-shown');
  };

  Showcase.prototype.setStep = function (n) {
    this.steps.forEach(function (s, i) {
      s.classList.toggle('is-done', i < n);
      s.classList.toggle('is-active', i === n);
    });
  };

  Showcase.prototype.moveFinger = function (el) {
    var p = this.phone.getBoundingClientRect();
    var r = el.getBoundingClientRect();
    this.finger.style.transform = 'translate(' + (r.left - p.left + r.width / 2) + 'px,' + (r.top - p.top + r.height / 2) + 'px)';
    this.finger.classList.add('is-shown');
  };

  Showcase.prototype.tap = async function (name, t) {
    var el = this.target(name);
    if (!el) return;
    this.moveFinger(el);
    await this.wait(reduce ? 0 : 520, t);
    this.finger.classList.add('is-press');
    el.classList.add('is-press');
    await this.wait(reduce ? 0 : 200, t);
    this.finger.classList.remove('is-press');
    el.classList.remove('is-press');
    // Radio-style groups: only one option in a group stays selected.
    var group = el.getAttribute('data-group');
    if (group) {
      this.root.querySelectorAll('[data-group="' + group + '"]').forEach(function (g) { g.classList.remove('is-on'); });
    }
    el.classList.add('is-on');
    await this.wait(reduce ? 0 : 260, t);
  };

  Showcase.prototype.type = async function (name, text, t) {
    var box = this.target(name);
    if (!box) return;
    var out = box.querySelector('[data-type]') || box;
    this.moveFinger(box);
    await this.wait(reduce ? 0 : 420, t);
    this.finger.classList.remove('is-shown');
    box.classList.add('is-focus');
    if (reduce) {
      out.textContent = text;
    } else {
      for (var i = 1; i <= text.length; i++) {
        out.textContent = text.slice(0, i);
        await this.wait(text.length > 12 ? 45 : 75, t);
      }
    }
    await this.wait(reduce ? 0 : 220, t);
    box.classList.remove('is-focus');
    box.classList.add('is-on');
  };

  Showcase.prototype.run = async function (t) {
    this.reset();
    for (var i = 0; i < this.script.length; i++) {
      var a = this.script[i];
      if (a[0] === 'view') this.show(a[1]);
      else if (a[0] === 'step') this.setStep(a[1]);
      else if (a[0] === 'tap') await this.tap(a[1], t);
      else if (a[0] === 'type') await this.type(a[1], a[2], t);
      else if (a[0] === 'on') { var el = this.target(a[1]); if (el) el.classList.add('is-on'); }
      else if (a[0] === 'wait') await this.wait(reduce ? Math.max(a[1], 600) : a[1], t);
    }
  };

  Showcase.prototype.start = function () {
    var self = this;
    var t = ++this.token;
    (async function loop() {
      try { while (true) await self.run(t); } catch (e) { /* stopped */ }
    })();
  };

  Showcase.prototype.stop = function () {
    this.token++;
  };

  function init(root) {
    if (root.__showcase) return;
    var sc = new Showcase(root);
    root.__showcase = sc;
    sc.reset();
    sc.show(sc.script.length ? sc.script[0][1] : '');
    if (!('IntersectionObserver' in window)) { sc.start(); return; }
    new IntersectionObserver(function (entries) {
      var now = entries[0].isIntersecting;
      if (now && !sc.visible) sc.start();
      if (!now && sc.visible) sc.stop();
      sc.visible = now;
    }, { threshold: 0.35 }).observe(root);
  }

  // Tabs that switch between showcases ([data-showcase-tabs] wrapping buttons with data-show="key").
  function initTabs(wrap) {
    var buttons = wrap.querySelectorAll('[data-show]');
    var panels = wrap.querySelectorAll('[data-showcase]');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-show');
        buttons.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        panels.forEach(function (p) {
          var match = p.getAttribute('data-showcase') === key;
          p.hidden = !match;
          var sc = p.__showcase;
          if (!sc) return;
          if (match) { sc.visible = true; sc.start(); } else { sc.stop(); sc.visible = false; }
        });
      });
    });
  }

  function boot() {
    document.querySelectorAll('[data-showcase]').forEach(init);
    document.querySelectorAll('[data-showcase-tabs]').forEach(initTabs);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
