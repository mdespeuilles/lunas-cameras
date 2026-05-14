/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const R = globalThis, V = R.ShadowRoot && (R.ShadyCSS === void 0 || R.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, q = Symbol(), G = /* @__PURE__ */ new WeakMap();
let at = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (V && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = G.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && G.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ut = (i) => new at(typeof i == "string" ? i : i + "", void 0, q), D = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((s, r, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[n + 1], i[0]);
  return new at(e, i, q);
}, ft = (i, t) => {
  if (V) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), r = R.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = e.cssText, i.appendChild(s);
  }
}, Q = V ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return ut(e);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: $t, defineProperty: _t, getOwnPropertyDescriptor: gt, getOwnPropertyNames: mt, getOwnPropertySymbols: vt, getPrototypeOf: yt } = Object, L = globalThis, X = L.trustedTypes, bt = X ? X.emptyScript : "", At = L.reactiveElementPolyfillSupport, P = (i, t) => i, j = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? bt : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let e = i;
  switch (t) {
    case Boolean:
      e = i !== null;
      break;
    case Number:
      e = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(i);
      } catch {
        e = null;
      }
  }
  return e;
} }, W = (i, t) => !$t(i, t), Y = { attribute: !0, type: String, converter: j, reflect: !1, useDefault: !1, hasChanged: W };
Symbol.metadata ??= Symbol("metadata"), L.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let A = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Y) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, e);
      r !== void 0 && _t(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: r, set: n } = gt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: r, set(o) {
      const l = r?.call(this);
      n?.call(this, o), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Y;
  }
  static _$Ei() {
    if (this.hasOwnProperty(P("elementProperties"))) return;
    const t = yt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(P("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(P("properties"))) {
      const e = this.properties, s = [...mt(e), ...vt(e)];
      for (const r of s) this.createProperty(r, e[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, r] of e) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const r = this._$Eu(e, s);
      r !== void 0 && this._$Eh.set(r, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const r of s) e.unshift(Q(r));
    } else t !== void 0 && e.push(Q(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ft(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : j).toAttribute(e, s.type);
      this._$Em = t, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const n = s.getPropertyOptions(r), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : j;
      this._$Em = r;
      const l = o.fromAttribute(e, n.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, r = !1, n) {
    if (t !== void 0) {
      const o = this.constructor;
      if (r === !1 && (n = this[t]), s ??= o.getPropertyOptions(t), !((s.hasChanged ?? W)(n, e) || s.useDefault && s.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: r, wrapped: n }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), n !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: o } = n, l = this[r];
        o !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, n, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
A.elementStyles = [], A.shadowRootOptions = { mode: "open" }, A[P("elementProperties")] = /* @__PURE__ */ new Map(), A[P("finalized")] = /* @__PURE__ */ new Map(), At?.({ ReactiveElement: A }), (L.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Z = globalThis, tt = (i) => i, z = Z.trustedTypes, et = z ? z.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, lt = "$lit$", g = `lit$${Math.random().toFixed(9).slice(2)}$`, ct = "?" + g, xt = `<${ct}>`, y = document, O = () => y.createComment(""), M = (i) => i === null || typeof i != "object" && typeof i != "function", J = Array.isArray, wt = (i) => J(i) || typeof i?.[Symbol.iterator] == "function", F = `[ 	
\f\r]`, C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, st = /-->/g, it = />/g, m = RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), rt = /'/g, nt = /"/g, ht = /^(?:script|style|textarea|title)$/i, St = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), u = St(1), w = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), ot = /* @__PURE__ */ new WeakMap(), v = y.createTreeWalker(y, 129);
function dt(i, t) {
  if (!J(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return et !== void 0 ? et.createHTML(t) : t;
}
const Et = (i, t) => {
  const e = i.length - 1, s = [];
  let r, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = C;
  for (let l = 0; l < e; l++) {
    const a = i[l];
    let d, p, c = -1, f = 0;
    for (; f < a.length && (o.lastIndex = f, p = o.exec(a), p !== null); ) f = o.lastIndex, o === C ? p[1] === "!--" ? o = st : p[1] !== void 0 ? o = it : p[2] !== void 0 ? (ht.test(p[2]) && (r = RegExp("</" + p[2], "g")), o = m) : p[3] !== void 0 && (o = m) : o === m ? p[0] === ">" ? (o = r ?? C, c = -1) : p[1] === void 0 ? c = -2 : (c = o.lastIndex - p[2].length, d = p[1], o = p[3] === void 0 ? m : p[3] === '"' ? nt : rt) : o === nt || o === rt ? o = m : o === st || o === it ? o = C : (o = m, r = void 0);
    const _ = o === m && i[l + 1].startsWith("/>") ? " " : "";
    n += o === C ? a + xt : c >= 0 ? (s.push(d), a.slice(0, c) + lt + a.slice(c) + g + _) : a + g + (c === -2 ? l : _);
  }
  return [dt(i, n + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class U {
  constructor({ strings: t, _$litType$: e }, s) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const l = t.length - 1, a = this.parts, [d, p] = Et(t, e);
    if (this.el = U.createElement(d, s), v.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = v.nextNode()) !== null && a.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith(lt)) {
          const f = p[o++], _ = r.getAttribute(c).split(g), N = /([.?@])?(.*)/.exec(f);
          a.push({ type: 1, index: n, name: N[2], strings: _, ctor: N[1] === "." ? Pt : N[1] === "?" ? Ot : N[1] === "@" ? Mt : I }), r.removeAttribute(c);
        } else c.startsWith(g) && (a.push({ type: 6, index: n }), r.removeAttribute(c));
        if (ht.test(r.tagName)) {
          const c = r.textContent.split(g), f = c.length - 1;
          if (f > 0) {
            r.textContent = z ? z.emptyScript : "";
            for (let _ = 0; _ < f; _++) r.append(c[_], O()), v.nextNode(), a.push({ type: 2, index: ++n });
            r.append(c[f], O());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ct) a.push({ type: 2, index: n });
      else {
        let c = -1;
        for (; (c = r.data.indexOf(g, c + 1)) !== -1; ) a.push({ type: 7, index: n }), c += g.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const s = y.createElement("template");
    return s.innerHTML = t, s;
  }
}
function S(i, t, e = i, s) {
  if (t === w) return t;
  let r = s !== void 0 ? e._$Co?.[s] : e._$Cl;
  const n = M(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== n && (r?._$AO?.(!1), n === void 0 ? r = void 0 : (r = new n(i), r._$AT(i, e, s)), s !== void 0 ? (e._$Co ??= [])[s] = r : e._$Cl = r), r !== void 0 && (t = S(i, r._$AS(i, t.values), r, s)), t;
}
class Ct {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, r = (t?.creationScope ?? y).importNode(e, !0);
    v.currentNode = r;
    let n = v.nextNode(), o = 0, l = 0, a = s[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let d;
        a.type === 2 ? d = new H(n, n.nextSibling, this, t) : a.type === 1 ? d = new a.ctor(n, a.name, a.strings, this, t) : a.type === 6 && (d = new Ut(n, this, t)), this._$AV.push(d), a = s[++l];
      }
      o !== a?.index && (n = v.nextNode(), o++);
    }
    return v.currentNode = y, r;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class H {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, s, r) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = S(this, t, e), M(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== w && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : wt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && M(this._$AH) ? this._$AA.nextSibling.data = t : this.T(y.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = U.createElement(dt(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(e);
    else {
      const n = new Ct(r, this), o = n.u(this.options);
      n.p(e), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = ot.get(t.strings);
    return e === void 0 && ot.set(t.strings, e = new U(t)), e;
  }
  k(t) {
    J(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, r = 0;
    for (const n of t) r === e.length ? e.push(s = new H(this.O(O()), this.O(O()), this, this.options)) : s = e[r], s._$AI(n), r++;
    r < e.length && (this._$AR(s && s._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const s = tt(t).nextSibling;
      tt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class I {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, r, n) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(t, e = this, s, r) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = S(this, t, e, 0), o = !M(t) || t !== this._$AH && t !== w, o && (this._$AH = t);
    else {
      const l = t;
      let a, d;
      for (t = n[0], a = 0; a < n.length - 1; a++) d = S(this, l[s + a], e, a), d === w && (d = this._$AH[a]), o ||= !M(d) || d !== this._$AH[a], d === h ? t = h : t !== h && (t += (d ?? "") + n[a + 1]), this._$AH[a] = d;
    }
    o && !r && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Pt extends I {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class Ot extends I {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class Mt extends I {
  constructor(t, e, s, r, n) {
    super(t, e, s, r, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = S(this, t, e, 0) ?? h) === w) return;
    const s = this._$AH, r = t === h && s !== h || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== h && (s === h || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ut {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    S(this, t);
  }
}
const Ht = Z.litHtmlPolyfillSupport;
Ht?.(U, H), (Z.litHtmlVersions ??= []).push("3.3.3");
const Tt = (i, t, e) => {
  const s = e?.renderBefore ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = e?.renderBefore ?? null;
    s._$litPart$ = r = new H(t.insertBefore(O(), n), n, void 0, e ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const K = globalThis;
class x extends A {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Tt(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return w;
  }
}
x._$litElement$ = !0, x.finalized = !0, K.litElementHydrateSupport?.({ LitElement: x });
const kt = K.litElementPolyfillSupport;
kt?.({ LitElement: x });
(K.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pt = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Nt = { attribute: !0, type: String, converter: j, reflect: !1, hasChanged: W }, Rt = (i = Nt, t, e) => {
  const { kind: s, metadata: r } = e;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), n.set(e.name, i), s === "accessor") {
    const { name: o } = e;
    return { set(l) {
      const a = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, a, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, i, l), l;
    } };
  }
  if (s === "setter") {
    const { name: o } = e;
    return function(l) {
      const a = this[o];
      t.call(this, l), this.requestUpdate(o, a, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function T(i) {
  return (t, e) => typeof e == "object" ? Rt(i, t, e) : ((s, r, n) => {
    const o = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), o ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(i, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function k(i) {
  return T({ ...i, state: !0, attribute: !1 });
}
const jt = D`
  :host {
    --lc-gap: 8px;
    --lc-radius: 12px;
    --lc-muted: var(--secondary-text-color);
    box-sizing: border-box;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
`, zt = D`
  .lc-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    border: none;
    border-radius: 8px;
    padding: 6px 12px;
    font-size: 14px;
    font-family: inherit;
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    transition: background 0.15s ease;
  }
  .lc-btn:hover {
    background: var(--divider-color);
  }
  .lc-btn--primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
`;
function Dt(i, t = !1) {
  t ? history.replaceState(null, "", i) : history.pushState(null, "", i), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t } }));
}
function Lt(i) {
  return i.config.components.includes("frigate");
}
var It = Object.defineProperty, Bt = Object.getOwnPropertyDescriptor, b = (i, t, e, s) => {
  for (var r = s > 1 ? void 0 : s ? Bt(t, e) : t, n = i.length - 1, o; n >= 0; n--)
    (o = i[n]) && (r = (s ? o(t, e, r) : o(r)) || r);
  return s && r && It(t, e, r), r;
};
let $ = class extends x {
  constructor() {
    super(...arguments), this.entity = "", this.showStats = !1, this._visible = !1, this._status = "idle", this._latencyMs = null, this._startMs = 0, this._onVideoPlaying = () => {
      this._status !== "playing" && (this._latencyMs = Math.round(performance.now() - this._startMs), this._status = "playing");
    };
  }
  // ─── cycle de vie ────────────────────────────────────────────────────────
  connectedCallback() {
    super.connectedCallback(), this._io = new IntersectionObserver(
      (i) => this._onVisibilityChange(i[0].isIntersecting),
      { threshold: 0.1 }
    ), this._io.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._io?.disconnect();
  }
  _onVisibilityChange(i) {
    i !== this._visible && (this._visible = i, i ? (this._status = "connecting", this._latencyMs = null, this._startMs = performance.now()) : this._status = "idle");
  }
  // ─── rendu ───────────────────────────────────────────────────────────────
  render() {
    return u`
      <div class="wrap">
        ${this._renderStream()} ${this._renderOverlay()}
      </div>
    `;
  }
  _renderStream() {
    if (!this._visible)
      return u`<div class="placeholder">⏸︎ en pause</div>`;
    if (!this.hass || !this.entity)
      return u`<div class="placeholder error">entité non définie</div>`;
    const i = this.hass.states[this.entity];
    return i ? u`
      <ha-camera-stream
        .hass=${this.hass}
        .stateObj=${i}
        muted
        @load=${this._onVideoPlaying}
      ></ha-camera-stream>
    ` : u`<div class="placeholder error">
        entité introuvable : ${this.entity}
      </div>`;
  }
  _renderOverlay() {
    if (!this.showStats) return h;
    const i = this._status === "playing" ? `${this._latencyMs}ms` : this._status === "connecting" ? "…" : "⏸︎";
    return u`<div class="stats ${this._status}">${i}</div>`;
  }
};
$.styles = D`
    :host {
      display: block;
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #000;
      border-radius: 8px;
      overflow: hidden;
    }
    .wrap,
    video,
    ha-camera-stream {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
    .placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.5);
      font-size: 14px;
    }
    .placeholder.error {
      color: var(--error-color, #f44336);
    }
    .stats {
      position: absolute;
      bottom: 6px;
      right: 6px;
      font-size: 11px;
      font-family: var(--code-font-family, monospace);
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
      pointer-events: none;
    }
    .stats.playing {
      color: #7cfc9b;
    }
    .stats.connecting {
      color: #ffd54f;
    }
  `;
b([
  T({ attribute: !1 })
], $.prototype, "hass", 2);
b([
  T()
], $.prototype, "entity", 2);
b([
  T({ type: Boolean, attribute: "show-stats" })
], $.prototype, "showStats", 2);
b([
  k()
], $.prototype, "_visible", 2);
b([
  k()
], $.prototype, "_status", 2);
b([
  k()
], $.prototype, "_latencyMs", 2);
$ = b([
  pt("live-stream")
], $);
var Ft = Object.defineProperty, Vt = Object.getOwnPropertyDescriptor, B = (i, t, e, s) => {
  for (var r = s > 1 ? void 0 : s ? Vt(t, e) : t, n = i.length - 1, o; n >= 0; n--)
    (o = i[n]) && (r = (s ? o(t, e, r) : o(r)) || r);
  return s && r && Ft(t, e, r), r;
};
let E = class extends x {
  constructor() {
    super(...arguments), this._fullscreen = null;
  }
  setConfig(i) {
    if (!i.cameras?.length)
      throw new Error("smooth-camera-card : au moins une caméra requise.");
    this._config = i;
  }
  getCardSize() {
    const i = this._config?.cameras?.length ?? 1;
    return Math.ceil(i / 2) * 2 + 1;
  }
  /**
   * Largeur souhaitée dans les dashboards en mode "sections".
   *
   * `columns: "full"` force la pleine largeur de la section, quelle que
   * soit sa configuration. C'est la valeur spéciale documentée par HA
   * pour ça (un simple `12` n'est qu'un défaut, pas une contrainte).
   * `min_columns` autorise l'utilisateur à rétrécir la carte via
   * l'éditeur s'il le souhaite (ex. la mettre à mi-largeur).
   * On omet `rows` -> la hauteur s'adapte au contenu.
   */
  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }
  // ─── interactions ────────────────────────────────────────────────────────
  _openPanel() {
    Dt(this._config?.panel_path ?? "/lunas-cameras");
  }
  _toggleSurveillance() {
    const i = this._config?.surveillance_toggle;
    i && this.hass.callWS({
      type: "call_service",
      domain: "input_boolean",
      service: "toggle",
      service_data: { entity_id: i }
    });
  }
  _openFullscreen(i) {
    this._fullscreen = i;
  }
  _closeFullscreen() {
    this._fullscreen = null;
  }
  // ─── rendu ───────────────────────────────────────────────────────────────
  render() {
    if (!this._config || !this.hass) return h;
    const i = Lt(this.hass), t = this._config.cameras ?? [];
    return u`
      <ha-card>
        <div class="header">
          <span class="title">Caméras</span>
          <div class="actions">
            ${this._renderSurveillanceToggle()}
            <button class="lc-btn" @click=${this._openPanel}>
              📁 Archives
            </button>
          </div>
        </div>

        ${i ? h : u`<div class="warn">
              ⚠️ Intégration Frigate introuvable sur ce Home Assistant.
            </div>`}

        <div class="grid">
          ${t.map((e) => this._renderCamera(e))}
        </div>
      </ha-card>

      ${this._fullscreen ? this._renderFullscreen(this._fullscreen) : h}
    `;
  }
  _renderSurveillanceToggle() {
    const i = this._config?.surveillance_toggle;
    if (!i) return h;
    const t = this.hass.states[i]?.state === "on";
    return u`
      <button
        class="lc-btn ${t ? "lc-btn--primary" : ""}"
        @click=${this._toggleSurveillance}
        title="Mode surveillance"
      >
        ${t ? "🛡️ Surveillance ON" : "Surveillance OFF"}
      </button>
    `;
  }
  _renderCamera(i) {
    const t = i.name ?? i.entity;
    return u`
      <div
        class="cam-tile"
        @click=${() => this._openFullscreen(i)}
        title="Agrandir ${t}"
      >
        <live-stream
          .hass=${this.hass}
          .entity=${i.entity}
          ?show-stats=${this._config?.show_stats ?? !1}
        ></live-stream>
        <span class="cam-name">${t}</span>
      </div>
    `;
  }
  _renderFullscreen(i) {
    const t = i.name ?? i.entity;
    return u`
      <div class="fs-overlay" @click=${this._closeFullscreen}>
        <div class="fs-inner" @click=${(e) => e.stopPropagation()}>
          <div class="fs-bar">
            <span>${t}</span>
            <button class="lc-btn" @click=${this._closeFullscreen}>
              ✕ Fermer
            </button>
          </div>
          <live-stream
            .hass=${this.hass}
            .entity=${i.entity}
            show-stats
          ></live-stream>
        </div>
      </div>
    `;
  }
};
E.styles = [
  jt,
  zt,
  D`
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        gap: 12px;
      }
      .title {
        font-size: 18px;
        font-weight: 500;
      }
      .actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .warn {
        margin: 0 16px 12px;
        padding: 8px 12px;
        border-radius: 8px;
        background: var(--error-color, #f44336);
        color: #fff;
        font-size: 13px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--lc-gap);
        padding: 0 16px 16px;
      }
      /* Une seule caméra -> pleine largeur. */
      .grid:has(.cam-tile:only-child) {
        grid-template-columns: 1fr;
      }
      .cam-tile {
        position: relative;
        cursor: pointer;
        border-radius: 8px;
        overflow: hidden;
        transition: transform 0.12s ease;
      }
      .cam-tile:hover {
        transform: scale(1.01);
      }
      .cam-name {
        position: absolute;
        left: 8px;
        bottom: 8px;
        font-size: 12px;
        color: #fff;
        background: rgba(0, 0, 0, 0.55);
        padding: 2px 8px;
        border-radius: 4px;
        pointer-events: none;
      }
      /* Overlay plein écran. */
      .fs-overlay {
        position: fixed;
        inset: 0;
        z-index: 99;
        background: rgba(0, 0, 0, 0.85);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      .fs-inner {
        width: min(1100px, 100%);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .fs-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #fff;
        font-size: 15px;
      }
    `
];
B([
  T({ attribute: !1 })
], E.prototype, "hass", 2);
B([
  k()
], E.prototype, "_config", 2);
B([
  k()
], E.prototype, "_fullscreen", 2);
E = B([
  pt("smooth-camera-card")
], E);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "smooth-camera-card",
  name: "Smooth Camera Card",
  description: "Aperçu live des caméras avec accès rapide au panel archives."
});
console.info(
  "%c LUNAS-CAMERAS %c smooth-camera-card v0.3 (Phase 1) ",
  "background:#03a9f4;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px;",
  "background:#555;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px;"
);
export {
  E as SmoothCameraCard
};
