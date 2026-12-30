/* Tiny template runtime for the LUMII TALEZ site (no dependencies).
   Supports {{path}} values, <sc-if value="{{x}}">, <sc-for list="{{x}}" as="y">, and onClick/onSubmit/... handlers. */
(function () {
  'use strict';
  function DCLogic(props) { this.props = props || {}; this.state = {}; this._r = null; }
  DCLogic.prototype.setState = function (p) {
    Object.assign(this.state, typeof p === 'function' ? p(this.state) : p);
    if (this._r) this._r();
  };
  window.DCLogic = DCLogic;

  var PATH = /\{\{\s*([\w.]+)\s*\}\}/g;
  function get(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    var parts = path.split('.'), v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ---- compile template text into a tree of text / if / for nodes ----
  function compile(src) {
    var re = /<sc-if\s+value="\{\{\s*([\w.]+)\s*\}\}"\s*>|<\/sc-if>|<sc-for\s+list="\{\{\s*([\w.]+)\s*\}\}"\s+as="(\w+)"\s*>|<\/sc-for>/g;
    var root = { k: 'root', c: [] }, stack = [root], last = 0, m;
    while ((m = re.exec(src))) {
      if (m.index > last) stack[stack.length - 1].c.push({ k: 't', s: src.slice(last, m.index) });
      last = re.lastIndex;
      var tag = m[0];
      if (tag.indexOf('<sc-if') === 0) { var n = { k: 'if', p: m[1], c: [] }; stack[stack.length - 1].c.push(n); stack.push(n); }
      else if (tag.indexOf('<sc-for') === 0) { var f = { k: 'for', p: m[2], a: m[3], c: [] }; stack[stack.length - 1].c.push(f); stack.push(f); }
      else stack.pop();
    }
    if (last < src.length) root.c.push({ k: 't', s: src.slice(last) });
    return root;
  }

  var handlers = [];
  function renderText(s, scope) {
    s = s.replace(/\s(on[A-Za-z]+)="\{\{\s*([\w.]+)\s*\}\}"/g, function (_, name, path) {
      var fn = get(scope, path);
      if (typeof fn !== 'function') return '';
      handlers.push(fn);
      return ' data-h-' + name.slice(2).toLowerCase() + '="' + (handlers.length - 1) + '"';
    });
    return s.replace(PATH, function (_, path) {
      var v = get(scope, path);
      return v == null || v === false ? '' : esc(v);
    });
  }
  function render(node, scope) {
    var out = '';
    for (var i = 0; i < node.c.length; i++) {
      var n = node.c[i];
      if (n.k === 't') out += renderText(n.s, scope);
      else if (n.k === 'if') { if (get(scope, n.p)) out += render(n, scope); }
      else if (n.k === 'for') {
        var list = get(scope, n.p) || [];
        for (var j = 0; j < list.length; j++) {
          var sc = Object.create(scope); sc[n.a] = list[j];
          out += render(n, sc);
        }
      }
    }
    return out;
  }

  // ---- DOM morph: patch the live DOM to match new markup without losing form values, <details> state or videos ----
  var KEEP_ATTR = { details: ['open'], input: ['value', 'checked'], textarea: ['value'], select: ['value'], video: [] };
  function sameType(a, b) { return a.nodeType === b.nodeType && a.nodeName === b.nodeName; }
  function patchAttrs(a, b) {
    if (a.id === 'spot') return; // this element is updated directly by the cursor spotlight handler
    var keep = KEEP_ATTR[a.nodeName.toLowerCase()] || [], i, at;
    for (i = a.attributes.length - 1; i >= 0; i--) {
      at = a.attributes[i];
      if (keep.indexOf(at.name) < 0 && !b.hasAttribute(at.name)) a.removeAttribute(at.name);
    }
    for (i = 0; i < b.attributes.length; i++) {
      at = b.attributes[i];
      if (keep.indexOf(at.name) >= 0 && a.hasAttribute(at.name)) continue;
      if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value);
    }
  }
  function morphChildren(a, b) {
    var ac = a.childNodes, bc = b.childNodes, i = 0;
    for (; i < bc.length; i++) {
      var x = ac[i], y = bc[i];
      if (!x) a.appendChild(y.cloneNode(true));
      else if (!sameType(x, y)) a.replaceChild(y.cloneNode(true), x);
      else if (x.nodeType === 3 || x.nodeType === 8) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; }
      else { patchAttrs(x, y); morphChildren(x, y); }
    }
    while (a.childNodes.length > bc.length) a.removeChild(a.lastChild);
  }

  function mount(opts) {
    var Cls = opts.Component, root = opts.root;
    var tree = compile(opts.template.replace(/\s+hint-placeholder-[a-z]+="[^"]*"/g, ''));
    var inst = new Cls(opts.props || {}), queued = false, first = true;
    var scratch = document.createElement('template');
    function draw() {
      queued = false;
      handlers = [];
      var html = render(tree, inst.renderVals());
      scratch.innerHTML = html;
      if (first) { root.innerHTML = html; first = false; }
      else morphChildren(root, scratch.content);
    }
    inst._r = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    function dispatch(type) {
      return function (e) {
        var el = e.target;
        if (el && el.nodeType !== 1) el = el.parentElement;
        for (; el && el !== root.parentNode; el = el.parentElement) {
          if (type === 'mouseleave' && el !== e.target) break;
          if (el.hasAttribute && el.hasAttribute('data-h-' + type)) {
            var fn = handlers[+el.getAttribute('data-h-' + type)];
            if (fn) {
              var ev = Object.create(e, { currentTarget: { value: el } });
              ev.preventDefault = function () { e.preventDefault(); };
              ev.stopPropagation = function () { e.stopPropagation(); };
              fn.call(inst, ev);
            }
            if (type === 'mouseleave') break;
            if (type !== 'mousemove') return; // click/submit: innermost handler only
          }
        }
      };
    }
    ['click', 'submit', 'mousemove'].forEach(function (t) { root.addEventListener(t, dispatch(t)); });
    root.addEventListener('mouseleave', dispatch('mouseleave'), true);
    draw();
    return inst;
  }
  window.LumiiRuntime = { mount: mount };
})();
