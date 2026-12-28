#!/usr/bin/env node
// GENERATED from @osdlc/review-state@0.2.0 by scripts/bundle-scripts.ts. Do not edit.
import { createRequire } from "node:module";
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __require = /* @__PURE__ */ createRequire(import.meta.url);

// node_modules/lru-cache/dist/commonjs/node/index.min.js
var require_index_min = __commonJS(function(exports) {
  var U = (u, t) => () => (t || u((t = { exports: {} }).exports, t), t.exports);
  var P = U((D) => {
    "use strict";
    Object.defineProperty(D, "__esModule", { value: true });
    D.tracing = D.metrics = undefined;
    var I = __require("node:diagnostics_channel");
    D.metrics = (0, I.channel)("lru-cache:metrics");
    D.tracing = (0, I.tracingChannel)("lru-cache");
  });
  var G = U((L) => {
    "use strict";
    Object.defineProperty(L, "__esModule", { value: true });
    L.defaultPerf = undefined;
    L.defaultPerf = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date;
  });
  Object.defineProperty(exports, "__esModule", { value: true });
  exports.LRUCache = undefined;
  var b = P();
  var H = G();
  var M = () => b.metrics.hasSubscribers || b.tracing.hasSubscribers;
  var V = new Set;
  var k = typeof process == "object" && process ? process : {};
  var q = (u, t, i, e) => {
    typeof k.emitWarning == "function" ? k.emitWarning(u, t, i, e) : console.error(`[${i}] ${t}: ${u}`);
  };
  var N = (u) => !V.has(u);
  var z = (u) => !!u && u === Math.floor(u) && u > 0 && isFinite(u);
  var B = (u) => z(u) ? u <= Math.pow(2, 8) ? Uint8Array : u <= Math.pow(2, 16) ? Uint16Array : u <= Math.pow(2, 32) ? Uint32Array : u <= Number.MAX_SAFE_INTEGER ? R : null : null;
  var R = class extends Array {
    constructor(t) {
      super(t), this.fill(0);
    }
  };
  var x = class u {
    heap;
    length;
    static #l = false;
    static create(t) {
      let i = B(t);
      if (!i)
        return [];
      u.#l = true;
      let e = new u(t, i);
      return u.#l = false, e;
    }
    constructor(t, i) {
      if (!u.#l)
        throw new TypeError("instantiate Stack using Stack.create(n)");
      this.heap = new i(t), this.length = 0;
    }
    push(t) {
      this.heap[this.length++] = t;
    }
    pop() {
      return this.heap[--this.length];
    }
  };
  var j = class u {
    #l;
    #f;
    #p;
    #R;
    #S;
    #U;
    #I;
    #b;
    get perf() {
      return this.#b;
    }
    ttl;
    ttlResolution;
    ttlAutopurge;
    updateAgeOnGet;
    updateAgeOnHas;
    allowStale;
    noDisposeOnSet;
    noUpdateTTL;
    maxEntrySize;
    sizeCalculation;
    noDeleteOnFetchRejection;
    noDeleteOnStaleGet;
    allowStaleOnFetchAbort;
    allowStaleOnFetchRejection;
    ignoreFetchAbort;
    staleFetchTimeout;
    backgroundFetchSize;
    #n;
    #w = 0;
    #_;
    #s;
    #i;
    #t;
    #c;
    #u;
    #o;
    #h;
    #y;
    #r;
    #F;
    #T;
    #d;
    #g;
    #v;
    #P;
    #a;
    #L;
    static unsafeExposeInternals(t) {
      return { starts: t.#T, ttls: t.#d, autopurgeTimers: t.#g, sizes: t.#F, keyMap: t.#s, keyList: t.#i, valList: t.#t, next: t.#c, prev: t.#u, get head() {
        return t.#o;
      }, get tail() {
        return t.#h;
      }, free: t.#y, isBackgroundFetch: (i) => t.#e(i), backgroundFetch: (i, e, s, n) => t.#k(i, e, s, n), moveToTail: (i) => t.#j(i), indexes: (i) => t.#A(i), rindexes: (i) => t.#E(i), isStale: (i) => t.#m(i) };
    }
    get max() {
      return this.#l;
    }
    get maxSize() {
      return this.#f;
    }
    get calculatedSize() {
      return this.#_;
    }
    get size() {
      return this.#n;
    }
    get fetchMethod() {
      return this.#U;
    }
    get memoMethod() {
      return this.#I;
    }
    get dispose() {
      return this.#p;
    }
    get onInsert() {
      return this.#R;
    }
    get disposeAfter() {
      return this.#S;
    }
    constructor(t) {
      let { max: i = 0, ttl: e, ttlResolution: s = 1, ttlAutopurge: n, updateAgeOnGet: h, updateAgeOnHas: l, allowStale: r, dispose: o, onInsert: c, disposeAfter: d, noDisposeOnSet: y, noUpdateTTL: f, maxSize: S = 0, maxEntrySize: _ = 0, sizeCalculation: A, fetchMethod: v, memoMethod: E, noDeleteOnFetchRejection: O, noDeleteOnStaleGet: a, allowStaleOnFetchRejection: m, allowStaleOnFetchAbort: p, ignoreFetchAbort: w, staleFetchTimeout: F, backgroundFetchSize: T = 1, perf: g } = t;
      if (T !== 0 && !z(T))
        throw new TypeError("backgroundFetchSize must be a nonnegative integer");
      if (this.backgroundFetchSize = T, g !== undefined && typeof g?.now != "function")
        throw new TypeError("perf option must have a now() method if specified");
      if (this.#b = g ?? H.defaultPerf, i !== 0 && !z(i))
        throw new TypeError("max option must be a nonnegative integer");
      let W = i ? B(i) : Array;
      if (!W)
        throw new Error("invalid max value: " + i);
      if (this.#l = i, this.#f = S, this.maxEntrySize = _ || this.#f, this.sizeCalculation = A, this.sizeCalculation) {
        if (!this.#f && !this.maxEntrySize)
          throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
        if (typeof this.sizeCalculation != "function")
          throw new TypeError("sizeCalculation set to non-function");
      }
      if (E !== undefined && typeof E != "function")
        throw new TypeError("memoMethod must be a function if defined");
      if (this.#I = E, v !== undefined && typeof v != "function")
        throw new TypeError("fetchMethod must be a function if specified");
      if (this.#U = v, this.#P = !!v, this.#s = new Map, this.#i = Array.from({ length: i }).fill(undefined), this.#t = Array.from({ length: i }).fill(undefined), this.#c = new W(i), this.#u = new W(i), this.#o = 0, this.#h = 0, this.#y = x.create(i), this.#n = 0, this.#_ = 0, typeof o == "function" && (this.#p = o), typeof c == "function" && (this.#R = c), typeof d == "function" ? (this.#S = d, this.#r = []) : (this.#S = undefined, this.#r = undefined), this.#v = !!this.#p, this.#L = !!this.#R, this.#a = !!this.#S, this.noDisposeOnSet = !!y, this.noUpdateTTL = !!f, this.noDeleteOnFetchRejection = !!O, this.allowStaleOnFetchRejection = !!m, this.allowStaleOnFetchAbort = !!p, this.ignoreFetchAbort = !!w, this.staleFetchTimeout = F || 0, this.staleFetchTimeout && !z(this.staleFetchTimeout))
        throw new TypeError("staleFetchTimeout must be a positive integer if specified");
      if (this.maxEntrySize !== 0) {
        if (this.#f !== 0 && !z(this.#f))
          throw new TypeError("maxSize must be a positive integer if specified");
        if (!z(this.maxEntrySize))
          throw new TypeError("maxEntrySize must be a positive integer if specified");
        if (this.#f !== 0 && this.maxEntrySize > this.#f)
          throw new TypeError("maxEntrySize cannot be larger than maxSize");
        this.#Y();
      }
      if (this.allowStale = !!r, this.noDeleteOnStaleGet = !!a, this.updateAgeOnGet = !!h, this.updateAgeOnHas = !!l, this.ttlResolution = z(s) || s === 0 ? s : 1, this.ttlAutopurge = !!n, this.ttl = e || 0, this.ttl) {
        if (!z(this.ttl))
          throw new TypeError("ttl must be a positive integer if specified");
        this.#V();
      }
      if (this.#l === 0 && this.ttl === 0 && this.#f === 0)
        throw new TypeError("At least one of max, maxSize, or ttl is required");
      if (!this.ttlAutopurge && !this.#l && !this.#f) {
        let C = "LRU_CACHE_UNBOUNDED";
        N(C) && (V.add(C), q("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", C, u));
      }
    }
    getRemainingTTL(t) {
      return this.#s.has(t) ? 1 / 0 : 0;
    }
    #V() {
      let t = new R(this.#l), i = new R(this.#l);
      this.#d = t, this.#T = i;
      let e = this.ttlAutopurge ? Array.from({ length: this.#l }) : undefined;
      this.#g = e, this.#B = (r, o, c = this.#b.now()) => {
        i[r] = o !== 0 ? c : 0, t[r] = o, s(r, o);
      }, this.#C = (r) => {
        i[r] = t[r] !== 0 ? this.#b.now() : 0, s(r, t[r]);
      };
      let s = this.ttlAutopurge ? (r, o) => {
        if (e?.[r] && (clearTimeout(e[r]), e[r] = undefined), o && o !== 0 && e) {
          let c = Math.min(o + 1, 2147483647), d = setTimeout(() => {
            this.#m(r) ? (this.#z(this.#i[r], "expire"), e[r] = undefined) : s(r, l(r) || 1);
          }, c);
          d.unref && d.unref(), e[r] = d;
        }
      } : () => {};
      this.#O = (r, o) => {
        if (t[o]) {
          let c = t[o], d = i[o];
          if (!c || !d)
            return;
          r.ttl = c, r.start = d, r.now = n || h();
          let y = r.now - d;
          r.remainingTTL = c - y;
        }
      };
      let n = 0, h = () => {
        let r = this.#b.now();
        if (this.ttlResolution > 0) {
          n = r;
          let o = setTimeout(() => n = 0, this.ttlResolution);
          o.unref && o.unref();
        }
        return r;
      };
      this.getRemainingTTL = (r) => {
        let o = this.#s.get(r);
        return o === undefined ? 0 : l(o);
      };
      let l = (r) => {
        let o = t[r], c = i[r];
        if (!o || !c)
          return 1 / 0;
        let d = (n || h()) - c;
        return o - d;
      };
      this.#m = (r) => {
        let o = i[r], c = t[r];
        return !!c && !!o && (n || h()) - o > c;
      };
    }
    #C = () => {};
    #O = () => {};
    #B = () => {};
    #m = () => false;
    #Y() {
      let t = new R(this.#l);
      this.#_ = 0, this.#F = t, this.#W = (i) => {
        this.#_ -= t[i], t[i] = 0;
      }, this.#H = (i, e, s, n) => {
        if (!z(s)) {
          if (this.#e(e))
            return this.backgroundFetchSize;
          if (n) {
            if (typeof n != "function")
              throw new TypeError("sizeCalculation must be a function");
            if (s = n(e, i), !z(s))
              throw new TypeError("sizeCalculation return invalid (expect positive integer)");
          } else
            throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
        }
        return s;
      }, this.#M = (i, e, s) => {
        if (t[i] = e, this.#f) {
          let n = this.#f - t[i];
          for (;this.#_ > n; )
            this.#G(true);
        }
        this.#_ += t[i], s && (s.entrySize = e, s.totalCalculatedSize = this.#_);
      };
    }
    #W = (t) => {};
    #M = (t, i, e) => {};
    #H = (t, i, e, s) => {
      if (e || s)
        throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
      return 0;
    };
    *#A({ allowStale: t = this.allowStale, once: i = true } = {}) {
      if (this.#n) {
        let e = this.#w, s = [], n;
        for (let h = this.#h;this.#q(h); ) {
          let l = false;
          if (i && (n === undefined && e !== this.#w && (n = new Set(s)), n === undefined ? s.push(h) : n.has(h) ? l = true : n.add(h)), !l && (t || !this.#m(h)) && (yield h), h === this.#o)
            break;
          h = this.#u[h];
        }
      }
    }
    *#E({ allowStale: t = this.allowStale, once: i = true } = {}) {
      if (this.#n) {
        let e = this.#w, s = [], n;
        for (let h = this.#o;this.#q(h); ) {
          let l = false;
          i && (n === undefined && e !== this.#w && (n = new Set(s)), n === undefined ? s.push(h) : n.has(h) ? l = true : n.add(h));
          let r = h === this.#h;
          if (!l && (t || !this.#m(h)) && (yield h), h !== this.#h)
            h = this.#c[h];
          else {
            if (r || !i)
              break;
            h = this.#o;
          }
        }
      }
    }
    #q(t) {
      return t !== undefined && this.#s.get(this.#i[t]) === t;
    }
    *entries() {
      for (let t of this.#A())
        this.#t[t] !== undefined && this.#i[t] !== undefined && !this.#e(this.#t[t]) && (yield [this.#i[t], this.#t[t]]);
    }
    *rentries() {
      for (let t of this.#E())
        this.#t[t] !== undefined && this.#i[t] !== undefined && !this.#e(this.#t[t]) && (yield [this.#i[t], this.#t[t]]);
    }
    *keys() {
      for (let t of this.#A()) {
        let i = this.#i[t];
        i !== undefined && !this.#e(this.#t[t]) && (yield i);
      }
    }
    *rkeys() {
      for (let t of this.#E()) {
        let i = this.#i[t];
        i !== undefined && !this.#e(this.#t[t]) && (yield i);
      }
    }
    *values() {
      for (let t of this.#A())
        this.#t[t] !== undefined && !this.#e(this.#t[t]) && (yield this.#t[t]);
    }
    *rvalues() {
      for (let t of this.#E())
        this.#t[t] !== undefined && !this.#e(this.#t[t]) && (yield this.#t[t]);
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    [Symbol.toStringTag] = "LRUCache";
    find(t, i = {}) {
      for (let e of this.#A()) {
        let s = this.#t[e], n = this.#e(s) ? s.__staleWhileFetching : s;
        if (n !== undefined && t(n, this.#i[e], this))
          return this.#x(this.#i[e], i);
      }
    }
    forEach(t, i = this) {
      for (let e of this.#A()) {
        let s = this.#t[e], n = this.#e(s) ? s.__staleWhileFetching : s;
        n !== undefined && t.call(i, n, this.#i[e], this);
      }
    }
    rforEach(t, i = this) {
      for (let e of this.#E()) {
        let s = this.#t[e], n = this.#e(s) ? s.__staleWhileFetching : s;
        n !== undefined && t.call(i, n, this.#i[e], this);
      }
    }
    purgeStale() {
      let t = false;
      for (let i of this.#E({ allowStale: true, once: false }))
        this.#m(i) && (this.#z(this.#i[i], "expire"), t = true);
      return t;
    }
    info(t) {
      let i = this.#s.get(t);
      if (i === undefined)
        return;
      let e = this.#t[i], s = this.#e(e) ? e.__staleWhileFetching : e;
      if (s === undefined)
        return;
      let n = { value: s };
      if (this.#d && this.#T) {
        let h = this.#d[i], l = this.#T[i];
        if (h && l) {
          let r = h - (this.#b.now() - l);
          n.ttl = r, n.start = Date.now();
        }
      }
      return this.#F && (n.size = this.#F[i]), n;
    }
    dump() {
      let t = [];
      for (let i of this.#A({ allowStale: true })) {
        let e = this.#i[i], s = this.#t[i], n = this.#e(s) ? s.__staleWhileFetching : s;
        if (n === undefined || e === undefined)
          continue;
        let h = { value: n };
        if (this.#d && this.#T) {
          h.ttl = this.#d[i];
          let l = this.#b.now() - this.#T[i];
          h.start = Math.floor(Date.now() - l);
        }
        this.#F && (h.size = this.#F[i]), t.unshift([e, h]);
      }
      return t;
    }
    load(t) {
      this.clear();
      for (let [i, e] of t) {
        let s = { ...e };
        if (s.start) {
          let n = Date.now() - s.start;
          s.start = this.#b.now() - n;
        }
        this.#D(i, e.value, s);
      }
    }
    set(t, i, e = {}) {
      let { status: s = b.metrics.hasSubscribers ? {} : undefined } = e;
      s && (s.op = "set", s.key = t, i !== undefined && (s.value = i), s.cache = this);
      let n = this.#D(t, i, e, undefined, s);
      return s && b.metrics.hasSubscribers && b.metrics.publish(s), n;
    }
    #D(t, i, e, s, n = e.status) {
      let { ttl: h = this.ttl, start: l, noDisposeOnSet: r = this.noDisposeOnSet, sizeCalculation: o = this.sizeCalculation } = e, c = this.#e(i);
      if (i === undefined)
        return n && (n.set = "deleted"), this.delete(t), this;
      let { noUpdateTTL: d = this.noUpdateTTL } = e;
      n && !c && (n.value = i);
      let y = this.#H(t, i, e.size || 0, o, n);
      if (this.maxEntrySize && y > this.maxEntrySize)
        return this.#z(t, "set"), n && (n.set = "miss", n.maxEntrySizeExceeded = true), this;
      let f = this.#n === 0 ? undefined : this.#s.get(t);
      if (f === undefined)
        f = this.#n === 0 ? this.#h : this.#y.length !== 0 ? this.#y.pop() : this.#n === this.#l ? this.#G(false) : this.#n, this.#i[f] = t, this.#t[f] = i, this.#s.set(t, f), this.#c[this.#h] = f, this.#u[f] = this.#h, this.#h = f, this.#n++, this.#M(f, y, n), n && (n.set = "add"), d = false, this.#L && !c && this.#R?.(i, t, "add");
      else {
        this.#j(f);
        let S = this.#t[f];
        if (i !== S) {
          if (this.#e(S)) {
            if (S !== s && S.__abortController.abort(new Error("replaced")), !r) {
              let { __staleWhileFetching: _ } = S;
              _ !== undefined && _ !== i && (this.#v && this.#p?.(_, t, "set"), this.#a && this.#r?.push([_, t, "set"]));
            }
          } else
            r || (this.#v && this.#p?.(S, t, "set"), this.#a && this.#r?.push([S, t, "set"]));
          if (this.#W(f), this.#M(f, y, n), this.#t[f] = i, !c) {
            let _ = S && this.#e(S) ? S.__staleWhileFetching : S, A = _ === undefined ? "add" : i !== _ ? "replace" : "update";
            n && (n.set = A, _ !== undefined && (n.oldValue = _)), this.#L && this.onInsert?.(i, t, A);
          }
        } else
          c || (this.#W(f), this.#M(f, y, n), n && (n.set = "update"), this.#L && this.onInsert?.(i, t, "update"));
      }
      if (h !== 0 && !this.#d && this.#V(), this.#d && (d || this.#B(f, h, l), n && this.#O(n, f)), this.#a && this.#r) {
        let S = this.#r, _;
        for (;_ = S?.shift(); )
          this.#S?.(..._);
      }
      return this;
    }
    pop() {
      try {
        for (;this.#n; ) {
          let t = this.#t[this.#o];
          if (this.#G(true), this.#e(t)) {
            if (t.__staleWhileFetching !== undefined)
              return t.__staleWhileFetching;
          } else if (t !== undefined)
            return t;
        }
      } finally {
        if (this.#a && this.#r) {
          let t = this.#r, i;
          for (;i = t?.shift(); )
            this.#S?.(...i);
        }
      }
    }
    #G(t) {
      let i = this.#o;
      this.#w++;
      let e = this.#i[i], s = this.#t[i], n = this.#e(s);
      n && s.__abortController.abort(new Error("evicted"));
      let h = n ? s.__staleWhileFetching : s;
      return (this.#v || this.#a) && h !== undefined && (this.#v && this.#p?.(h, e, "evict"), this.#a && this.#r?.push([h, e, "evict"])), this.#W(i), this.#g?.[i] && (clearTimeout(this.#g[i]), this.#g[i] = undefined), t && (this.#i[i] = undefined, this.#t[i] = undefined, this.#y.push(i)), this.#n === 1 ? (this.#o = this.#h = 0, this.#y.length = 0) : this.#o = this.#c[i], this.#s.delete(e), this.#n--, i;
    }
    has(t, i = {}) {
      let { status: e = b.metrics.hasSubscribers ? {} : undefined } = i;
      e && (e.op = "has", e.key = t, e.cache = this);
      let s = this.#J(t, i, e);
      return b.metrics.hasSubscribers && b.metrics.publish(e), s;
    }
    #J(t, i = {}, e = i.status) {
      let { updateAgeOnHas: s = this.updateAgeOnHas } = i, n = this.#s.get(t);
      if (n !== undefined) {
        let h = this.#t[n];
        if (this.#e(h) && h.__staleWhileFetching === undefined)
          return false;
        if (this.#m(n))
          e && (e.has = "stale", this.#O(e, n));
        else
          return s && this.#C(n), e && (e.has = "hit", this.#O(e, n)), true;
      } else
        e && (e.has = "miss");
      return false;
    }
    peek(t, i = {}) {
      let { status: e = M() ? {} : undefined } = i;
      e && (e.op = "peek", e.key = t, e.cache = this);
      let s = this.#K(t, i, e);
      return b.metrics.hasSubscribers && b.metrics.publish(e), s;
    }
    #K(t, i, e = i.status) {
      let { allowStale: s = this.allowStale } = i, n = this.#s.get(t);
      if (n === undefined || !s && this.#m(n)) {
        e && (e.peek = n === undefined ? "miss" : "stale");
        return;
      }
      let h = this.#t[n], l = this.#e(h) ? h.__staleWhileFetching : h;
      return e && (l !== undefined ? (e.peek = "hit", e.value = l) : e.peek = "miss"), l;
    }
    #k(t, i, e, s) {
      let n = i === undefined ? undefined : this.#t[i];
      if (this.#e(n))
        return n;
      let h = new AbortController, { signal: l } = e, r = () => h.abort(l?.reason), o, c = () => {
        l?.removeEventListener("abort", r), o && h.signal.removeEventListener("abort", o);
      };
      l?.aborted ? h.abort(l.reason) : l?.addEventListener("abort", r);
      let d = { signal: h.signal, options: e, context: s }, y = false, f, S = (a, m = false) => {
        if (!f)
          return queueMicrotask(() => S(a, m)), a;
        if (y && !m)
          return e.status && (e.status.fetchTimedOut = true, e.status.returnedStale = true), f.__staleWhileFetching;
        c();
        let { aborted: p } = h.signal, w = e.ignoreFetchAbort && a !== undefined, F = e.ignoreFetchAbort || !!(e.allowStaleOnFetchAbort && a !== undefined);
        if (e.status && (p && !m ? (e.status.fetchAborted = true, e.status.fetchError = h.signal.reason, w && (e.status.fetchAbortIgnored = true)) : e.status.fetchResolved = true), p && !w && !m)
          return A(h.signal.reason, F);
        let T = f, g = this.#t[i];
        return (g === f || g === undefined && w && m) && (a === undefined ? T.__staleWhileFetching !== undefined ? this.#t[i] = T.__staleWhileFetching : this.#z(t, "fetch") : (e.status && (e.status.fetchUpdated = true), this.#D(t, a, d.options, T))), a;
      }, _ = (a) => (c(), e.status && (e.status.fetchRejected = true, e.status.fetchError = a), A(a, false)), A = (a, m) => {
        let { aborted: p } = h.signal, w = p && e.allowStaleOnFetchAbort, F = w || e.allowStaleOnFetchRejection, T = F || e.noDeleteOnFetchRejection, g = f;
        if (this.#t[i] === f && (!T || g.__staleWhileFetching === undefined && !(m && w) ? this.#z(t, "fetch") : w || (this.#t[i] = g.__staleWhileFetching)), F)
          return e.status && g.__staleWhileFetching !== undefined && (e.status.returnedStale = true), g.__staleWhileFetching;
        if (g.__returned === g)
          throw a;
      }, v = () => {
        if (c(), this.#t[i] !== f)
          return;
        let a = f;
        (e.noDeleteOnFetchRejection || e.allowStaleOnFetchRejection) && a.__staleWhileFetching !== undefined ? this.#t[i] = a.__staleWhileFetching : this.#z(t, "fetch");
      }, E = (a, m) => {
        let p = this.#U?.(t, n, d), w, { staleFetchTimeout: F } = e;
        F && n !== undefined && p instanceof Promise && (w = setTimeout(() => {
          y = true, a(undefined), a = (g) => S(g, true), m = v;
        }, F), w.unref && w.unref()), o = () => {
          c(), !y && (!e.ignoreFetchAbort || e.allowStaleOnFetchAbort) && (clearTimeout(w), a(undefined), e.allowStaleOnFetchAbort && (a = (g) => S(g, true), m = v));
        };
        let T = o;
        h.signal.addEventListener("abort", T), h.signal.aborted && T(), p && p instanceof Promise ? p.then((g) => {
          clearTimeout(w), a(g === undefined ? undefined : g);
        }, (g) => {
          clearTimeout(w), m(g);
        }) : a(p === undefined ? undefined : p);
      };
      e.status && (e.status.fetchDispatched = true), f = new Promise(E).then(S, _);
      let O = Object.assign(f, { __abortController: h, __staleWhileFetching: n, __returned: undefined });
      return i === undefined ? (this.#D(t, O, { ...d.options, status: undefined }), i = this.#s.get(t)) : this.#t[i] = O, O;
    }
    #e(t) {
      if (!this.#P)
        return false;
      let i = t;
      return !!i && i instanceof Promise && Object.hasOwn(i, "__staleWhileFetching") && i.__abortController instanceof AbortController;
    }
    fetch(t, i = {}) {
      let e = b.tracing.hasSubscribers, { status: s = M() ? {} : undefined } = i;
      s && i.context && (s.context = i.context);
      let n = this.#N(t, i, s);
      return s && e && (s.trace = true, b.tracing.tracePromise(() => n, s).catch(() => {})), n;
    }
    async #N(t, i = {}, e = i.status) {
      let { allowStale: s = this.allowStale, updateAgeOnGet: n = this.updateAgeOnGet, noDeleteOnStaleGet: h = this.noDeleteOnStaleGet, ttl: l = this.ttl, noDisposeOnSet: r = this.noDisposeOnSet, size: o = 0, sizeCalculation: c = this.sizeCalculation, noUpdateTTL: d = this.noUpdateTTL, noDeleteOnFetchRejection: y = this.noDeleteOnFetchRejection, allowStaleOnFetchRejection: f = this.allowStaleOnFetchRejection, ignoreFetchAbort: S = this.ignoreFetchAbort, allowStaleOnFetchAbort: _ = this.allowStaleOnFetchAbort, staleFetchTimeout: A = this.staleFetchTimeout, context: v, forceRefresh: E = false, signal: O } = i;
      if (e && (e.op = "fetch", e.key = t, E && (e.forceRefresh = true), e.cache = this), !this.#P)
        return e && (e.fetch = "get"), this.#x(t, { allowStale: s, updateAgeOnGet: n, noDeleteOnStaleGet: h, status: e });
      let a = { allowStale: s, updateAgeOnGet: n, noDeleteOnStaleGet: h, ttl: l, noDisposeOnSet: r, size: o, sizeCalculation: c, noUpdateTTL: d, noDeleteOnFetchRejection: y, allowStaleOnFetchRejection: f, allowStaleOnFetchAbort: _, ignoreFetchAbort: S, staleFetchTimeout: A, status: e, signal: O }, m = this.#s.get(t);
      if (m === undefined) {
        e && (e.fetch = "miss");
        let p = this.#k(t, m, a, v);
        return p.__returned = p;
      } else {
        let p = this.#t[m];
        if (this.#e(p)) {
          let W = s && p.__staleWhileFetching !== undefined;
          return e && (e.fetch = "inflight", W && (e.returnedStale = true)), W ? p.__staleWhileFetching : p.__returned = p;
        }
        let w = this.#m(m);
        if (!E && !w)
          return e && (e.fetch = "hit"), this.#j(m), n && this.#C(m), e && this.#O(e, m), p;
        let F = this.#k(t, m, a, v), g = F.__staleWhileFetching !== undefined && s;
        return e && (e.fetch = w ? "stale" : "refresh", g && w && (e.returnedStale = true)), g ? F.__staleWhileFetching : F.__returned = F;
      }
    }
    forceFetch(t, i = {}) {
      let e = b.tracing.hasSubscribers, { status: s = M() ? {} : undefined } = i;
      s && i.context && (s.context = i.context);
      let n = this.#Q(t, i, s);
      return s && e && (s.trace = true, b.tracing.tracePromise(() => n, s).catch(() => {})), n;
    }
    async #Q(t, i = {}, e = i.status) {
      let s = await this.#N(t, i, e);
      if (s === undefined)
        throw new Error("fetch() returned undefined");
      return s;
    }
    memo(t, i = {}) {
      let { status: e = b.metrics.hasSubscribers ? {} : undefined } = i;
      e && (e.op = "memo", e.key = t, i.context && (e.context = i.context), e.cache = this);
      let s = this.#Z(t, i, e);
      return e && (e.value = s), b.metrics.hasSubscribers && b.metrics.publish(e), s;
    }
    #Z(t, i = {}, e = i.status) {
      let s = this.#I;
      if (!s)
        throw new Error("no memoMethod provided to constructor");
      let { context: n, status: h = e, forceRefresh: l, ...r } = i;
      h && l && (h.forceRefresh = true);
      let o = this.#x(t, r), c = l || o === undefined;
      if (h && (h.memo = c ? "miss" : "hit", c || (h.value = o)), !c)
        return o;
      let d = s(t, o, { options: r, context: n });
      return h && (h.value = d), this.#D(t, d, r), d;
    }
    get(t, i = {}) {
      let { status: e = b.metrics.hasSubscribers ? {} : undefined } = i;
      e && (e.op = "get", e.key = t, e.cache = this);
      let s = this.#x(t, i, e);
      return e && (s !== undefined && (e.value = s), b.metrics.hasSubscribers && b.metrics.publish(e)), s;
    }
    #x(t, i = {}, e = i.status) {
      let { allowStale: s = this.allowStale, updateAgeOnGet: n = this.updateAgeOnGet, noDeleteOnStaleGet: h = this.noDeleteOnStaleGet } = i, l = this.#s.get(t);
      if (l === undefined) {
        e && (e.get = "miss");
        return;
      }
      let r = this.#t[l], o = this.#e(r);
      return e && this.#O(e, l), this.#m(l) ? o ? (e && (e.get = "stale-fetching"), s && r.__staleWhileFetching !== undefined ? (e && (e.returnedStale = true), r.__staleWhileFetching) : undefined) : (h || this.#z(t, "expire"), e && (e.get = "stale"), s ? (e && (e.returnedStale = true), r) : undefined) : (e && (e.get = o ? "fetching" : "hit"), this.#j(l), n && this.#C(l), o ? r.__staleWhileFetching : r);
    }
    #$(t, i) {
      this.#u[i] = t, this.#c[t] = i;
    }
    #j(t) {
      t !== this.#h && (this.#w++, t === this.#o ? this.#o = this.#c[t] : this.#$(this.#u[t], this.#c[t]), this.#$(this.#h, t), this.#h = t);
    }
    delete(t) {
      return this.#z(t, "delete");
    }
    #z(t, i) {
      b.metrics.hasSubscribers && b.metrics.publish({ op: "delete", delete: i, key: t, cache: this });
      let e = false;
      if (this.#n !== 0) {
        let s = this.#s.get(t);
        if (s !== undefined)
          if (this.#g?.[s] && (clearTimeout(this.#g[s]), this.#g[s] = undefined), e = true, this.#w++, this.#n === 1)
            this.#X(i);
          else {
            this.#W(s);
            let n = this.#t[s], h = this.#e(n);
            h && n.__abortController.abort(new Error("deleted"));
            let l = h ? n.__staleWhileFetching : n;
            if (l !== undefined && (this.#v || this.#a) && (this.#v && this.#p?.(l, t, i), this.#a && this.#r?.push([l, t, i])), this.#s.delete(t), this.#i[s] = undefined, this.#t[s] = undefined, s === this.#h)
              this.#h = this.#u[s];
            else if (s === this.#o)
              this.#o = this.#c[s];
            else {
              let r = this.#u[s];
              this.#c[r] = this.#c[s];
              let o = this.#c[s];
              this.#u[o] = this.#u[s];
            }
            this.#n--, this.#y.push(s);
          }
      }
      if (this.#a && this.#r?.length) {
        let s = this.#r, n;
        for (;n = s?.shift(); )
          this.#S?.(...n);
      }
      return e;
    }
    clear() {
      return this.#X("delete");
    }
    #X(t) {
      this.#w++;
      for (let i of this.#E({ allowStale: true })) {
        let e = this.#t[i], s = this.#e(e);
        s && e.__abortController.abort(new Error("deleted"));
        let n = s ? e.__staleWhileFetching : e;
        if (n !== undefined) {
          let h = this.#i[i];
          this.#v && this.#p?.(n, h, t), this.#a && this.#r?.push([n, h, t]);
        }
      }
      if (this.#s.clear(), this.#t.fill(undefined), this.#i.fill(undefined), this.#d && this.#T) {
        this.#d.fill(0), this.#T.fill(0);
        for (let i of this.#g ?? [])
          i !== undefined && clearTimeout(i);
        this.#g?.fill(undefined);
      }
      if (this.#F && this.#F.fill(0), this.#o = 0, this.#h = 0, this.#y.length = 0, this.#_ = 0, this.#n = 0, this.#a && this.#r) {
        let i = this.#r, e;
        for (;e = i?.shift(); )
          this.#S?.(...e);
      }
    }
  };
  exports.LRUCache = j;
});

// node_modules/hosted-git-info/lib/hosts.js
var require_hosts = __commonJS(function(exports, module) {
  var maybeJoin = (...args) => args.every((arg) => arg) ? args.join("") : "";
  var maybeEncode = (arg) => arg ? encodeURIComponent(arg) : "";
  var formatHashFragment = (f) => f.toLowerCase().replace(/^\W+/g, "").replace(/(?<!\W)\W+$/, "").replace(/\//g, "").replace(/\W+/g, "-");
  var defaults = {
    sshtemplate: ({ domain, user, project, committish }) => `git@${domain}:${user}/${project}.git${maybeJoin("#", committish)}`,
    sshurltemplate: ({ domain, user, project, committish }) => `git+ssh://git@${domain}/${user}/${project}.git${maybeJoin("#", committish)}`,
    edittemplate: ({ domain, user, project, committish, editpath, path }) => `https://${domain}/${user}/${project}${maybeJoin("/", editpath, "/", maybeEncode(committish || "HEAD"), "/", path)}`,
    browsetemplate: ({ domain, user, project, committish, treepath }) => `https://${domain}/${user}/${project}${maybeJoin("/", treepath, "/", maybeEncode(committish))}`,
    browsetreetemplate: ({ domain, user, project, committish, treepath, path, fragment, hashformat }) => `https://${domain}/${user}/${project}/${treepath}/${maybeEncode(committish || "HEAD")}/${path}${maybeJoin("#", hashformat(fragment || ""))}`,
    browseblobtemplate: ({ domain, user, project, committish, blobpath, path, fragment, hashformat }) => `https://${domain}/${user}/${project}/${blobpath}/${maybeEncode(committish || "HEAD")}/${path}${maybeJoin("#", hashformat(fragment || ""))}`,
    docstemplate: ({ domain, user, project, treepath, committish }) => `https://${domain}/${user}/${project}${maybeJoin("/", treepath, "/", maybeEncode(committish))}#readme`,
    httpstemplate: ({ auth, domain, user, project, committish }) => `git+https://${maybeJoin(auth, "@")}${domain}/${user}/${project}.git${maybeJoin("#", committish)}`,
    filetemplate: ({ domain, user, project, committish, path }) => `https://${domain}/${user}/${project}/raw/${maybeEncode(committish || "HEAD")}/${path}`,
    shortcuttemplate: ({ type, user, project, committish }) => `${type}:${user}/${project}${maybeJoin("#", committish)}`,
    pathtemplate: ({ user, project, committish }) => `${user}/${project}${maybeJoin("#", committish)}`,
    bugstemplate: ({ domain, user, project }) => `https://${domain}/${user}/${project}/issues`,
    hashformat: formatHashFragment
  };
  var hosts = {};
  hosts.github = {
    protocols: ["git:", "http:", "git+ssh:", "git+https:", "ssh:", "https:"],
    domain: "github.com",
    treepath: "tree",
    blobpath: "blob",
    editpath: "edit",
    filetemplate: ({ auth, user, project, committish, path }) => `https://${maybeJoin(auth, "@")}raw.githubusercontent.com/${user}/${project}/${maybeEncode(committish || "HEAD")}/${path}`,
    gittemplate: ({ auth, domain, user, project, committish }) => `git://${maybeJoin(auth, "@")}${domain}/${user}/${project}.git${maybeJoin("#", committish)}`,
    tarballtemplate: ({ domain, user, project, committish }) => `https://codeload.${domain}/${user}/${project}/tar.gz/${maybeEncode(committish || "HEAD")}`,
    extract: (url) => {
      let [, user, project, type, committish] = url.pathname.split("/", 5);
      if (type && type !== "tree") {
        return;
      }
      if (!type) {
        committish = url.hash.slice(1);
      }
      if (project && project.endsWith(".git")) {
        project = project.slice(0, -4);
      }
      if (!user || !project) {
        return;
      }
      return { user, project, committish };
    }
  };
  hosts.bitbucket = {
    protocols: ["git+ssh:", "git+https:", "ssh:", "https:"],
    domain: "bitbucket.org",
    treepath: "src",
    blobpath: "src",
    editpath: "?mode=edit",
    edittemplate: ({ domain, user, project, committish, treepath, path, editpath }) => `https://${domain}/${user}/${project}${maybeJoin("/", treepath, "/", maybeEncode(committish || "HEAD"), "/", path, editpath)}`,
    tarballtemplate: ({ domain, user, project, committish }) => `https://${domain}/${user}/${project}/get/${maybeEncode(committish || "HEAD")}.tar.gz`,
    extract: (url) => {
      let [, user, project, aux] = url.pathname.split("/", 4);
      if (["get"].includes(aux)) {
        return;
      }
      if (project && project.endsWith(".git")) {
        project = project.slice(0, -4);
      }
      if (!user || !project) {
        return;
      }
      return { user, project, committish: url.hash.slice(1) };
    }
  };
  hosts.gitlab = {
    protocols: ["git+ssh:", "git+https:", "ssh:", "https:"],
    domain: "gitlab.com",
    treepath: "tree",
    blobpath: "tree",
    editpath: "-/edit",
    tarballtemplate: ({ domain, user, project, committish }) => `https://${domain}/api/v4/projects/${maybeEncode(user + "/" + project)}/repository/archive.tar.gz?sha=${maybeEncode(committish || "HEAD")}`,
    extract: (url) => {
      const path = url.pathname.slice(1);
      if (path.includes("/-/") || path.includes("/archive.tar.gz")) {
        return;
      }
      const segments = path.split("/");
      let project = segments.pop();
      if (project.endsWith(".git")) {
        project = project.slice(0, -4);
      }
      const user = segments.join("/");
      if (!user || !project) {
        return;
      }
      return { user, project, committish: url.hash.slice(1) };
    }
  };
  hosts.gist = {
    protocols: ["git:", "git+ssh:", "git+https:", "ssh:", "https:"],
    domain: "gist.github.com",
    editpath: "edit",
    sshtemplate: ({ domain, project, committish }) => `git@${domain}:${project}.git${maybeJoin("#", committish)}`,
    sshurltemplate: ({ domain, project, committish }) => `git+ssh://git@${domain}/${project}.git${maybeJoin("#", committish)}`,
    edittemplate: ({ domain, user, project, committish, editpath }) => `https://${domain}/${user}/${project}${maybeJoin("/", maybeEncode(committish))}/${editpath}`,
    browsetemplate: ({ domain, project, committish }) => `https://${domain}/${project}${maybeJoin("/", maybeEncode(committish))}`,
    browsetreetemplate: ({ domain, project, committish, path, hashformat }) => `https://${domain}/${project}${maybeJoin("/", maybeEncode(committish))}${maybeJoin("#", hashformat(path))}`,
    browseblobtemplate: ({ domain, project, committish, path, hashformat }) => `https://${domain}/${project}${maybeJoin("/", maybeEncode(committish))}${maybeJoin("#", hashformat(path))}`,
    docstemplate: ({ domain, project, committish }) => `https://${domain}/${project}${maybeJoin("/", maybeEncode(committish))}`,
    httpstemplate: ({ domain, project, committish }) => `git+https://${domain}/${project}.git${maybeJoin("#", committish)}`,
    filetemplate: ({ user, project, committish, path }) => `https://gist.githubusercontent.com/${user}/${project}/raw${maybeJoin("/", maybeEncode(committish))}/${path}`,
    shortcuttemplate: ({ type, project, committish }) => `${type}:${project}${maybeJoin("#", committish)}`,
    pathtemplate: ({ project, committish }) => `${project}${maybeJoin("#", committish)}`,
    bugstemplate: ({ domain, project }) => `https://${domain}/${project}`,
    gittemplate: ({ domain, project, committish }) => `git://${domain}/${project}.git${maybeJoin("#", committish)}`,
    tarballtemplate: ({ project, committish }) => `https://codeload.github.com/gist/${project}/tar.gz/${maybeEncode(committish || "HEAD")}`,
    extract: (url) => {
      let [, user, project, aux] = url.pathname.split("/", 4);
      if (aux === "raw") {
        return;
      }
      if (!project) {
        if (!user) {
          return;
        }
        project = user;
        user = null;
      }
      if (project.endsWith(".git")) {
        project = project.slice(0, -4);
      }
      return { user, project, committish: url.hash.slice(1) };
    },
    hashformat: function(fragment) {
      return fragment && "file-" + formatHashFragment(fragment);
    }
  };
  hosts.sourcehut = {
    protocols: ["git+ssh:", "https:"],
    domain: "git.sr.ht",
    treepath: "tree",
    blobpath: "tree",
    filetemplate: ({ domain, user, project, committish, path }) => `https://${domain}/${user}/${project}/blob/${maybeEncode(committish) || "HEAD"}/${path}`,
    httpstemplate: ({ domain, user, project, committish }) => `https://${domain}/${user}/${project}${maybeJoin("#", committish)}`,
    tarballtemplate: ({ domain, user, project, committish }) => `https://${domain}/${user}/${project}/archive/${maybeEncode(committish) || "HEAD"}.tar.gz`,
    bugstemplate: () => null,
    extract: (url) => {
      let [, user, project, aux] = url.pathname.split("/", 4);
      if (["archive"].includes(aux)) {
        return;
      }
      if (project && project.endsWith(".git")) {
        project = project.slice(0, -4);
      }
      if (!user || !project) {
        return;
      }
      return { user, project, committish: url.hash.slice(1) };
    }
  };
  for (const [name, host] of Object.entries(hosts)) {
    hosts[name] = Object.assign({}, defaults, host);
  }
  module.exports = hosts;
});

// node_modules/hosted-git-info/lib/parse-url.js
var require_parse_url = __commonJS(function(exports, module) {
  var lastIndexOfBefore = (str, char, beforeChar) => {
    const startPosition = str.indexOf(beforeChar);
    return str.lastIndexOf(char, startPosition > -1 ? startPosition : Infinity);
  };
  var safeUrl = (u) => {
    try {
      return new URL(u);
    } catch {}
  };
  var correctProtocol = (arg, protocols) => {
    const firstColon = arg.indexOf(":");
    const proto = arg.slice(0, firstColon + 1);
    if (Object.prototype.hasOwnProperty.call(protocols, proto)) {
      return arg;
    }
    if (arg.substr(firstColon, 3) === "://") {
      return arg;
    }
    const firstAt = arg.indexOf("@");
    if (firstAt > -1) {
      if (firstAt > firstColon) {
        return `git+ssh://${arg}`;
      } else {
        return arg;
      }
    }
    return `${arg.slice(0, firstColon + 1)}//${arg.slice(firstColon + 1)}`;
  };
  var correctUrl = (giturl) => {
    const firstAt = lastIndexOfBefore(giturl, "@", "#");
    const lastColonBeforeHash = lastIndexOfBefore(giturl, ":", "#");
    if (lastColonBeforeHash > firstAt) {
      giturl = giturl.slice(0, lastColonBeforeHash) + "/" + giturl.slice(lastColonBeforeHash + 1);
    }
    if (lastIndexOfBefore(giturl, ":", "#") === -1 && giturl.indexOf("//") === -1) {
      giturl = `git+ssh://${giturl}`;
    }
    return giturl;
  };
  module.exports = (giturl, protocols) => {
    const withProtocol = protocols ? correctProtocol(giturl, protocols) : giturl;
    return safeUrl(withProtocol) || safeUrl(correctUrl(withProtocol));
  };
});

// node_modules/hosted-git-info/lib/from-url.js
var require_from_url = __commonJS(function(exports, module) {
  var parseUrl = require_parse_url();
  var isGitHubShorthand = (arg) => {
    const firstHash = arg.indexOf("#");
    const firstSlash = arg.indexOf("/");
    const secondSlash = arg.indexOf("/", firstSlash + 1);
    const firstColon = arg.indexOf(":");
    const firstSpace = /\s/.exec(arg);
    const firstAt = arg.indexOf("@");
    const spaceOnlyAfterHash = !firstSpace || firstHash > -1 && firstSpace.index > firstHash;
    const atOnlyAfterHash = firstAt === -1 || firstHash > -1 && firstAt > firstHash;
    const colonOnlyAfterHash = firstColon === -1 || firstHash > -1 && firstColon > firstHash;
    const secondSlashOnlyAfterHash = secondSlash === -1 || firstHash > -1 && secondSlash > firstHash;
    const hasSlash = firstSlash > 0;
    const doesNotEndWithSlash = firstHash > -1 ? arg[firstHash - 1] !== "/" : !arg.endsWith("/");
    const doesNotStartWithDot = !arg.startsWith(".");
    return spaceOnlyAfterHash && hasSlash && doesNotEndWithSlash && doesNotStartWithDot && atOnlyAfterHash && colonOnlyAfterHash && secondSlashOnlyAfterHash;
  };
  module.exports = (giturl, opts, { gitHosts, protocols }) => {
    if (!giturl) {
      return;
    }
    const correctedUrl = isGitHubShorthand(giturl) ? `github:${giturl}` : giturl;
    const parsed = parseUrl(correctedUrl, protocols);
    if (!parsed) {
      return;
    }
    const gitHostShortcut = gitHosts.byShortcut[parsed.protocol];
    const gitHostDomain = gitHosts.byDomain[parsed.hostname.startsWith("www.") ? parsed.hostname.slice(4) : parsed.hostname];
    const gitHostName = gitHostShortcut || gitHostDomain;
    if (!gitHostName) {
      return;
    }
    const gitHostInfo = gitHosts[gitHostShortcut || gitHostDomain];
    let auth = null;
    if (protocols[parsed.protocol]?.auth && (parsed.username || parsed.password)) {
      auth = `${parsed.username}${parsed.password ? ":" + parsed.password : ""}`;
    }
    let committish = null;
    let user = null;
    let project = null;
    let defaultRepresentation = null;
    try {
      if (gitHostShortcut) {
        let pathname = parsed.pathname.startsWith("/") ? parsed.pathname.slice(1) : parsed.pathname;
        const firstAt = pathname.indexOf("@");
        if (firstAt > -1) {
          pathname = pathname.slice(firstAt + 1);
        }
        const lastSlash = pathname.lastIndexOf("/");
        if (lastSlash > -1) {
          user = decodeURIComponent(pathname.slice(0, lastSlash));
          if (!user) {
            user = null;
          }
          project = decodeURIComponent(pathname.slice(lastSlash + 1));
        } else {
          project = decodeURIComponent(pathname);
        }
        if (project.endsWith(".git")) {
          project = project.slice(0, -4);
        }
        if (parsed.hash) {
          committish = decodeURIComponent(parsed.hash.slice(1));
        }
        defaultRepresentation = "shortcut";
      } else {
        if (!gitHostInfo.protocols.includes(parsed.protocol)) {
          return;
        }
        const segments = gitHostInfo.extract(parsed);
        if (!segments) {
          return;
        }
        user = segments.user && decodeURIComponent(segments.user);
        project = decodeURIComponent(segments.project);
        committish = decodeURIComponent(segments.committish);
        defaultRepresentation = protocols[parsed.protocol]?.name || parsed.protocol.slice(0, -1);
      }
    } catch (err) {
      if (err instanceof URIError) {
        return;
      } else {
        throw err;
      }
    }
    return [gitHostName, user, auth, project, committish, defaultRepresentation, opts];
  };
});

// node_modules/hosted-git-info/lib/index.js
var require_lib = __commonJS(function(exports, module) {
  var { LRUCache } = require_index_min();
  var hosts = require_hosts();
  var fromUrl = require_from_url();
  var parseUrl = require_parse_url();
  var cache = new LRUCache({ max: 1000 });
  function unknownHostedUrl(url) {
    try {
      const {
        protocol,
        hostname,
        pathname
      } = new URL(url);
      if (!hostname) {
        return null;
      }
      const proto = /(?:git\+)http:$/.test(protocol) ? "http:" : "https:";
      const path = pathname.replace(/\.git$/, "");
      return `${proto}//${hostname}${path}`;
    } catch {
      return null;
    }
  }

  class GitHost {
    constructor(type, user, auth, project, committish, defaultRepresentation, opts = {}) {
      Object.assign(this, GitHost.#gitHosts[type], {
        type,
        user,
        auth,
        project,
        committish,
        default: defaultRepresentation,
        opts
      });
    }
    static #gitHosts = { byShortcut: {}, byDomain: {} };
    static #protocols = {
      "git+ssh:": { name: "sshurl" },
      "ssh:": { name: "sshurl" },
      "git+https:": { name: "https", auth: true },
      "git:": { auth: true },
      "http:": { auth: true },
      "https:": { auth: true },
      "git+http:": { auth: true }
    };
    static addHost(name, host) {
      GitHost.#gitHosts[name] = host;
      GitHost.#gitHosts.byDomain[host.domain] = name;
      GitHost.#gitHosts.byShortcut[`${name}:`] = name;
      GitHost.#protocols[`${name}:`] = { name };
    }
    static fromUrl(giturl, opts) {
      if (typeof giturl !== "string") {
        return;
      }
      const key = giturl + JSON.stringify(opts || {});
      if (!cache.has(key)) {
        const hostArgs = fromUrl(giturl, opts, {
          gitHosts: GitHost.#gitHosts,
          protocols: GitHost.#protocols
        });
        cache.set(key, hostArgs ? new GitHost(...hostArgs) : undefined);
      }
      return cache.get(key);
    }
    static fromManifest(manifest, opts = {}) {
      if (!manifest || typeof manifest !== "object") {
        return;
      }
      const r = manifest.repository;
      const rurl = r && (typeof r === "string" ? r : typeof r === "object" && typeof r.url === "string" ? r.url : null);
      if (!rurl) {
        throw new Error("no repository");
      }
      const info = rurl && GitHost.fromUrl(rurl.replace(/^git\+/, ""), opts) || null;
      if (info) {
        return info;
      }
      const unk = unknownHostedUrl(rurl);
      return GitHost.fromUrl(unk, opts) || unk;
    }
    static parseUrl(url) {
      return parseUrl(url);
    }
    #fill(template, opts) {
      if (typeof template !== "function") {
        return null;
      }
      const options = { ...this, ...this.opts, ...opts };
      if (!options.path) {
        options.path = "";
      }
      if (options.path.startsWith("/")) {
        options.path = options.path.slice(1);
      }
      if (options.noCommittish) {
        options.committish = null;
      }
      const result = template(options);
      return options.noGitPlus && result.startsWith("git+") ? result.slice(4) : result;
    }
    hash() {
      return this.committish ? `#${this.committish}` : "";
    }
    ssh(opts) {
      return this.#fill(this.sshtemplate, opts);
    }
    sshurl(opts) {
      return this.#fill(this.sshurltemplate, opts);
    }
    browse(path, ...args) {
      if (typeof path !== "string") {
        return this.#fill(this.browsetemplate, path);
      }
      if (typeof args[0] !== "string") {
        return this.#fill(this.browsetreetemplate, { ...args[0], path });
      }
      return this.#fill(this.browsetreetemplate, { ...args[1], fragment: args[0], path });
    }
    browseFile(path, ...args) {
      if (typeof args[0] !== "string") {
        return this.#fill(this.browseblobtemplate, { ...args[0], path });
      }
      return this.#fill(this.browseblobtemplate, { ...args[1], fragment: args[0], path });
    }
    docs(opts) {
      return this.#fill(this.docstemplate, opts);
    }
    bugs(opts) {
      return this.#fill(this.bugstemplate, opts);
    }
    https(opts) {
      return this.#fill(this.httpstemplate, opts);
    }
    git(opts) {
      return this.#fill(this.gittemplate, opts);
    }
    shortcut(opts) {
      return this.#fill(this.shortcuttemplate, opts);
    }
    path(opts) {
      return this.#fill(this.pathtemplate, opts);
    }
    tarball(opts) {
      return this.#fill(this.tarballtemplate, { ...opts, noCommittish: false });
    }
    file(path, opts) {
      return this.#fill(this.filetemplate, { ...opts, path });
    }
    edit(path, opts) {
      return this.#fill(this.edittemplate, { ...opts, path });
    }
    getDefaultRepresentation() {
      return this.default;
    }
    toString(opts) {
      if (this.default && typeof this[this.default] === "function") {
        return this[this.default](opts);
      }
      return this.sshurl(opts);
    }
  }
  for (const [name, host] of Object.entries(hosts)) {
    GitHost.addHost(name, host);
  }
  module.exports = GitHost;
});

// scripts/entries/review-state.ts
import { realpathSync as realpathSync3 } from "node:fs";
import { fileURLToPath } from "node:url";

// node_modules/@osdlc/review-state/dist/cli.js
import { readFileSync as readFileSync3, writeFileSync as writeFileSync3 } from "node:fs";

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/sync.js
import { spawnSync } from "node:child_process";
import { accessSync as accessSync2, constants as constants2, mkdtempSync, readFileSync, rmSync, statSync as statSync2, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/node_modules/@osdlc/result/dist/index.js
function ok(value) {
  return { ok: true, value };
}
function err(error) {
  return { ok: false, error };
}
class FailureError extends Error {
  failure;
  constructor(failure) {
    super(failure.message, failure.cause === undefined ? undefined : { cause: failure.cause });
    this.name = "FailureError";
    this.failure = failure;
  }
}
function isFailure(x) {
  return typeof x === "object" && x !== null && typeof x.kind === "string" && typeof x.message === "string";
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/result.js
function runFailed(result, isAnswer = () => false) {
  if (result.neverExited === true || result.outputIncomplete === true)
    return true;
  return result.exitCode !== 0 && !isAnswer(result);
}
function stderrOrError(result) {
  return result.stderr.trim() || (result.error?.trim() ?? "");
}
function failureText(result, opts = {}) {
  const stderr = stderrOrError(result);
  const stdout = result.stdout.toString().trim();
  if (opts.both === true)
    return [stderr, stdout].filter(Boolean).join(`
`);
  return stderr || stdout || `exit ${result.exitCode}`;
}
function firstLine(text, fallback = "") {
  return text.split(`
`).map((l) => l.trim()).find((l) => l !== "") ?? fallback;
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/failure.js
function classifyFailure(result, context = {}) {
  const ok = context.okExitCodes ?? [0];
  if (result.neverExited !== true && ok.includes(result.exitCode))
    return null;
  return buildFailure(result, context);
}
function classifyFailed(failed, options) {
  const context = { binary: options.binary, argv: failed.argv };
  const failure = failed.binary === undefined ? classifyFailure(failed.result, context) ?? failed.failure : failed.failure;
  const base = { ...failure, cause: failed };
  if (failure.kind === "not-installed" && options.installHint !== undefined) {
    return { ...base, hint: options.installHint };
  }
  return base;
}
function buildFailure(result, context) {
  const { binary } = context;
  const subject = binary === undefined ? "The command" : `\`${binary}\``;
  const base = {
    binary,
    argv: [...context.argv ?? []],
    exitCode: result.neverExited === true ? null : result.exitCode,
    ...result.signal === undefined ? {} : { signal: result.signal }
  };
  const error = result.error ?? "";
  const detail = error === "" ? undefined : error;
  const make = (kind, message, extra) => ({
    kind,
    message,
    ...extra === undefined ? {} : { detail: extra },
    ...base
  });
  if (result.neverExited === true) {
    switch (result.reason) {
      case "spawn":
        return spawnFailure(error, subject, make);
      case "timeout":
        return make("timeout", `${subject} timed out and was stopped.`, detail);
      case "output":
        return make("output-cap", `${subject} wrote more output than allowed and was stopped.`, detail);
      case "abort":
        return make("aborted", `${subject} was stopped before it finished.`, detail);
      case "signal":
        return make("signal", result.signal ? `${subject} was ended by ${result.signal}.` : `${subject} was ended by a signal.`, detail);
      default:
        return make("spawn", `${subject} did not run.`, detail);
    }
  }
  const full = failureText(withStreams(result), { both: true });
  const first = firstLine(failureText(withStreams(result)), `exit ${result.exitCode}`);
  return make("exit", first, full === "" ? undefined : full);
}
function spawnFailure(error, subject, make) {
  const detail = error === "" ? undefined : error;
  if (/: cwd /.test(error)) {
    const dir = /cwd ("(?:[^"\\]|\\.)*")/.exec(error)?.[1];
    if (/\bEACCES: cwd /.test(error)) {
      return make("bad-cwd", dir === undefined ? "The working directory cannot be entered: permission denied." : `The working directory ${dir} cannot be entered: permission denied.`, detail);
    }
    return make("bad-cwd", dir === undefined ? "The working directory is missing or is not a directory." : `The working directory ${dir} is missing or is not a directory.`, detail);
  }
  if (/\bENOENT\b|Executable not found in \$PATH/.test(error)) {
    return make("not-installed", `${subject} is not installed or not on PATH.`, detail);
  }
  if (/\b(EACCES|EPERM|ENOEXEC)\b/.test(error)) {
    return make("not-executable", `${subject} cannot be run: permission denied or not an executable.`, detail);
  }
  return make("spawn", `${subject} could not be started.`, detail);
}
function withStreams(result) {
  return {
    exitCode: result.exitCode,
    stdout: result.stdout?.toString() ?? "",
    stderr: result.stderr ?? "",
    error: result.error
  };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/quote.js
var INERT = /^[A-Za-z0-9_@%+=:,./-]+$/;
function shellQuote(word) {
  if (INERT.test(word))
    return word;
  return quoted(word);
}
function shellJoin(argv) {
  return argv.map((w, i) => i === 0 && w.includes("=") ? quoted(w) : shellQuote(w)).join(" ");
}
function quoted(word) {
  return `'${word.replace(/['\\]/g, (c) => c === "'" ? `'\\''` : `'\\\\'`)}'`;
}
var CMD_META = /[()[\]%!^"`<>&|;, *?]/g;
function cmdArg(arg, doubleEscape = false) {
  const msvcrt = `"${arg.replace(/(\\*)"/g, "$1$1\\\"").replace(/(\\*)$/, "$1$1")}"`;
  const once = msvcrt.replace(CMD_META, "^$&");
  return doubleEscape ? once.replace(CMD_META, "^$&") : once;
}
function cmdCommand(command) {
  return command.replace(CMD_META, "^$&");
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/which.js
import { accessSync, constants, statSync } from "node:fs";
import { posix, resolve, win32 } from "node:path";
var DEFAULT_PATHEXT = ".COM;.EXE;.BAT;.CMD";
function which(binary, opts = {}) {
  const cwd = opts.cwd ?? process.cwd();
  if (binary === "")
    return;
  const platform = opts.platform ?? process.platform;
  if (opts.absolutePathOnly === true && !hasSeparator(binary, platform)) {
    const windows = platform === "win32";
    const candidates = absolutePathCandidates(binary, {
      path: envOverride(opts.env, "PATH", platform),
      pathext: envOverride(opts.env, "PATHEXT", platform),
      platform
    });
    for (const candidate of candidates) {
      const found = windows ? file(candidate) : executable(candidate);
      if (found !== undefined)
        return found;
    }
    return;
  }
  if (platform === "win32")
    return whichWindows(binary, cwd, opts.env);
  if (binary.includes("/"))
    return executable(resolve(cwd, binary));
  const path = envOverride(opts.env, "PATH", platform);
  for (const dir of (path ?? "/usr/bin:/bin").split(":")) {
    const found = executable(resolve(cwd, dir, binary));
    if (found !== undefined)
      return found;
  }
  return;
}
function whichWindows(binary, cwd, env) {
  const names = pathextSuffixes(binary, envOverride(env, "PATHEXT", "win32")).map((suffix) => binary + suffix);
  const dirs = /[\\/]/.test(binary) ? [""] : windowsPathDirs(envOverride(env, "PATH", "win32") ?? "").filter((d) => d !== "");
  for (const dir of dirs) {
    for (const name of names) {
      const found = file(resolve(cwd, dir, name));
      if (found !== undefined)
        return found;
    }
  }
  return;
}
function envOverride(env, name, platform) {
  if (platform !== "win32")
    return env !== undefined && name in env ? env[name] : process.env[name];
  if (env !== undefined) {
    const key = Object.keys(env).find((k) => k.toUpperCase() === name);
    if (key !== undefined)
      return env[key];
  }
  return process.env[name];
}
function executable(p) {
  try {
    accessSync(p, constants.X_OK);
    return statSync(p).isFile() ? p : undefined;
  } catch {
    return;
  }
}
function file(p) {
  try {
    return statSync(p).isFile() ? p : undefined;
  } catch {
    return;
  }
}
function absolutePathCandidates(binary, opts) {
  const platform = opts.platform ?? process.platform;
  const windows = platform === "win32";
  if (binary === "" || hasSeparator(binary, platform))
    return [];
  const path = opts.path ?? (windows ? undefined : "/usr/bin:/bin");
  if (path === undefined)
    return [];
  const suffixes = windows ? pathextSuffixes(binary, opts.pathext) : [""];
  const join = windows ? win32.join : posix.join;
  const out = [];
  for (const dir of windows ? windowsPathDirs(path) : path.split(":")) {
    if (!isAbsoluteEntry(dir, windows))
      continue;
    for (const suffix of suffixes)
      out.push(join(dir, binary + suffix));
  }
  return out;
}
function pathextSuffixes(binary, pathext) {
  const exts = (pathext || DEFAULT_PATHEXT).split(";").filter((e) => e !== "");
  const lower = binary.toLowerCase();
  return exts.some((e) => lower.endsWith(e.toLowerCase())) ? [""] : exts;
}
function windowsPathDirs(path) {
  return path.split(";").map(unquoted);
}
function unquoted(entry) {
  return /^".*"$/.test(entry) ? entry.slice(1, -1) : entry;
}
function hasSeparator(binary, platform) {
  return binary.includes("/") || platform === "win32" && binary.includes("\\");
}
function isAbsoluteEntry(dir, windows) {
  if (!windows)
    return dir.startsWith("/");
  return /^[a-z]:[\\/]/i.test(dir) || dir.startsWith("\\\\") || dir.startsWith("//");
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/spawn-plan.js
function spawnPlan(binary, argv, opts) {
  const platform = opts.platform ?? process.platform;
  if (platform !== "win32")
    return { file: binary, args: [...argv] };
  const resolved = which(binary, { cwd: opts.cwd, env: opts.env, platform });
  if (resolved === undefined)
    return { refusal: `spawn ${binary} ENOENT` };
  if (!/\.(cmd|bat)$/i.test(resolved))
    return { file: resolved, args: [...argv] };
  const broken = argv.findIndex((a) => /[\r\n]/.test(a));
  if (broken !== -1) {
    return {
      refusal: `spawn ${binary} EINVAL: argv[${broken}] holds a line break, which cmd.exe cannot pass to a batch file`
    };
  }
  const percent = argv.findIndex((a) => a.includes("%"));
  if (percent !== -1) {
    return {
      refusal: `spawn ${binary} EINVAL: argv[${percent}] holds a %, which cmd.exe would expand inside a batch file; pass it through an environment variable or a file instead`
    };
  }
  if (resolved.includes("%")) {
    return {
      refusal: `spawn ${binary} EINVAL: the batch file path ${JSON.stringify(resolved)} holds a %, which cmd.exe would expand`
    };
  }
  const line = [cmdCommand(resolved), ...argv.map((a) => cmdArg(a, true))].join(" ");
  return {
    file: opts.comspec ?? process.env["ComSpec"] ?? "cmd.exe",
    args: ["/d", "/v:off", "/s", "/c", `"${line}"`],
    windowsVerbatimArguments: true
  };
}
function planOptions(plan) {
  return plan.windowsVerbatimArguments === true ? { windowsVerbatimArguments: true } : {};
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/sync.js
function mergedEnv(opts) {
  const env = { ...process.env };
  if (process.platform === "win32" && opts.env !== undefined) {
    const names = new Set(Object.keys(opts.env).map((k) => k.toUpperCase()));
    for (const key of Object.keys(env))
      if (names.has(key.toUpperCase()))
        delete env[key];
  }
  Object.assign(env, opts.env);
  for (const [key, value] of Object.entries(env))
    if (value === undefined)
      delete env[key];
  return { env };
}
var MAX_TIMER_MS = 2 ** 31 - 1;
function normalizeTimeout(timeoutMs) {
  if (timeoutMs === undefined)
    return;
  return timerMs("timeoutMs", timeoutMs, "positive");
}
var DEFAULT_SYNC_OUTPUT_CAP = 256 * 1024 * 1024;
function normalizeOutputCap(maxOutputBytes) {
  if (maxOutputBytes === undefined || maxOutputBytes === Infinity)
    return maxOutputBytes;
  if (typeof maxOutputBytes !== "number") {
    throw new TypeError(`maxOutputBytes must be a number, got ${typeof maxOutputBytes}`);
  }
  if (!(maxOutputBytes > 0)) {
    throw new RangeError(`maxOutputBytes must be a positive number or Infinity, got ${maxOutputBytes}`);
  }
  return Math.ceil(maxOutputBytes);
}
function utf8Prefix(buf, max) {
  if (buf.length <= max)
    return buf;
  let end = max;
  let lead = end;
  while (lead > 0 && lead > end - 4 && (buf[lead - 1] & 192) === 128)
    lead--;
  if (lead > 0) {
    const b = buf[lead - 1];
    const len = b >= 240 ? 4 : b >= 224 ? 3 : b >= 192 ? 2 : 1;
    if (len > 1 && lead - 1 + len > end)
      end = lead - 1;
  }
  return buf.subarray(0, end);
}
function timerMs(name, ms, min) {
  if (ms === Infinity)
    return;
  if (typeof ms !== "number")
    throw new TypeError(`${name} must be a number, got ${typeof ms}`);
  if (min === "positive" ? !(ms > 0) : !(ms >= 0)) {
    const allowed = min === "positive" ? "a positive number" : "0 or more";
    throw new RangeError(`${name} must be ${allowed} or Infinity, got ${ms}`);
  }
  return Math.min(Math.ceil(ms), MAX_TIMER_MS);
}
function cwdError(spawnName, binary, argv, opts) {
  let problem;
  const denied = "EACCES: cwd %s cannot be entered";
  try {
    if (!statSync2(opts.cwd).isDirectory())
      problem = "ENOTDIR: cwd %s is not a directory";
    else if (canEnter(opts.cwd))
      return;
    else
      problem = denied;
  } catch (e) {
    const code = e.code;
    if (code === "EACCES")
      problem = denied;
    else if (code !== "ENOENT" && code !== "ENOTDIR")
      return;
    else
      problem = "ENOENT: cwd %s does not exist";
  }
  assertNoNulByte(binary, argv, opts.env);
  return `${spawnName} ${problem.replace("%s", JSON.stringify(opts.cwd))}`;
}
function canEnter(dir) {
  try {
    accessSync2(dir, constants2.X_OK);
    return true;
  } catch {
    return false;
  }
}
function assertNoNulByte(binary, argv, env) {
  const values = [
    ["binary", binary],
    ...argv.map((a, i) => [`argv[${i}]`, a]),
    ...Object.entries(env ?? {}).flatMap(([k, v]) => [
      [`env key ${JSON.stringify(k)}`, k],
      [`env.${k}`, v ?? ""]
    ])
  ];
  for (const [name, value] of values) {
    if (typeof value !== "string" || !value.includes("\x00"))
      continue;
    const e = new TypeError(`${name} must not contain a NUL byte`);
    e.code = "ERR_INVALID_ARG_VALUE";
    throw e;
  }
}
function spawnFailure2(message) {
  return {
    exitCode: 1,
    neverExited: true,
    reason: "spawn",
    stdout: "",
    stderr: "",
    error: message
  };
}
function syncStop(proc) {
  const signal = proc.signal ?? undefined;
  const sig = signal === undefined ? {} : { signal };
  const code = proc.error?.code;
  if (code === "ETIMEDOUT")
    return { reason: "timeout", ...sig };
  if (code === "ENOBUFS")
    return { reason: "output", ...sig };
  if (signal !== undefined)
    return { reason: "signal", signal };
  return { reason: "spawn" };
}

class CommandFailed extends FailureError {
  binary;
  argv;
  result;
  get detail() {
    return failureText(this.result, { both: true });
  }
  constructor(argv, result, binary) {
    super(buildFailure(result, { binary, argv }));
    const stderr = stderrOrError(result);
    const command = binary === undefined ? argv : [binary, ...argv];
    this.message = `command failed (exit ${result.exitCode}): ${shellJoin(command)}` + (stderr ? `
${stderr}` : "");
    this.name = "CommandFailed";
    this.binary = binary;
    this.argv = argv;
    this.result = decodedResult(result);
  }
}
function isCommandFailed(error) {
  if (typeof error !== "object" || error === null)
    return false;
  const e = error;
  return isFailure(e.failure) && Array.isArray(e.argv) && typeof e.result === "object" && e.result !== null;
}
var CHILD_STDIO_CORRUPTED = process.versions["bun"] !== undefined && process.env["NODE_ENV"] === "test";
function fromSpawnSync(proc, stdout, stderr) {
  const code = proc.error?.code;
  return {
    exitCode: proc.status ?? 1,
    ...proc.status == null ? { neverExited: true, ...syncStop(proc) } : {},
    ...proc.status != null && (code === "ETIMEDOUT" || code === "ENOBUFS") ? { outputIncomplete: true } : {},
    stdout,
    stderr,
    ...proc.error ? { error: proc.error.message } : {}
  };
}
function runViaChildRedirect(binary, argv, opts, timeoutMs, bytes) {
  const { env } = mergedEnv(opts);
  if (which(binary, { cwd: opts.cwd, env: { PATH: env["PATH"] } }) === undefined) {
    return emptyStdout(spawnFailure2(`spawnSync ${binary} ENOENT`), bytes);
  }
  const dir = mkdtempSync(join(tmpdir(), "command-seam-"));
  try {
    const inFile = join(dir, "in");
    const outFile = join(dir, "out");
    const errFile = join(dir, "err");
    writeFileSync(inFile, opts.input ?? "");
    const proc = spawnSync("/bin/sh", [
      "-c",
      'i="$1"; o="$2"; e="$3"; shift 3; exec "$@" <"$i" >"$o" 2>"$e"',
      "sh",
      inFile,
      outFile,
      errFile,
      binary,
      ...argv
    ], {
      cwd: opts.cwd,
      timeout: timeoutMs,
      killSignal: "SIGKILL",
      env
    });
    const readOrEmpty = (p) => {
      try {
        return readFileSync(p);
      } catch {
        return Buffer.alloc(0);
      }
    };
    const stdout = readOrEmpty(outFile);
    return fromSpawnSync(proc, bytes ? stdout : stdout.toString(), readOrEmpty(errFile).toString());
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
function spawnRunner(binary, options = {}) {
  return {
    binary,
    run: (argv, opts) => runSync(binary, argv, opts, false, options)
  };
}
function lookupBinary(binary, options, opts) {
  if (options.absolutePathOnly !== true || hasSeparator(binary, process.platform))
    return binary;
  return which(binary, { env: opts.env, absolutePathOnly: true });
}
function notOnAbsolutePath(spawnName, binary) {
  return `${spawnName} ${binary} ENOENT: not found on an absolute PATH entry`;
}
function prepareSpawn(spawnName, binary, argv, opts, options) {
  const target = lookupBinary(binary, options, opts);
  if (target === undefined)
    return { refusal: notOnAbsolutePath(spawnName, binary) };
  const cwdMessage = cwdError(`${spawnName} ${target}`, target, argv, opts);
  if (cwdMessage !== undefined)
    return { refusal: cwdMessage };
  const plan = spawnPlan(target, argv, opts);
  return "refusal" in plan ? plan : { target, plan };
}
function spawnRunnerBytes(binary, options = {}) {
  return {
    binary,
    run: (argv, opts) => runSync(binary, argv, opts, true, options)
  };
}
function runSync(binary, argv, opts, bytes, options) {
  const timeoutMs = normalizeTimeout(opts.timeoutMs);
  const cap = normalizeOutputCap(opts.maxOutputBytes) ?? DEFAULT_SYNC_OUTPUT_CAP;
  const prepared = prepareSpawn("spawnSync", binary, argv, opts, options);
  if ("refusal" in prepared)
    return emptyStdout(spawnFailure2(prepared.refusal), bytes);
  const { target, plan } = prepared;
  if (CHILD_STDIO_CORRUPTED)
    return runViaChildRedirect(target, argv, opts, timeoutMs, bytes);
  const proc = spawnSync(plan.file, plan.args, {
    ...planOptions(plan),
    cwd: opts.cwd,
    maxBuffer: cap,
    timeout: timeoutMs,
    killSignal: "SIGKILL",
    input: opts.input,
    ...mergedEnv(opts)
  });
  const text = (b) => b == null ? "" : (b.length > cap ? utf8Prefix(b, cap) : b).toString();
  const capped = proc.error?.code === "ENOBUFS";
  const stderr = capped ? text(proc.stderr) : proc.stderr?.toString() ?? "";
  if (bytes) {
    const out = proc.stdout ?? Buffer.alloc(0);
    return fromSpawnSync(proc, out.length > cap ? out.subarray(0, cap) : out, stderr);
  }
  return fromSpawnSync(proc, capped ? text(proc.stdout) : proc.stdout?.toString() ?? "", stderr);
}
function emptyStdout(result, bytes) {
  return bytes ? { ...result, stdout: Buffer.alloc(0) } : result;
}
function decodedResult(result) {
  const { stdout } = result;
  return typeof stdout === "string" ? result : { ...result, stdout: stdout.toString() };
}
// node_modules/@osdlc/review-state/node_modules/@osdlc/command-seam/dist/facade.js
function methodFacade(client, wrap) {
  return new Proxy(client, {
    get(target, prop) {
      const value = Reflect.get(target, prop);
      if (typeof value !== "function")
        return value;
      const method = value;
      const name = String(prop);
      return (...args) => wrap(() => method.apply(target, args), name);
    }
  });
}
function tryMethods(client, recognize) {
  return methodFacade(client, (call) => {
    try {
      return ok(call());
    } catch (error) {
      const failure = recognize(error);
      if (failure !== null)
        return err(failure);
      throw error;
    }
  });
}
function notAnOption(value, reject) {
  if (value.startsWith("-"))
    throw reject(value);
  return value;
}
// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/node_modules/@osdlc/result/dist/index.js
class FailureError2 extends Error {
  failure;
  constructor(failure) {
    super(failure.message, failure.cause === undefined ? undefined : { cause: failure.cause });
    this.name = "FailureError";
    this.failure = failure;
  }
}
function isFailure2(x) {
  return typeof x === "object" && x !== null && typeof x.kind === "string" && typeof x.message === "string";
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/failure.js
var INSTALL_HINT = "Install it from https://cli.github.com, then run `gh auth login`.";
var TOO_OLD = /^(?:unknown (?:flag|shorthand flag|command)\b|Unknown JSON field:)/m;
var RATE_LIMITED = /API rate limit exceeded|secondary rate limit|rate limit exceeded|HTTP 429/i;
var NOT_AUTHENTICATED = /gh auth login|HTTP 401|HTTP 403|Bad credentials|authentication required|not logged in/i;
var NETWORK = /error connecting to|Could not resolve host|no such host|dial tcp|i\/o timeout|network is unreachable|connection refused/i;
var NOT_FOUND = /Could not resolve to an? [A-Za-z]+|HTTP 404|no pull requests found for branch|\(HTTP 404\)|Not Found/;
var ABSENT = {
  pr: /Could not resolve to a PullRequest|no pull requests found for branch/,
  issue: /Could not resolve to an Issue/,
  repo: /Could not resolve to a Repository/
};
function isAbsent(thing, text) {
  return ABSENT[thing].test(text);
}
function classifyGhFailure(failed) {
  const base = classifyFailed(failed, { binary: "gh", installHint: INSTALL_HINT });
  if (base.kind !== "exit")
    return base;
  if (TOO_OLD.test(failed.result.stderr)) {
    return {
      ...base,
      message: "gh does not have a flag, command or field this call needs: it may be too old.",
      hint: "Compare `gh --version` with the latest at https://cli.github.com, and upgrade gh."
    };
  }
  const text = `${failed.result.stderr}
${failed.result.stdout}`;
  if (RATE_LIMITED.test(text)) {
    return {
      ...base,
      kind: "rate-limited",
      message: "GitHub's API rate limit was reached.",
      hint: "Wait a few minutes and try again."
    };
  }
  if (NOT_AUTHENTICATED.test(text)) {
    return {
      ...base,
      kind: "not-authenticated",
      message: "gh is not signed in to GitHub.",
      hint: "Run `gh auth login`."
    };
  }
  if (NETWORK.test(text)) {
    return {
      ...base,
      kind: "network",
      message: "GitHub could not be reached.",
      hint: "Check your network connection."
    };
  }
  if (NOT_FOUND.test(text)) {
    return {
      ...base,
      kind: "not-found",
      message: "GitHub has no such pull request, issue or repository, or you cannot see it.",
      hint: "Check the number or name, and that your account can see the repository."
    };
  }
  return base;
}
function unreadableFailure(argv, stdout, binary) {
  return {
    kind: "unreadable",
    message: "gh answered, but its output could not be read completely.",
    ...stdout.trim() === "" ? {} : { detail: stdout.trim().slice(0, 2000) },
    binary: binary ?? "gh",
    argv: [...argv],
    exitCode: 0
  };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/doors.js
function settle(verb, result, binary) {
  if (verb.probe === true)
    return verb.parse(result);
  const failed = verb.checked ? result.outputIncomplete === true : runFailed(result, (r) => verb.absent?.(r) === true);
  if (failed)
    throw ghFailureError(new CommandFailed(verb.argv, result, binary));
  if (verb.checked || result.exitCode !== 0)
    return verb.parse(result);
  const value = verb.parse(result);
  if (value === null) {
    throw new FailureError2(unreadableFailure(verb.argv, result.stdout, binary));
  }
  return value;
}
function ghFailureError(error) {
  return isCommandFailed(error) ? new FailureError2(classifyGhFailure(error)) : error;
}
function runCheckedGh(runner, argv, opts) {
  try {
    return whole(runner.run(argv, opts), argv, runner.binary);
  } catch (error) {
    throw ghFailureError(error);
  }
}
function whole(result, argv, binary) {
  if (runFailed(result))
    throw new CommandFailed(argv, result, binary);
  return result;
}
var SOFT_METHODS = [
  "prList",
  "prView",
  "prFind",
  "openPrFor",
  "prViewSettled",
  "prBody",
  "graphql",
  "labelList",
  "issueList",
  "issueView",
  "repoList",
  "repoView",
  "searchPrs",
  "prReviewThreads",
  "prActivity"
];
function isGhFailure(error) {
  return typeof error === "object" && error !== null && isFailure2(error.failure);
}
function failureOf(error) {
  const thrown = error;
  return isCommandFailed(thrown) ? classifyGhFailure(thrown) : error.failure;
}
function recognize(error) {
  return isGhFailure(error) ? failureOf(error) : null;
}
function triedSync(client) {
  return tryMethods(client, recognize);
}
function checkSoft(name) {
  if (!SOFT_METHODS.includes(name)) {
    throw new TypeError(`gh.soft.${name} has no soft form; call it through gh.try (or the plain method) instead`);
  }
}
function softSync(client) {
  return methodFacade(client, (call, name) => {
    checkSoft(name);
    try {
      return call();
    } catch (error) {
      if (isGhFailure(error))
        return null;
      throw error;
    }
  });
}
// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/parse.js
function isRecord(x) {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}
function str(x, fallback = "") {
  return typeof x === "string" ? x : fallback;
}
function strOrNull(x) {
  return typeof x === "string" && x !== "" ? x : null;
}
function bool(x) {
  return x === true;
}
function idOrNull(x) {
  if (typeof x === "string" && x !== "")
    return x;
  if (typeof x === "number" && Number.isFinite(x))
    return String(x);
  return null;
}
function list(x) {
  return Array.isArray(x) ? x : [];
}
function normalizeAuthorLogin(login) {
  if (login.endsWith("[bot]"))
    return login.slice(0, -"[bot]".length);
  if (login.startsWith("app/"))
    return login.slice("app/".length);
  return login;
}
function parseActor(x) {
  if (!isRecord(x))
    return null;
  const raw = str(x["login"]);
  const login = normalizeAuthorLogin(raw);
  if (login === "")
    return null;
  return {
    login,
    isBot: bool(x["is_bot"]) || login !== raw
  };
}
var FAILED_CONCLUSIONS = new Set(["FAILURE", "TIMED_OUT", "CANCELLED", "STARTUP_FAILURE"]);
var FAILED_STATES = new Set(["FAILURE", "ERROR"]);
function parseCheckRun(x) {
  if (!isRecord(x))
    return null;
  const context = strOrNull(x["context"]);
  if (context !== null) {
    const state = str(x["state"]).toUpperCase();
    return {
      name: context,
      status: null,
      conclusion: null,
      verdict: FAILED_STATES.has(state) ? "failure" : state === "SUCCESS" ? "success" : "pending",
      url: strOrNull(x["targetUrl"])
    };
  }
  const name = strOrNull(x["name"]);
  if (name === null)
    return null;
  const status = str(x["status"]).toUpperCase();
  const conclusion = strOrNull(x["conclusion"]);
  const url = strOrNull(x["detailsUrl"]) ?? strOrNull(x["targetUrl"]);
  if (status !== "" && status !== "COMPLETED") {
    return { name, status, conclusion, verdict: "pending", url };
  }
  const verdict = conclusion === null ? "pending" : FAILED_CONCLUSIONS.has(conclusion) ? "failure" : conclusion === "SUCCESS" ? "success" : "neutral";
  return { name, status: status === "" ? null : status, conclusion, verdict, url };
}
function parseLabels(x) {
  const out = [];
  for (const item of list(x)) {
    if (!isRecord(item))
      continue;
    const name = strOrNull(item["name"]);
    if (name === null)
      continue;
    out.push({ name, color: str(item["color"]), description: str(item["description"]) });
  }
  return out;
}
function parseComments(x) {
  const out = [];
  for (const item of list(x)) {
    if (!isRecord(item))
      continue;
    out.push({
      id: idOrNull(item["id"]),
      author: parseActor(item["author"] ?? item["user"]),
      body: str(item["body"]),
      createdAt: strOrNull(item["createdAt"] ?? item["created_at"])
    });
  }
  return out;
}
function parseReviews(x) {
  const out = [];
  for (const item of list(x)) {
    if (!isRecord(item))
      continue;
    out.push({
      id: idOrNull(item["id"]),
      author: parseActor(item["author"] ?? item["user"]),
      body: str(item["body"]),
      state: str(item["state"]),
      submittedAt: strOrNull(item["submittedAt"] ?? item["submitted_at"])
    });
  }
  return out;
}
function parseMergeable(x) {
  const v = str(x).toUpperCase();
  return v === "MERGEABLE" || v === "CONFLICTING" ? v : "UNKNOWN";
}
function parseReviewDecision(x) {
  const v = strOrNull(x);
  return v === "APPROVED" || v === "CHANGES_REQUESTED" || v === "REVIEW_REQUIRED" ? v : null;
}
function ownerLogin(raw) {
  return isRecord(raw) && typeof raw["login"] === "string" ? raw["login"] : null;
}
function parsePullRequest(raw) {
  if (!isRecord(raw))
    return null;
  const number = raw["number"];
  if (typeof number !== "number" || !Number.isInteger(number))
    return null;
  const checks = [];
  for (const node of list(raw["statusCheckRollup"])) {
    const c = parseCheckRun(node);
    if (c !== null)
      checks.push(c);
  }
  return {
    number,
    state: str(raw["state"]).toUpperCase(),
    title: str(raw["title"]),
    body: str(raw["body"]),
    url: str(raw["url"]),
    isDraft: bool(raw["isDraft"]),
    baseRefName: str(raw["baseRefName"]),
    headRefName: str(raw["headRefName"]),
    headRefOid: strOrNull(raw["headRefOid"]),
    baseRefOid: strOrNull(raw["baseRefOid"]),
    isCrossRepository: bool(raw["isCrossRepository"]),
    headRepositoryOwner: ownerLogin(raw["headRepositoryOwner"]),
    mergeable: parseMergeable(raw["mergeable"]),
    mergeStateStatus: str(raw["mergeStateStatus"], "UNKNOWN").toUpperCase(),
    reviewDecision: parseReviewDecision(raw["reviewDecision"]),
    author: parseActor(raw["author"] ?? raw["user"]),
    labels: parseLabels(raw["labels"]),
    checks,
    comments: parseComments(raw["comments"]),
    reviews: parseReviews(raw["reviews"]),
    mergedAt: strOrNull(raw["mergedAt"] ?? raw["merged_at"]),
    createdAt: strOrNull(raw["createdAt"] ?? raw["created_at"]),
    updatedAt: strOrNull(raw["updatedAt"] ?? raw["updated_at"])
  };
}
function parseRepository(raw) {
  if (!isRecord(raw))
    return null;
  const nameWithOwner = str(raw["nameWithOwner"]);
  const slash = nameWithOwner.indexOf("/");
  if (slash <= 0 || slash === nameWithOwner.length - 1)
    return null;
  const branch = raw["defaultBranchRef"];
  return {
    nameWithOwner,
    owner: nameWithOwner.slice(0, slash),
    name: nameWithOwner.slice(slash + 1),
    description: str(raw["description"]),
    defaultBranch: isRecord(branch) ? strOrNull(branch["name"]) : null,
    visibility: strOrNull(raw["visibility"]),
    isArchived: bool(raw["isArchived"]),
    url: str(raw["url"])
  };
}
function parsePrSearchHit(raw) {
  if (!isRecord(raw))
    return null;
  const number = raw["number"];
  if (typeof number !== "number")
    return null;
  const repo = raw["repository"];
  const slug = isRecord(repo) ? str(repo["nameWithOwner"]) : "";
  const slash = slug.indexOf("/");
  return {
    number,
    title: str(raw["title"]),
    state: str(raw["state"]).toUpperCase(),
    url: str(raw["url"]),
    isDraft: bool(raw["isDraft"]),
    repository: slash > 0 && slash < slug.length - 1 ? { owner: slug.slice(0, slash), repo: slug.slice(slash + 1) } : null,
    author: parseActor(raw["author"]),
    labels: parseLabels(raw["labels"]),
    createdAt: strOrNull(raw["createdAt"]),
    updatedAt: strOrNull(raw["updatedAt"]),
    closedAt: searchTime(raw["closedAt"])
  };
}
function graphqlActor(x) {
  const actor = parseActor(x);
  if (actor === null || !isRecord(x) || x["__typename"] !== "Bot")
    return actor;
  return { ...actor, isBot: true };
}
function intOrNull(x) {
  return typeof x === "number" && Number.isInteger(x) ? x : null;
}
function oidOf(x) {
  return isRecord(x) ? strOrNull(x["oid"]) : null;
}
var PLAIN_EVENTS = {
  ClosedEvent: "closed",
  ReopenedEvent: "reopened",
  ReadyForReviewEvent: "ready-for-review",
  ConvertToDraftEvent: "converted-to-draft"
};
var READ_TYPES = new Set([
  "IssueComment",
  "PullRequestReview",
  "PullRequestCommit",
  ...Object.keys(PLAIN_EVENTS),
  "MergedEvent",
  "HeadRefForcePushedEvent",
  "BaseRefChangedEvent"
]);
function textOf(node) {
  return {
    body: str(node["body"]),
    editedAt: strOrNull(node["lastEditedAt"]),
    url: str(node["url"]),
    restId: idOrNull(node["fullDatabaseId"])
  };
}
function connectionOf(x) {
  if (!isRecord(x) || !Array.isArray(x["nodes"]))
    return null;
  const total = x["totalCount"];
  return { nodes: x["nodes"], truncated: typeof total === "number" && total > x["nodes"].length };
}
function reviewOf(node, id, actor) {
  return {
    kind: "review",
    id,
    at: strOrNull(node["submittedAt"]),
    actor,
    state: str(node["state"]),
    ...textOf(node)
  };
}
function reviewActivity(node, id, actor) {
  const comments = connectionOf(node["comments"]);
  if (comments === null)
    return null;
  const items = [reviewOf(node, id, actor)];
  for (const c of comments.nodes) {
    const comment = reviewCommentOf(c, id);
    if (comment === null)
      return null;
    items.push(comment);
  }
  return { items, truncated: comments.truncated };
}
function reviewCommentOf(c, reviewId) {
  if (!isRecord(c))
    return null;
  const id = strOrNull(c["id"]);
  if (id === null)
    return null;
  const replyTo = c["replyTo"];
  return {
    kind: "review-comment",
    id,
    at: strOrNull(c["createdAt"]),
    actor: graphqlActor(c["author"]),
    ...textOf(c),
    reviewId,
    path: str(c["path"]),
    line: intOrNull(c["line"]),
    originalLine: intOrNull(c["originalLine"]),
    outdated: bool(c["outdated"]),
    replyToId: isRecord(replyTo) ? strOrNull(replyTo["id"]) : null,
    replyToRestId: isRecord(replyTo) ? idOrNull(replyTo["fullDatabaseId"]) : null
  };
}
function activityOf(node) {
  if (!isRecord(node))
    return null;
  const type = node["__typename"];
  if (typeof type === "string" && !READ_TYPES.has(type))
    return { items: [], truncated: false };
  const id = strOrNull(node["id"]);
  if (id === null)
    return null;
  const actor = graphqlActor(node["author"] ?? node["actor"]);
  const one = (item) => ({ items: [item], truncated: false });
  if (type === "IssueComment") {
    return one({ kind: "comment", id, at: strOrNull(node["createdAt"]), actor, ...textOf(node) });
  }
  if (type === "PullRequestReview")
    return reviewActivity(node, id, actor);
  if (type === "PullRequestCommit") {
    const commit = node["commit"];
    const sha = oidOf(commit);
    if (!isRecord(commit) || sha === null)
      return null;
    const author = commit["author"];
    return one({
      kind: "commit",
      id,
      at: strOrNull(commit["committedDate"]),
      actor: isRecord(author) ? graphqlActor(author["user"]) : null,
      sha,
      headline: str(commit["messageHeadline"])
    });
  }
  const at = strOrNull(node["createdAt"]);
  const plain = typeof type === "string" ? PLAIN_EVENTS[type] : undefined;
  if (plain !== undefined)
    return one({ kind: plain, id, at, actor });
  if (type === "MergedEvent") {
    return one({ kind: "merged", id, at, actor, sha: oidOf(node["mergeCommit"]) });
  }
  if (type === "HeadRefForcePushedEvent") {
    return one({
      kind: "head-force-pushed",
      id,
      at,
      actor,
      beforeSha: oidOf(node["beforeCommit"]),
      afterSha: oidOf(node["afterCommit"])
    });
  }
  if (type === "BaseRefChangedEvent") {
    return one({
      kind: "base-changed",
      id,
      at,
      actor,
      from: str(node["previousRefName"]),
      to: str(node["currentRefName"])
    });
  }
  return { items: [], truncated: false };
}
function threadReplies(pr, seen, since) {
  const threads = connectionOf(pr["reviewThreads"]);
  if (threads === null)
    return null;
  const groups = [];
  let truncated = threads.truncated;
  for (const thread of threads.nodes) {
    const comments = connectionOf(isRecord(thread) ? thread["comments"] : null);
    if (comments === null)
      return null;
    truncated ||= comments.truncated;
    for (const c of comments.nodes) {
      const review = isRecord(c) ? c["pullRequestReview"] : null;
      const reviewId = isRecord(review) ? strOrNull(review["id"]) : null;
      const comment = reviewId === null ? null : reviewCommentOf(c, reviewId);
      if (comment === null || !isRecord(review) || reviewId === null)
        return null;
      if (seen.has(comment.id))
        continue;
      const at = comment.at === null ? Number.NaN : Date.parse(comment.at);
      if (since !== null && !(at >= since))
        continue;
      const group = [];
      if (!seen.has(reviewId))
        group.push(reviewOf(review, reviewId, graphqlActor(review["author"])));
      group.push(comment);
      for (const item of group)
        seen.add(item.id);
      groups.push(group);
    }
  }
  return { groups, truncated };
}
function placeByTime(rows, groups) {
  const out = [...rows];
  for (const group of groups) {
    const at = group.at(-1)?.at;
    const time = at === null || at === undefined ? Number.NaN : Date.parse(at);
    const index = out.findIndex((r) => r.kind !== "review-comment" && r.at !== null && Date.parse(r.at) > time);
    out.splice(index === -1 ? out.length : index, 0, ...group);
  }
  return out;
}
function parsePrActivity(pages, since = null) {
  const rows = [];
  let truncated = false;
  let first = null;
  for (const page of pages) {
    const repository = isRecord(page) ? page["repository"] : null;
    const pr = isRecord(repository) ? repository["pullRequest"] : null;
    const timeline = isRecord(pr) ? pr["timelineItems"] : null;
    const nodes = isRecord(timeline) ? timeline["nodes"] : null;
    if (!isRecord(pr) || !Array.isArray(nodes))
      return null;
    first ??= pr;
    for (const node of nodes) {
      const read = activityOf(node);
      if (read === null)
        return null;
      rows.push(...read.items);
      truncated ||= read.truncated;
    }
  }
  if (first === null)
    return { rows, truncated };
  const replies = threadReplies(first, new Set(rows.map((r) => r.id)), since);
  if (replies === null)
    return null;
  return { rows: placeByTime(rows, replies.groups), truncated: truncated || replies.truncated };
}
function searchTime(x) {
  const s = strOrNull(x);
  return s === null || s.startsWith("0001-01-01") ? null : s;
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/pages.js
function endOfContainer(text, start) {
  const marks = /\\[\s\S]|["{}[\]]/g;
  marks.lastIndex = start;
  let depth = 0;
  let quoted = false;
  for (let m = marks.exec(text);m !== null; m = marks.exec(text)) {
    const mark = m[0];
    if (mark === '"')
      quoted = !quoted;
    else if (quoted || mark.length > 1)
      continue;
    else if (mark === "{" || mark === "[")
      depth += 1;
    else if (--depth === 0)
      return marks.lastIndex;
  }
  return -1;
}
function parseJsonPages(text) {
  const values = [];
  const space = /\s*/y;
  let at = 0;
  for (;; ) {
    space.lastIndex = at;
    space.exec(text);
    at = space.lastIndex;
    if (at >= text.length)
      break;
    const open = text[at];
    const end = open === "{" || open === "[" ? endOfContainer(text, at) : text.length;
    if (end === -1)
      return null;
    let value = text.slice(at, end);
    if (values.length === 0 && open === "[")
      value = value.replace(/^\[(\s*),/, "[$1");
    try {
      values.push(JSON.parse(value));
    } catch {
      return null;
    }
    at = end;
  }
  return values.length === 0 ? null : values;
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/sync.js
import { existsSync, mkdirSync, realpathSync } from "node:fs";
import { basename, dirname, join as join2, resolve as resolve2 } from "node:path";

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/cat-file.js
var DEFAULT_CHUNK_BYTES = 64 * 1024 * 1024;
var CHECK_NAMES = 1e4;
var OBJECT_OVERHEAD = 160;
var BINARY_WINDOW = 8000;
function checkNames(names) {
  const unique = new Set;
  for (const name of names) {
    if (typeof name !== "string" || name === "" || /[\n\0]|\r$/.test(name)) {
      throw new TypeError(`typed-git: catFileBatch: a name must be a non-empty string with no newline, NUL or trailing CR (got ${JSON.stringify(name)})`);
    }
    unique.add(name);
  }
  return [...unique];
}
function limit(option, value, fallback, zeroOk) {
  const n = value ?? fallback;
  if (typeof n !== "number" || Number.isNaN(n) || n < 0 || !zeroOk && n === 0) {
    throw new TypeError(`typed-git: catFileBatch: ${option} must be a ${zeroOk ? "non-negative" : "positive"} number (got ${JSON.stringify(n)})`);
  }
  return n;
}
function parseCheck(stdout, names, out) {
  const lines = stdout.toString("utf8").split(`
`);
  lines.pop();
  if (lines.length !== names.length) {
    throw new Error(`typed-git: catFileBatch: git answered ${lines.length} lines for ${names.length} names`);
  }
  const found = [];
  lines.forEach((line, i) => {
    const name = names[i];
    if (line.endsWith(" missing") || line.endsWith(" ambiguous")) {
      out.set(name, { kind: "missing" });
      return;
    }
    const m = /^([0-9a-f]+) (\S+) (\d+)$/.exec(line);
    if (m === null) {
      throw new Error(`typed-git: catFileBatch: cannot read git's answer for ${name}: ${line}`);
    }
    found.push({ name, sha: m[1], type: m[2], size: Number(m[3]) });
  });
  return found;
}
function parseContent(stdout, blobs) {
  const out = new Map;
  let at = 0;
  for (const b of blobs) {
    const eol = stdout.indexOf(10, at);
    if (eol < 0)
      throw new Error(`typed-git: catFileBatch: git's output for ${b.name} is cut short`);
    const header = stdout.toString("utf8", at, eol);
    if (header !== `${b.sha} blob ${b.size}`) {
      throw new Error(`typed-git: catFileBatch: unexpected header for ${b.name} (expected "${b.sha} blob ${b.size}", got "${header}")`);
    }
    const start = eol + 1;
    const end = start + b.size;
    if (end >= stdout.length) {
      throw new Error(`typed-git: catFileBatch: git's output for ${b.name} is cut short`);
    }
    const bytes = stdout.subarray(start, end);
    const binary = bytes.subarray(0, BINARY_WINDOW).includes(0);
    out.set(b.name, { kind: binary ? "binary" : "text", sha: b.sha, size: b.size, bytes });
    at = end + 1;
  }
  return out;
}
function inOrder(names, entries) {
  const out = new Map;
  for (const name of names)
    out.set(name, entries.get(name));
  return out;
}
function* planCatFileBatch(names, opts = {}) {
  const unique = checkNames(names);
  const maxBytes = limit("maxBytes", opts.maxBytes, Infinity, true);
  const chunkBytes = limit("chunkBytes", opts.chunkBytes, DEFAULT_CHUNK_BYTES, false);
  const settled = new Map;
  const wanted = [];
  for (let i = 0;i < unique.length; i += CHECK_NAMES) {
    const part = unique.slice(i, i + CHECK_NAMES);
    const stdout = yield {
      type: "run",
      argv: ["cat-file", "--batch-check"],
      input: part.join(`
`) + `
`,
      maxOutputBytes: undefined
    };
    for (const f of parseCheck(stdout, part, settled)) {
      if (f.type !== "blob") {
        settled.set(f.name, { kind: "not-blob", type: f.type, sha: f.sha, size: f.size });
      } else if (f.size > maxBytes) {
        settled.set(f.name, { kind: "too-large", sha: f.sha, size: f.size });
      } else {
        wanted.push(f);
      }
    }
  }
  let group = [];
  let groupBytes = 0;
  const groups = [];
  for (const f of wanted) {
    if (group.length > 0 && groupBytes + f.size > chunkBytes) {
      groups.push(group);
      group = [];
      groupBytes = 0;
    }
    group.push(f);
    groupBytes += f.size;
  }
  if (group.length > 0)
    groups.push(group);
  if (groups.length === 0) {
    yield { type: "chunk", entries: settled };
    return;
  }
  let first = true;
  for (const g of groups) {
    const stdout = yield {
      type: "run",
      argv: ["cat-file", "--batch"],
      input: g.map((f) => f.sha).join(`
`) + `
`,
      maxOutputBytes: g.reduce((sum, f) => sum + f.size + OBJECT_OVERHEAD, 0)
    };
    const entries = parseContent(stdout, g);
    if (first)
      for (const [name, entry] of settled)
        entries.set(name, entry);
    first = false;
    yield { type: "chunk", entries };
  }
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/node_modules/@osdlc/result/dist/index.js
class FailureError3 extends Error {
  failure;
  constructor(failure) {
    super(failure.message, failure.cause === undefined ? undefined : { cause: failure.cause });
    this.name = "FailureError";
    this.failure = failure;
  }
}
function isFailure3(x) {
  return typeof x === "object" && x !== null && typeof x.kind === "string" && typeof x.message === "string";
}
function describe(failure) {
  return failure.hint === undefined || failure.hint === "" ? failure.message : `${failure.message} ${failure.hint}`;
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/failure.js
class UnreadableLine extends CommandFailed {
  line;
  constructor(argv, result, line) {
    super(argv, result);
    this.line = line;
  }
}
var INSTALL_HINT2 = "Install git from https://git-scm.com.";
function classifyGitFailure(failed) {
  const failure = classifyRun(failed);
  return failed instanceof UnreadableLine ? { ...failure, unreadable: failed.line } : failure;
}
function classifyRun(failed) {
  const base = classifyFailed(failed, { binary: "git", installHint: INSTALL_HINT2 });
  if (base.kind !== "exit")
    return base;
  const text = `${failed.result.stderr}
${failed.result.stdout}`;
  const remote = /No such remote:? '([^']+)'/.exec(text)?.[1];
  const notARemote = /fatal: '([^']+)' does not appear to be a git repository/.exec(text)?.[1];
  if (/not a git repository/i.test(text)) {
    return {
      ...base,
      kind: "not-a-repo",
      message: "This is not a git repository.",
      hint: "Run it inside a git repository, or create one with `git init`."
    };
  }
  if (/No such remote/.test(text)) {
    return {
      ...base,
      kind: "no-remote",
      message: remote === undefined ? "That remote does not exist." : `The remote '${remote}' does not exist.`,
      hint: "List the remotes with `git remote -v`."
    };
  }
  const status = /unable to access[^\n]*returned error: (\d{3})/.exec(text)?.[1];
  if (/Authentication failed|Permission denied \(publickey\)|could not read (Username|Password)/i.test(text) || status === "401" || status === "403") {
    return {
      ...base,
      kind: "not-authenticated",
      message: "The remote refused the credentials.",
      hint: "Check that you are signed in to the host, or that your SSH key is added."
    };
  }
  if (status === "404") {
    return {
      ...base,
      kind: "not-found",
      message: "The remote repository was not found, or you cannot see it.",
      hint: "Check the remote URL, and that your account can see the repository."
    };
  }
  if (/unable to access[^\n]*SSL certificate problem|SSL certificate problem/i.test(text)) {
    return {
      ...base,
      kind: "tls",
      message: "The remote's TLS certificate could not be verified.",
      hint: "Check the system clock and CA certificates, or the remote's certificate."
    };
  }
  if (notARemote !== undefined) {
    return {
      ...base,
      kind: "no-remote",
      message: `The remote '${notARemote}' does not exist or is not a git repository.`,
      hint: "List the remotes with `git remote -v`."
    };
  }
  if (/Could not read from remote repository|Could not resolve host|unable to access/.test(text)) {
    return {
      ...base,
      kind: "remote-unreachable",
      message: "The remote could not be reached.",
      hint: "Check your network connection and the remote URL."
    };
  }
  return base;
}
function gitVerb(argv) {
  for (let i = 0;i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-c" || arg === "-C")
      i++;
    else if (!arg.startsWith("-"))
      return arg;
  }
  return;
}
function describeGitFailure(failure) {
  const verb = gitVerb(failure.argv);
  const line = describe(failure);
  return verb === undefined ? `git: ${line}` : `git ${verb}: ${line}`;
}
function gitFailureError(error) {
  if (!isCommandFailed(error))
    return error;
  const failure = classifyGitFailure(error);
  const thrown = new FailureError3(failure);
  thrown.message = describeGitFailure(failure);
  return thrown;
}
function thrownGitFailure(error) {
  if (isCommandFailed(error))
    return classifyGitFailure(error);
  if (typeof error === "object" && error !== null) {
    const carried = error.failure;
    if (isFailure3(carried))
      return carried;
  }
  return null;
}

class UnsupportedRequest extends Error {
  kind;
  constructor(kind, backend) {
    super(`${backend} cannot perform '${kind}'`);
    this.name = "UnsupportedRequest";
    this.kind = kind;
  }
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/git-version.js
import { tmpdir as tmpdir2 } from "node:os";

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/verbs.js
import { normalize } from "node:path";
function gate(verb, result, argv) {
  try {
    if (runFailed(result, (r) => verb.absent.includes(r.exitCode))) {
      throw new CommandFailed(argv ?? verb.argv, result);
    }
    return verb.parse(result, argv ?? verb.argv);
  } catch (error) {
    throw gitFailureError(error);
  }
}
function gateBytes(result, argv) {
  try {
    if (runFailed(result))
      throw new CommandFailed(argv, result);
    return result;
  } catch (error) {
    throw gitFailureError(error);
  }
}
function bytesRunnerFor(opts, spawnDefault) {
  return opts.bytesRunner ?? (opts.runner === undefined ? spawnDefault() : undefined);
}
function mergeEnv(base, call) {
  if (base === undefined)
    return call;
  if (call === undefined)
    return base;
  return { ...base, ...call };
}
function configPrefix(entries) {
  const argv = [];
  for (const [key, value] of entries ?? []) {
    if (key === "" || !key.includes(".") || key.startsWith("-") || key.startsWith(".") || key.endsWith(".") || /[=\n]/.test(key)) {
      throw new TypeError(`typed-git: config: key must be <section>.<name>, without "=" (got ${JSON.stringify(key)})`);
    }
    argv.push("-c", `${key}=${value}`);
  }
  return argv;
}
function splitTrailingOptions(args) {
  const last = args[args.length - 1];
  if (last !== undefined && typeof last !== "string") {
    return [args.slice(0, -1), last];
  }
  return [args, {}];
}
function repoPrefix(gitDir, workTree) {
  const prefix = [];
  if (gitDir !== undefined)
    prefix.push(`--git-dir=${gitDir}`);
  if (workTree !== undefined)
    prefix.push(`--work-tree=${workTree}`);
  return prefix;
}
function trimmedOrNull(r) {
  if (r.exitCode !== 0)
    return null;
  const out = r.stdout.trim();
  return out === "" ? null : out;
}
function nativePath(path) {
  return process.platform === "win32" ? normalize(path) : path;
}
function pathOrNull(r) {
  const out = trimmedOrNull(r);
  return out === null ? null : nativePath(out);
}
function splitLines(out) {
  return out.split(`
`).filter((l) => l.trim() !== "");
}
function lines(r) {
  if (r.exitCode !== 0)
    return [];
  return splitLines(r.stdout);
}
function trimmedLines(r) {
  return lines(r).map((l) => l.trim());
}
function nulFields(r) {
  return r.stdout.split("\x00").filter((f) => f !== "");
}
function nameStatusEntries(r) {
  const fields = nulFields(r);
  const out = [];
  for (let i = 0;i < fields.length; ) {
    const status = fields[i];
    const renamed = status.startsWith("R") || status.startsWith("C");
    const path = fields[i + (renamed ? 2 : 1)];
    if (path === undefined)
      break;
    out.push(renamed ? { status, path, from: fields[i + 1] } : { status, path });
    i += renamed ? 3 : 2;
  }
  return out;
}
function nothing() {}
var NONE = [];
function positional(verb, param, value) {
  const message = (v) => `typed-git: ${verb}: ${param} must not start with "-" (got ${JSON.stringify(v)})`;
  return notAnOption(value, (v) => new TypeError(message(v)));
}
function configKey(verb, key) {
  positional(verb, "key", key);
  if (!key.includes(".") || key.startsWith(".") || key.endsWith(".")) {
    throw new TypeError(`typed-git: ${verb}: key must be <section>.<name> (got ${JSON.stringify(key)})`);
  }
  return key;
}
function depthArg(verb, depth) {
  if (!Number.isSafeInteger(depth) || depth < 1) {
    throw new TypeError(`typed-git: ${verb}: depth must be a positive integer (got ${shown(depth)})`);
  }
  return `--depth=${depth}`;
}
function optionalPositional(verb, param, value) {
  return value === undefined ? undefined : positional(verb, param, value);
}
function pushRevAndPaths(argv, rev, paths) {
  pushRevsAndPaths(argv, rev === undefined ? [] : [rev], paths);
}
function pushRevsAndPaths(argv, revs, paths) {
  argv.push(...revs);
  if (revs.length > 0 || paths !== undefined && paths.length > 0)
    argv.push("--");
  argv.push(...paths ?? []);
}
var PLAIN_PATCH = [
  "--no-color",
  "--no-ext-diff",
  "--no-textconv",
  "--src-prefix=a/",
  "--dst-prefix=b/",
  "--no-relative",
  "--submodule=short",
  "--inter-hunk-context=0"
];
var PLAIN_PATCH_ENV = Object.freeze({
  GIT_DIFF_OPTS: undefined
});
var DEFAULT_CONTEXT = 3;
function unifiedArg(verb, context) {
  return countArg(verb, "context", "unified", context ?? DEFAULT_CONTEXT);
}
function countArg(verb, name, flag, n, least = 0) {
  if (!Number.isSafeInteger(n) || n < least) {
    const kind = least === 0 ? "a non-negative" : "a positive";
    throw new TypeError(`typed-git: ${verb}: ${name} must be ${kind} integer (got ${shown(n)})`);
  }
  return `--${flag}=${n}`;
}
function maxCountArg(verb, n) {
  return countArg(verb, "maxCount", "max-count", n);
}
function shown(value) {
  return typeof value === "number" ? String(value) : JSON.stringify(value);
}
var DIGITS = /^[0-9]+$/;
var C_LOCALE = Object.freeze({ LC_ALL: "C" });
function showAtRev(rev, relPath) {
  return {
    argv: ["show", `${positional("showAtRev", "rev", rev)}:${relPath}`, "--"],
    absent: [128],
    parse: (r) => r.exitCode === 0 ? r.stdout : null
  };
}
function showAtRevChecked(rev, relPath) {
  return {
    argv: ["show", `${positional("showAtRevChecked", "rev", rev)}:${relPath}`, "--"],
    absent: NONE,
    parse: (r) => r.stdout
  };
}
function revParse(...args) {
  return { argv: ["rev-parse", ...args], absent: [1], parse: trimmedOrNull };
}
function resolveRef(ref) {
  return {
    argv: ["rev-parse", "--verify", "--quiet", positional("resolveRef", "ref", ref)],
    absent: [1],
    parse: trimmedOrNull
  };
}
function headRef() {
  return {
    argv: ["rev-parse", "--abbrev-ref", "HEAD"],
    absent: NONE,
    parse: trimmedOrNull
  };
}
function topLevel() {
  return { argv: ["rev-parse", "--show-toplevel"], absent: [128], parse: pathOrNull };
}
function gitCommonDir() {
  return {
    argv: ["rev-parse", "--path-format=absolute", "--git-common-dir"],
    absent: [128],
    parse: pathOrNull
  };
}
function gitDir() {
  return { argv: ["rev-parse", "--absolute-git-dir"], absent: [128], parse: pathOrNull };
}
function symbolicRef(ref) {
  return {
    argv: ["symbolic-ref", positional("symbolicRef", "ref", ref)],
    absent: [128],
    parse: trimmedOrNull
  };
}
function currentBranch() {
  return { argv: ["branch", "--show-current"], absent: NONE, parse: trimmedOrNull };
}
function statusPorcelain(opts = {}) {
  const argv = ["status", "--porcelain", "--untracked-files=normal"];
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: NONE,
    parse: (r) => lines(r).map((l) => l.replace(/\r$/, ""))
  };
}
function statusEntries(opts = {}) {
  const argv = ["status", "--porcelain", "-z", "--untracked-files=all"];
  if (opts.ignored === true)
    argv.push("--ignored");
  return {
    argv,
    absent: NONE,
    parse(r) {
      const fields = nulFields(r);
      const out = [];
      for (let i = 0;i < fields.length; i++) {
        const f = fields[i];
        if (f.length < 4)
          continue;
        const x = f[0];
        const y = f[1];
        out.push({ x, y, path: f.slice(3) });
        if (x === "R" || x === "C" || y === "R" || y === "C")
          i++;
      }
      return out;
    }
  };
}
var UNTRACKED_MODES = new Set(["all", "normal", "no"]);
function statusReport(opts = {}) {
  const mode = opts.untrackedFiles ?? "all";
  if (!UNTRACKED_MODES.has(mode)) {
    throw new TypeError(`typed-git: statusReport: untrackedFiles must be all, normal or no (got ${JSON.stringify(mode)})`);
  }
  const argv = [
    "status",
    "--porcelain=v2",
    "--branch",
    "-z",
    `--untracked-files=${mode}`,
    opts.noRenames ? "--no-renames" : "--renames",
    "--ahead-behind"
  ];
  if (opts.ignored === true)
    argv.push("--ignored");
  argv.push(...ignoreSubmodulesArg("statusReport", opts.ignoreSubmodules));
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: NONE,
    parse(r, ranArgv) {
      const report = parseStatusV2(r.stdout);
      if (report === null)
        throw new CommandFailed(ranArgv, r);
      return report;
    }
  };
}
var CHANGE_CODES = new Set([".", "M", "T", "A", "D", "R", "C"]);
var CONFLICT_CODES = new Set(["DD", "AU", "UD", "UA", "DU", "AA", "UU"]);
var SCORE = /^[RC](?:100|[1-9]?[0-9])$/;
function splitFields(record, count) {
  const out = [];
  let at = 0;
  for (let i = 0;i < count; i++) {
    const sp = record.indexOf(" ", at);
    if (sp < 0)
      return null;
    out.push(record.slice(at, sp));
    at = sp + 1;
  }
  out.push(record.slice(at));
  return out;
}
function submoduleField(sub) {
  if (!sub.startsWith("S"))
    return null;
  return { commitChanged: sub[1] === "C", modified: sub[2] === "M", untracked: sub[3] === "U" };
}
function parseStatusV2(stdout) {
  const report = {
    branch: null,
    head: null,
    upstream: null,
    ahead: null,
    behind: null,
    entries: []
  };
  const fields = stdout.split("\x00");
  for (let i = 0;i < fields.length; i++) {
    const record = fields[i];
    if (record === "")
      continue;
    const space = record.indexOf(" ");
    if (space < 0)
      continue;
    const kind = record.slice(0, space);
    if (kind === "#") {
      const header = splitFields(record, 2);
      if (header === null)
        continue;
      const [, key, value] = header;
      if (key === "branch.oid")
        report.head = value === "(initial)" ? null : value;
      else if (key === "branch.head")
        report.branch = value === "(detached)" ? null : value;
      else if (key === "branch.upstream")
        report.upstream = value;
      else if (key === "branch.ab") {
        const m = /^\+([0-9]+) -([0-9]+)$/.exec(value);
        if (m !== null) {
          report.ahead = Number(m[1]);
          report.behind = Number(m[2]);
        }
      }
      continue;
    }
    if (kind === "?" || kind === "!") {
      const path = record.slice(2);
      const untracked = kind === "?";
      report.entries.push({
        kind: untracked ? "untracked" : "ignored",
        path,
        from: null,
        x: kind,
        y: kind,
        staged: false,
        unstaged: false,
        untracked,
        unmerged: false,
        score: null,
        submodule: null
      });
      continue;
    }
    const width = kind === "1" ? 8 : kind === "2" ? 9 : kind === "u" ? 10 : -1;
    if (width < 0)
      continue;
    const f = splitFields(record, width);
    if (f === null || f[width] === "")
      return null;
    const xy = f[1];
    const unmerged = kind === "u";
    const renamed = kind === "2";
    if (unmerged ? !CONFLICT_CODES.has(xy) : xy.length !== 2)
      return null;
    const x = xy[0];
    const y = xy[1];
    if (!unmerged && !(CHANGE_CODES.has(x) && CHANGE_CODES.has(y)))
      return null;
    if (renamed && !SCORE.test(f[8]))
      return null;
    const from = renamed ? fields[++i] ?? "" : null;
    if (from === "")
      return null;
    report.entries.push({
      kind: unmerged ? "unmerged" : renamed ? "renamed" : "changed",
      path: f[width],
      from,
      x,
      y,
      staged: !unmerged && x !== ".",
      unstaged: !unmerged && y !== ".",
      untracked: false,
      unmerged,
      score: renamed ? f[8] : null,
      submodule: submoduleField(f[2])
    });
  }
  return report;
}
function gitPath(name) {
  return {
    argv: [
      "rev-parse",
      "--path-format=absolute",
      "--git-path",
      positional("gitPath", "name", name)
    ],
    absent: NONE,
    parse: (r) => nativePath(r.stdout.replace(/\r?\n$/, ""))
  };
}
function gitPaths(names) {
  if (names.length === 0)
    throw new TypeError("typed-git: gitPaths: names must not be empty");
  const argv = ["rev-parse", "--path-format=absolute"];
  for (const name of names)
    argv.push("--git-path", positional("gitPaths", "names", name));
  return {
    argv,
    absent: NONE,
    parse(r, ranArgv) {
      const paths = r.stdout.split(`
`).map((l) => l.replace(/\r$/, "")).filter((l) => l !== "").map(nativePath);
      if (paths.length !== names.length)
        throw new CommandFailed(ranArgv, r);
      return paths;
    }
  };
}
var REPO_STATE_MARKERS = [
  "MERGE_HEAD",
  "rebase-merge",
  "rebase-apply",
  "rebase-apply/applying",
  "CHERRY_PICK_HEAD",
  "REVERT_HEAD",
  "BISECT_LOG"
];
function repoStateFrom(exists, symbolicHead) {
  const [merge, rebaseMerge, rebaseApply, applying, cherryPick, revert, bisect] = exists;
  return {
    merging: merge === true,
    rebasing: rebaseMerge === true || rebaseApply === true && applying !== true,
    applyingMailbox: applying === true,
    cherryPicking: cherryPick === true,
    reverting: revert === true,
    bisecting: bisect === true,
    detached: !symbolicHead
  };
}
function branches(pattern) {
  const argv = ["branch", "--list", "--format=%(refname:lstrip=2)"];
  if (pattern !== undefined)
    argv.push(positional("branches", "pattern", pattern));
  return { argv, absent: NONE, parse: trimmedLines };
}
function worktrees() {
  return {
    argv: ["worktree", "list", "--porcelain", "-z"],
    absent: NONE,
    parse: (r) => worktreeRecords(r.stdout.split("\x00")),
    needs: "worktree list -z",
    fallback: {
      argv: ["worktree", "list", "--porcelain"],
      absent: NONE,
      parse: (r) => worktreeRecords(r.stdout.split(`
`))
    }
  };
}
function worktreeRecords(lines) {
  const out = [];
  let cur = null;
  const flush = () => {
    if (cur?.path !== undefined) {
      out.push({
        path: cur.path,
        head: cur.head ?? null,
        branch: cur.branch ?? null,
        detached: cur.detached ?? false,
        bare: cur.bare ?? false,
        locked: cur.locked ?? false,
        lockReason: cur.lockReason ?? null
      });
    }
  };
  for (const line of lines) {
    if (line.startsWith("worktree ")) {
      flush();
      cur = { path: nativePath(line.slice("worktree ".length)) };
    } else if (cur !== null && line.startsWith("HEAD ")) {
      cur.head = line.slice("HEAD ".length);
    } else if (cur !== null && line.startsWith("branch ")) {
      cur.branch = line.slice("branch ".length).replace(/^refs\/heads\//, "");
    } else if (cur !== null && line === "detached") {
      cur.detached = true;
    } else if (cur !== null && line === "bare") {
      cur.bare = true;
    } else if (cur !== null && (line === "locked" || line.startsWith("locked "))) {
      cur.locked = true;
      cur.lockReason = line.slice("locked ".length) || null;
    }
  }
  flush();
  return out;
}
function hasErrorLine(stderr) {
  return stderr.split(`
`).some((line) => line.startsWith("error:") || line.startsWith("fatal:"));
}
function mergeBase(a, b) {
  return {
    argv: ["merge-base", positional("mergeBase", "a", a), positional("mergeBase", "b", b)],
    env: C_LOCALE,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0 && hasErrorLine(r.stderr))
        throw new CommandFailed(ranArgv, r);
      return trimmedOrNull(r);
    }
  };
}
function logSubject(ref) {
  return {
    argv: ["log", "-1", "--format=%s", positional("logSubject", "ref", ref), "--"],
    absent: [128],
    parse(r) {
      if (r.exitCode !== 0)
        return null;
      const out = r.stdout.replace(/\n+$/, "");
      return out === "" ? null : out;
    }
  };
}
function configRead(flags, key, opts) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push(...flags, key);
  return argv;
}
function configGet(key, opts = {}) {
  return {
    argv: configRead(["--get"], configKey("configGet", key), opts),
    absent: [1],
    parse: trimmedOrNull
  };
}
function configGetAll(key, opts = {}) {
  return {
    argv: configRead(["--get-all", "-z"], configKey("configGetAll", key), opts),
    absent: [1],
    parse(r) {
      if (r.exitCode !== 0)
        return [];
      return r.stdout.split("\x00").slice(0, -1);
    }
  };
}
function configGetBool(key, opts = {}) {
  return {
    argv: configRead(["--type=bool", "--get"], configKey("configGetBool", key), opts),
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return null;
      const out = r.stdout.trim();
      if (out === "true")
        return true;
      if (out === "false")
        return false;
      throw new CommandFailed(ranArgv, r);
    }
  };
}
function objectExists(rev) {
  return {
    argv: ["cat-file", "-e", positional("objectExists", "rev", rev)],
    absent: [1, 128],
    parse: (r) => r.exitCode === 0
  };
}
function lsRemote(remote, pattern, opts = {}) {
  const argv = ["ls-remote"];
  if (opts.heads)
    argv.push("--heads");
  if (opts.tags)
    argv.push("--tags");
  argv.push(positional("lsRemote", "remote", remote));
  if (pattern !== undefined)
    argv.push(positional("lsRemote", "pattern", pattern));
  return {
    argv,
    absent: NONE,
    parse: (r) => parseRefRows(splitLines(r.stdout))
  };
}
function checkIgnore(relPaths) {
  return {
    argv: ["check-ignore", "--stdin", "-z"],
    input: relPaths.join("\x00") + "\x00",
    absent: [1],
    parse: (r) => new Set(r.stdout.split("\x00").filter((c) => c !== ""))
  };
}
function checkIgnoreVerbose(relPaths) {
  return {
    argv: ["check-ignore", "-v", "--stdin", "-z"],
    input: relPaths.join("\x00") + "\x00",
    absent: [1],
    parse: (r, ranArgv) => {
      const f = r.stdout.split("\x00");
      const out = [];
      for (let i = 0;i + 3 < f.length; i += 4) {
        if (!DIGITS.test(f[i + 1]))
          throw new CommandFailed(ranArgv, r);
        out.push({ source: f[i], line: Number(f[i + 1]), pattern: f[i + 2], path: f[i + 3] });
      }
      return out;
    }
  };
}
function checkAttr(attrs, relPaths) {
  return {
    argv: ["check-attr", "--stdin", "-z", ...attrs.map((a) => positional("checkAttr", "attr", a))],
    input: relPaths.join("\x00") + "\x00",
    absent: NONE,
    parse: (r) => {
      const f = r.stdout.split("\x00");
      const out = [];
      for (let i = 0;i + 2 < f.length; i += 3) {
        out.push({ path: f[i], attr: f[i + 1], value: f[i + 2] });
      }
      return out;
    }
  };
}
function lsFiles(opts = {}) {
  const argv = ["ls-files", "-z"];
  if (opts.withTree !== undefined) {
    argv.push(`--with-tree=${positional("lsFiles", "withTree", opts.withTree)}`);
  }
  if (opts.cached)
    argv.push("--cached");
  if (opts.others)
    argv.push("--others");
  if (opts.excludeStandard)
    argv.push("--exclude-standard");
  if (opts.directory)
    argv.push("--directory");
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return { argv, absent: NONE, parse: nulFields };
}
function lsFilesTagged() {
  return {
    argv: ["ls-files", "-v", "-z"],
    absent: NONE,
    parse(r) {
      const rows = [];
      for (const chunk of r.stdout.split("\x00")) {
        if (chunk.length < 3 || chunk[1] !== " ")
          continue;
        rows.push({ tag: chunk[0], path: chunk.slice(2) });
      }
      return rows;
    }
  };
}
var STAGE_ROW = /^(\d+) ([0-9a-f]+) ([0123])\t(.*)$/s;
function submodules() {
  return {
    argv: ["ls-files", "--stage", "-z"],
    absent: NONE,
    parse(r) {
      const rows = [];
      const seen = new Set;
      for (const chunk of r.stdout.split("\x00")) {
        const m = STAGE_ROW.exec(chunk);
        if (m === null || m[1] !== "160000" || seen.has(m[4]))
          continue;
        seen.add(m[4]);
        rows.push({ path: m[4], commit: m[2] });
      }
      return rows;
    }
  };
}
var REF_FORMAT = "%(objectname)%09%(refname)";
function forEachRef(pattern, opts = {}) {
  const argv = ["for-each-ref", `--format=${opts.format ?? REF_FORMAT}`];
  if (opts.sort !== undefined)
    argv.push(`--sort=${opts.sort}`);
  if (opts.count !== undefined)
    argv.push(countArg("forEachRef", "count", "count", opts.count, 1));
  if (opts.contains !== undefined)
    argv.push(`--contains=${opts.contains}`);
  for (const p of typeof pattern === "string" ? [pattern] : pattern) {
    argv.push(positional("forEachRef", "pattern", p));
  }
  return { argv, absent: NONE, parse: lines };
}
function parseRefRows(rows) {
  const out = [];
  for (const row of rows) {
    const tab = row.indexOf("\t");
    if (tab <= 0)
      continue;
    out.push({ sha: row.slice(0, tab), ref: row.slice(tab + 1) });
  }
  return out;
}
function diffNameOnly(opts = {}) {
  const argv = ["diff", "--name-only", "-z"];
  if (opts.cached)
    argv.push("--cached");
  if (opts.diffFilter !== undefined)
    argv.push(`--diff-filter=${opts.diffFilter}`);
  argv.push(renameArgs("diffNameOnly", opts));
  const range = (opts.rangeArgs ?? []).map((t) => positional("diffNameOnly", "rangeArgs", t));
  pushRevsAndPaths(argv, range, opts.paths);
  return { argv, absent: NONE, parse: nulFields };
}
function diffStat(opts = {}) {
  const argv = ["diff", "--stat"];
  const range = (opts.rangeArgs ?? []).map((t) => positional("diffStat", "rangeArgs", t));
  pushRevsAndPaths(argv, range, opts.paths);
  return { argv, absent: NONE, parse: (r) => r.stdout };
}
function diffCheck(opts = {}) {
  const argv = ["diff", "--check"];
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: [1, 2],
    parse: (r) => ({ ok: r.exitCode === 0, output: r.stdout })
  };
}
function hasStagedChanges(opts = {}) {
  const argv = ["diff", "--cached", "--quiet"];
  if (opts.allSubmodules)
    argv.push("--ignore-submodules=none");
  if (opts.intentToAdd)
    argv.push("--ita-visible-in-index");
  return { argv, absent: [1], parse: (r) => r.exitCode === 1 };
}
var IGNORE_SUBMODULES = new Set(["none", "untracked", "dirty", "all"]);
function renameArgs(verb, opts) {
  const threshold = opts.renameThreshold;
  if (threshold !== undefined) {
    if (opts.noRenames) {
      throw new TypeError(`typed-git: ${verb}: renameThreshold and noRenames cannot both be set`);
    }
    if (!Number.isInteger(threshold) || threshold < 0 || threshold > 100) {
      throw new RangeError(`typed-git: ${verb}: renameThreshold must be an integer from 0 to 100 (got ${threshold})`);
    }
    return `--find-renames=${threshold}%`;
  }
  return opts.noRenames ? "--no-renames" : "--find-renames";
}
function ignoreSubmodulesArg(verb, when) {
  if (when === undefined)
    return [];
  if (!IGNORE_SUBMODULES.has(when)) {
    throw new TypeError(`typed-git: ${verb}: ignoreSubmodules must be none, untracked, dirty or all (got ${JSON.stringify(when)})`);
  }
  return [`--ignore-submodules=${when}`];
}
function diffNameStatus(opts = {}) {
  const argv = ["diff", "--no-color", "--no-relative", "--name-status", "-z"];
  if (opts.cached)
    argv.push("--cached");
  argv.push(renameArgs("diffNameStatus", opts));
  argv.push(...ignoreSubmodulesArg("diffNameStatus", opts.ignoreSubmodules));
  const range = optionalPositional("diffNameStatus", "range", opts.range);
  pushRevAndPaths(argv, range, opts.paths);
  return { argv, absent: NONE, parse: nameStatusEntries };
}
function refSetArgs(verb, param, sets) {
  const pattern = (key, value) => {
    if (value === "")
      throw new TypeError(`typed-git: ${verb}: ${param}.${key} is empty`);
    return value;
  };
  const argv = [];
  for (const key of ["remotes", "branches", "tags"]) {
    const value = sets[key];
    if (value === true)
      argv.push(`--${key}`);
    else if (typeof value === "string")
      argv.push(`--${key}=${pattern(key, value)}`);
  }
  for (const glob of sets.glob ?? [])
    argv.push(`--glob=${pattern("glob", glob)}`);
  return argv;
}
function logRevs(verb, opts) {
  const revs = [];
  if (opts.rev !== undefined)
    revs.push(positional(verb, "rev", opts.rev));
  if (opts.range !== undefined)
    revs.push(positional(verb, "range", opts.range));
  revs.push(...refSetArgs(verb, "refSets", opts.refSets ?? {}));
  const excluded = [
    ...(opts.notRefs ?? []).map((ref) => positional(verb, "notRefs", ref)),
    ...refSetArgs(verb, "notRefSets", opts.notRefSets ?? {})
  ];
  if (excluded.length > 0)
    revs.push("--not", ...excluded);
  return revs;
}
function log(opts = {}) {
  const argv = ["log"];
  if (opts.format !== undefined)
    argv.push(`--format=${opts.format}`);
  if (opts.maxCount !== undefined)
    argv.push(maxCountArg("log", opts.maxCount));
  if (opts.noMerges)
    argv.push("--no-merges");
  if (opts.reverse)
    argv.push("--reverse");
  if (opts.noRenames)
    argv.push("--no-renames");
  if (opts.nameStatus)
    argv.push("--name-status");
  if (opts.numstat)
    argv.push("--numstat");
  if (opts.relative)
    argv.push("--relative");
  if (opts.patch) {
    const pinned = opts.relative ? PLAIN_PATCH.filter((f) => f !== "--no-relative") : PLAIN_PATCH;
    argv.push("--patch", ...pinned, unifiedArg("log", opts.context));
  } else if (opts.context !== undefined) {
    throw new TypeError("typed-git: log: context needs patch");
  }
  pushRevsAndPaths(argv, logRevs("log", opts), opts.paths);
  const verb = { argv, absent: NONE, parse: (r) => r.stdout };
  if (opts.patch)
    verb.env = PLAIN_PATCH_ENV;
  return verb;
}
function lsTree(rev, opts = {}) {
  const argv = ["ls-tree", "-z"];
  if (opts.recursive)
    argv.push("-r");
  if (opts.long)
    argv.push("--long");
  argv.push(positional("lsTree", "rev", rev));
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: NONE,
    parse(r) {
      const out = [];
      for (const record of nulFields(r)) {
        const tab = record.indexOf("\t");
        if (tab < 0)
          continue;
        const meta = record.slice(0, tab).split(/\s+/).filter((f) => f !== "");
        const [mode, type, sha, size] = meta;
        if (mode === undefined || type === undefined || sha === undefined)
          continue;
        out.push({
          mode,
          type,
          sha,
          sizeBytes: size === undefined || size === "-" ? null : Number(size),
          path: record.slice(tab + 1)
        });
      }
      return out;
    }
  };
}
function diffText(rev, opts = {}) {
  const argv = ["diff", ...PLAIN_PATCH, unifiedArg("diffText", opts.context)];
  if (opts.staged === true)
    argv.push("--cached");
  if (opts.binary === true)
    argv.push("--binary");
  if (opts.findRenames === true)
    argv.push("-M");
  pushRevAndPaths(argv, optionalPositional("diffText", "rev", rev), opts.paths);
  return { argv, env: PLAIN_PATCH_ENV, absent: NONE, parse: (r) => r.stdout };
}
function diffAddedFile(relPath, opts = {}) {
  return {
    argv: [
      "diff",
      ...PLAIN_PATCH,
      unifiedArg("diffAddedFile", opts.context),
      "--no-index",
      "--",
      "/dev/null",
      relPath
    ],
    env: PLAIN_PATCH_ENV,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0 && r.stdout === "")
        throw new CommandFailed(ranArgv, r);
      return r.stdout;
    }
  };
}
function diffNoIndex(a, b, opts = {}) {
  const path = (param, value) => {
    if (value === "-") {
      throw new TypeError(`typed-git: diffNoIndex: ${param} is "-", which git reads as stdin; pass "./-" for a file named -`);
    }
    return value;
  };
  const summary = opts.stat === true || opts.numstat === true;
  if (opts.stat === true && opts.numstat === true) {
    throw new TypeError("typed-git: diffNoIndex: stat and numstat are exclusive");
  }
  if (summary && (opts.context !== undefined || opts.binary === true)) {
    throw new TypeError("typed-git: diffNoIndex: context and binary make a patch; not with stat or numstat");
  }
  const argv = ["diff", ...PLAIN_PATCH];
  if (opts.stat === true)
    argv.push("--stat");
  else if (opts.numstat === true)
    argv.push("--numstat");
  else
    argv.push(unifiedArg("diffNoIndex", opts.context));
  if (opts.binary === true)
    argv.push("--binary");
  if (opts.findRenames === true)
    argv.push("-M");
  argv.push("--no-index", "--", path("a", a), path("b", b));
  return {
    argv,
    env: { ...PLAIN_PATCH_ENV, ...C_LOCALE },
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0 && (r.stdout === "" || hasErrorLine(r.stderr))) {
        throw new CommandFailed(ranArgv, r);
      }
      return r.stdout;
    }
  };
}
function diffTree(rev, opts = {}) {
  const argv = ["diff-tree", "-r", "--no-commit-id"];
  if (opts.root)
    argv.push("--root");
  if (opts.noRenames)
    argv.push("--no-renames");
  if (opts.findRenames)
    argv.push("-M");
  argv.push("--name-status", "-z");
  pushRevAndPaths(argv, positional("diffTree", "rev", rev), opts.paths);
  return { argv, absent: NONE, parse: nameStatusEntries };
}
function diffTreeNumstat(rev, opts = {}) {
  const argv = ["diff-tree", "-r", "--no-commit-id"];
  if (opts.root)
    argv.push("--root");
  if (opts.noRenames)
    argv.push("--no-renames");
  argv.push("--numstat", "-z");
  pushRevAndPaths(argv, positional("diffTreeNumstat", "rev", rev), opts.paths);
  return {
    argv,
    absent: NONE,
    parse(r, ranArgv) {
      const count = (field) => {
        if (field === "-")
          return null;
        if (!DIGITS.test(field))
          throw new CommandFailed(ranArgv, r);
        return Number(field);
      };
      const out = [];
      for (const record of nulFields(r)) {
        const firstTab = record.indexOf("\t");
        const secondTab = firstTab < 0 ? -1 : record.indexOf("\t", firstTab + 1);
        if (secondTab < 0)
          continue;
        const added = record.slice(0, firstTab);
        const deleted = record.slice(firstTab + 1, secondTab);
        out.push({
          path: record.slice(secondTab + 1),
          linesAdded: count(added),
          linesDeleted: count(deleted)
        });
      }
      return out;
    }
  };
}
function grep(pattern, opts = {}) {
  const argv = ["grep"];
  if (opts.lineNumber)
    argv.push("-n");
  if (opts.extendedRegexp)
    argv.push("-E");
  if (opts.noColor)
    argv.push("--no-color");
  argv.push("-e", pattern);
  pushRevAndPaths(argv, optionalPositional("grep", "rev", opts.rev), opts.paths);
  return { argv, absent: [1], parse: lines };
}
function isAncestor(a, b) {
  return {
    argv: [
      "merge-base",
      "--is-ancestor",
      positional("isAncestor", "a", a),
      positional("isAncestor", "b", b)
    ],
    absent: [1],
    parse: (r) => r.exitCode === 0
  };
}
function cherry(upstream, head) {
  const argv = ["cherry", positional("cherry", "upstream", upstream)];
  if (head !== undefined)
    argv.push(positional("cherry", "head", head));
  return {
    argv,
    absent: NONE,
    parse(r, ranArgv) {
      const out = [];
      for (const line of r.stdout.split(`
`)) {
        if (line === "")
          continue;
        const m = /^([+-]) ([0-9a-f]{40}|[0-9a-f]{64})$/.exec(line);
        if (m === null)
          throw new CommandFailed(ranArgv, r);
        out.push({ sha: m[2], equivalent: m[1] === "-" });
      }
      return out;
    }
  };
}
function commitTree(tree, opts) {
  const argv = ["commit-tree", positional("commitTree", "tree", tree)];
  for (const parent of opts.parents ?? []) {
    argv.push("-p", positional("commitTree", "parent", parent));
  }
  argv.push("-m", opts.message);
  return { argv, absent: NONE, parse: shaReply };
}
function readTree(rev) {
  return { argv: ["read-tree", positional("readTree", "rev", rev)], absent: NONE, parse: nothing };
}
function writeTree() {
  return { argv: ["write-tree"], absent: NONE, parse: shaReply };
}
var FULL_SHA = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
function shaReply(r, ranArgv) {
  const sha = r.stdout.trim();
  if (!FULL_SHA.test(sha))
    throw new CommandFailed(ranArgv, r);
  return sha;
}
var OBJECT_TYPES = new Set(["blob", "tree", "commit", "tag"]);
function objectTypeArgs(verb, type) {
  if (type === undefined)
    return [];
  if (!OBJECT_TYPES.has(type)) {
    throw new TypeError(`typed-git: ${verb}: type must be blob, tree, commit or tag (got ${JSON.stringify(type)})`);
  }
  return ["-t", type];
}
function hashObject(content, opts = {}) {
  const argv = ["hash-object", ...objectTypeArgs("hashObject", opts.type)];
  if (opts.write)
    argv.push("-w");
  argv.push("--stdin");
  return { argv, input: content, absent: NONE, parse: shaReply };
}
var TREE_MODE_TYPES = {
  "100644": "blob",
  "100755": "blob",
  "120000": "blob",
  "040000": "tree",
  "160000": "commit"
};
var HFS_IGNORED = /[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/gu;
var asciiLower = (s) => s.replace(/[A-Z]/g, (c) => c.toLowerCase());
function hfsReadsAs(name, needle) {
  return asciiLower(name.replace(HFS_IGNORED, "")) === `.${needle}`;
}
function ntfsTailIsEmpty(rest) {
  return /^[. ]*(?:$|:)/.test(rest);
}
function hfsPart(name) {
  return process.platform === "win32" ? name.split("\\")[0] : name;
}
function readsAsDotGit(name) {
  if (hfsReadsAs(hfsPart(name), "git"))
    return true;
  for (const part of name.split("\\")) {
    const lower = asciiLower(part);
    if (lower.startsWith(".git") && ntfsTailIsEmpty(part.slice(4)))
      return true;
    if (lower.startsWith("git~1") && ntfsTailIsEmpty(part.slice(5)))
      return true;
    if (part.includes(":"))
      return false;
  }
  return false;
}
function readsAsDotGitmodules(name) {
  if (hfsReadsAs(hfsPart(name), "gitmodules"))
    return true;
  if (ntfsReadsAsDotGitmodules(name))
    return true;
  for (let i = name.indexOf("\\");i !== -1; i = name.indexOf("\\", i + 1)) {
    if (ntfsReadsAsDotGitmodules(name.slice(i + 1)))
      return true;
  }
  return false;
}
function ntfsReadsAsDotGitmodules(name) {
  const lower = asciiLower(name);
  if (lower.startsWith(".gitmodules"))
    return ntfsTailIsEmpty(name.slice(11));
  if (/^gitmod~[1-4]/.test(lower))
    return ntfsTailIsEmpty(name.slice(8));
  const prefix = "gi7eba";
  let sawTilde = false;
  let i = 0;
  for (;i < 8; i++) {
    const c = lower[i];
    if (c === undefined)
      return false;
    if (sawTilde) {
      if (c < "0" || c > "9")
        return false;
    } else if (c === "~") {
      i++;
      const d = lower[i];
      if (d === undefined || d < "1" || d > "9")
        return false;
      sawTilde = true;
    } else if (i >= 6 || c !== prefix[i]) {
      return false;
    }
  }
  return ntfsTailIsEmpty(name.slice(i));
}
function mktree(entries) {
  const names = new Set;
  const records = [];
  for (const { mode, type: given, sha, path } of entries) {
    const bad = (why) => new TypeError(`typed-git: mktree: entry ${JSON.stringify(path)} ${why}`);
    const type = TREE_MODE_TYPES[mode];
    if (type === undefined)
      throw bad(`has mode ${JSON.stringify(mode)}, which git does not write`);
    if (given !== undefined && given !== type) {
      throw bad(`has type ${JSON.stringify(given)}, but mode ${mode} is a ${type}`);
    }
    if (!FULL_SHA.test(sha))
      throw bad(`needs a full sha (got ${JSON.stringify(sha)})`);
    if (path === "" || path === "." || path === ".." || readsAsDotGit(path)) {
      throw bad("is not a name git allows in a tree");
    }
    if (path.includes("/") || path.includes("\x00")) {
      throw bad('must be one name, without "/" or NUL');
    }
    if (mode !== "100644" && mode !== "100755" && readsAsDotGitmodules(path)) {
      throw bad(`is read by git as .gitmodules, which must be a file (got mode ${mode})`);
    }
    if (names.has(path))
      throw bad("appears twice");
    names.add(path);
    records.push(`${mode} ${type} ${sha}	${path}\x00`);
  }
  return { argv: ["mktree", "-z"], input: records.join(""), absent: NONE, parse: shaReply };
}
function aheadBehind(base, tip) {
  positional("aheadBehind", "tip", tip);
  const argv = [
    "rev-list",
    "--left-right",
    "--count",
    `${positional("aheadBehind", "base", base)}...${tip}`,
    "--"
  ];
  return {
    argv,
    absent: NONE,
    parse(r, ranArgv) {
      const m = /^(\d+)\s+(\d+)/.exec(r.stdout);
      if (m === null)
        throw new CommandFailed(ranArgv, r);
      return { behind: Number(m[1]), ahead: Number(m[2]) };
    }
  };
}
function remotes() {
  return { argv: ["remote"], absent: NONE, parse: trimmedLines };
}
function remoteGetUrl(name, opts = {}) {
  const argv = ["remote", "get-url"];
  if (opts.push)
    argv.push("--push");
  argv.push(positional("remoteGetUrl", "name", name));
  return { argv, absent: [2], parse: trimmedOrNull };
}
function remoteGetUrls(name, opts = {}) {
  const argv = ["remote", "get-url", "--all"];
  if (opts.push)
    argv.push("--push");
  argv.push(positional("remoteGetUrls", "name", name));
  return { argv, absent: [2], parse: trimmedLines };
}
function remoteHead(remote) {
  return {
    argv: ["ls-remote", "--symref", positional("remoteHead", "remote", remote), "HEAD"],
    absent: NONE,
    parse(r) {
      for (const line of splitLines(r.stdout)) {
        const m = /^ref: (\S+)\tHEAD$/.exec(line);
        if (m !== null)
          return m[1];
      }
      return null;
    }
  };
}
function fetch(remote, refspec, opts = {}) {
  const argv = ["fetch"];
  if (opts.quiet)
    argv.push("--quiet");
  pushFetchFlags(argv, opts);
  if (opts.depth !== undefined)
    argv.push(depthArg("fetch", opts.depth));
  if (opts.noTags)
    argv.push("--no-tags");
  argv.push(positional("fetch", "remote", remote));
  if (refspec !== undefined) {
    for (const spec of typeof refspec === "string" ? [refspec] : refspec) {
      argv.push(positional("fetch", "refspec", spec));
    }
  }
  return { argv, absent: NONE, parse: nothing };
}
function pushFetchFlags(argv, opts) {
  if (opts.prune === true)
    argv.push("--prune");
  else if (opts.prune === false)
    argv.push("--no-prune");
  if (opts.refmap !== undefined)
    argv.push(`--refmap=${opts.refmap}`);
  if (opts.noWriteFetchHead)
    argv.push("--no-write-fetch-head");
}
function fetchMany(remotes, opts = {}) {
  if (remotes.length === 0)
    throw new TypeError("typed-git: fetchMany: no remote given");
  const argv = ["fetch", "--multiple"];
  if (opts.quiet)
    argv.push("--quiet");
  pushFetchFlags(argv, { ...opts, refmap: undefined });
  if (opts.noTags)
    argv.push("--no-tags");
  if (opts.jobs !== undefined) {
    if (!Number.isSafeInteger(opts.jobs) || opts.jobs < 1) {
      throw new TypeError(`typed-git: fetchMany: jobs must be a positive integer (got ${shown(opts.jobs)})`);
    }
    argv.push(`--jobs=${opts.jobs}`);
  }
  for (const remote of remotes)
    argv.push(positional("fetchMany", "remote", remote));
  return { argv, absent: NONE, parse: nothing };
}
function add(paths, opts = {}) {
  const argv = ["add"];
  if (opts.all)
    argv.push("--all");
  if (opts.update)
    argv.push("--update");
  if (opts.intentToAdd)
    argv.push("--intent-to-add");
  argv.push("--", ...paths);
  return { argv, absent: NONE, parse: nothing };
}
function commit(opts) {
  if (opts.paths !== undefined && opts.paths.length === 0) {
    throw new TypeError("typed-git: commit: paths is empty; omit it to commit everything staged");
  }
  const pathArgs = opts.paths === undefined ? [] : ["--", ...opts.paths];
  const argv = ["commit"];
  if (opts.allowEmpty)
    argv.push("--allow-empty");
  if (opts.amend)
    argv.push("--amend");
  if (opts.noVerify)
    argv.push("--no-verify");
  if (opts.signoff)
    argv.push("--signoff");
  if (opts.author !== undefined)
    argv.push(`--author=${opts.author}`);
  if (opts.messageStdin !== undefined) {
    argv.push("-F", "-", ...pathArgs);
    return { argv, input: opts.messageStdin, absent: NONE, parse: nothing };
  }
  if (opts.messageFile !== undefined)
    argv.push("-F", opts.messageFile);
  else {
    argv.push("-m", opts.message ?? "");
    if (opts.body !== undefined)
      argv.push("-m", opts.body);
  }
  argv.push(...pathArgs);
  return { argv, absent: NONE, parse: nothing };
}
function configSet(key, value, opts = {}) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push(positional("configSet", "key", key), value);
  return { argv, absent: NONE, parse: nothing };
}
function configRemoveSection(name) {
  return {
    argv: ["config", "--remove-section", positional("configRemoveSection", "name", name)],
    absent: [128],
    parse: (r) => r.exitCode === 0
  };
}
function init(path, opts = {}) {
  const argv = ["init"];
  if (opts.quiet)
    argv.push("--quiet");
  if (opts.bare)
    argv.push("--bare");
  if (opts.initialBranch !== undefined)
    argv.push("-b", opts.initialBranch);
  const target = optionalPositional("init", "path", path);
  if (target !== undefined)
    argv.push(target);
  return { argv, absent: NONE, parse: nothing };
}
function clone(url, dest, opts = {}) {
  const argv = ["clone"];
  if (opts.quiet)
    argv.push("--quiet");
  if (opts.bare)
    argv.push("--bare");
  if (opts.mirror)
    argv.push("--mirror");
  if (opts.singleBranch)
    argv.push("--single-branch");
  if (opts.noTags)
    argv.push("--no-tags");
  if (opts.noCheckout)
    argv.push("--no-checkout");
  if (opts.depth !== undefined)
    argv.push(depthArg("clone", opts.depth));
  if (opts.branch !== undefined)
    argv.push("--branch", opts.branch);
  argv.push(positional("clone", "url", url));
  const target = optionalPositional("clone", "dest", dest);
  if (target !== undefined)
    argv.push(target);
  return { argv, absent: NONE, parse: nothing };
}
function forceWithLeaseArg(lease) {
  if (lease.ref === "")
    throw new TypeError("force-with-lease: ref is empty");
  if (lease.expect === "") {
    throw new TypeError(`force-with-lease: empty expected oid for ${lease.ref}; use null for "absent"`);
  }
  return `--force-with-lease=${lease.ref}:${lease.expect ?? ""}`;
}
function forceWithLeaseArgs(verb, lease) {
  if (lease === undefined || lease === false)
    return [];
  if (lease === true)
    return ["--force-with-lease"];
  if (Array.isArray(lease)) {
    if (lease.length === 0)
      throw new TypeError(`typed-git: ${verb}: forceWithLease list is empty`);
    return lease.map(forceWithLeaseArg);
  }
  if (typeof lease === "object" && lease !== null)
    return [forceWithLeaseArg(lease)];
  throw new Error(`force-with-lease: unsupported value ${JSON.stringify(lease)}`);
}
var GIT_PUSH_DOCS = "https://git-scm.com/docs/git-push";
var PUSH_REJECTIONS = Object.freeze({
  stale: {
    message: "The remote ref is not where the lease expected it.",
    explanation: "With `--force-with-lease`, git compares the remote ref with the expected value before it sends anything. They differed, so someone else pushed to the ref since you last looked, and git refused rather than overwrite their work. A create-only lease fails this way when the ref exists. `remote ref updated since checkout` is the same check under `--force-if-includes`.",
    hint: "Fetch, look at what changed, and push again with the new expected value.",
    docs: `${GIT_PUSH_DOCS}#Documentation/git-push.txt---force-with-lease`
  },
  "non-fast-forward": {
    message: "The push would discard commits on the remote.",
    explanation: "The remote ref has commits that the pushed commit does not contain, and the push was not forced. `fetch first` says the same when this git does not have the remote commits at all; `needs force` when the remote ref or the pushed object is not a commit.",
    hint: "Fetch and integrate the remote commits, or force the push with a pinned lease.",
    docs: `${GIT_PUSH_DOCS}#_note_about_fast_forwards`
  },
  "tag-exists": {
    message: "The tag already exists on the remote.",
    explanation: "git does not move an existing tag unless the push is forced, so a retry fails the same way.",
    hint: "Push a new tag name, or force the push if replacing the tag is intended.",
    docs: `${GIT_PUSH_DOCS}#_push_rules`
  },
  "already-exists": {
    message: "Another push created the ref first.",
    explanation: "The push would have created the ref, but when the remote locked it, it already existed: another writer won a race on the remote. git before 2.51 reports this as `failed to update ref`, with `reference already exists` in a `remote: error:` line.",
    hint: "Fetch, look at the ref the other push created, and decide whether to push again.",
    docs: `${GIT_PUSH_DOCS}#Documentation/git-push.txt---force-with-lease`
  },
  "ref-conflict": {
    message: "The ref name collides with another ref on the remote.",
    explanation: "Ref names are paths, so `refs/heads/x` and `refs/heads/x/child` cannot both exist: one would have to be a file and a directory at once. The remote already has one of them. git before 2.51 reports this as `failed to update ref`, with the cause in a `remote: error:` line.",
    hint: "Pick a name that is not a prefix or an extension of an existing ref, or delete the other ref first.",
    docs: `${GIT_PUSH_DOCS}#_output`
  },
  "lock-failed": {
    message: "The remote ref moved while the push was updating it.",
    explanation: "The lease check passed, but when the remote locked the ref to update it, the ref no longer held the expected value, or no longer existed. Another push won a race on the remote. git before 2.51 reports this as `failed to update ref`, with `is at … but expected …` in a `remote: error:` line.",
    hint: "Treat it like a stale lease: fetch, look at what changed, and push again.",
    docs: `${GIT_PUSH_DOCS}#Documentation/git-push.txt---force-with-lease`
  },
  "hook-declined": {
    message: "A hook on the remote refused the push.",
    explanation: "The remote's `pre-receive` hook refuses the whole push; its `update` hook refuses one ref. GitHub reports branch protection as `protected branch hook declined`. The hook's own message is in the `remote:` lines on stderr.",
    hint: "Read the hook's message on stderr, which says what the remote requires.",
    docs: "https://git-scm.com/docs/githooks#pre-receive"
  },
  "atomic-failed": {
    message: "Another ref in this atomic push failed, so this one was not updated.",
    explanation: "With `--atomic` the remote updates every ref or none. This ref was fine on its own; another ref in the same push carries the real reason. The client says `atomic push failed` when it refused locally, the remote `atomic transaction failed`.",
    hint: "Look at the other refs in the report for the cause.",
    docs: `${GIT_PUSH_DOCS}#Documentation/git-push.txt---atomic`
  },
  other: {
    message: "git refused the ref for a reason this library does not classify.",
    explanation: "The reason text is kept verbatim. Common ones are a stale lock file or an unwritable refs directory on the remote, and the remote's safety settings, such as `receive.denyCurrentBranch` or `receive.denyDeletes`.",
    hint: "Read the ref's raw reason and detail, and the remote lines on stderr.",
    docs: `${GIT_PUSH_DOCS}#_output`
  }
});
var PUSH_REF_LINE = /^([ +\-*!=])\t([^\t]*)\t(.*)$/;
var LOCK_DETAIL = /^remote: (?:error: )?(cannot lock ref '([^']+)': .*?)\s*$/gm;
var LOCK_FILE = /unable to create '[^']*\.lock'/;
function pushRejection(reason, detail) {
  const r = (reason ?? "").toLowerCase();
  const d = (detail ?? "").toLowerCase();
  if (r === "stale info" || r === "remote ref updated since checkout")
    return "stale";
  if (r === "non-fast-forward" || r === "fetch first" || r === "needs force") {
    return "non-fast-forward";
  }
  if (r === "already exists")
    return "tag-exists";
  if (r.includes("hook declined"))
    return "hook-declined";
  if (r === "atomic push failed" || r === "atomic transaction failed")
    return "atomic-failed";
  if (r === "refname conflict")
    return "ref-conflict";
  if (r === "incorrect old value provided" || r === "reference does not exist") {
    return "lock-failed";
  }
  const text = `${r}
${d}`;
  if (LOCK_FILE.test(text))
    return "other";
  if (/' exists; cannot create '/.test(text))
    return "ref-conflict";
  if (text.includes(" but expected ") || text.includes("unable to resolve reference")) {
    return "lock-failed";
  }
  if (text.includes("reference already exists"))
    return "already-exists";
  return "other";
}
function parsePushReport(stdout, stderr) {
  const details = new Map;
  for (const m of stderr.matchAll(LOCK_DETAIL)) {
    const queue = details.get(m[2]) ?? [];
    queue.push(m[1]);
    details.set(m[2], queue);
  }
  const refs = [];
  for (const line of stdout.split(`
`)) {
    const m = PUSH_REF_LINE.exec(line.replace(/\r$/, ""));
    if (m === null)
      continue;
    const [, flag, pair, status] = m;
    const colon = pair.indexOf(":");
    const dst = pair.slice(colon + 1);
    const open = status.indexOf(" (");
    const hasReason = open >= 0 && status.endsWith(")");
    const rawReason = hasReason ? status.slice(open + 2, -1) : null;
    const fields = {
      src: pair.slice(0, colon),
      dst,
      summary: hasReason ? status.slice(0, open) : status,
      rawReason
    };
    if (flag === "!") {
      const detail = details.get(dst)?.shift() ?? null;
      refs.push({ ...fields, flag, rejection: pushRejection(rawReason, detail), detail });
    } else {
      refs.push({ ...fields, flag });
    }
  }
  return { refs, stderr };
}
function push(remote, refspec, opts = {}) {
  const specs = typeof refspec === "string" ? [refspec] : refspec;
  if (specs.length === 0)
    throw new TypeError("typed-git: push: refspec list is empty");
  const argv = ["push", "--porcelain"];
  if (opts.delete)
    argv.push("--delete");
  if (opts.atomic)
    argv.push("--atomic");
  argv.push(...forceWithLeaseArgs("push", opts.forceWithLease));
  argv.push(positional("push", "remote", remote));
  for (const spec of specs)
    argv.push(positional("push", "refspec", spec));
  return {
    argv,
    env: C_LOCALE,
    absent: [1],
    parse(r, ranArgv) {
      const report = parsePushReport(r.stdout, r.stderr);
      if (r.exitCode !== 0 && !report.refs.some((ref) => ref.flag === "!")) {
        throw new CommandFailed(ranArgv, r);
      }
      return report;
    }
  };
}
function resetHard(rev) {
  return {
    argv: ["reset", "--hard", positional("resetHard", "rev", rev), "--"],
    absent: NONE,
    parse: nothing
  };
}
function resetMerge(rev) {
  return {
    argv: ["reset", "--merge", positional("resetMerge", "rev", rev), "--"],
    absent: NONE,
    parse: nothing
  };
}
function clean(opts = {}) {
  const flags = `${opts.nested ? "-ff" : "-f"}${opts.directories ? "d" : ""}`;
  return { argv: ["clean", flags], absent: NONE, parse: nothing };
}
function deleteBranch(name, opts = {}) {
  return {
    argv: ["branch", opts.force ? "-D" : "-d", positional("deleteBranch", "name", name)],
    absent: NONE,
    parse: nothing
  };
}
function deleteRef(ref, opts) {
  return {
    argv: [
      "update-ref",
      "-d",
      positional("deleteRef", "ref", ref),
      positional("deleteRef", "expected", opts.expected)
    ],
    absent: NONE,
    parse: nothing
  };
}
function updateRef(ref, sha, opts) {
  const name = positional("updateRef", "ref", ref);
  if (name !== "HEAD" && !name.startsWith("refs/")) {
    throw new TypeError(`typed-git: updateRef: ref must be HEAD or start with "refs/" (got ${JSON.stringify(ref)})`);
  }
  const argv = ["update-ref"];
  if (opts.reason !== undefined)
    argv.push("-m", opts.reason);
  argv.push(name, positional("updateRef", "sha", sha));
  if (opts.oldSha === null) {
    argv.push("");
  } else if (opts.oldSha === undefined) {
    throw new TypeError('typed-git: updateRef: oldSha is required: the sha the ref holds now, or null for "must not exist"');
  } else {
    const old = positional("updateRef", "oldSha", opts.oldSha);
    if (!FULL_SHA.test(old)) {
      throw new TypeError(`typed-git: updateRef: oldSha must be a full sha, or null for "must not exist" (got ${JSON.stringify(old)})`);
    }
    argv.push(old);
  }
  return { argv, absent: NONE, parse: nothing };
}
function worktreeAdd(path, opts = {}) {
  if (opts.resetBranch && opts.branch === undefined) {
    throw new TypeError("typed-git: worktreeAdd: resetBranch needs a branch");
  }
  const argv = opts.hooksPath === undefined ? ["worktree", "add"] : [...configPrefix([["core.hooksPath", opts.hooksPath]]), "worktree", "add"];
  if (opts.detach)
    argv.push("--detach");
  if (opts.branch !== undefined) {
    argv.push(opts.resetBranch ? "-B" : "-b", positional("worktreeAdd", "branch", opts.branch));
  }
  argv.push(positional("worktreeAdd", "path", path));
  const start = optionalPositional("worktreeAdd", "startPoint", opts.startPoint);
  if (start !== undefined)
    argv.push(start);
  return { argv, absent: NONE, parse: nothing };
}
function worktreeRemove(path, opts = {}) {
  const argv = ["worktree", "remove"];
  if (opts.force)
    argv.push("--force");
  argv.push(positional("worktreeRemove", "path", path));
  return { argv, absent: NONE, parse: nothing };
}
function worktreeMove(from, to, opts = {}) {
  const argv = ["worktree", "move"];
  if (opts.force)
    argv.push("--force");
  argv.push(positional("worktreeMove", "from", from), positional("worktreeMove", "to", to));
  return { argv, absent: NONE, parse: nothing };
}
function worktreeUnlock(path) {
  return {
    argv: ["worktree", "unlock", positional("worktreeUnlock", "path", path)],
    absent: NONE,
    parse: nothing
  };
}
var PRUNE_LINE = /^Removing worktrees\/(.+): (.+)$/;
function worktreePrune(opts = {}) {
  const argv = ["worktree", "prune", "--verbose"];
  if (opts.dryRun)
    argv.push("--dry-run");
  if (opts.expire !== undefined) {
    argv.push(`--expire=${positional("worktreePrune", "expire", opts.expire)}`);
  }
  return {
    argv,
    env: C_LOCALE,
    absent: NONE,
    parse(r, ranArgv) {
      const out = [];
      for (const stream of [r.stdout, r.stderr]) {
        for (const raw of splitLines(stream)) {
          const line = raw.replace(/\r$/, "");
          const m = PRUNE_LINE.exec(line);
          if (m !== null)
            out.push({ name: m[1], reason: m[2] });
          else if (opts.strict === true && line.trim() !== "") {
            throw new UnreadableLine(ranArgv, r, line);
          }
        }
      }
      return out;
    }
  };
}
function submoduleUpdate() {
  return {
    argv: [
      "-c",
      "protocol.file.allow=never",
      "-c",
      "protocol.ext.allow=never",
      "submodule",
      "update",
      "--init",
      "--recursive",
      "--checkout"
    ],
    absent: NONE,
    parse: nothing
  };
}
function remoteAdd(name, url) {
  return {
    argv: [
      "remote",
      "add",
      positional("remoteAdd", "name", name),
      positional("remoteAdd", "url", url)
    ],
    absent: NONE,
    parse: nothing
  };
}
function remoteSetHead(remote, opts) {
  const given = [opts.branch !== undefined, opts.auto === true, opts.delete === true];
  if (given.filter(Boolean).length !== 1) {
    throw new TypeError("typed-git: remoteSetHead: pass exactly one of branch, auto, delete");
  }
  const argv = ["remote", "set-head", positional("remoteSetHead", "remote", remote)];
  if (opts.branch !== undefined)
    argv.push(positional("remoteSetHead", "branch", opts.branch));
  else if (opts.auto)
    argv.push("--auto");
  else
    argv.push("--delete");
  return { argv, absent: NONE, parse: nothing };
}
function remoteSetBranches(remote, branches, opts = {}) {
  if (branches.length === 0) {
    throw new TypeError("typed-git: remoteSetBranches: branches is empty");
  }
  const argv = ["remote", "set-branches"];
  if (opts.add)
    argv.push("--add");
  argv.push(positional("remoteSetBranches", "remote", remote));
  for (const b of branches)
    argv.push(positional("remoteSetBranches", "branch", b));
  return { argv, absent: NONE, parse: nothing };
}
function gc(opts = {}) {
  const argv = ["gc"];
  if (opts.auto)
    argv.push("--auto");
  if (opts.aggressive)
    argv.push("--aggressive");
  if (opts.prune === false)
    argv.push("--no-prune");
  else if (opts.prune !== undefined) {
    if (opts.prune === "")
      throw new TypeError("typed-git: gc: prune is empty");
    argv.push(`--prune=${opts.prune}`);
  }
  if (opts.quiet)
    argv.push("--quiet");
  return { argv, absent: NONE, parse: nothing };
}
var CONFLICT_MERGE_IN = /^CONFLICT \([^)]*\): Merge conflict in (.+)$/;
var CONFLICT_MODIFY_DELETE = /^CONFLICT \(modify\/delete\): (.+?) deleted in .+? and modified in /;
var RERERE_RESOLVED = /^Resolved '(.+)' using previous resolution\.$/;
function rerereReplayed(stderr) {
  const seen = new Set;
  for (const line of stderr.split(`
`)) {
    const m = RERERE_RESOLVED.exec(line.replace(/\r$/, ""));
    if (m?.[1] !== undefined)
      seen.add(m[1]);
  }
  return [...seen];
}
function conflictPaths(stdout) {
  const seen = new Set;
  for (const line of stdout.split(`
`)) {
    const m = CONFLICT_MERGE_IN.exec(line) ?? CONFLICT_MODIFY_DELETE.exec(line);
    if (m?.[1] !== undefined)
      seen.add(m[1]);
  }
  return [...seen];
}
function conflictOrThrow(argv, r) {
  if (r.stdout.trim() === "")
    throw new CommandFailed(argv, r);
  const replayed = rerereReplayed(r.stderr);
  return {
    status: "conflict",
    conflicts: conflictPaths(r.stdout),
    ...replayed.length > 0 ? { rerereReplayed: replayed } : {}
  };
}
function merge(ref, opts = {}) {
  const argv = ["merge", "--no-edit"];
  if (opts.noFf)
    argv.push("--no-ff");
  if (opts.noCommit)
    argv.push("--no-commit");
  if (opts.ffOnly)
    argv.push("--ff-only");
  if (opts.message !== undefined)
    argv.push("-m", opts.message);
  argv.push(positional("merge", "ref", ref));
  const verb = {
    argv,
    env: C_LOCALE,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return conflictOrThrow(ranArgv, r);
      return {
        status: "clean",
        fastForward: /^Fast-forward$/m.test(r.stdout),
        alreadyUpToDate: /^Already up[- ]to[- ]date\.?$/m.test(r.stdout)
      };
    }
  };
  return verb;
}
function mergeAbort() {
  return { argv: ["merge", "--abort"], absent: NONE, parse: nothing };
}
function rebase(onto, opts = {}) {
  const argv = ["rebase"];
  if (opts.autostash)
    argv.push("--autostash");
  if (opts.upstream === undefined) {
    if (opts.forkPoint)
      argv.push("--fork-point");
    argv.push(positional("rebase", "onto", onto));
  } else {
    argv.push("--onto", positional("rebase", "onto", onto), positional("rebase", "upstream", opts.upstream));
  }
  const verb = {
    argv,
    env: C_LOCALE,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return conflictOrThrow(ranArgv, r);
      return {
        status: "clean",
        alreadyUpToDate: /is up to date/m.test(r.stdout)
      };
    }
  };
  return verb;
}
function rebaseAbort() {
  return { argv: ["rebase", "--abort"], absent: NONE, parse: nothing };
}
function rebaseContinue() {
  const verb = {
    argv: ["-c", "core.editor=true", "rebase", "--continue"],
    env: C_LOCALE,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return conflictOrThrow(ranArgv, r);
      return { status: "clean", alreadyUpToDate: false };
    }
  };
  return verb;
}
function mergeTree(ours, theirs, opts = {}) {
  const argv = ["merge-tree", "--write-tree", "--name-only", "-z"];
  if (opts.mergeBase !== undefined)
    argv.push(`--merge-base=${opts.mergeBase}`);
  argv.push(positional("mergeTree", "ours", ours), positional("mergeTree", "theirs", theirs));
  return {
    argv,
    needs: opts.mergeBase === undefined ? "merge-tree --write-tree" : "merge-tree --merge-base",
    absent: [1],
    parse(r, ranArgv) {
      const fields = r.stdout.split("\x00");
      const tree = fields[0] ?? "";
      if (tree === "")
        throw new CommandFailed(ranArgv, r);
      if (r.exitCode === 0)
        return { status: "clean", tree };
      const conflicts = [];
      for (const field of fields.slice(1)) {
        if (field === "")
          break;
        conflicts.push(field);
      }
      return { status: "conflict", tree, conflicts };
    }
  };
}
var UNMERGED_ROW = /^(\d+) ([0-9a-f]+) ([123])\t(.*)$/s;
function lsFilesUnmerged() {
  return {
    argv: ["ls-files", "-u", "-z"],
    absent: NONE,
    parse(r) {
      const rows = [];
      for (const chunk of r.stdout.split("\x00")) {
        const m = UNMERGED_ROW.exec(chunk);
        if (m === null)
          continue;
        rows.push({
          mode: m[1],
          sha: m[2],
          stage: Number(m[3]),
          path: m[4]
        });
      }
      return rows;
    }
  };
}
function checkoutSide(side, paths) {
  return {
    argv: ["checkout", `--${side}`, "--", ...paths],
    absent: NONE,
    parse: nothing
  };
}
function checkout(ref, opts = {}) {
  const argv = ["checkout"];
  if (opts.force)
    argv.push("--force");
  if (opts.branch !== undefined) {
    argv.push(opts.resetBranch ? "-B" : "-b", positional("checkout", "branch", opts.branch));
    if (opts.noTrack)
      argv.push("--no-track");
  }
  argv.push(positional("checkout", "ref", ref), "--");
  return { argv, absent: NONE, parse: nothing };
}
function revert(rev, opts = {}) {
  const argv = ["revert", "--no-edit"];
  if (opts.noCommit)
    argv.push("--no-commit");
  if (opts.mainline !== undefined) {
    if (!Number.isInteger(opts.mainline) || opts.mainline < 1) {
      throw new RangeError(`typed-git: revert: mainline must be a positive integer (got ${opts.mainline})`);
    }
    argv.push("-m", String(opts.mainline));
  }
  argv.push(positional("revert", "rev", rev));
  return { argv, absent: NONE, parse: nothing };
}
function revertAbort() {
  return { argv: ["revert", "--abort"], absent: NONE, parse: nothing };
}
function revertQuit() {
  return { argv: ["revert", "--quit"], absent: NONE, parse: nothing };
}
function restore(paths, opts = {}) {
  if (paths.length === 0)
    throw new TypeError("typed-git: restore: paths must not be empty");
  const argv = ["restore"];
  if (opts.source !== undefined) {
    argv.push(`--source=${positional("restore", "source", opts.source)}`);
  }
  if (opts.staged)
    argv.push("--staged");
  if (opts.worktree)
    argv.push("--worktree");
  argv.push("--", ...paths);
  return { argv, absent: NONE, parse: nothing };
}
function commitPaths(rev) {
  return {
    argv: [
      "diff-tree",
      "-r",
      "-z",
      "--no-commit-id",
      "--root",
      "--no-renames",
      "--ignore-submodules=none",
      "--name-only",
      positional("commitPaths", "rev", rev),
      "--"
    ],
    absent: NONE,
    parse: nulFields
  };
}
function shortSha(rev, opts = {}) {
  const argv = ["rev-parse", "--verify", "--quiet"];
  if (opts.length === undefined)
    argv.push("--short");
  else {
    if (!Number.isInteger(opts.length) || opts.length < 4) {
      throw new RangeError(`typed-git: shortSha: length must be an integer of at least 4 (got ${opts.length})`);
    }
    argv.push(`--short=${opts.length}`);
  }
  argv.push(positional("shortSha", "rev", rev));
  return { argv, absent: [1], parse: trimmedOrNull };
}
var ONELINE_OWN = [
  "format",
  "nameStatus",
  "numstat",
  "patch",
  "context",
  "relative"
];
function logOneline(opts = {}) {
  const set = opts;
  if (ONELINE_OWN.some((k) => set[k] !== undefined && set[k] !== false)) {
    const named = `${ONELINE_OWN.slice(0, -1).join(", ")} or ${ONELINE_OWN.at(-1)}`;
    throw new TypeError(`typed-git: logOneline: takes no ${named}`);
  }
  const { argv, env, absent } = log({ ...opts, format: "tformat:%h %s" });
  const verb = { argv, absent, parse: lines };
  if (env !== undefined)
    verb.env = env;
  return verb;
}
function fileBytesAtArgv(rev, path) {
  return ["cat-file", "blob", `${positional("fileBytesAt", "rev", rev)}:${path}`];
}
function fileBytesAtResult(result, argv) {
  if (result.exitCode === 128 && result.neverExited !== true)
    return null;
  return gateBytes(result, argv).stdout;
}
function refused(error) {
  return thrownGitFailure(error)?.kind === "exit";
}
function worktreeId(id) {
  if (id === "" || id === "." || id === ".." || /[/\\]/.test(id)) {
    throw new TypeError(`typed-git: worktreeCreate: id must be one folder name (got ${JSON.stringify(id)})`);
  }
  return id;
}
function stateFailure(argv, message) {
  throw gitFailureError(new CommandFailed(argv, { exitCode: 1, stdout: "", stderr: `${message}
` }));
}
function revertLeftChanges(error) {
  return thrownGitFailure(error)?.exitCode === 1;
}
var REVERT_ONLY_MARKERS = [
  "MERGE_HEAD",
  "CHERRY_PICK_HEAD",
  "REVERT_HEAD",
  "rebase-merge",
  "rebase-apply",
  "sequencer"
];
var REVERT_ONLY_INDEX = { allSubmodules: true, intentToAdd: true };
function underWayMarker(present) {
  const at = present.indexOf(true);
  return at === -1 ? undefined : REVERT_ONLY_MARKERS[at];
}
function refuseUnderWay(argv, marker) {
  return stateFailure(argv, `typed-git: revertOnly: ${marker} exists: a merge, cherry-pick, revert, rebase or am is under way; finish or abort it first`);
}
function refuseStaged(argv) {
  return stateFailure(argv, "typed-git: revertOnly: changes are staged; commit or unstage them first");
}
function failedStep(failure) {
  const line = describeGitFailure(failure);
  const code = failure.exitCode;
  return code === null || failure.message === `exit ${code}` ? line : `${line} (exit ${code})`;
}
function rollbackFailed(original, rollback) {
  const failed = thrownGitFailure(original);
  const first = failed === null ? String(original) : failedStep(failed);
  const failure = {
    ...rollback,
    message: `typed-git: revertOnly: ${first}; the rollback failed too: ${failedStep(rollback)}, so the revert is left in place: restore the files it names (git restore <path>), then run git revert --abort`
  };
  const thrown = new FailureError3(failure);
  thrown.message = describeGitFailure(failure);
  throw thrown;
}
function literalPathspecs(opts) {
  return { ...opts, env: { ...opts.env, GIT_LITERAL_PATHSPECS: "1" } };
}
function objectFormat() {
  return {
    argv: ["rev-parse", "--show-object-format"],
    absent: NONE,
    parse(r, ranArgv) {
      const format = r.stdout.trim();
      if (format !== "sha1" && format !== "sha256")
        throw new CommandFailed(ranArgv, r);
      return format;
    }
  };
}
function hashObjectFile(path, opts = {}) {
  const argv = ["hash-object", ...objectTypeArgs("hashObjectFile", opts.type)];
  if (opts.write)
    argv.push("-w");
  if (opts.noFilters)
    argv.push("--no-filters");
  argv.push("--", path);
  return { argv, absent: NONE, parse: shaReply };
}
function configAdd(key, value, opts = {}) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push("--add", configKey("configAdd", key), value);
  return { argv, absent: NONE, parse: nothing };
}
function configGetRegexp(pattern, opts = {}) {
  return {
    argv: configRead(["--get-regexp", "-z"], positional("configGetRegexp", "pattern", pattern), opts),
    absent: [1],
    parse(r) {
      if (r.exitCode !== 0)
        return [];
      const out = [];
      for (const record of r.stdout.split("\x00").slice(0, -1)) {
        const nl = record.indexOf(`
`);
        out.push(nl < 0 ? { key: record, value: null } : { key: record.slice(0, nl), value: record.slice(nl + 1) });
      }
      return out;
    }
  };
}
function configUnsetAll(key, opts = {}) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push("--unset-all", configKey("configUnsetAll", key));
  return { argv, absent: [5], parse: (r) => r.exitCode === 0 };
}
function worktreeLock(path, opts = {}) {
  const argv = ["worktree", "lock"];
  if (opts.reason !== undefined)
    argv.push(`--reason=${opts.reason}`);
  argv.push(positional("worktreeLock", "path", path));
  return { argv, absent: NONE, parse: nothing };
}
function revListCount(opts) {
  const revs = logRevs("revListCount", opts);
  if (opts.rev === undefined && opts.range === undefined && refSetArgs("revListCount", "refSets", opts.refSets ?? {}).length === 0) {
    throw new TypeError("typed-git: revListCount: needs rev, range or refSets");
  }
  const argv = ["rev-list", "--count"];
  pushRevsAndPaths(argv, revs, opts.paths);
  return {
    argv,
    absent: NONE,
    parse(r, ranArgv) {
      const out = r.stdout.trim();
      const n = Number(out);
      if (!DIGITS.test(out) || !Number.isSafeInteger(n))
        throw new CommandFailed(ranArgv, r);
      return n;
    }
  };
}
function reflog(ref = "HEAD", opts = {}) {
  const argv = ["log", "-g", "-z", "--format=%H%x1f%gD%x1f%gs"];
  if (opts.maxCount !== undefined)
    argv.push(maxCountArg("reflog", opts.maxCount));
  argv.push(positional("reflog", "ref", ref), "--");
  return {
    argv,
    absent: NONE,
    parse(r) {
      const out = [];
      for (const record of r.stdout.split("\x00")) {
        if (record === "")
          continue;
        const [sha, selector, ...message] = record.split("\x1F");
        out.push({ sha, selector: selector ?? "", message: message.join("\x1F") });
      }
      return out;
    }
  };
}
function checkoutIndex(paths = [], opts = {}) {
  if (opts.all === true === paths.length > 0) {
    throw new TypeError("typed-git: checkoutIndex: give paths or all, not both or neither");
  }
  const argv = ["checkout-index"];
  if (opts.force)
    argv.push("-f");
  if (opts.prefix !== undefined)
    argv.push(`--prefix=${opts.prefix}`);
  if (opts.all)
    argv.push("-a");
  else
    argv.push("--", ...paths);
  return { argv, absent: NONE, parse: nothing };
}
function pull(remote, refspec, opts = {}) {
  if (refspec !== undefined && remote === undefined) {
    throw new TypeError("typed-git: pull: a refspec needs a remote");
  }
  const argv = ["pull", "--no-edit"];
  if (opts.ffOnly)
    argv.push("--ff-only");
  if (opts.noFf)
    argv.push("--no-ff");
  if (opts.rebase !== undefined)
    argv.push(opts.rebase ? "--rebase" : "--no-rebase");
  if (opts.autostash)
    argv.push("--autostash");
  if (opts.quiet)
    argv.push("--quiet");
  const r = optionalPositional("pull", "remote", remote);
  if (r !== undefined)
    argv.push(r);
  for (const spec of typeof refspec === "string" ? [refspec] : refspec ?? []) {
    argv.push(positional("pull", "refspec", spec));
  }
  return { argv, absent: NONE, parse: nothing };
}
function maintenanceRun(opts = {}) {
  const argv = ["maintenance", "run"];
  if (opts.auto)
    argv.push("--auto");
  if (opts.quiet)
    argv.push("--quiet");
  for (const task of opts.tasks ?? []) {
    argv.push(`--task=${positional("maintenanceRun", "tasks", task)}`);
  }
  return { argv, absent: NONE, parse: nothing };
}
function submoduleSync(opts = {}) {
  const argv = ["submodule", "sync"];
  if (opts.recursive)
    argv.push("--recursive");
  if (opts.quiet)
    argv.push("--quiet");
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return { argv, absent: NONE, parse: nothing };
}
function mergeBaseRevs(verb, revs, min) {
  if (revs.length < min) {
    throw new TypeError(`typed-git: ${verb}: needs at least ${min} revs (got ${revs.length})`);
  }
  return revs.map((rev) => positional(verb, "revs", rev));
}
function mergeBaseIndependent(revs) {
  return {
    argv: ["merge-base", "--independent", ...mergeBaseRevs("mergeBaseIndependent", revs, 1)],
    absent: NONE,
    parse: trimmedLines
  };
}
function mergeBaseOctopus(revs) {
  return {
    argv: ["merge-base", "--octopus", ...mergeBaseRevs("mergeBaseOctopus", revs, 2)],
    absent: [1],
    parse: (r) => r.exitCode === 0 ? trimmedLines(r)[0] ?? null : null
  };
}
function rmCached(paths, opts = {}) {
  if (paths.length === 0)
    throw new TypeError("typed-git: rmCached: paths must not be empty");
  const argv = ["rm", "--cached"];
  if (opts.recursive)
    argv.push("-r");
  if (opts.ignoreUnmatch)
    argv.push("--ignore-unmatch");
  if (opts.quiet)
    argv.push("-q");
  argv.push("--", ...paths);
  return { argv, absent: NONE, parse: nothing };
}
var REMOTE_V_LINE = /^([^\t]+)\t(?:(.*) \((fetch|push)\)(?: \[[^\]]*\])?)?$/;
function remotesWithUrls() {
  return {
    argv: ["remote", "-v"],
    absent: NONE,
    parse(r) {
      const byName = new Map;
      for (const line of splitLines(r.stdout)) {
        const m = REMOTE_V_LINE.exec(line.replace(/\r$/, ""));
        if (m === null)
          continue;
        const [, name, url, kind] = m;
        let entry = byName.get(name);
        if (entry === undefined) {
          entry = { name, fetchUrls: [], pushUrls: [] };
          byName.set(name, entry);
        }
        if (url === undefined || kind === undefined)
          continue;
        (kind === "fetch" ? entry.fetchUrls : entry.pushUrls).push(url);
      }
      return [...byName.values()];
    }
  };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/git-version.js
var VERSION_LINE = /^git version (\d+)\.(\d+)(?:\.(\d+))?\S*(?:\s.*)?$/;
function parseGitVersion(output) {
  const line = output.trim().split(/\r?\n/, 1)[0]?.trim() ?? "";
  const m = VERSION_LINE.exec(line);
  if (m === null)
    return null;
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: m[3] === undefined ? 0 : Number(m[3]),
    text: line.slice("git version ".length)
  };
}
function compareGitVersions(a, b) {
  return a.major - b.major || a.minor - b.minor || a.patch - b.patch;
}
function formatGitVersion(v) {
  return `${v.major}.${v.minor}.${v.patch}`;
}
function versionVerb() {
  return {
    argv: ["--version"],
    absent: [],
    env: { LC_ALL: "C" },
    parse(r, ranArgv) {
      const version = parseGitVersion(r.stdout);
      if (version === null) {
        const first = r.stdout.trim().split(/\r?\n/, 1)[0] ?? "";
        const said = first === "" ? "nothing" : JSON.stringify(first);
        throw new CommandFailed(ranArgv, {
          ...r,
          stderr: r.stderr.trim() === "" ? `git --version printed ${said}, not a version` : r.stderr
        });
      }
      return version;
    }
  };
}
var PROBE_TIMEOUT_MS = 15000;
function probeCwd() {
  return tmpdir2();
}
function probeOptions(env, verb, timeoutMs) {
  return { cwd: probeCwd(), env: { ...env, ...verb.env }, timeoutMs };
}
function effective(env, name) {
  const merged = { ...process.env, ...env };
  if (process.platform !== "win32")
    return merged[name];
  let value;
  for (const [key, v] of Object.entries(merged))
    if (key.toUpperCase() === name)
      value = v;
  return value;
}
function pathKey(env) {
  const path = effective(env, "PATH") ?? "\x00unset";
  return process.platform === "win32" ? `${path}\x00${effective(env, "PATHEXT") ?? ""}` : path;
}
var known = new WeakMap;
var inFlight = new WeakMap;
function knownFor(runner, key) {
  return known.get(runner)?.get(key);
}
function remember(runner, key, version) {
  let byPath = known.get(runner);
  if (byPath === undefined)
    known.set(runner, byPath = new Map);
  byPath.set(key, version);
  return version;
}
function probeGitVersion(runner, call) {
  const key = pathKey(call.env);
  const cached = knownFor(runner, key);
  if (cached !== undefined)
    return cached;
  const timeoutMs = Math.min(call.timeoutMs ?? PROBE_TIMEOUT_MS, PROBE_TIMEOUT_MS);
  return remember(runner, key, runGitVersion(runner, { ...call, timeoutMs }));
}
function runGitVersion(runner, call) {
  const verb = versionVerb();
  const result = runner.run(verb.argv, probeOptions(call.env, verb, call.timeoutMs ?? PROBE_TIMEOUT_MS));
  return gate(verb, result, call.report);
}
function pinnedGitVersion(value) {
  if (value === undefined)
    return;
  const text = value.trim();
  const version = parseGitVersion(text.startsWith("git version ") ? text : `git version ${text}`);
  if (version === null) {
    throw new RangeError(`gitVersion must be a git version such as '2.55.0'; got '${value}'`);
  }
  return version;
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/features.js
var GIT_FLOOR = Object.freeze({ major: 2, minor: 34, patch: 0 });
var release = (major, minor) => Object.freeze({ major, minor, patch: 0 });
var GIT_FEATURES = Object.freeze({
  "merge-tree --write-tree": { minimum: release(2, 38), usedBy: ["mergeTree"] },
  "merge-tree --merge-base": { minimum: release(2, 40), usedBy: ["mergeTree({ mergeBase })"] },
  "worktree list -z": {
    minimum: release(2, 36),
    usedBy: ["worktrees"],
    fallback: "newline-split `worktree list --porcelain`: a path with a newline breaks it, and a lock reason comes back C-quoted"
  }
});
function gitSupports(feature, have) {
  return compareGitVersions(have, GIT_FEATURES[feature].minimum) >= 0;
}
function formatMinimum(v) {
  return v.patch === 0 ? `${v.major}.${v.minor}` : formatGitVersion(v);
}
function unsupportedGitFailure(feature, needs, have, argv) {
  const want = formatMinimum(needs);
  return {
    kind: "unsupported-git",
    message: `${feature} needs git ${want} or later; found ${formatGitVersion(have)}.`,
    hint: `Upgrade git to ${want} or later from https://git-scm.com.`,
    detail: `git version ${have.text}`,
    argv,
    exitCode: null,
    unsupported: { feature, needs, have }
  };
}
function throwUnsupported(feature, needs, have, argv) {
  const failure = unsupportedGitFailure(feature, needs, have, argv);
  const thrown = new FailureError3(failure);
  thrown.message = describeGitFailure(failure);
  throw thrown;
}
function versionedVerb(verb, have, prefix = []) {
  const feature = verb.needs;
  if (feature === undefined)
    return verb;
  const argv = [...prefix, ...verb.argv];
  if (compareGitVersions(have, GIT_FLOOR) < 0)
    throwUnsupported("typed-git", GIT_FLOOR, have, argv);
  if (gitSupports(feature, have))
    return verb;
  const spec = GIT_FEATURES[feature];
  if (spec.fallback !== undefined && verb.fallback !== undefined) {
    return versionedVerb(verb.fallback, have, prefix);
  }
  return throwUnsupported(feature, spec.minimum, have, argv);
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/outcome.js
function triedSync2(client) {
  return tryMethods(client, thrownGitFailure);
}
function fallbackFor(table, name) {
  const kind = table[name];
  if (kind === undefined) {
    throw new TypeError(`git.soft.${name} has no absence value; call it through git.try (or the plain verb) instead`);
  }
  return kind === "empty" ? [] : kind === "null" ? null : false;
}
function softSync2(client, table) {
  return methodFacade(client, (call, name) => {
    try {
      return call();
    } catch (error) {
      if (thrownGitFailure(error) !== null)
        return fallbackFor(table, name);
      throw error;
    }
  });
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/remote-url.js
function scpParts(url) {
  if (url.includes("://"))
    return null;
  const m = /^(?:([^@/:\\]+)@)?([^@/:\\]+):(.+)$/.exec(url);
  if (m === null)
    return null;
  const [, user, host, path] = m;
  if (user === undefined && /^[A-Za-z]$/.test(host))
    return null;
  return { host, path };
}
function parseRemoteUrl(url) {
  const trimmed = url.trim();
  if (/^file:/i.test(trimmed))
    return null;
  const scp = scpParts(trimmed);
  const uri = /^[a-z][a-z0-9+.-]*:\/\/(?:[^@/]+@)?([^/:]+)(?::(\d+))?\/(.+)$/i.exec(trimmed);
  if (scp === null && uri === null)
    return null;
  const host = scp?.host ?? uri[1];
  const port = uri !== null && /^https?:/i.test(trimmed) && uri[2] !== undefined ? Number(uri[2]) : null;
  const rest = scp?.path ?? uri[3];
  const path = rest.replace(/^\/+|\/+$/g, "").replace(/\.git$/, "");
  const parts = path.split("/").filter((p) => p !== "");
  if (parts.length < 2)
    return null;
  return { host, port, owner: parts[parts.length - 2], repo: parts[parts.length - 1] };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/repository-vars.js
var REPOSITORY_VARS = Object.freeze([
  "GIT_DIR",
  "GIT_WORK_TREE",
  "GIT_COMMON_DIR",
  "GIT_INDEX_FILE",
  "GIT_OBJECT_DIRECTORY",
  "GIT_ALTERNATE_OBJECT_DIRECTORIES",
  "GIT_CEILING_DIRECTORIES"
]);
function unsetRepositoryVars() {
  return Object.fromEntries(REPOSITORY_VARS.map((name) => [name, undefined]));
}
function withoutRepositoryEnv(env) {
  return { ...env, ...unsetRepositoryVars() };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/soft.js
var SOFT_TABLE = {
  showAtRev: "null",
  revParse: "null",
  resolveRef: "null",
  hasHistory: "false",
  headRef: "null",
  topLevel: "null",
  gitCommonDir: "null",
  gitDir: "null",
  symbolicRef: "null",
  mainCheckout: "null",
  currentBranch: "null",
  statusPorcelain: "empty",
  statusEntries: "empty",
  isDirty: "false",
  hasStagedChanges: "false",
  branches: "empty",
  branchExists: "false",
  worktrees: "empty",
  mergeBase: "null",
  logSubject: "null",
  configGet: "null",
  configGetAll: "empty",
  configGetBool: "null",
  objectExists: "false",
  lsRemote: "empty",
  lsFiles: "empty",
  lsFilesTagged: "empty",
  submodules: "empty",
  refs: "empty",
  forEachRef: "empty",
  diffNameOnly: "empty",
  diffNameStatus: "empty",
  logLines: "empty",
  lsTree: "empty",
  diffTree: "empty",
  diffTreeNumstat: "empty",
  grep: "empty",
  isAncestor: "false",
  cherry: "empty",
  remotes: "empty",
  remoteGetUrl: "null",
  remoteGetUrls: "empty",
  remoteHead: "null",
  remoteOwnerRepo: "null",
  lsFilesUnmerged: "empty",
  checkIgnoreVerbose: "empty",
  checkAttr: "empty",
  gitPaths: "empty",
  commitPaths: "empty",
  shortSha: "null",
  logOneline: "empty",
  fileBytesAt: "null",
  revertOnly: "null",
  upstreamOfHead: "null",
  pushUpstream: "null",
  worktreeIsHealthy: "false",
  configUnsetAll: "false",
  configGetRegexp: "empty",
  reflog: "empty",
  mergeBaseIndependent: "empty",
  mergeBaseOctopus: "null",
  remotesWithUrls: "empty",
  worktreePrune: "empty"
};

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/sync.js
class Git {
  cwd;
  runner;
  bytesRunner;
  boundGitDir;
  workTree;
  env;
  config;
  timeoutMs;
  gitVersionOption;
  pinnedVersion;
  tried;
  softened;
  constructor(cwd, opts = {}) {
    this.cwd = cwd;
    this.gitVersionOption = opts.gitVersion;
    this.pinnedVersion = pinnedGitVersion(opts.gitVersion);
    this.runner = opts.runner ?? spawnRunner("git", { absolutePathOnly: true });
    this.bytesRunner = bytesRunnerFor(opts, () => spawnRunnerBytes("git", { absolutePathOnly: true }));
    this.boundGitDir = opts.gitDir;
    this.workTree = opts.workTree;
    this.env = opts.env;
    configPrefix(opts.config);
    this.config = opts.config;
    this.timeoutMs = opts.timeoutMs;
  }
  at(cwd) {
    return new Git(cwd, {
      ...this.sharedOptions(),
      gitDir: this.boundGitDir,
      workTree: this.workTree,
      env: this.env
    });
  }
  unboundAt(cwd) {
    return new Git(cwd, { ...this.sharedOptions(), env: withoutRepositoryEnv(this.env) });
  }
  sharedOptions() {
    return {
      runner: this.runner,
      bytesRunner: this.bytesRunner,
      config: this.config,
      timeoutMs: this.timeoutMs,
      gitVersion: this.gitVersionOption
    };
  }
  get try() {
    return this.tried ??= triedSync2(this);
  }
  get soft() {
    return this.softened ??= softSync2(this, SOFT_TABLE);
  }
  raw(argv, opts = {}) {
    return this.runner.run(this.argv(argv, opts), this.runOpts(opts));
  }
  rawChecked(argv, opts = {}) {
    const verb = { argv, absent: [], parse: (r) => r };
    if (opts.input !== undefined)
      verb.input = opts.input;
    return this.exec(verb, opts);
  }
  rawBytes(argv, opts = {}) {
    return this.bytes().run(this.argv(argv, opts), this.runOpts(opts));
  }
  rawBytesChecked(argv, opts = {}) {
    const ran = this.argv(argv, opts);
    return gateBytes(this.bytes().run(ran, this.runOpts(opts)), ran);
  }
  catFileBatch(names, opts = {}) {
    const all = new Map;
    for (const chunk of this.catFileBatchChunks(names, opts)) {
      for (const [name, entry] of chunk)
        all.set(name, entry);
    }
    return inOrder(names, all);
  }
  *catFileBatchChunks(names, opts = {}) {
    const { maxBytes, chunkBytes, ...call } = opts;
    const plan = planCatFileBatch(names, { maxBytes, chunkBytes });
    let step = plan.next();
    while (step.done !== true) {
      if (step.value.type === "chunk") {
        yield step.value.entries;
        step = plan.next();
      } else {
        const { argv, input, maxOutputBytes } = step.value;
        const run = { ...call, input, maxOutputBytes: call.maxOutputBytes ?? maxOutputBytes };
        step = plan.next(this.rawBytesChecked(argv, run).stdout);
      }
    }
  }
  bytes() {
    if (this.bytesRunner === undefined) {
      throw new UnsupportedRequest("rawBytes", "Git with a runner and no bytesRunner");
    }
    return this.bytesRunner;
  }
  argv(argv, opts = {}) {
    const prefix = this.prefix(opts);
    return prefix.length === 0 ? argv : [...prefix, ...argv];
  }
  prefix(opts) {
    return [
      ...repoPrefix(this.boundGitDir, this.workTree),
      ...configPrefix(this.config),
      ...configPrefix(opts.config)
    ];
  }
  runOpts(opts) {
    const run = { cwd: this.cwd };
    const timeoutMs = opts.timeoutMs ?? this.timeoutMs;
    if (timeoutMs !== undefined)
      run.timeoutMs = timeoutMs;
    if (opts.maxOutputBytes !== undefined)
      run.maxOutputBytes = opts.maxOutputBytes;
    const env = mergeEnv(this.env, opts.env);
    if (env !== undefined)
      run.env = env;
    if (opts.input !== undefined)
      run.input = opts.input;
    return run;
  }
  exec(gated, opts = {}) {
    const run = this.runOpts(opts);
    let verb = gated;
    if (gated.needs !== undefined) {
      const prefix = this.prefix(opts);
      const have = this.pinnedVersion ?? probeGitVersion(this.runner, {
        env: run.env,
        timeoutMs: run.timeoutMs,
        report: [...prefix, ...gated.argv]
      });
      verb = versionedVerb(gated, have, prefix);
    }
    if (verb.input !== undefined)
      run.input = verb.input;
    if (verb.env !== undefined)
      run.env = { ...run.env, ...verb.env };
    const argv = this.argv(verb.argv, opts);
    return gate(verb, this.runner.run(argv, run), argv);
  }
  version(opts = {}) {
    if (this.pinnedVersion !== undefined)
      return this.pinnedVersion;
    const run = this.runOpts(opts);
    return probeGitVersion(this.runner, {
      env: run.env,
      timeoutMs: run.timeoutMs,
      report: ["--version"]
    });
  }
  showAtRev(rev, relPath, opts = {}) {
    return this.exec(showAtRev(rev, relPath), opts);
  }
  showAtRevChecked(rev, relPath, opts = {}) {
    return this.exec(showAtRevChecked(rev, relPath), opts);
  }
  revParse(...args) {
    const [argv, opts] = splitTrailingOptions(args);
    return this.exec(revParse(...argv), opts);
  }
  resolveRef(ref, opts = {}) {
    return this.exec(resolveRef(ref), opts);
  }
  shortSha(rev, opts = {}) {
    return this.exec(shortSha(rev, opts), opts);
  }
  hasHistory(opts = {}) {
    return this.resolveRef("HEAD", opts) !== null;
  }
  headRef(opts = {}) {
    return this.exec(headRef(), opts);
  }
  topLevel(opts = {}) {
    return this.exec(topLevel(), opts);
  }
  gitCommonDir(opts = {}) {
    return this.exec(gitCommonDir(), opts);
  }
  gitDir(opts = {}) {
    return this.exec(gitDir(), opts);
  }
  gitPath(name, opts = {}) {
    return this.exec(gitPath(name), opts);
  }
  gitPaths(names, opts = {}) {
    return this.exec(gitPaths(names), opts);
  }
  objectFormat(opts = {}) {
    return this.exec(objectFormat(), opts);
  }
  symbolicRef(ref, opts = {}) {
    return this.exec(symbolicRef(ref), opts);
  }
  mainCheckout(opts = {}) {
    const common = this.gitCommonDir(opts);
    if (common === null)
      return null;
    if (basename(common) === ".git")
      return dirname(common);
    const configured = this.configGet("core.worktree", opts);
    if (configured !== null)
      return resolve2(common, configured);
    if (this.gitDir(opts) === common)
      return this.topLevel(opts);
    const main = this.worktrees(opts)[0];
    return main === undefined || main.bare ? null : main.path;
  }
  currentBranch(opts = {}) {
    return this.exec(currentBranch(), opts);
  }
  statusPorcelain(opts = {}) {
    return this.exec(statusPorcelain(opts), opts);
  }
  statusEntries(opts = {}) {
    return this.exec(statusEntries(opts), opts);
  }
  statusReport(opts = {}) {
    return this.exec(statusReport(opts), opts);
  }
  repoState(opts = {}) {
    const paths = this.gitPaths(REPO_STATE_MARKERS, opts);
    return repoStateFrom(paths.map((p) => existsSync(p)), this.symbolicRef("HEAD", opts) !== null);
  }
  hasStagedChanges(opts = {}) {
    return this.exec(hasStagedChanges(opts), opts);
  }
  isDirty(opts = {}) {
    return this.statusPorcelain(opts).length > 0;
  }
  branches(pattern, opts = {}) {
    return this.exec(branches(pattern), opts);
  }
  branchExists(name, opts = {}) {
    return this.branches(name, opts).includes(name);
  }
  worktrees(opts = {}) {
    return this.exec(worktrees(), opts);
  }
  mergeBase(a, b, opts = {}) {
    return this.exec(mergeBase(a, b), opts);
  }
  mergeBaseIndependent(revs, opts = {}) {
    return this.exec(mergeBaseIndependent(revs), opts);
  }
  mergeBaseOctopus(revs, opts = {}) {
    return this.exec(mergeBaseOctopus(revs), opts);
  }
  logSubject(ref, opts = {}) {
    return this.exec(logSubject(ref), opts);
  }
  configGet(key, opts = {}) {
    return this.exec(configGet(key, opts), opts);
  }
  configGetAll(key, opts = {}) {
    return this.exec(configGetAll(key, opts), opts);
  }
  configGetRegexp(pattern, opts = {}) {
    return this.exec(configGetRegexp(pattern, opts), opts);
  }
  configGetBool(key, opts = {}) {
    return this.exec(configGetBool(key, opts), opts);
  }
  objectExists(rev, opts = {}) {
    return this.exec(objectExists(rev), opts);
  }
  lsRemote(remote, pattern, opts = {}) {
    return this.exec(lsRemote(remote, pattern, opts), opts);
  }
  checkIgnore(relPaths, opts = {}) {
    if (relPaths.length === 0)
      return new Set;
    return this.exec(checkIgnore(relPaths), opts);
  }
  checkIgnoreVerbose(relPaths, opts = {}) {
    if (relPaths.length === 0)
      return [];
    return this.exec(checkIgnoreVerbose(relPaths), opts);
  }
  checkAttr(attrs, relPaths, opts = {}) {
    if (attrs.length === 0 || relPaths.length === 0)
      return [];
    return this.exec(checkAttr(attrs, relPaths), opts);
  }
  lsFiles(opts = {}) {
    return this.exec(lsFiles(opts), opts);
  }
  lsFilesTagged(opts = {}) {
    return this.exec(lsFilesTagged(), opts);
  }
  submodules(opts = {}) {
    return this.exec(submodules(), opts);
  }
  diffText(rev, opts = {}) {
    return this.exec(diffText(rev, opts), opts);
  }
  diffAddedFile(relPath, opts = {}) {
    return this.exec(diffAddedFile(relPath, opts), opts);
  }
  diffNoIndex(a, b, opts = {}) {
    return this.exec(diffNoIndex(a, b, opts), opts);
  }
  forEachRef(pattern, opts = {}) {
    return this.exec(forEachRef(pattern, opts), opts);
  }
  refs(pattern, opts = {}) {
    return parseRefRows(this.forEachRef(pattern, opts));
  }
  diffNameOnly(opts = {}) {
    return this.exec(diffNameOnly(opts), opts);
  }
  diffStat(opts = {}) {
    return this.exec(diffStat(opts), opts);
  }
  diffCheck(opts = {}) {
    return this.exec(diffCheck(opts), opts);
  }
  diffNameStatus(opts = {}) {
    return this.exec(diffNameStatus(opts), opts);
  }
  log(opts = {}) {
    return this.exec(log(opts), opts);
  }
  logOneline(opts = {}) {
    return this.exec(logOneline(opts), opts);
  }
  logLines(opts = {}) {
    return splitLines(this.log(opts));
  }
  lsTree(rev, opts = {}) {
    return this.exec(lsTree(rev, opts), opts);
  }
  diffTree(rev, opts = {}) {
    return this.exec(diffTree(rev, opts), opts);
  }
  diffTreeNumstat(rev, opts = {}) {
    return this.exec(diffTreeNumstat(rev, opts), opts);
  }
  commitPaths(rev, opts = {}) {
    return this.exec(commitPaths(rev), opts);
  }
  grep(pattern, opts = {}) {
    return this.exec(grep(pattern, opts), opts);
  }
  isAncestor(a, b, opts = {}) {
    return this.exec(isAncestor(a, b), opts);
  }
  aheadBehind(base, tip, opts = {}) {
    return this.exec(aheadBehind(base, tip), opts);
  }
  revListCount(opts = {}) {
    return this.exec(revListCount(opts), opts);
  }
  reflog(ref, opts = {}) {
    return this.exec(reflog(ref, opts), opts);
  }
  cherry(upstream, head, opts = {}) {
    return this.exec(cherry(upstream, head), opts);
  }
  commitTree(tree, commitOpts, opts = {}) {
    return this.exec(commitTree(tree, commitOpts), opts);
  }
  hashObject(content, opts = {}) {
    return this.exec(hashObject(content, opts), opts);
  }
  hashObjectFile(path, opts = {}) {
    return this.exec(hashObjectFile(path, opts), opts);
  }
  mktree(entries, opts = {}) {
    return this.exec(mktree(entries), opts);
  }
  readTree(rev, opts = {}) {
    this.exec(readTree(rev), opts);
  }
  writeTree(opts = {}) {
    return this.exec(writeTree(), opts);
  }
  remotes(opts = {}) {
    return this.exec(remotes(), opts);
  }
  remotesWithUrls(opts = {}) {
    return this.exec(remotesWithUrls(), opts);
  }
  remoteGetUrl(name, opts = {}) {
    return this.exec(remoteGetUrl(name, opts), opts);
  }
  remoteGetUrls(name, opts = {}) {
    return this.exec(remoteGetUrls(name, opts), opts);
  }
  remoteHead(remote, opts = {}) {
    return this.exec(remoteHead(remote), opts);
  }
  remoteOwnerRepo(remote = "origin", opts = {}) {
    const url = this.remoteGetUrl(remote, opts);
    return url === null ? null : parseRemoteUrl(url);
  }
  fetch(remote, refspec, opts = {}) {
    this.exec(fetch(remote, refspec, opts), opts);
  }
  fetchMany(remotes, opts = {}) {
    this.exec(fetchMany(remotes, opts), opts);
  }
  pull(remote, refspec, opts = {}) {
    this.exec(pull(remote, refspec, opts), opts);
  }
  add(paths, opts = {}) {
    this.exec(add(paths, opts), opts);
  }
  rmCached(paths, opts = {}) {
    this.exec(rmCached(paths, opts), opts);
  }
  commit(opts) {
    this.exec(commit(opts), opts);
  }
  configSet(key, value, opts = {}) {
    this.exec(configSet(key, value, opts), opts);
  }
  configAdd(key, value, opts = {}) {
    this.exec(configAdd(key, value, opts), opts);
  }
  configUnsetAll(key, opts = {}) {
    return this.exec(configUnsetAll(key, opts), opts);
  }
  init(path, opts = {}) {
    this.exec(init(path, opts), opts);
  }
  clone(url, dest, opts = {}) {
    this.exec(clone(url, dest, opts), opts);
  }
  push(remote, refspec, opts = {}) {
    return this.exec(push(remote, refspec, opts), opts);
  }
  clean(opts = {}) {
    this.exec(clean(opts), opts);
  }
  resetHard(rev, opts = {}) {
    this.exec(resetHard(rev), opts);
  }
  resetMerge(rev, opts = {}) {
    this.exec(resetMerge(rev), opts);
  }
  deleteBranch(name, opts = {}) {
    this.exec(deleteBranch(name, opts), opts);
  }
  configRemoveSection(name, opts = {}) {
    return this.exec(configRemoveSection(name), opts);
  }
  deleteRef(ref, opts) {
    this.exec(deleteRef(ref, opts), opts);
  }
  updateRef(ref, sha, opts) {
    this.exec(updateRef(ref, sha, opts), opts);
  }
  worktreeAdd(path, opts = {}) {
    this.exec(worktreeAdd(path, opts), opts);
  }
  worktreeRemove(path, opts = {}) {
    this.exec(worktreeRemove(path, opts), opts);
  }
  worktreeMove(from, to, opts = {}) {
    this.exec(worktreeMove(from, to, opts), opts);
  }
  worktreeUnlock(path, opts = {}) {
    this.exec(worktreeUnlock(path), opts);
  }
  worktreeLock(path, opts = {}) {
    this.exec(worktreeLock(path, opts), opts);
  }
  worktreePrune(opts = {}) {
    return this.exec(worktreePrune(opts), opts);
  }
  submoduleUpdate(opts = {}) {
    this.exec(submoduleUpdate(), opts);
  }
  submoduleSync(opts = {}) {
    this.exec(submoduleSync(opts), opts);
  }
  remoteAdd(name, url, opts = {}) {
    this.exec(remoteAdd(name, url), opts);
  }
  remoteSetHead(remote, opts) {
    this.exec(remoteSetHead(remote, opts), opts);
  }
  remoteSetBranches(remote, branches, opts = {}) {
    this.exec(remoteSetBranches(remote, branches, opts), opts);
  }
  gc(opts = {}) {
    this.exec(gc(opts), opts);
  }
  maintenanceRun(opts = {}) {
    this.exec(maintenanceRun(opts), opts);
  }
  merge(ref, opts = {}) {
    return this.exec(merge(ref, opts), opts);
  }
  mergeAbort(opts = {}) {
    this.exec(mergeAbort(), opts);
  }
  rebase(onto, opts = {}) {
    return this.exec(rebase(onto, opts), opts);
  }
  rebaseAbort(opts = {}) {
    this.exec(rebaseAbort(), opts);
  }
  rebaseContinue(opts = {}) {
    return this.exec(rebaseContinue(), opts);
  }
  mergeTree(ours, theirs, opts = {}) {
    return this.exec(mergeTree(ours, theirs, opts), opts);
  }
  lsFilesUnmerged(opts = {}) {
    return this.exec(lsFilesUnmerged(), opts);
  }
  checkoutSide(side, paths, opts = {}) {
    if (paths.length === 0)
      return;
    this.exec(checkoutSide(side, paths), opts);
  }
  checkout(ref, opts = {}) {
    this.exec(checkout(ref, opts), opts);
  }
  revert(rev, opts = {}) {
    this.exec(revert(rev, opts), opts);
  }
  revertAbort(opts = {}) {
    this.exec(revertAbort(), opts);
  }
  revertQuit(opts = {}) {
    this.exec(revertQuit(), opts);
  }
  restore(paths, opts = {}) {
    this.exec(restore(paths, opts), opts);
  }
  checkoutIndex(paths, opts = {}) {
    this.exec(checkoutIndex(paths, opts), opts);
  }
  fileBytesAt(rev, path, opts = {}) {
    const ran = this.argv(fileBytesAtArgv(rev, path), opts);
    return fileBytesAtResult(this.bytes().run(ran, this.runOpts(opts)), ran);
  }
  commitOnly(paths, message, opts = {}) {
    const { author, ...call } = opts;
    this.commit(literalPathspecs({ ...call, message, paths, author }));
    return this.headSha("typed-git: commitOnly: HEAD names no commit", call);
  }
  headSha(none, call) {
    return this.resolveRef("HEAD", call) ?? stateFailure(this.argv(resolveRef("HEAD").argv, call), none);
  }
  revertOnly(rev, message, opts = {}) {
    const { author, ...call } = opts;
    if (this.commitPaths(rev, call).length === 0)
      return null;
    const marker = underWayMarker(this.gitPaths(REVERT_ONLY_MARKERS, call).map(existsSync));
    if (marker !== undefined) {
      refuseUnderWay(this.argv(gitPaths(REVERT_ONLY_MARKERS).argv, call), marker);
    }
    const index = { ...call, ...REVERT_ONLY_INDEX };
    if (this.hasStagedChanges(index)) {
      refuseStaged(this.argv(hasStagedChanges(REVERT_ONLY_INDEX).argv, call));
    }
    try {
      this.revert(rev, { ...call, noCommit: true });
    } catch (error) {
      if (revertLeftChanges(error))
        this.rollBackRevert(error, call);
      throw error;
    }
    if (!this.hasStagedChanges(index)) {
      this.revertQuit(call);
      return null;
    }
    try {
      this.commit({ ...call, message, author, allowEmpty: true });
    } catch (error) {
      this.rollBackRevert(error, call);
      throw error;
    }
    return this.headSha("typed-git: revertOnly: HEAD names no commit", call);
  }
  rollBackRevert(original, call) {
    const reset = this.try.resetMerge("HEAD", call);
    if (!reset.ok)
      rollbackFailed(original, reset.error);
    this.try.revertQuit(call);
  }
  upstreamOfHead(opts = {}) {
    const branch = this.currentBranch(opts);
    if (branch === null)
      return null;
    const remote = this.configGet(`branch.${branch}.remote`, opts);
    const merge = this.configGet(`branch.${branch}.merge`, opts);
    return remote === null || merge === null ? null : { remote, merge };
  }
  pushUpstream(opts = {}) {
    const upstream = this.upstreamOfHead(opts);
    if (upstream === null)
      return null;
    const env = { ...opts.env, GIT_TERMINAL_PROMPT: "0" };
    return this.push(upstream.remote, `HEAD:${upstream.merge}`, { ...opts, env });
  }
  cloneAtRef(url, dest, ref, opts = {}) {
    const free = this.unboundAt(this.cwd);
    if (ref !== undefined) {
      positional("cloneAtRef", "ref", ref);
      try {
        free.clone(url, dest, { ...opts, quiet: true, depth: 1, branch: ref });
        return;
      } catch (error) {
        if (!refused(error))
          throw error;
      }
    }
    free.clone(url, dest, { ...opts, quiet: true });
    if (ref !== undefined)
      this.unboundAt(resolve2(this.cwd, dest)).checkout(ref, opts);
  }
  refreshToRef(ref = "HEAD", opts = {}) {
    try {
      this.fetch("origin", ref, { ...opts, quiet: true, depth: 1 });
    } catch (error) {
      if (!refused(error))
        throw error;
      this.fetch("origin", ref, { ...opts, quiet: true });
    }
    this.checkout("FETCH_HEAD", { ...opts, force: true });
  }
  cachedCheckout(url, dest, ref, opts = {}) {
    const dir = resolve2(this.cwd, dest);
    const existing = existsSync(join2(dir, ".git"));
    const at = this.unboundAt(dir);
    if (existing)
      at.refreshToRef(ref, opts);
    else
      this.cloneAtRef(url, dir, ref, opts);
    const sha = at.headSha(`typed-git: cachedCheckout: ${dir} has no HEAD commit`, opts);
    return { sha, cloned: !existing };
  }
  worktreeCreate(base, branch, id, opts = {}) {
    const dir = resolve2(this.cwd, base);
    const path = join2(dir, worktreeId(id));
    if (existsSync(path))
      return path;
    mkdirSync(dir, { recursive: true });
    if (this.branchExists(branch, opts))
      this.worktreeAdd(path, { ...opts, startPoint: branch });
    else
      this.worktreeAdd(path, { ...opts, branch });
    return path;
  }
  worktreeIsHealthy(path, opts = {}) {
    const dir = resolve2(this.cwd, path);
    if (!existsSync(dir))
      return false;
    const at = this.unboundAt(dir);
    const top = at.topLevel(opts);
    if (top === null || realpathSync.native(top) !== realpathSync.native(dir))
      return false;
    return at.soft.hasHistory(opts);
  }
  worktreeDiscard(path, opts = {}) {
    if (!existsSync(resolve2(this.cwd, path)))
      return;
    this.worktreeRemove(path, { ...opts, force: true });
  }
}
// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-git/dist/git-url.js
var import_hosted_git_info = __toESM(require_lib(), 1);
function parseGitUrl(ref) {
  const info = import_hosted_git_info.default.fromUrl(ref);
  if (info === undefined)
    return null;
  return {
    type: info.type,
    domain: info.domain,
    user: info.user,
    project: info.project,
    committish: info.committish === "" ? null : info.committish
  };
}
function parseRemoteRepo(url) {
  const info = parseGitUrl(url);
  if (info !== null && info.user && info.project) {
    return { host: canonicalHost(info.domain), owner: info.user, repo: info.project };
  }
  const remote = parseRemoteUrl(url);
  if (remote === null)
    return null;
  return { host: canonicalHost(remote.host), owner: remote.owner, repo: remote.repo };
}
var GITHUB_ALIASES = new Set(["ssh.github.com", "www.github.com"]);
function canonicalHost(host) {
  const lower = host.toLowerCase();
  return GITHUB_ALIASES.has(lower) ? "github.com" : lower;
}
// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/repo.js
function parseOwnerRepo(remoteUrl) {
  const remote = parseRemoteRepo(remoteUrl);
  return remote === null ? null : { owner: remote.owner, repo: remote.repo };
}
function ownerRepoSlug(r) {
  return `${r.owner}/${r.repo}`;
}
function parsePrUrl(url) {
  const m = /^(?:(https?:)\/\/)?([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\d+)?)\/([^/\s]+)\/([^/\s]+)\/pull\/(\d+)(?:[/?#].*)?$/i.exec(url.trim());
  if (m === null)
    return null;
  const host = m[2].toLowerCase();
  if (m[1] === undefined && !host.includes("."))
    return null;
  const number = Number(m[5]);
  if (!Number.isSafeInteger(number) || number <= 0)
    return null;
  return {
    hostname: host === "www.github.com" ? "github.com" : host,
    owner: m[3],
    repo: m[4].replace(/\.git$/, ""),
    number
  };
}
function parsePrRef(input) {
  const text = input.trim();
  const digits = /^(#?)(\d+)$/.exec(text);
  if (digits !== null) {
    const number = Number(digits[2]);
    if (Number.isSafeInteger(number) && number > 0) {
      return { kind: "number", number, repo: null, orBranch: digits[1] === "" ? text : null };
    }
  }
  const qualified = /^([^/\s#]+)\/([^/\s#]+)#(\d+)$/.exec(text);
  if (qualified !== null) {
    const number = Number(qualified[3]);
    if (!Number.isSafeInteger(number) || number <= 0)
      return null;
    if (!isRepoSlug(`${qualified[1]}/${qualified[2]}`))
      return null;
    return {
      kind: "number",
      number,
      repo: { owner: qualified[1], repo: qualified[2] },
      orBranch: null
    };
  }
  const url = parsePrUrl(text);
  if (url !== null)
    return { kind: "url", url: text, ...url };
  return isBranchName(text) ? { kind: "branch", name: text } : null;
}
function isRepoSlug(text) {
  return /^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.][A-Za-z0-9_.-]*$/.test(text);
}
function isBranchName(name) {
  if (name === "" || name === "@" || name.startsWith("-") || name.startsWith("/"))
    return false;
  if (name.endsWith("/") || name.endsWith("."))
    return false;
  if (/[\x00-\x20\x7f~^:?*[\\]/.test(name))
    return false;
  if (name.includes("..") || name.includes("@{") || name.includes("//"))
    return false;
  return name.split("/").every((part) => !part.startsWith(".") && !part.endsWith(".lock"));
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/verbs.js
function noSuch(thing) {
  return (r) => isAbsent(thing, `${r.stderr}
${r.stdout}`);
}
function isSteps(call) {
  return typeof call.steps === "function";
}
var HOSTNAME = /^[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?(?::\d+)?$/;
function hostOf(target) {
  return target?.hostname === "" ? undefined : target?.hostname;
}
function checkTarget(target) {
  if (target?.repo !== undefined && !isRepoSlug(target.repo)) {
    throw new RangeError(`repo must be owner/name, got ${JSON.stringify(target.repo)}`);
  }
  const hostname = hostOf(target);
  if (hostname !== undefined && !HOSTNAME.test(hostname)) {
    throw new RangeError(`hostname must be a bare host, got ${JSON.stringify(hostname)}`);
  }
}
function requireRepo(client, opts) {
  if (typeof opts !== "object" || opts === null || opts.repo === undefined) {
    throw new TypeError(`new ${client}(options) needs options.repo; pass a directory, as new ${client}(cwd, options), for a clone`);
  }
}
function qualifiedRepo(target, repo) {
  checkTarget(target);
  if (repo !== undefined)
    checkTarget({ repo });
  const slug = repo ?? target?.repo;
  if (slug === undefined)
    return;
  const hostname = hostOf(target);
  return hostname === undefined ? slug : `${hostname}/${slug}`;
}
function repoArgs(target, repo) {
  const qualified = qualifiedRepo(target, repo);
  return qualified === undefined ? [] : ["--repo", qualified];
}
function hostArgs(target) {
  checkTarget(target);
  const hostname = hostOf(target);
  return hostname === undefined ? [] : ["--hostname", hostname];
}
function hostEnv(target) {
  checkTarget(target);
  const hostname = hostOf(target);
  return hostname === undefined ? undefined : { GH_HOST: hostname };
}
var NO_COLOUR_ENV = {
  NO_COLOR: "1",
  CLICOLOR_FORCE: undefined,
  GH_FORCE_TTY: undefined
};
var GH_PLACEHOLDER = /\{(?:owner|repo|branch)\}|:(?:owner|repo|branch)(?![A-Za-z0-9_])/;
function fillRepo(endpoint, target) {
  checkTarget(target);
  if (target?.repo === undefined)
    return endpoint;
  const [owner, name] = target.repo.split("/");
  const filled = endpoint.replaceAll("{owner}", owner).replaceAll("{repo}", name);
  const left = GH_PLACEHOLDER.exec(filled)?.[0];
  if (left !== undefined) {
    throw new RangeError(`api endpoint: gh would fill ${left} from the clone, not from ${target.repo}; write its value into the endpoint`);
  }
  return filled;
}
var PR_REF_FIELDS = ["number", "state", "headRefName", "url"];
var PR_LIST_FIELDS = [
  "number",
  "state",
  "title",
  "url",
  "isDraft",
  "baseRefName",
  "headRefName",
  "headRefOid",
  "baseRefOid",
  "isCrossRepository",
  "mergeable",
  "mergeStateStatus",
  "reviewDecision",
  "author",
  "labels",
  "mergedAt",
  "createdAt",
  "updatedAt"
];
var PR_VIEW_FIELDS = [
  ...PR_LIST_FIELDS,
  "body",
  "comments",
  "reviews",
  "statusCheckRollup"
];
function checkLimit(limit) {
  if (!Number.isSafeInteger(limit) || limit <= 0) {
    throw new RangeError(`limit must be a positive integer, got ${limit}`);
  }
}
var SEARCH_RESULT_CAP = 1000;
function limited(rows, limit, cap) {
  if (rows === null)
    return null;
  const truncated = rows.length > limit || cap !== undefined && rows.length >= cap;
  return { rows: rows.slice(0, limit), truncated };
}
function nothing2() {}
var ISSUE_FIELDS = "number,title,body,labels,state";
function parseIssueRow(data) {
  if (data === null || typeof data !== "object")
    return null;
  const rec = data;
  const number = rec["number"];
  if (typeof number !== "number")
    return null;
  return {
    number,
    title: typeof rec["title"] === "string" ? rec["title"] : "",
    body: typeof rec["body"] === "string" ? rec["body"] : "",
    labels: parseLabels(rec["labels"]),
    state: typeof rec["state"] === "string" ? rec["state"] : ""
  };
}
function oneIssueOrNull(r) {
  if (r.exitCode !== 0)
    return null;
  let data;
  try {
    data = JSON.parse(r.stdout);
  } catch {
    return null;
  }
  return parseIssueRow(data);
}
function manyIssuesOrNull(r) {
  return rowsOrNull(r, parseIssueRow);
}
function withFields(fields, required) {
  return [...new Set([...required.filter((f) => !fields.includes(f)), ...fields])];
}
function notAFlag(what, value) {
  const message = (v) => `${what} must not start with "-", got ${JSON.stringify(v)}`;
  notAnOption(value, (v) => new RangeError(message(v)));
}
function prBody(number, target) {
  return {
    argv: ["pr", "view", String(number), ...repoArgs(target), "--json", "body", "-q", ".body"],
    checked: false,
    readOnly: true,
    parse: (r) => r.exitCode === 0 ? r.stdout.replace(/[\r\n]+$/, "") : null
  };
}
function api(endpoint, opts = {}, target) {
  notAFlag("api endpoint", endpoint);
  const conditional = opts.etag !== undefined && opts.etag !== null && opts.etag !== "";
  const withHeaders = conditional || opts.includeHeaders === true;
  const paginate = opts.paginate === true;
  if (paginate && withHeaders) {
    throw new RangeError("api: paginate cannot be combined with etag or includeHeaders");
  }
  const argv = ["api"];
  if (withHeaders)
    argv.push("-i");
  if (conditional)
    argv.push("-H", `If-None-Match: ${opts.etag}`);
  if (paginate)
    argv.push("--paginate");
  argv.push(fillRepo(endpoint, target));
  return {
    argv,
    env: hostEnv(target),
    checked: false,
    readOnly: true,
    probe: true,
    parse: (r) => paginate ? parseApiPages(r) : parseApi(r, withHeaders)
  };
}
function pagesPrinted(r) {
  return r.outputIncomplete === true ? null : parseJsonPages(r.stdout);
}
function parseApiPages(r) {
  const response = parseApi({ ...r, stdout: "" }, false);
  if (r.stdout.trim() === "")
    return response;
  const pages = pagesPrinted(r);
  if (pages === null)
    return { ...response, malformed: true };
  return { ...response, body: pages.every(Array.isArray) ? pages.flat() : pages };
}
function graphqlResponses(r, paginate) {
  if (paginate)
    return pagesPrinted(r);
  try {
    return [JSON.parse(r.stdout)];
  } catch {
    return null;
  }
}
function fromTarget(part) {
  if (part !== "owner" && part !== "repo") {
    throw new RangeError(`fromTarget: expected 'owner' or 'repo', got ${JSON.stringify(part)}`);
  }
  return Object.freeze({ fromTarget: part });
}
function readGraphqlError(entry) {
  if (typeof entry === "string")
    return { message: entry, type: null, path: [] };
  if (entry === null || typeof entry !== "object")
    return { message: "", type: null, path: [] };
  const rec = entry;
  const path = rec["path"];
  const wellFormed = Array.isArray(path) && path.every((p) => typeof p === "string" || typeof p === "number");
  return {
    message: typeof rec["message"] === "string" ? rec["message"] : "",
    type: typeof rec["type"] === "string" ? rec["type"] : null,
    path: wellFormed ? path : []
  };
}
function readGraphqlErrors(errors) {
  if (errors === undefined || errors === null)
    return [];
  return Array.isArray(errors) ? errors.map(readGraphqlError) : [readGraphqlError(errors)];
}
function mentionsNextPage(value) {
  if (Array.isArray(value))
    return value.some(mentionsNextPage);
  if (value === null || typeof value !== "object")
    return false;
  const rec = value;
  if (rec["hasNextPage"] === true)
    return true;
  return Object.values(rec).some(mentionsNextPage);
}
function readPartialPages(r, paginate) {
  const pages = graphqlResponses(r, paginate);
  if (pages === null)
    return null;
  const out = [];
  for (const page of pages) {
    if (page === null || typeof page !== "object")
      return null;
    const rec = page;
    if (rec["data"] === null || typeof rec["data"] !== "object")
      return null;
    out.push({ data: rec["data"], errors: readGraphqlErrors(rec["errors"]) });
  }
  if (r.exitCode !== 0) {
    const last = out.at(-1);
    if (last === undefined || last.errors.length === 0)
      return null;
    if (paginate && mentionsNextPage(last.data))
      return null;
  }
  return out;
}
function writesOrStreams(document) {
  const code = document.replace(/"""[\s\S]*?"""|"(?:[^"\\\n]|\\.)*"|#[^\n]*/g, " ");
  let depth = 0;
  for (const token of code.matchAll(/[{}()]|[_A-Za-z][_0-9A-Za-z]*/g)) {
    const t = token[0];
    if (t === "{" || t === "(")
      depth += 1;
    else if (t === "}" || t === ")")
      depth = Math.max(0, depth - 1);
    else if (depth === 0 && (t === "mutation" || t === "subscription"))
      return true;
  }
  return false;
}
function graphql(query, variables = {}, opts = {}, target) {
  checkTarget(target);
  if (writesOrStreams(query)) {
    throw new RangeError("graphql: only queries are allowed; send a mutation through raw");
  }
  const paginate = opts.paginate === true;
  if (paginate && !query.includes("$endCursor")) {
    throw new RangeError("graphql: paginate needs a query that takes $endCursor");
  }
  const argv = ["api", "graphql"];
  if (paginate)
    argv.push("--paginate");
  const [owner, name] = target?.repo?.split("/") ?? [];
  for (const [key, value] of Object.entries(variables)) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) || key === "query" || key === "operationName") {
      throw new RangeError(`graphql: bad variable name ${JSON.stringify(key)}`);
    }
    if (typeof value === "object" && value !== null) {
      const part = value.fromTarget;
      if (part !== "owner" && part !== "repo") {
        throw new RangeError(`graphql: variable ${key} is not a fromTarget marker`);
      }
      const filled = part === "owner" ? owner : name;
      if (filled !== undefined)
        argv.push("-f", `${key}=${filled}`);
      else
        argv.push("-F", `${key}={${part}}`);
    } else if (typeof value === "string") {
      argv.push("-f", `${key}=${value}`);
    } else {
      argv.push("-F", `${key}=${value === null ? "null" : String(value)}`);
    }
  }
  argv.push("-f", `query=${query}`);
  if (opts.partial === true) {
    const read = new WeakMap;
    const pagesOf = (r) => {
      if (!read.has(r))
        read.set(r, readPartialPages(r, paginate));
      return read.get(r) ?? null;
    };
    return {
      argv,
      env: hostEnv(target),
      checked: false,
      readOnly: true,
      absent: (r) => pagesOf(r) !== null,
      parse: pagesOf
    };
  }
  return {
    argv,
    env: hostEnv(target),
    checked: false,
    readOnly: true,
    parse(r) {
      if (r.exitCode !== 0)
        return null;
      const pages = graphqlResponses(r, paginate);
      if (pages === null)
        return null;
      const out = [];
      for (const page of pages) {
        if (page === null || typeof page !== "object")
          return null;
        const rec = page;
        if (Array.isArray(rec["errors"]) && rec["errors"].length > 0)
          return null;
        if (rec["data"] === null || typeof rec["data"] !== "object")
          return null;
        out.push(rec["data"]);
      }
      return out;
    }
  };
}
function takeHeaderBlock(text) {
  const crlf = text.indexOf(`\r
\r
`);
  const lf = text.indexOf(`

`);
  const useCrlf = crlf >= 0 && (lf < 0 || crlf < lf);
  const sepIdx = useCrlf ? crlf : lf;
  if (sepIdx < 0)
    return { block: text, rest: "" };
  return { block: text.slice(0, sepIdx), rest: text.slice(sepIdx + (useCrlf ? 4 : 2)) };
}
var STATUS_LINE = /^HTTP\/[\d.]+\s+\d{3}/i;
function parseApi(r, withHeaders) {
  let status = r.exitCode === 0 ? 200 : 0;
  let etag = null;
  let bodyText = r.stdout;
  if (withHeaders) {
    let { block: headerBlock, rest } = takeHeaderBlock(r.stdout);
    while (STATUS_LINE.test(rest))
      ({ block: headerBlock, rest } = takeHeaderBlock(rest));
    bodyText = rest.replace(/^[\r\n]+/, "");
    const statusMatch = headerBlock.match(/HTTP\/[\d.]+\s+(\d{3})/i);
    if (statusMatch)
      status = Number(statusMatch[1]);
    const etagMatch = headerBlock.match(/^etag:\s*(.+)$/im);
    if (etagMatch)
      etag = etagMatch[1].trim();
  }
  let body = null;
  let malformed = false;
  if (bodyText.trim() !== "") {
    try {
      body = JSON.parse(bodyText);
    } catch {
      malformed = true;
    }
  }
  const ok = r.exitCode === 0 && status >= 200 && status < 400;
  const rawMessage = body !== null && typeof body === "object" && !Array.isArray(body) ? body["message"] : undefined;
  return {
    ok,
    status,
    etag,
    body,
    message: typeof rawMessage === "string" ? rawMessage : null,
    malformed,
    stderr: r.stderr.trim(),
    ...r.error === undefined ? {} : { error: r.error }
  };
}
function installed() {
  return {
    argv: ["--version"],
    checked: false,
    readOnly: true,
    probe: true,
    parse: (r) => r.exitCode === 0
  };
}
function authStatus(target) {
  return {
    argv: ["auth", "status", ...hostArgs(target)],
    checked: false,
    readOnly: true,
    probe: true,
    parse: (r) => ({ ok: r.exitCode === 0, detail: stderrOrError(r) || r.stdout.trim() })
  };
}
function issueList(opts = {}, target) {
  const limit = opts.limit ?? 200;
  checkLimit(limit);
  const argv = ["issue", "list", ...repoArgs(target)];
  if (opts.label !== undefined)
    argv.push("--label", opts.label);
  argv.push("--json", ISSUE_FIELDS, "--limit", String(limit + 1));
  const cap = opts.label === undefined ? undefined : SEARCH_RESULT_CAP;
  return {
    argv,
    checked: false,
    readOnly: true,
    parse: (r) => limited(manyIssuesOrNull(r), limit, cap)
  };
}
function issueView(number, target) {
  return {
    argv: ["issue", "view", String(number), ...repoArgs(target), "--json", ISSUE_FIELDS],
    checked: false,
    readOnly: true,
    absent: noSuch("issue"),
    parse: oneIssueOrNull
  };
}
var REPO_FIELDS = [
  "nameWithOwner",
  "description",
  "defaultBranchRef",
  "visibility",
  "isArchived",
  "url"
];
var SEARCH_PR_FIELDS = [
  "number",
  "title",
  "state",
  "url",
  "isDraft",
  "repository",
  "author",
  "labels",
  "createdAt",
  "updatedAt",
  "closedAt"
];
function rowsOrNull(r, parse) {
  if (r.exitCode !== 0)
    return null;
  let data;
  try {
    data = JSON.parse(r.stdout || "[]");
  } catch {
    return null;
  }
  if (!Array.isArray(data))
    return null;
  return data.map(parse).filter((row) => row !== null);
}
function editPr(number, opts, target) {
  const argv = ["pr", "edit", String(number), ...repoArgs(target)];
  if (opts.title !== undefined)
    argv.push("--title", opts.title);
  if (opts.body !== undefined)
    argv.push("--body", opts.body);
  return { argv, checked: true, readOnly: false, parse: nothing2 };
}
function editPrBody(number, body, target) {
  return editPr(number, { body }, target);
}
function issueCommentEdit(commentId, body, target) {
  if (!/^[0-9]+$/.test(commentId)) {
    throw new RangeError(`issueCommentEdit: commentId must be a numeric REST id, got ${JSON.stringify(commentId)}`);
  }
  return {
    argv: [
      "api",
      "-X",
      "PATCH",
      fillRepo(`repos/{owner}/{repo}/issues/comments/${commentId}`, target),
      "-f",
      `body=${body}`
    ],
    env: hostEnv(target),
    checked: true,
    readOnly: false,
    parse: nothing2
  };
}
var REVIEW_THREADS_QUERY = "query($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){pullRequest(number:$number){reviewThreads(first:100){pageInfo{hasNextPage} nodes{isResolved isOutdated comments(last:1){nodes{author{login}}}}}}}}";
function prReviewThreads(number, target) {
  checkTarget(target);
  const [owner, name] = target?.repo?.split("/") ?? [];
  const repo = owner === undefined || name === undefined ? ["-F", "owner={owner}", "-F", "name={repo}"] : ["-f", `owner=${owner}`, "-f", `name=${name}`];
  return {
    argv: [
      "api",
      "graphql",
      ...repo,
      "-F",
      `number=${number}`,
      "-f",
      `query=${REVIEW_THREADS_QUERY}`
    ],
    env: hostEnv(target),
    checked: false,
    readOnly: true,
    parse(r) {
      if (r.exitCode !== 0)
        return null;
      let data;
      try {
        data = JSON.parse(r.stdout);
      } catch {
        return null;
      }
      const threads = data?.data?.repository?.pullRequest?.reviewThreads;
      if (threads === undefined || !Array.isArray(threads.nodes))
        return null;
      if (threads.pageInfo?.hasNextPage === true)
        return null;
      return threads.nodes.map((n) => {
        const login = n.comments?.nodes?.[0]?.author?.login;
        return {
          isResolved: n.isResolved === true,
          isOutdated: n.isOutdated === true,
          lastCommentAuthor: typeof login === "string" ? login : null
        };
      });
    }
  };
}
var PR_ACTIVITY_ITEM_TYPES = [
  "ISSUE_COMMENT",
  "PULL_REQUEST_REVIEW",
  "PULL_REQUEST_COMMIT",
  "CLOSED_EVENT",
  "REOPENED_EVENT",
  "MERGED_EVENT",
  "READY_FOR_REVIEW_EVENT",
  "CONVERT_TO_DRAFT_EVENT",
  "HEAD_REF_FORCE_PUSHED_EVENT",
  "BASE_REF_CHANGED_EVENT"
];
var PR_ACTIVITY_REVIEW_COMMENTS = 100;
var PR_ACTIVITY_REVIEW_THREADS = 100;
var ACTOR = "author { __typename login }";
var TEXT = "fullDatabaseId body lastEditedAt url";
var REVIEW_COMMENT = `id ${ACTOR} createdAt ${TEXT} path line originalLine outdated replyTo { id fullDatabaseId }`;
var PR_ACTIVITY_QUERY = [
  "query($owner: String!, $name: String!, $number: Int!, $since: DateTime, $endCursor: String) {",
  "  repository(owner: $owner, name: $name) {",
  "    pullRequest(number: $number) {",
  `      timelineItems(first: 100, after: $endCursor, since: $since, itemTypes: [${PR_ACTIVITY_ITEM_TYPES.join(", ")}]) {`,
  "        pageInfo { hasNextPage endCursor }",
  "        nodes {",
  "          __typename",
  `          ... on IssueComment { id ${ACTOR} createdAt ${TEXT} }`,
  `          ... on PullRequestReview { id ${ACTOR} state submittedAt ${TEXT}`,
  `            comments(first: ${PR_ACTIVITY_REVIEW_COMMENTS}) { totalCount nodes { ${REVIEW_COMMENT} } } }`,
  "          ... on PullRequestCommit { id commit { oid committedDate messageHeadline author { user { __typename login } } } }",
  "          ... on ClosedEvent { id actor { __typename login } createdAt }",
  "          ... on ReopenedEvent { id actor { __typename login } createdAt }",
  "          ... on MergedEvent { id actor { __typename login } createdAt mergeCommit: commit { oid } }",
  "          ... on ReadyForReviewEvent { id actor { __typename login } createdAt }",
  "          ... on ConvertToDraftEvent { id actor { __typename login } createdAt }",
  "          ... on HeadRefForcePushedEvent { id actor { __typename login } createdAt beforeCommit { oid } afterCommit { oid } }",
  "          ... on BaseRefChangedEvent { id actor { __typename login } createdAt previousRefName currentRefName }",
  "        }",
  "      }",
  `      reviewThreads(first: ${PR_ACTIVITY_REVIEW_THREADS}) { totalCount nodes {`,
  `        comments(first: ${PR_ACTIVITY_REVIEW_COMMENTS}) { totalCount nodes { ${REVIEW_COMMENT}`,
  `          pullRequestReview { id ${ACTOR} state submittedAt ${TEXT} } } } } }`,
  "    }",
  "  }",
  "}"
].join(`
`);
var ISO_DATE_TIME = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i;
function isoTime(text) {
  const m = ISO_DATE_TIME.exec(text);
  if (m === null)
    return Number.NaN;
  const [year, month, day, hour] = m.slice(1, 5).map(Number);
  const calendar = new Date(0);
  calendar.setUTCFullYear(year, month - 1, day);
  const real = calendar.getUTCFullYear() === year && calendar.getUTCMonth() === month - 1 && calendar.getUTCDate() === day && hour <= 23;
  return real ? Date.parse(text) : Number.NaN;
}
function prActivity(number, opts = {}, target) {
  if (!Number.isSafeInteger(number) || number <= 0) {
    throw new RangeError(`prActivity: number must be a positive integer, got ${number}`);
  }
  const variables = {
    owner: fromTarget("owner"),
    name: fromTarget("repo"),
    number
  };
  const since = opts.since;
  if (since !== undefined && since !== null && since !== "") {
    const time = isoTime(since);
    if (Number.isNaN(time)) {
      throw new RangeError(`prActivity: since must be an ISO 8601 date and time with a zone, got ${JSON.stringify(since)}`);
    }
    variables["since"] = new Date(time).toISOString();
  }
  const sinceTime = typeof variables["since"] === "string" ? Date.parse(variables["since"]) : null;
  const query = graphql(PR_ACTIVITY_QUERY, variables, { paginate: true }, target);
  return {
    ...query,
    absent: noSuch("pr"),
    parse(r) {
      const pages = query.parse(r);
      return pages === null ? null : parsePrActivity(pages, sinceTime);
    }
  };
}
function setIssueLabel(number, currentLabel, newLabel, target) {
  const argv = ["issue", "edit", String(number), ...repoArgs(target)];
  if (currentLabel !== null)
    argv.push("--remove-label", currentLabel);
  argv.push("--add-label", newLabel);
  return { argv, checked: true, readOnly: false, parse: nothing2 };
}
function prDiff(number, target) {
  return {
    argv: ["pr", "diff", String(number), ...repoArgs(target)],
    checked: true,
    readOnly: true,
    parse: (r) => r.stdout
  };
}
function prComment(number, body, target) {
  return {
    argv: ["pr", "comment", String(number), ...repoArgs(target), "--body", body],
    checked: true,
    readOnly: false,
    parse(r) {
      const lines = r.stdout.split(`
`).map((l) => l.trim()).filter((l) => l !== "");
      const last = lines[lines.length - 1] ?? "";
      return /^https?:\/\//.test(last) ? last : "";
    }
  };
}
function createReview(number, opts, target) {
  const payload = {
    commit_id: opts.commitId,
    body: opts.body,
    event: "COMMENT",
    comments: opts.comments.map((c) => ({
      path: c.path,
      line: c.line,
      side: "RIGHT",
      body: c.body
    }))
  };
  return {
    argv: [
      "api",
      "--method",
      "POST",
      fillRepo(`repos/{owner}/{repo}/pulls/${number}/reviews`, target),
      "--input",
      "-"
    ],
    env: hostEnv(target),
    checked: true,
    readOnly: false,
    input: JSON.stringify(payload),
    parse(r) {
      try {
        const url = JSON.parse(r.stdout).html_url;
        return typeof url === "string" ? url : "";
      } catch {
        return "";
      }
    }
  };
}
function raw(argv) {
  return {
    argv: [...argv],
    checked: false,
    readOnly: false,
    probe: true,
    leaveColour: true,
    parse: (r) => r
  };
}
function rawChecked(argv) {
  return { argv: [...argv], checked: true, readOnly: false, leaveColour: true, parse: (r) => r };
}
function pickPrForBranch(rows, branch) {
  if (rows === null)
    return null;
  const list = "rows" in rows ? rows.rows : rows;
  return list.find((r) => r.headRefName === branch) ?? null;
}
function branchPr(result) {
  if (result === null)
    return null;
  return result.rows.find((r) => r.state === "OPEN") ?? result.rows[0] ?? null;
}
function branchPrFields(fields) {
  return withFields(fields, ["number", "state", "headRefName"]);
}
function needsMergeStateRetry(pr) {
  return pr.mergeable === "UNKNOWN" || pr.mergeStateStatus === "UNKNOWN";
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/run.js
function verbEnv(verb) {
  if (verb.leaveColour === true)
    return verb.env;
  return { ...NO_COLOUR_ENV, ...verb.env };
}
function runVerb(call, runner, opts) {
  if (!isSteps(call))
    return runOne(call, runner, opts);
  const steps = call.steps();
  let step = steps.next();
  while (step.done !== true)
    step = steps.next(runOne(step.value, runner, opts));
  return step.value;
}
function runOne(verb, runner, opts) {
  const run = { cwd: opts.cwd };
  if (verb.input !== undefined)
    run.input = verb.input;
  const env = verbEnv(verb);
  if (env !== undefined)
    run.env = env;
  if (opts.timeoutMs !== undefined)
    run.timeoutMs = opts.timeoutMs;
  const result = verb.checked ? runCheckedGh(runner, verb.argv, run) : runner.run(verb.argv, run);
  return settle(verb, result, runner.binary);
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/gh-api.js
function hostEnv2(host) {
  return host === undefined ? undefined : { GH_HOST: host };
}
function steps(readOnly, run) {
  return { readOnly, steps: run };
}
function* ask(verb) {
  return yield verb;
}
function locate(target, repo) {
  checkTarget(target);
  if (repo !== undefined)
    checkTarget({ repo });
  const slug = repo ?? target?.repo;
  if (slug !== undefined) {
    const [owner, name] = slug.split("/");
    const at = { owner, name, host: hostOf(target) };
    return function* () {
      return at;
    };
  }
  return function* () {
    return yield* ask(cloneRepository());
  };
}
function cloneRepository() {
  return {
    argv: ["repo", "view", "--json", "nameWithOwner,url"],
    checked: false,
    readOnly: true,
    parse(r) {
      const data = jsonOf(r);
      if (data === null)
        return null;
      const slug = typeof data["nameWithOwner"] === "string" ? data["nameWithOwner"] : "";
      const url = typeof data["url"] === "string" ? data["url"] : "";
      const slash = slug.indexOf("/");
      if (slash <= 0 || slash === slug.length - 1)
        return null;
      let host;
      try {
        host = new URL(url).host;
      } catch {
        return null;
      }
      return { owner: slug.slice(0, slash), name: slug.slice(slash + 1), host };
    }
  };
}
function jsonOf(r) {
  if (r.exitCode !== 0)
    return null;
  try {
    const data = JSON.parse(r.stdout);
    return data !== null && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}
function* pages(want, page, opts = {}) {
  const rows = [];
  let after;
  let size = Math.min(100, want);
  for (;; ) {
    const first = opts.filters === true ? size : Math.min(100, want - rows.length);
    size = Math.min(100, size * 2);
    const got = yield* ask(page(first, after));
    for (const node of got.nodes) {
      if (rows.length < want && (opts.accept?.(node) ?? true))
        rows.push(node);
    }
    if (rows.length >= want || got.next === null)
      return rows;
    after = got.next;
  }
}
function graphqlArgv(document, variables) {
  const argv = ["api", "graphql"];
  for (const [key, value] of Object.entries(variables)) {
    if (value === undefined)
      continue;
    if (typeof value === "string")
      argv.push("-f", `${key}=${value}`);
    else
      argv.push("-F", `${key}=${String(value)}`);
  }
  argv.push("-f", `query=${document}`);
  return argv;
}
function dataOf(r) {
  const response = jsonOf(r);
  if (response === null)
    return null;
  const errors = response["errors"];
  if (Array.isArray(errors) && errors.length > 0)
    return null;
  const data = response["data"];
  return data !== null && typeof data === "object" && !Array.isArray(data) ? data : null;
}
function query(document, variables, host, read, opts = {}) {
  return {
    argv: graphqlArgv(document, variables),
    checked: false,
    readOnly: true,
    env: hostEnv2(host),
    absent: opts.absent === undefined ? undefined : noSuch(opts.absent),
    parse(r) {
      const data = dataOf(r);
      return data === null ? null : read(data);
    }
  };
}
function mutation(document, variables, host, accept) {
  const argv = graphqlArgv(document, variables);
  const env = hostEnv2(host);
  const text = (r) => `${r.stderr}
${r.stdout}`;
  const parse = (r) => r.exitCode === 0 ? { ok: true, data: dataOf(r) } : { ok: false, text: text(r) };
  if (accept === undefined)
    return { argv, checked: true, readOnly: false, env, parse };
  return { argv, checked: false, readOnly: false, env, absent: (r) => accept(text(r)), parse };
}
function rest(method, path, opts) {
  const argv = ["api", "-X", method, path];
  const verb = {
    argv,
    checked: opts.answer === undefined,
    readOnly: method === "GET",
    env: hostEnv2(opts.host),
    parse: (r) => ({ ok: r.exitCode === 0, body: bodyOf(r) })
  };
  if (opts.body !== undefined) {
    argv.push("--input", "-");
    verb.input = JSON.stringify(opts.body);
  }
  const answer = opts.answer;
  if (answer !== undefined)
    verb.absent = (r) => answer(bodyOf(r));
  return verb;
}
function bodyOf(r) {
  if (r.stdout.trim() === "")
    return null;
  try {
    return JSON.parse(r.stdout);
  } catch {
    return null;
  }
}
function refuse(argv, message) {
  const failed = new CommandFailed([...argv], { exitCode: 1, stdout: "", stderr: `${message}
` }, "gh");
  return new FailureError2(classifyGhFailure(failed));
}
function field(node, key) {
  if (node === null || typeof node !== "object")
    return null;
  const value = node[key];
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : null;
}
function connection(node) {
  if (node === null)
    return null;
  const nodes = node["nodes"];
  if (!Array.isArray(nodes))
    return null;
  const info = field(node, "pageInfo");
  const next = info !== null && info["hasNextPage"] === true && typeof info["endCursor"] === "string" ? info["endCursor"] : null;
  return { nodes, next };
}
function searchValue(value) {
  return /[\s"]/.test(value) ? JSON.stringify(value) : value;
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/pr-reads.js
var ACTOR2 = "__typename login";
var CHECK = "__typename ...on StatusContext{context state targetUrl} ...on CheckRun{name status conclusion detailsUrl}";
var PAGE_INFO = "pageInfo{hasNextPage endCursor}";
var COMMENT = `id author{${ACTOR2}} body createdAt`;
var REVIEW = `id author{${ACTOR2}} body state submittedAt`;
function checksOf(after) {
  const args = after ? "first:100,after:$after" : "first:100";
  return `commits(last:1){nodes{commit{statusCheckRollup{contexts(${args}){nodes{${CHECK}} ${PAGE_INFO}}}}}}`;
}
var SELECTIONS = {
  number: "number",
  state: "state",
  title: "title",
  body: "body",
  url: "url",
  isDraft: "isDraft",
  baseRefName: "baseRefName",
  headRefName: "headRefName",
  headRefOid: "headRefOid",
  baseRefOid: "baseRefOid",
  isCrossRepository: "isCrossRepository",
  headRepositoryOwner: "headRepositoryOwner{login}",
  mergeable: "mergeable",
  mergeStateStatus: "mergeStateStatus",
  reviewDecision: "reviewDecision",
  author: `author{${ACTOR2}}`,
  labels: "labels(first:100){nodes{name color description}}",
  comments: `comments(first:100){nodes{${COMMENT}} ${PAGE_INFO}}`,
  reviews: `reviews(first:100){nodes{${REVIEW}} ${PAGE_INFO}}`,
  statusCheckRollup: checksOf(false),
  mergedAt: "mergedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var PR_FIELDS = Object.freeze(Object.keys(SELECTIONS));
function prFields(call, fields, required) {
  const asked = withFields(fields, required);
  for (const f of asked) {
    if (!Object.hasOwn(SELECTIONS, f)) {
      throw new RangeError(`${call}: ${JSON.stringify(f)} is not a field PullRequest reads; use one of ${PR_FIELDS.join(", ")}`);
    }
  }
  return asked;
}
function selection(fields, extra = []) {
  return [...new Set([...extra, ...fields])].map((f) => SELECTIONS[f] ?? f).join(" ");
}
function record(x) {
  return x !== null && typeof x === "object" && !Array.isArray(x) ? x : null;
}
function actor(x) {
  const node = record(x);
  if (node === null)
    return null;
  return { login: node["login"], is_bot: node["__typename"] === "Bot" };
}
function withActors(nodes) {
  return nodes.map((n) => {
    const node = record(n);
    return node === null ? n : { ...node, author: actor(node["author"]) };
  });
}
function rollup(pr) {
  const nodes = connection(field(pr, "commits"))?.nodes ?? [];
  const commit = field(nodes[0], "commit");
  return field(field(commit, "statusCheckRollup"), "contexts");
}
function exported(pr, fields) {
  const out = {};
  for (const f of fields) {
    switch (f) {
      case "author":
        out[f] = actor(pr["author"]);
        break;
      case "labels":
        out[f] = connection(field(pr, "labels"))?.nodes ?? [];
        break;
      case "comments":
      case "reviews":
        out[f] = withActors(connection(field(pr, f))?.nodes ?? []);
        break;
      case "statusCheckRollup":
        out[f] = connection(rollup(pr))?.nodes ?? [];
        break;
      default:
        out[f] = pr[f];
    }
  }
  return out;
}
var LIST_STATES = {
  open: "[OPEN]",
  closed: "[CLOSED,MERGED]",
  merged: "[MERGED]",
  all: "[OPEN,CLOSED,MERGED]"
};
function prQualifiers(at, state, filters) {
  const q = [];
  if (filters.author !== undefined)
    q.push(`author:${searchValue(filters.author)}`);
  if (filters.base !== undefined)
    q.push(`base:${searchValue(filters.base)}`);
  if (filters.head !== undefined)
    q.push(`head:${searchValue(filters.head)}`);
  if (state === "merged")
    q.push("is:merged");
  q.push(`repo:${at.owner}/${at.name}`);
  if (state === "open" || state === "closed")
    q.push(`state:${state}`);
  q.push("type:pr");
  return q.join(" ");
}
function prList(opts = {}, target) {
  const limit = opts.limit ?? 100;
  checkLimit(limit);
  const { head, headPrefix } = opts;
  if (headPrefix !== undefined) {
    if (head !== undefined)
      throw new RangeError("prList: pass head or headPrefix, not both");
    if (limit > 999) {
      throw new RangeError(`prList: headPrefix goes through GitHub search, which returns at most 1000 results; limit ${limit} is over 999`);
    }
    if (headPrefix === "" || /[\s"()]/.test(headPrefix)) {
      throw new RangeError(`prList: headPrefix must be a non-empty branch prefix, got ${JSON.stringify(headPrefix)}`);
    }
  }
  const state = opts.state ?? "open";
  const states = LIST_STATES[state];
  if (states === undefined)
    throw new RangeError(`prList: unknown state ${JSON.stringify(state)}`);
  const filtered = head !== undefined || headPrefix !== undefined;
  const fields = prFields("prList", opts.fields ?? PR_LIST_FIELDS, [
    "number",
    ...filtered ? ["headRefName"] : []
  ]);
  const own = opts.search?.trim() ?? "";
  const searching = own !== "" || opts.author !== undefined || headPrefix !== undefined;
  const keep = (name) => head !== undefined ? name === head : headPrefix === undefined || name.startsWith(headPrefix);
  const where = locate(target, opts.repo);
  return steps(true, function* () {
    const at = yield* where();
    const want = limit + 1;
    const { rows, read } = searching ? yield* searchRows(at, want, fields, {
      keywords: own === "" ? "" : `( ${own} )`,
      qualifiers: prQualifiers(at, state, {
        author: opts.author,
        base: opts.base,
        head: head ?? headPrefix
      })
    }, filtered ? keep : undefined) : yield* repositoryRows(at, want, fields, states, { base: opts.base, head }, keep);
    const parsed = rows.map((row) => parsePullRequest(exported(row, fields))).filter((pr) => pr !== null);
    return {
      rows: parsed.slice(0, limit),
      truncated: parsed.length > limit || searching && read >= SEARCH_RESULT_CAP
    };
  });
}
function* prRows(want, page, keep, filters) {
  const seen = new Set;
  let read = 0;
  const accept = (n) => {
    read += 1;
    const node = record(n);
    if (node === null || typeof node["number"] !== "number" || seen.has(node["number"])) {
      return false;
    }
    if (keep !== undefined && !keep(String(node["headRefName"])))
      return false;
    seen.add(node["number"]);
    return true;
  };
  const rows = yield* pages(want, page, { accept, filters });
  return { rows, read };
}
function repositoryRows(at, want, fields, states, filters, keep) {
  const document = `query PullRequestList($owner:String!,$name:String!,$first:Int!,$after:String,$base:String,$head:String){repository(owner:$owner,name:$name){pullRequests(states:${states},baseRefName:$base,headRefName:$head,first:$first,after:$after,orderBy:{field:CREATED_AT,direction:DESC}){nodes{${selection(fields)}} ${PAGE_INFO}}}}`;
  return prRows(want, (first, after) => query(document, { owner: at.owner, name: at.name, first, after, base: filters.base, head: filters.head }, at.host, (data) => connection(field(field(data, "repository"), "pullRequests"))), filters.head === undefined ? undefined : keep, false);
}
function searchRows(at, want, fields, q, keep) {
  const document = `query PullRequestSearch($q:String!,$first:Int!,$after:String){search(query:$q,type:ISSUE,first:$first,after:$after){nodes{...on PullRequest{${selection(fields)}}} ${PAGE_INFO}}}`;
  const text = q.keywords === "" ? q.qualifiers : `${q.keywords} ${q.qualifiers}`;
  return prRows(want, (first, after) => query(document, { q: text, first, after }, at.host, (data) => connection(field(data, "search"))), keep, keep !== undefined);
}
function prView(ref, fields = PR_VIEW_FIELDS, target) {
  if (typeof ref === "string")
    notAFlag("prView ref", ref);
  const asked = prFields("prView", fields, ["number"]);
  const url = typeof ref === "string" ? parsePrUrl(ref) : null;
  const digits = typeof ref === "string" ? /^#?(\d+)$/.exec(ref.trim()) : null;
  const number = typeof ref === "number" ? ref : digits !== null ? Number(digits[1]) : null;
  const where = locate(target);
  return steps(true, function* () {
    let at;
    let node;
    if (url !== null) {
      at = { owner: url.owner, name: url.repo, host: url.hostname };
      node = yield* byNumber(at, url.number, asked);
    } else {
      at = yield* where();
      node = number !== null ? yield* byNumber(at, number, asked) : yield* forBranch(at, String(ref).trim(), asked);
    }
    if (node === null)
      return null;
    for (const f of ["comments", "reviews", "statusCheckRollup"]) {
      if (asked.includes(f))
        yield* readAll(at, node, f);
    }
    return parsePullRequest(exported(node, asked));
  });
}
function* byNumber(at, number, fields) {
  const document = `query PullRequestByNumber($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){pullRequest(number:$number){${selection(fields, ["id"])}}}}`;
  return yield* ask(query(document, { owner: at.owner, name: at.name, number }, at.host, (data) => field(field(data, "repository"), "pullRequest"), { absent: "pr" }));
}
var BRANCH_FIELDS = [
  "state",
  "baseRefName",
  "headRefName",
  "isCrossRepository",
  "headRepositoryOwner"
];
function* forBranch(at, ref, fields) {
  const colon = ref.indexOf(":");
  const branch = colon < 0 ? ref : ref.slice(colon + 1);
  const document = `query PullRequestForBranch($owner:String!,$name:String!,$head:String!){repository(owner:$owner,name:$name){pullRequests(headRefName:$head,first:30,orderBy:{field:CREATED_AT,direction:DESC}){nodes{${selection([...BRANCH_FIELDS, ...fields], ["id"])}}} defaultBranchRef{name}}}`;
  const found = yield* ask(query(document, { owner: at.owner, name: at.name, head: branch }, at.host, (data) => {
    const repository = field(data, "repository");
    const list = connection(field(repository, "pullRequests"));
    if (list === null)
      return null;
    const defaultBranch = field(repository, "defaultBranchRef")?.["name"] ?? null;
    return { nodes: list.nodes, defaultBranch };
  }));
  const open = (n) => n["state"] === "OPEN";
  const prs = found.nodes.map(record).filter((n) => n !== null);
  const ordered = [...prs.filter(open), ...prs.filter((n) => !open(n))];
  for (const pr of ordered) {
    const label = pr["isCrossRepository"] === true ? `${String(field(pr, "headRepositoryOwner")?.["login"] ?? "")}:${String(pr["headRefName"])}` : pr["headRefName"];
    if (label === ref && (open(pr) || found.defaultBranch !== ref))
      return pr;
  }
  return null;
}
var MORE = {
  comments: `comments(first:100,after:$after){nodes{${COMMENT}} ${PAGE_INFO}}`,
  reviews: `reviews(first:100,after:$after){nodes{${REVIEW}} ${PAGE_INFO}}`,
  statusCheckRollup: checksOf(true)
};
function connectionOf2(pr, f) {
  return f === "statusCheckRollup" ? rollup(pr) : field(pr, f);
}
function* readAll(at, pr, f) {
  const first = connectionOf2(pr, f);
  const start = connection(first);
  if (first === null || start === null || typeof pr["id"] !== "string")
    return;
  const nodes = [...start.nodes];
  let after = start.next;
  const document = `query PullRequestMore($id:ID!,$after:String!){node(id:$id){...on PullRequest{${MORE[f]}}}}`;
  while (after !== null) {
    const page = yield* ask(query(document, { id: pr["id"], after }, at.host, (data) => connection(connectionOf2(field(data, "node") ?? {}, f))));
    nodes.push(...page.nodes);
    after = page.next;
  }
  first["nodes"] = nodes;
  first["pageInfo"] = { hasNextPage: false, endCursor: null };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/pr-writes.js
function named(at, number) {
  return `${at.owner}/${at.name}#${number}`;
}
function checkNumber(call, number) {
  if (!Number.isSafeInteger(number) || number <= 0) {
    throw new RangeError(`${call}: number must be a positive integer, got ${number}`);
  }
}
function* lookup(at, number, select, extra = "") {
  const document = `query PullRequestForChange($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){pullRequest(number:$number){${select}}}${extra}}`;
  const found = yield* ask(query(document, { owner: at.owner, name: at.name, number }, at.host, (data) => {
    const pr = field(field(data, "repository"), "pullRequest");
    return pr === null ? null : { pr, data };
  }));
  return found;
}
function createPr(opts, target) {
  const where = locate(target);
  return steps(false, function* () {
    const at = yield* where();
    const repo = yield* ask(query("query RepositoryId($owner:String!,$name:String!){repository(owner:$owner,name:$name){id}}", { owner: at.owner, name: at.name }, at.host, (data) => field(data, "repository")));
    const created = yield* ask(mutation("mutation PullRequestCreate($repo:ID!,$base:String!,$head:String!,$title:String!,$body:String!,$draft:Boolean!){createPullRequest(input:{repositoryId:$repo,baseRefName:$base,headRefName:$head,title:$title,body:$body,draft:$draft,maintainerCanModify:true}){pullRequest{url}}}", {
      repo: String(repo["id"]),
      base: opts.base,
      head: opts.head,
      title: opts.title,
      body: opts.body,
      draft: opts.draft === true
    }, at.host));
    const url = created.ok ? field(field(created.data, "createPullRequest"), "pullRequest")?.["url"] : undefined;
    return typeof url === "string" ? url : "";
  });
}
function blockedReason(status) {
  switch (status) {
    case "BLOCKED":
      return "the base branch policy prohibits the merge";
    case "BEHIND":
      return "the head branch is not up to date with the base branch";
    case "DIRTY":
      return "the merge commit cannot be cleanly created";
    default:
      return "";
  }
}
function prMerge(number, opts, target) {
  checkNumber("prMerge", number);
  const method = { squash: "SQUASH", merge: "MERGE", rebase: "REBASE" }[opts.method];
  if (method === undefined) {
    throw new RangeError(`prMerge: unknown method ${JSON.stringify(opts.method)}`);
  }
  const where = locate(target);
  return steps(false, function* () {
    const at = yield* where();
    const first = yield* lookup(at, number, "id state mergeStateStatus", ' __type(name:"PullRequest"){fields(includeDeprecated:true){name}}');
    const typeFields = field(first.data, "__type")?.["fields"];
    const known = new Set((Array.isArray(typeFields) ? typeFields : []).map((f) => f?.name));
    let pr = first.pr;
    if (known.has("isInMergeQueue") && known.has("isMergeQueueEnabled")) {
      pr = (yield* lookup(at, number, "id state mergeStateStatus isInMergeQueue isMergeQueueEnabled")).pr;
    }
    if (pr["isInMergeQueue"] === true || pr["state"] === "MERGED")
      return;
    const queue = pr["isMergeQueueEnabled"] === true;
    const reason = blockedReason(pr["mergeStateStatus"]);
    if (!queue && reason !== "") {
      throw refuse(["pr", "merge", String(number)], `Pull request ${named(at, number)} is not mergeable: ${reason}.`);
    }
    const operation = queue ? "enablePullRequestAutoMerge" : "mergePullRequest";
    yield* ask(mutation(`mutation PullRequestMerge($id:ID!,$method:PullRequestMergeMethod!,$head:GitObjectID!){${operation}(input:{pullRequestId:$id,mergeMethod:$method,expectedHeadOid:$head}){clientMutationId}}`, { id: String(pr["id"]), method, head: opts.headSha }, at.host));
  });
}
function prSetDraft(number, draft, target) {
  checkNumber("prSetDraft", number);
  const where = locate(target);
  return steps(false, function* () {
    const at = yield* where();
    const { pr } = yield* lookup(at, number, "id state isDraft");
    if (pr["state"] !== "OPEN") {
      throw refuse(["pr", "ready", String(number)], `Pull request ${named(at, number)} is closed. Only draft pull requests can be marked as "ready for review"`);
    }
    if (pr["isDraft"] === draft)
      return;
    const operation = draft ? "convertPullRequestToDraft" : "markPullRequestReadyForReview";
    yield* ask(mutation(`mutation PullRequestDraft($id:ID!){${operation}(input:{pullRequestId:$id}){clientMutationId}}`, { id: String(pr["id"]) }, at.host));
  });
}
var CONFLICTS = "Cannot update PR branch due to conflicts";
function prUpdateBranch(number, style = "merge", target) {
  checkNumber("prUpdateBranch", number);
  if (style !== "merge" && style !== "rebase") {
    throw new RangeError(`prUpdateBranch: unknown style ${JSON.stringify(style)}`);
  }
  const argv = ["pr", "update-branch", String(number)];
  const where = locate(target);
  return steps(false, function* () {
    const at = yield* where();
    const { pr } = yield* lookup(at, number, "id headRefName headRefOid headRepositoryOwner{login} mergeable");
    if (pr["mergeable"] === "CONFLICTING")
      throw refuse(argv, CONFLICTS);
    const owner = field(pr, "headRepositoryOwner")?.["login"];
    const headRef = typeof owner === "string" && owner !== at.owner ? `${owner}:${String(pr["headRefName"])}` : String(pr["headRefName"]);
    const compared = yield* ask(query("query ComparePullRequestBaseBranchWith($owner:String!,$name:String!,$number:Int!,$headRef:String!){repository(owner:$owner,name:$name){pullRequest(number:$number){baseRef{compare(headRef:$headRef){aheadBy behindBy status}}}}}", { owner: at.owner, name: at.name, number, headRef }, at.host, (data) => field(field(field(field(data, "repository"), "pullRequest"), "baseRef"), "compare")));
    if (compared["behindBy"] === 0)
      return;
    const updated = yield* ask(mutation("mutation PullRequestUpdateBranch($id:ID!,$head:GitObjectID!,$method:PullRequestBranchUpdateMethod!){updatePullRequestBranch(input:{pullRequestId:$id,expectedHeadOid:$head,updateMethod:$method}){clientMutationId}}", { id: String(pr["id"]), head: String(pr["headRefOid"]), method: style.toUpperCase() }, at.host, (text) => /merge conflict between base and head/i.test(text)));
    if (!updated.ok)
      throw refuse(argv, CONFLICTS);
  });
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/repo-reads.js
var REPO_SELECTIONS = {
  nameWithOwner: "nameWithOwner",
  description: "description",
  defaultBranchRef: "defaultBranchRef{name}",
  visibility: "visibility",
  isArchived: "isArchived",
  url: "url"
};
function repoFields(call, fields) {
  const asked = withFields(fields, ["nameWithOwner"]);
  for (const f of asked) {
    if (!Object.hasOwn(REPO_SELECTIONS, f)) {
      throw new RangeError(`${call}: ${JSON.stringify(f)} is not a field Repository reads; use one of ${REPO_FIELDS.join(", ")}`);
    }
  }
  return asked;
}
function repoSelection(fields) {
  return fields.map((f) => REPO_SELECTIONS[f]).join(" ");
}
function repository(node, fields) {
  if (node === null || typeof node !== "object")
    return null;
  const rec = node;
  return parseRepository(Object.fromEntries(fields.map((f) => [f, rec[f]])));
}
function repoView(repo, fields = REPO_FIELDS, target) {
  qualifiedRepo(target, repo);
  const asked = repoFields("repoView", fields);
  const where = locate(target, repo);
  return steps(true, function* () {
    const at = yield* where();
    return yield* ask(query(`query RepositoryInfo($owner:String!,$name:String!){repository(owner:$owner,name:$name){${repoSelection(asked)}}}`, { owner: at.owner, name: at.name }, at.host, (data) => repository(field(data, "repository"), asked), { absent: "repo" }));
  });
}
function repoList(owner, opts = {}, target) {
  notAFlag("repoList owner", owner);
  checkTarget(target);
  const limit = opts.limit ?? 100;
  checkLimit(limit);
  const visibility = opts.visibility;
  if (visibility !== undefined && !["public", "private", "internal"].includes(visibility)) {
    throw new RangeError(`repoList: unknown visibility ${JSON.stringify(visibility)}`);
  }
  const asked = repoFields("repoList", opts.fields ?? REPO_FIELDS);
  const host = hostOf(target);
  const searching = opts.archived !== undefined || visibility === "internal";
  const want = limit + 1;
  return steps(true, function* () {
    if (!searching) {
      const document = `query RepositoryList($owner:String!,$first:Int!,$after:String,$privacy:RepositoryPrivacy){repositoryOwner(login:$owner){repositories(first:$first,after:$after,privacy:$privacy,ownerAffiliations:OWNER,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{${repoSelection(asked)}} pageInfo{hasNextPage endCursor}}}}`;
      const rows = yield* pages(want, (first, after) => query(document, { owner, first, after, privacy: visibility?.toUpperCase() }, host, (data) => {
        const repositoryOwner = field(data, "repositoryOwner");
        if (repositoryOwner === null)
          return { nodes: [], next: null };
        return connection(field(repositoryOwner, "repositories"));
      }));
      return limited(rows.map((r) => repository(r, asked)).filter(isRow), limit);
    }
    const q = ["sort:updated-desc"];
    if (opts.archived !== undefined)
      q.push(`archived:${String(opts.archived)}`);
    q.push("fork:true");
    if (visibility !== undefined)
      q.push(`is:${visibility}`);
    q.push(`user:${searchValue(owner)}`);
    const document = `query RepositoryListSearch($q:String!,$first:Int!,$after:String){search(type:REPOSITORY,query:$q,first:$first,after:$after){nodes{...on Repository{${repoSelection(asked)}}} pageInfo{hasNextPage endCursor}}}`;
    const rows = yield* pages(Math.min(want, SEARCH_RESULT_CAP), (first, after) => query(document, { q: q.join(" "), first, after }, host, (data) => connection(field(data, "search"))));
    return limited(rows.map((r) => repository(r, asked)).filter(isRow), limit, SEARCH_RESULT_CAP);
  });
}
function isRow(row) {
  return row !== null;
}
function labelList(opts = {}, target) {
  const limit = opts.limit ?? 1000;
  checkLimit(limit);
  const where = locate(target);
  return steps(true, function* () {
    const at = yield* where();
    const document = "query LabelList($owner:String!,$name:String!,$first:Int!,$after:String){repository(owner:$owner,name:$name){labels(first:$first,after:$after,orderBy:{field:CREATED_AT,direction:ASC}){nodes{name color description} pageInfo{hasNextPage endCursor}}}}";
    const rows = yield* pages(limit + 1, (first, after) => query(document, { owner: at.owner, name: at.name, first, after }, at.host, (data) => connection(field(field(data, "repository"), "labels"))));
    return limited(parseLabels(rows), limit);
  });
}
function labelsPath(at, name) {
  const base = `repos/${at.owner}/${at.name}/labels`;
  return name === undefined ? base : `${base}/${encodeURIComponent(name)}`;
}
function alreadyExists(body) {
  const errors = body?.errors;
  if (!Array.isArray(errors) || errors.length !== 1)
    return false;
  const e = errors[0];
  return e?.field === "name" && e.code === "already_exists";
}
function createLabel(opts, target) {
  notAFlag("createLabel name", opts.name);
  const color = opts.color.replace(/^#/, "");
  const where = locate(target);
  return steps(false, function* () {
    const at = yield* where();
    const created = yield* ask(rest("POST", labelsPath(at), {
      body: { name: opts.name, description: opts.description, color },
      host: at.host,
      answer: alreadyExists
    }));
    if (created.ok)
      return;
    yield* ask(rest("PATCH", labelsPath(at, opts.name), {
      body: changes(color, opts.description),
      host: at.host
    }));
  });
}
function changes(color, description) {
  const body = {};
  if (description !== undefined && description !== "")
    body["description"] = description;
  if (color !== undefined && color !== "")
    body["color"] = color;
  return body;
}
function editLabel(name, opts, target) {
  notAFlag("editLabel name", name);
  const body = changes(opts.color?.replace(/^#/, ""), opts.description);
  if (Object.keys(body).length === 0) {
    throw new RangeError("editLabel: give a color or a description to change");
  }
  const where = locate(target);
  return steps(false, function* () {
    const at = yield* where();
    yield* ask(rest("PATCH", labelsPath(at, name), { body, host: at.host }));
  });
}
var SEARCH_PAGE = 100;
function searchHit(item, fields) {
  if (item === null || typeof item !== "object")
    return null;
  const rec = item;
  const user = rec["user"];
  const repositoryUrl = typeof rec["repository_url"] === "string" ? rec["repository_url"] : "";
  const mergedAt = rec["pull_request"]?.["merged_at"];
  const exported = {
    number: rec["number"],
    title: rec["title"],
    state: typeof mergedAt === "string" && mergedAt !== "" ? "merged" : rec["state"],
    url: rec["html_url"],
    isDraft: rec["draft"],
    repository: { nameWithOwner: repositoryUrl.split("/").slice(-2).join("/") },
    author: user === null || user === undefined ? null : { login: user["login"], is_bot: user["type"] === "Bot" },
    labels: rec["labels"],
    createdAt: rec["created_at"],
    updatedAt: rec["updated_at"],
    closedAt: rec["closed_at"]
  };
  return parsePrSearchHit(Object.fromEntries(fields.map((f) => [f, exported[f]])));
}
function searchPrs(search, opts = {}, target) {
  checkTarget(target);
  const limit = opts.limit ?? 100;
  checkLimit(limit);
  const fields = withFields(opts.fields ?? SEARCH_PR_FIELDS, ["number"]);
  for (const f of fields) {
    if (!SEARCH_PR_FIELDS.includes(f)) {
      throw new RangeError(`searchPrs: ${JSON.stringify(f)} is not a field PrSearchHit reads; use one of ${SEARCH_PR_FIELDS.join(", ")}`);
    }
  }
  if (opts.owner !== undefined)
    notAFlag("searchPrs owner", opts.owner);
  if (opts.repo !== undefined)
    checkTarget({ repo: opts.repo });
  const q = [];
  if (opts.state === "merged")
    q.push("is:merged");
  if (opts.repo !== undefined)
    q.push(`repo:${opts.repo}`);
  if (opts.state === "open" || opts.state === "closed")
    q.push(`state:${opts.state}`);
  q.push("type:pr");
  if (opts.owner !== undefined)
    q.push(`user:${searchValue(opts.owner)}`);
  const own = search.trim();
  const text = own === "" ? q.join(" ") : `( ${own} ) ${q.join(" ")}`;
  const host = hostOf(target);
  const want = Math.min(limit + 1, SEARCH_RESULT_CAP);
  const perPage = Math.min(want, SEARCH_PAGE);
  return steps(true, function* () {
    const items = [];
    for (let page = 1;items.length < want; page += 1) {
      const pageItems = yield* ask(searchPage(text, perPage, page, host));
      items.push(...pageItems.slice(0, want - items.length));
      if (pageItems.length < perPage)
        break;
    }
    const hits = items.map((i) => searchHit(i, fields)).filter(isRow);
    return limited(hits, limit, SEARCH_RESULT_CAP);
  });
}
function searchPage(text, perPage, page, host) {
  return {
    argv: [
      "api",
      "-X",
      "GET",
      "search/issues",
      "-f",
      `q=${text}`,
      "-f",
      `per_page=${perPage}`,
      "-f",
      `page=${page}`
    ],
    checked: false,
    readOnly: true,
    env: hostEnv2(host),
    parse(r) {
      if (r.exitCode !== 0)
        return null;
      try {
        const items = JSON.parse(r.stdout)?.items;
        return Array.isArray(items) ? items : null;
      } catch {
        return null;
      }
    }
  };
}

// node_modules/@osdlc/review-state/node_modules/@osdlc/typed-gh/dist/sync.js
var defaultRunnerFactory = (binary) => spawnRunner(binary, { absolutePathOnly: true });
var MERGE_STATE_RETRY_DELAY_MS = 1500;

class Gh {
  repo;
  hostname;
  boundCwd;
  target;
  runner;
  tried;
  softened;
  constructor(cwdOrOptions, options = {}) {
    const opts = typeof cwdOrOptions === "string" ? options : cwdOrOptions;
    if (typeof cwdOrOptions !== "string")
      requireRepo("Gh", opts);
    checkTarget(opts);
    this.boundCwd = typeof cwdOrOptions === "string" ? cwdOrOptions : undefined;
    this.repo = opts.repo;
    this.hostname = opts.hostname;
    this.target = { repo: opts.repo, hostname: opts.hostname };
    this.runner = opts.runner ?? defaultRunnerFactory("gh");
  }
  get cwd() {
    return this.boundCwd ?? process.cwd();
  }
  at(cwd) {
    return new Gh(cwd, { runner: this.runner, repo: this.repo, hostname: this.hostname });
  }
  withRepo(repo) {
    const opts = { runner: this.runner, repo, hostname: this.hostname };
    return this.boundCwd === undefined ? new Gh(opts) : new Gh(this.boundCwd, opts);
  }
  withHostname(hostname) {
    const opts = { runner: this.runner, hostname };
    return this.boundCwd === undefined ? new Gh({ ...opts, repo: this.repo }) : new Gh(this.boundCwd, { ...opts, repo: this.repo });
  }
  get try() {
    return this.tried ??= triedSync(this);
  }
  get soft() {
    return this.softened ??= softSync(this);
  }
  raw(argv, opts = {}) {
    return this.exec(raw(argv), opts.timeoutMs);
  }
  rawChecked(argv, opts = {}) {
    return this.exec(rawChecked(argv), opts.timeoutMs);
  }
  exec(verb, timeoutMs) {
    return runVerb(verb, this.runner, { cwd: this.cwd, timeoutMs });
  }
  read(verb, timeoutMs) {
    return this.exec(verb, timeoutMs);
  }
  prList(opts = {}) {
    return this.read(prList(opts, this.target), opts.timeoutMs);
  }
  prView(ref, opts = {}) {
    return this.exec(prView(ref, opts.fields ?? PR_VIEW_FIELDS, this.target), opts.timeoutMs);
  }
  prFind(input, opts = {}) {
    const ref = parsePrRef(input);
    if (ref === null)
      return null;
    const fields = opts.fields ?? PR_LIST_FIELDS;
    const call = { fields, timeoutMs: opts.timeoutMs };
    if (ref.kind === "url")
      return this.prView(ref.url, call);
    if (ref.kind === "branch")
      return prForBranchOn(this, ref.name, call);
    const client = ref.repo === null ? this : this.withRepo(ownerRepoSlug(ref.repo));
    const pr = client.prView(ref.number, call);
    return pr !== null || ref.orBranch === null ? pr : prForBranchOn(this, ref.orBranch, call);
  }
  openPrFor(branch, opts = {}) {
    const rows = this.prList({
      head: branch,
      limit: opts.limit ?? 5,
      fields: opts.fields ?? PR_REF_FIELDS,
      timeoutMs: opts.timeoutMs
    });
    return pickPrForBranch(rows, branch);
  }
  prViewSettled(number, opts = {}) {
    const attempts = Math.max(1, opts.attempts ?? 3);
    const sleep = opts.sleep ?? sleepSync;
    let last = null;
    for (let i = 0;i < attempts; i += 1) {
      last = this.prView(number, opts);
      if (last === null || !needsMergeStateRetry(last))
        return last;
      if (i < attempts - 1)
        sleep(MERGE_STATE_RETRY_DELAY_MS);
    }
    return last;
  }
  prBody(number, opts = {}) {
    return this.read(prBody(number, this.target), opts.timeoutMs);
  }
  api(endpoint, opts = {}) {
    return this.exec(api(endpoint, opts, this.target), opts.timeoutMs);
  }
  graphql(query, variables = {}, opts = {}) {
    return this.read(graphql(query, variables, opts, this.target), opts.timeoutMs);
  }
  labelList(opts = {}) {
    return this.read(labelList(opts, this.target), opts.timeoutMs);
  }
  issueList(opts = {}) {
    return this.read(issueList(opts, this.target), opts.timeoutMs);
  }
  issueView(number, opts = {}) {
    return this.exec(issueView(number, this.target), opts.timeoutMs);
  }
  repoList(owner, opts = {}) {
    return this.read(repoList(owner, opts, this.target), opts.timeoutMs);
  }
  repoView(repo, opts = {}) {
    return this.exec(repoView(repo, opts.fields ?? REPO_FIELDS, this.target), opts.timeoutMs);
  }
  searchPrs(query, opts = {}) {
    return this.read(searchPrs(query, opts, this.target), opts.timeoutMs);
  }
  installed() {
    return this.exec(installed());
  }
  authenticated() {
    return this.authStatus().ok;
  }
  authStatus() {
    return this.exec(authStatus(this.target));
  }
  ready() {
    return this.installed() && this.authenticated();
  }
  ownerRepo(remoteUrl) {
    return remoteUrl === null ? null : parseOwnerRepo(remoteUrl);
  }
  createPr(opts) {
    return this.exec(createPr(opts, this.target));
  }
  editPr(number, opts) {
    this.exec(editPr(number, opts, this.target));
  }
  prDiff(number) {
    return this.exec(prDiff(number, this.target));
  }
  prComment(number, body) {
    return this.exec(prComment(number, body, this.target));
  }
  createReview(number, opts) {
    return this.exec(createReview(number, opts, this.target));
  }
  editPrBody(number, body) {
    this.exec(editPrBody(number, body, this.target));
  }
  prUpdateBranch(number, style = "merge") {
    this.exec(prUpdateBranch(number, style, this.target));
  }
  prSetDraft(number, draft) {
    this.exec(prSetDraft(number, draft, this.target));
  }
  issueCommentEdit(commentId, body) {
    this.exec(issueCommentEdit(commentId, body, this.target));
  }
  prMerge(number, opts) {
    this.exec(prMerge(number, opts, this.target));
  }
  prReviewThreads(number) {
    return this.read(prReviewThreads(number, this.target));
  }
  prActivity(number, opts = {}) {
    return this.exec(prActivity(number, opts, this.target), opts.timeoutMs);
  }
  createLabel(opts) {
    this.exec(createLabel(opts, this.target));
  }
  editLabel(name, opts) {
    this.exec(editLabel(name, opts, this.target));
  }
  setIssueLabel(number, currentLabel, newLabel) {
    this.exec(setIssueLabel(number, currentLabel, newLabel, this.target));
  }
}
function prForBranchOn(gh, branch, call) {
  const rows = gh.prList({
    head: branch,
    state: "all",
    limit: 20,
    fields: branchPrFields(call.fields),
    timeoutMs: call.timeoutMs
  });
  return branchPr(rows);
}
function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}
// node_modules/@osdlc/review-state/dist/exit.js
class Exit extends Error {
  code;
  extra;
  constructor(code, message, extra = {}) {
    super(message);
    this.code = code;
    this.extra = extra;
  }
}
function errText(e) {
  const detail = e?.failure?.detail;
  if (typeof detail === "string" && detail.trim() !== "")
    return detail.trim();
  return e instanceof Error ? e.message : String(e);
}

// node_modules/@osdlc/review-state/dist/schema.js
var SEVERITIES = ["violation", "tension", "drift"];
var ANSWER_ACTIONS = ["fixed", "declined", "answered"];
var isRecord2 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
var nonEmpty = (x) => typeof x === "string" && x.trim() !== "";
function unknownKeys(o, allowed, at) {
  return Object.keys(o).filter((k) => !allowed.includes(k)).map((k) => `${at}: unknown key "${k}"`);
}
function diffFiles(diff) {
  const files = new Set;
  const unquote = (p) => p.startsWith('"') && p.endsWith('"') ? p.slice(1, -1) : p;
  let oldPath = null;
  for (const line of diff.split(`
`)) {
    if (line.startsWith("--- ")) {
      const p = unquote(line.slice(4).replace(/\t.*$/, ""));
      oldPath = p === "/dev/null" ? null : p.replace(/^a\//, "");
    } else if (line.startsWith("+++ ")) {
      const p = unquote(line.slice(4).replace(/\t.*$/, ""));
      if (p === "/dev/null") {
        if (oldPath !== null)
          files.add(oldPath);
      } else
        files.add(p.replace(/^b\//, ""));
      oldPath = null;
    }
  }
  return files;
}
function validateFindings(input, files) {
  if (!isRecord2(input))
    return { ok: false, errors: ["reply must be an object with a findings array"] };
  const errors = unknownKeys(input, ["findings"], "reply");
  const list = input["findings"];
  if (!Array.isArray(list)) {
    return { ok: false, errors: [...errors, "findings must be an array"] };
  }
  const out = [];
  list.forEach((f, i) => {
    const at = `findings[${i}]`;
    if (!isRecord2(f)) {
      errors.push(`${at}: must be an object`);
      return;
    }
    errors.push(...unknownKeys(f, ["severity", "file", "line", "claim", "why"], at));
    if (!SEVERITIES.includes(f["severity"]))
      errors.push(`${at}: severity must be one of ${SEVERITIES.join(", ")}`);
    if (!nonEmpty(f["file"]))
      errors.push(`${at}: file must be a non-empty string`);
    else if (!files.has(f["file"]))
      errors.push(`${at}: file "${f["file"]}" is not in the diff`);
    const line = f["line"];
    if (line !== undefined && !(Number.isInteger(line) && line > 0))
      errors.push(`${at}: line must be a positive integer`);
    if (!nonEmpty(f["claim"]))
      errors.push(`${at}: claim must be a non-empty string`);
    if (!nonEmpty(f["why"]))
      errors.push(`${at}: why must be a non-empty string`);
    out.push(f);
  });
  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: out };
}
function validateAnswers(input, itemIds) {
  if (!isRecord2(input))
    return { ok: false, errors: ["reply must be an object with an answers array"] };
  const errors = unknownKeys(input, ["answers"], "reply");
  const list = input["answers"];
  if (!Array.isArray(list)) {
    return { ok: false, errors: [...errors, "answers must be an array"] };
  }
  const known = new Set(itemIds);
  const seen = new Set;
  const out = [];
  list.forEach((a, i) => {
    const at = `answers[${i}]`;
    if (!isRecord2(a)) {
      errors.push(`${at}: must be an object`);
      return;
    }
    errors.push(...unknownKeys(a, ["id", "action", "reply"], at));
    const id = a["id"];
    if (!nonEmpty(id))
      errors.push(`${at}: id must be a non-empty string`);
    else if (!known.has(id))
      errors.push(`${at}: id "${id}" is not an open item`);
    else if (seen.has(id))
      errors.push(`${at}: duplicate id "${id}"`);
    else
      seen.add(id);
    if (!ANSWER_ACTIONS.includes(a["action"]))
      errors.push(`${at}: action must be one of ${ANSWER_ACTIONS.join(", ")}`);
    if (!nonEmpty(a["reply"]))
      errors.push(`${at}: reply must be a non-empty string`);
    out.push(a);
  });
  for (const id of itemIds)
    if (!seen.has(id))
      errors.push(`item "${id}" has no answer`);
  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: out };
}
function parseItemIds(input) {
  if (!Array.isArray(input) || !input.every(nonEmpty))
    return { ok: false, errors: ["items must be a JSON array of non-empty id strings"] };
  return { ok: true, value: input };
}

// node_modules/@osdlc/review-state/dist/store.js
import { existsSync as existsSync3 } from "node:fs";
import { tmpdir as tmpdir5 } from "node:os";
import { join as join5 } from "node:path";

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/sync.js
import { existsSync as existsSync2, mkdirSync as mkdirSync2, realpathSync as realpathSync2 } from "node:fs";
import { basename as basename2, dirname as dirname2, join as join4, resolve as resolve4 } from "node:path";

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/sync.js
import { spawnSync as spawnSync2 } from "node:child_process";
import { accessSync as accessSync4, constants as constants4, mkdtempSync as mkdtempSync2, readFileSync as readFileSync2, rmSync as rmSync2, statSync as statSync4, writeFileSync as writeFileSync2 } from "node:fs";
import { tmpdir as tmpdir3 } from "node:os";
import { join as join3 } from "node:path";

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/node_modules/@osdlc/result/dist/index.js
function ok2(value) {
  return { ok: true, value };
}
function err2(error) {
  return { ok: false, error };
}
class FailureError4 extends Error {
  failure;
  constructor(failure) {
    super(failure.message, failure.cause === undefined ? undefined : { cause: failure.cause });
    this.name = "FailureError";
    this.failure = failure;
  }
}
function isFailure4(x) {
  return typeof x === "object" && x !== null && typeof x.kind === "string" && typeof x.message === "string";
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/result.js
function runFailed2(result, isAnswer = () => false) {
  if (result.neverExited === true || result.outputIncomplete === true)
    return true;
  return result.exitCode !== 0 && !isAnswer(result);
}
function stderrOrError2(result) {
  return result.stderr.trim() || (result.error?.trim() ?? "");
}
function failureText2(result, opts = {}) {
  const stderr = stderrOrError2(result);
  const stdout = result.stdout.toString().trim();
  if (opts.both === true)
    return [stderr, stdout].filter(Boolean).join(`
`);
  return stderr || stdout || `exit ${result.exitCode}`;
}
function firstLine2(text, fallback = "") {
  return text.split(`
`).map((l) => l.trim()).find((l) => l !== "") ?? fallback;
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/failure.js
function classifyFailure2(result, context = {}) {
  const ok = context.okExitCodes ?? [0];
  if (result.neverExited !== true && ok.includes(result.exitCode))
    return null;
  return buildFailure2(result, context);
}
function classifyFailed2(failed, options) {
  const context = { binary: options.binary, argv: failed.argv };
  const failure = failed.binary === undefined ? classifyFailure2(failed.result, context) ?? failed.failure : failed.failure;
  const base = { ...failure, cause: failed };
  if (failure.kind === "not-installed" && options.installHint !== undefined) {
    return { ...base, hint: options.installHint };
  }
  return base;
}
function buildFailure2(result, context) {
  const { binary } = context;
  const subject = binary === undefined ? "The command" : `\`${binary}\``;
  const base = {
    binary,
    argv: [...context.argv ?? []],
    exitCode: result.neverExited === true ? null : result.exitCode,
    ...result.signal === undefined ? {} : { signal: result.signal }
  };
  const error = result.error ?? "";
  const detail = error === "" ? undefined : error;
  const make = (kind, message, extra) => ({
    kind,
    message,
    ...extra === undefined ? {} : { detail: extra },
    ...base
  });
  if (result.neverExited === true) {
    switch (result.reason) {
      case "spawn":
        return spawnFailure3(error, subject, make);
      case "timeout":
        return make("timeout", `${subject} timed out and was stopped.`, detail);
      case "output":
        return make("output-cap", `${subject} wrote more output than allowed and was stopped.`, detail);
      case "abort":
        return make("aborted", `${subject} was stopped before it finished.`, detail);
      case "signal":
        return make("signal", result.signal ? `${subject} was ended by ${result.signal}.` : `${subject} was ended by a signal.`, detail);
      default:
        return make("spawn", `${subject} did not run.`, detail);
    }
  }
  const full = failureText2(withStreams2(result), { both: true });
  const first = firstLine2(failureText2(withStreams2(result)), `exit ${result.exitCode}`);
  return make("exit", first, full === "" ? undefined : full);
}
function spawnFailure3(error, subject, make) {
  const detail = error === "" ? undefined : error;
  if (/: cwd /.test(error)) {
    const dir = /cwd ("(?:[^"\\]|\\.)*")/.exec(error)?.[1];
    if (/\bEACCES: cwd /.test(error)) {
      return make("bad-cwd", dir === undefined ? "The working directory cannot be entered: permission denied." : `The working directory ${dir} cannot be entered: permission denied.`, detail);
    }
    return make("bad-cwd", dir === undefined ? "The working directory is missing or is not a directory." : `The working directory ${dir} is missing or is not a directory.`, detail);
  }
  if (/\bENOENT\b|Executable not found in \$PATH/.test(error)) {
    return make("not-installed", `${subject} is not installed or not on PATH.`, detail);
  }
  if (/\b(EACCES|EPERM|ENOEXEC)\b/.test(error)) {
    return make("not-executable", `${subject} cannot be run: permission denied or not an executable.`, detail);
  }
  return make("spawn", `${subject} could not be started.`, detail);
}
function withStreams2(result) {
  return {
    exitCode: result.exitCode,
    stdout: result.stdout?.toString() ?? "",
    stderr: result.stderr ?? "",
    error: result.error
  };
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/quote.js
var INERT2 = /^[A-Za-z0-9_@%+=:,./-]+$/;
function shellQuote3(word) {
  if (INERT2.test(word))
    return word;
  return quoted2(word);
}
function shellJoin3(argv) {
  return argv.map((w, i) => i === 0 && w.includes("=") ? quoted2(w) : shellQuote3(w)).join(" ");
}
function quoted2(word) {
  return `'${word.replace(/['\\]/g, (c) => c === "'" ? `'\\''` : `'\\\\'`)}'`;
}
var CMD_META2 = /[()[\]%!^"`<>&|;, *?]/g;
function cmdArg2(arg, doubleEscape = false) {
  const msvcrt = `"${arg.replace(/(\\*)"/g, "$1$1\\\"").replace(/(\\*)$/, "$1$1")}"`;
  const once = msvcrt.replace(CMD_META2, "^$&");
  return doubleEscape ? once.replace(CMD_META2, "^$&") : once;
}
function cmdCommand2(command) {
  return command.replace(CMD_META2, "^$&");
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/which.js
import { accessSync as accessSync3, constants as constants3, statSync as statSync3 } from "node:fs";
import { posix as posix2, resolve as resolve3, win32 as win322 } from "node:path";
var DEFAULT_PATHEXT2 = ".COM;.EXE;.BAT;.CMD";
function which2(binary, opts = {}) {
  const cwd = opts.cwd ?? process.cwd();
  if (binary === "")
    return;
  const platform = opts.platform ?? process.platform;
  if (opts.absolutePathOnly === true && !hasSeparator2(binary, platform)) {
    const windows = platform === "win32";
    const candidates = absolutePathCandidates2(binary, {
      path: envOverride2(opts.env, "PATH", platform),
      pathext: envOverride2(opts.env, "PATHEXT", platform),
      platform
    });
    for (const candidate of candidates) {
      const found = windows ? file2(candidate) : executable2(candidate);
      if (found !== undefined)
        return found;
    }
    return;
  }
  if (platform === "win32")
    return whichWindows2(binary, cwd, opts.env);
  if (binary.includes("/"))
    return executable2(resolve3(cwd, binary));
  const path = envOverride2(opts.env, "PATH", platform);
  for (const dir of (path ?? "/usr/bin:/bin").split(":")) {
    const found = executable2(resolve3(cwd, dir, binary));
    if (found !== undefined)
      return found;
  }
  return;
}
function whichWindows2(binary, cwd, env) {
  const names = pathextSuffixes2(binary, envOverride2(env, "PATHEXT", "win32")).map((suffix) => binary + suffix);
  const dirs = /[\\/]/.test(binary) ? [""] : windowsPathDirs2(envOverride2(env, "PATH", "win32") ?? "").filter((d) => d !== "");
  for (const dir of dirs) {
    for (const name of names) {
      const found = file2(resolve3(cwd, dir, name));
      if (found !== undefined)
        return found;
    }
  }
  return;
}
function envOverride2(env, name, platform) {
  if (platform !== "win32")
    return env !== undefined && name in env ? env[name] : process.env[name];
  if (env !== undefined) {
    const key = Object.keys(env).find((k) => k.toUpperCase() === name);
    if (key !== undefined)
      return env[key];
  }
  return process.env[name];
}
function executable2(p) {
  try {
    accessSync3(p, constants3.X_OK);
    return statSync3(p).isFile() ? p : undefined;
  } catch {
    return;
  }
}
function file2(p) {
  try {
    return statSync3(p).isFile() ? p : undefined;
  } catch {
    return;
  }
}
function absolutePathCandidates2(binary, opts) {
  const platform = opts.platform ?? process.platform;
  const windows = platform === "win32";
  if (binary === "" || hasSeparator2(binary, platform))
    return [];
  const path = opts.path ?? (windows ? undefined : "/usr/bin:/bin");
  if (path === undefined)
    return [];
  const suffixes = windows ? pathextSuffixes2(binary, opts.pathext) : [""];
  const join = windows ? win322.join : posix2.join;
  const out = [];
  for (const dir of windows ? windowsPathDirs2(path) : path.split(":")) {
    if (!isAbsoluteEntry2(dir, windows))
      continue;
    for (const suffix of suffixes)
      out.push(join(dir, binary + suffix));
  }
  return out;
}
function pathextSuffixes2(binary, pathext) {
  const exts = (pathext || DEFAULT_PATHEXT2).split(";").filter((e) => e !== "");
  const lower = binary.toLowerCase();
  return exts.some((e) => lower.endsWith(e.toLowerCase())) ? [""] : exts;
}
function windowsPathDirs2(path) {
  return path.split(";").map(unquoted2);
}
function unquoted2(entry) {
  return /^".*"$/.test(entry) ? entry.slice(1, -1) : entry;
}
function hasSeparator2(binary, platform) {
  return binary.includes("/") || platform === "win32" && binary.includes("\\");
}
function isAbsoluteEntry2(dir, windows) {
  if (!windows)
    return dir.startsWith("/");
  return /^[a-z]:[\\/]/i.test(dir) || dir.startsWith("\\\\") || dir.startsWith("//");
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/spawn-plan.js
function spawnPlan2(binary, argv, opts) {
  const platform = opts.platform ?? process.platform;
  if (platform !== "win32")
    return { file: binary, args: [...argv] };
  const resolved = which2(binary, { cwd: opts.cwd, env: opts.env, platform });
  if (resolved === undefined)
    return { refusal: `spawn ${binary} ENOENT` };
  if (!/\.(cmd|bat)$/i.test(resolved))
    return { file: resolved, args: [...argv] };
  const broken = argv.findIndex((a) => /[\r\n]/.test(a));
  if (broken !== -1) {
    return {
      refusal: `spawn ${binary} EINVAL: argv[${broken}] holds a line break, which cmd.exe cannot pass to a batch file`
    };
  }
  const percent = argv.findIndex((a) => a.includes("%"));
  if (percent !== -1) {
    return {
      refusal: `spawn ${binary} EINVAL: argv[${percent}] holds a %, which cmd.exe would expand inside a batch file; pass it through an environment variable or a file instead`
    };
  }
  if (resolved.includes("%")) {
    return {
      refusal: `spawn ${binary} EINVAL: the batch file path ${JSON.stringify(resolved)} holds a %, which cmd.exe would expand`
    };
  }
  const line = [cmdCommand2(resolved), ...argv.map((a) => cmdArg2(a, true))].join(" ");
  return {
    file: opts.comspec ?? process.env["ComSpec"] ?? "cmd.exe",
    args: ["/d", "/v:off", "/s", "/c", `"${line}"`],
    windowsVerbatimArguments: true
  };
}
function planOptions2(plan) {
  return plan.windowsVerbatimArguments === true ? { windowsVerbatimArguments: true } : {};
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/sync.js
function mergedEnv2(opts) {
  const env = { ...process.env };
  if (process.platform === "win32" && opts.env !== undefined) {
    const names = new Set(Object.keys(opts.env).map((k) => k.toUpperCase()));
    for (const key of Object.keys(env))
      if (names.has(key.toUpperCase()))
        delete env[key];
  }
  Object.assign(env, opts.env);
  for (const [key, value] of Object.entries(env))
    if (value === undefined)
      delete env[key];
  return { env };
}
var MAX_TIMER_MS2 = 2 ** 31 - 1;
function normalizeTimeout2(timeoutMs) {
  if (timeoutMs === undefined)
    return;
  return timerMs2("timeoutMs", timeoutMs, "positive");
}
var DEFAULT_SYNC_OUTPUT_CAP2 = 256 * 1024 * 1024;
function normalizeOutputCap2(maxOutputBytes) {
  if (maxOutputBytes === undefined || maxOutputBytes === Infinity)
    return maxOutputBytes;
  if (typeof maxOutputBytes !== "number") {
    throw new TypeError(`maxOutputBytes must be a number, got ${typeof maxOutputBytes}`);
  }
  if (!(maxOutputBytes > 0)) {
    throw new RangeError(`maxOutputBytes must be a positive number or Infinity, got ${maxOutputBytes}`);
  }
  return Math.ceil(maxOutputBytes);
}
function utf8Prefix2(buf, max) {
  if (buf.length <= max)
    return buf;
  let end = max;
  let lead = end;
  while (lead > 0 && lead > end - 4 && (buf[lead - 1] & 192) === 128)
    lead--;
  if (lead > 0) {
    const b = buf[lead - 1];
    const len = b >= 240 ? 4 : b >= 224 ? 3 : b >= 192 ? 2 : 1;
    if (len > 1 && lead - 1 + len > end)
      end = lead - 1;
  }
  return buf.subarray(0, end);
}
function timerMs2(name, ms, min) {
  if (ms === Infinity)
    return;
  if (typeof ms !== "number")
    throw new TypeError(`${name} must be a number, got ${typeof ms}`);
  if (min === "positive" ? !(ms > 0) : !(ms >= 0)) {
    const allowed = min === "positive" ? "a positive number" : "0 or more";
    throw new RangeError(`${name} must be ${allowed} or Infinity, got ${ms}`);
  }
  return Math.min(Math.ceil(ms), MAX_TIMER_MS2);
}
function cwdError2(spawnName, binary, argv, opts) {
  let problem;
  const denied = "EACCES: cwd %s cannot be entered";
  try {
    if (!statSync4(opts.cwd).isDirectory())
      problem = "ENOTDIR: cwd %s is not a directory";
    else if (canEnter2(opts.cwd))
      return;
    else
      problem = denied;
  } catch (e) {
    const code = e.code;
    if (code === "EACCES")
      problem = denied;
    else if (code !== "ENOENT" && code !== "ENOTDIR")
      return;
    else
      problem = "ENOENT: cwd %s does not exist";
  }
  assertNoNulByte2(binary, argv, opts.env);
  return `${spawnName} ${problem.replace("%s", JSON.stringify(opts.cwd))}`;
}
function canEnter2(dir) {
  try {
    accessSync4(dir, constants4.X_OK);
    return true;
  } catch {
    return false;
  }
}
function assertNoNulByte2(binary, argv, env) {
  const values = [
    ["binary", binary],
    ...argv.map((a, i) => [`argv[${i}]`, a]),
    ...Object.entries(env ?? {}).flatMap(([k, v]) => [
      [`env key ${JSON.stringify(k)}`, k],
      [`env.${k}`, v ?? ""]
    ])
  ];
  for (const [name, value] of values) {
    if (typeof value !== "string" || !value.includes("\x00"))
      continue;
    const e = new TypeError(`${name} must not contain a NUL byte`);
    e.code = "ERR_INVALID_ARG_VALUE";
    throw e;
  }
}
function spawnFailure4(message) {
  return {
    exitCode: 1,
    neverExited: true,
    reason: "spawn",
    stdout: "",
    stderr: "",
    error: message
  };
}
function syncStop2(proc) {
  const signal = proc.signal ?? undefined;
  const sig = signal === undefined ? {} : { signal };
  const code = proc.error?.code;
  if (code === "ETIMEDOUT")
    return { reason: "timeout", ...sig };
  if (code === "ENOBUFS")
    return { reason: "output", ...sig };
  if (signal !== undefined)
    return { reason: "signal", signal };
  return { reason: "spawn" };
}

class CommandFailed3 extends FailureError4 {
  binary;
  argv;
  result;
  get detail() {
    return failureText2(this.result, { both: true });
  }
  constructor(argv, result, binary) {
    super(buildFailure2(result, { binary, argv }));
    const stderr = stderrOrError2(result);
    const command = binary === undefined ? argv : [binary, ...argv];
    this.message = `command failed (exit ${result.exitCode}): ${shellJoin3(command)}` + (stderr ? `
${stderr}` : "");
    this.name = "CommandFailed";
    this.binary = binary;
    this.argv = argv;
    this.result = decodedResult2(result);
  }
}
function isCommandFailed2(error) {
  if (typeof error !== "object" || error === null)
    return false;
  const e = error;
  return isFailure4(e.failure) && Array.isArray(e.argv) && typeof e.result === "object" && e.result !== null;
}
var CHILD_STDIO_CORRUPTED2 = process.versions["bun"] !== undefined && process.env["NODE_ENV"] === "test";
function fromSpawnSync2(proc, stdout, stderr) {
  const code = proc.error?.code;
  return {
    exitCode: proc.status ?? 1,
    ...proc.status == null ? { neverExited: true, ...syncStop2(proc) } : {},
    ...proc.status != null && (code === "ETIMEDOUT" || code === "ENOBUFS") ? { outputIncomplete: true } : {},
    stdout,
    stderr,
    ...proc.error ? { error: proc.error.message } : {}
  };
}
function runViaChildRedirect2(binary, argv, opts, timeoutMs, bytes) {
  const { env } = mergedEnv2(opts);
  if (which2(binary, { cwd: opts.cwd, env: { PATH: env["PATH"] } }) === undefined) {
    return emptyStdout2(spawnFailure4(`spawnSync ${binary} ENOENT`), bytes);
  }
  const dir = mkdtempSync2(join3(tmpdir3(), "command-seam-"));
  try {
    const inFile = join3(dir, "in");
    const outFile = join3(dir, "out");
    const errFile = join3(dir, "err");
    writeFileSync2(inFile, opts.input ?? "");
    const proc = spawnSync2("/bin/sh", [
      "-c",
      'i="$1"; o="$2"; e="$3"; shift 3; exec "$@" <"$i" >"$o" 2>"$e"',
      "sh",
      inFile,
      outFile,
      errFile,
      binary,
      ...argv
    ], {
      cwd: opts.cwd,
      timeout: timeoutMs,
      killSignal: "SIGKILL",
      env
    });
    const readOrEmpty = (p) => {
      try {
        return readFileSync2(p);
      } catch {
        return Buffer.alloc(0);
      }
    };
    const stdout = readOrEmpty(outFile);
    return fromSpawnSync2(proc, bytes ? stdout : stdout.toString(), readOrEmpty(errFile).toString());
  } finally {
    rmSync2(dir, { recursive: true, force: true });
  }
}
function spawnRunner2(binary, options = {}) {
  return {
    binary,
    run: (argv, opts) => runSync2(binary, argv, opts, false, options)
  };
}
function lookupBinary2(binary, options, opts) {
  if (options.absolutePathOnly !== true || hasSeparator2(binary, process.platform))
    return binary;
  return which2(binary, { env: opts.env, absolutePathOnly: true });
}
function notOnAbsolutePath2(spawnName, binary) {
  return `${spawnName} ${binary} ENOENT: not found on an absolute PATH entry`;
}
function prepareSpawn2(spawnName, binary, argv, opts, options) {
  const target = lookupBinary2(binary, options, opts);
  if (target === undefined)
    return { refusal: notOnAbsolutePath2(spawnName, binary) };
  const cwdMessage = cwdError2(`${spawnName} ${target}`, target, argv, opts);
  if (cwdMessage !== undefined)
    return { refusal: cwdMessage };
  const plan = spawnPlan2(target, argv, opts);
  return "refusal" in plan ? plan : { target, plan };
}
function spawnRunnerBytes2(binary, options = {}) {
  return {
    binary,
    run: (argv, opts) => runSync2(binary, argv, opts, true, options)
  };
}
function runSync2(binary, argv, opts, bytes, options) {
  const timeoutMs = normalizeTimeout2(opts.timeoutMs);
  const cap = normalizeOutputCap2(opts.maxOutputBytes) ?? DEFAULT_SYNC_OUTPUT_CAP2;
  const prepared = prepareSpawn2("spawnSync", binary, argv, opts, options);
  if ("refusal" in prepared)
    return emptyStdout2(spawnFailure4(prepared.refusal), bytes);
  const { target, plan } = prepared;
  if (CHILD_STDIO_CORRUPTED2)
    return runViaChildRedirect2(target, argv, opts, timeoutMs, bytes);
  const proc = spawnSync2(plan.file, plan.args, {
    ...planOptions2(plan),
    cwd: opts.cwd,
    maxBuffer: cap,
    timeout: timeoutMs,
    killSignal: "SIGKILL",
    input: opts.input,
    ...mergedEnv2(opts)
  });
  const text = (b) => b == null ? "" : (b.length > cap ? utf8Prefix2(b, cap) : b).toString();
  const capped = proc.error?.code === "ENOBUFS";
  const stderr = capped ? text(proc.stderr) : proc.stderr?.toString() ?? "";
  if (bytes) {
    const out = proc.stdout ?? Buffer.alloc(0);
    return fromSpawnSync2(proc, out.length > cap ? out.subarray(0, cap) : out, stderr);
  }
  return fromSpawnSync2(proc, capped ? text(proc.stdout) : proc.stdout?.toString() ?? "", stderr);
}
function emptyStdout2(result, bytes) {
  return bytes ? { ...result, stdout: Buffer.alloc(0) } : result;
}
function decodedResult2(result) {
  const { stdout } = result;
  return typeof stdout === "string" ? result : { ...result, stdout: stdout.toString() };
}
// node_modules/@osdlc/ref-lease/node_modules/@osdlc/command-seam/dist/facade.js
function methodFacade2(client, wrap) {
  return new Proxy(client, {
    get(target, prop) {
      const value = Reflect.get(target, prop);
      if (typeof value !== "function")
        return value;
      const method = value;
      const name = String(prop);
      return (...args) => wrap(() => method.apply(target, args), name);
    }
  });
}
function tryMethods2(client, recognize) {
  return methodFacade2(client, (call) => {
    try {
      return ok2(call());
    } catch (error) {
      const failure = recognize(error);
      if (failure !== null)
        return err2(failure);
      throw error;
    }
  });
}
function notAnOption2(value, reject) {
  if (value.startsWith("-"))
    throw reject(value);
  return value;
}
// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/cat-file.js
var DEFAULT_CHUNK_BYTES2 = 64 * 1024 * 1024;
var CHECK_NAMES2 = 1e4;
var OBJECT_OVERHEAD2 = 160;
var BINARY_WINDOW2 = 8000;
function checkNames2(names) {
  const unique = new Set;
  for (const name of names) {
    if (typeof name !== "string" || name === "" || /[\n\0]|\r$/.test(name)) {
      throw new TypeError(`typed-git: catFileBatch: a name must be a non-empty string with no newline, NUL or trailing CR (got ${JSON.stringify(name)})`);
    }
    unique.add(name);
  }
  return [...unique];
}
function limit2(option, value, fallback, zeroOk) {
  const n = value ?? fallback;
  if (typeof n !== "number" || Number.isNaN(n) || n < 0 || !zeroOk && n === 0) {
    throw new TypeError(`typed-git: catFileBatch: ${option} must be a ${zeroOk ? "non-negative" : "positive"} number (got ${JSON.stringify(n)})`);
  }
  return n;
}
function parseCheck2(stdout, names, out) {
  const lines = stdout.toString("utf8").split(`
`);
  lines.pop();
  if (lines.length !== names.length) {
    throw new Error(`typed-git: catFileBatch: git answered ${lines.length} lines for ${names.length} names`);
  }
  const found = [];
  lines.forEach((line, i) => {
    const name = names[i];
    if (line.endsWith(" missing") || line.endsWith(" ambiguous")) {
      out.set(name, { kind: "missing" });
      return;
    }
    const m = /^([0-9a-f]+) (\S+) (\d+)$/.exec(line);
    if (m === null) {
      throw new Error(`typed-git: catFileBatch: cannot read git's answer for ${name}: ${line}`);
    }
    found.push({ name, sha: m[1], type: m[2], size: Number(m[3]) });
  });
  return found;
}
function parseContent2(stdout, blobs) {
  const out = new Map;
  let at = 0;
  for (const b of blobs) {
    const eol = stdout.indexOf(10, at);
    if (eol < 0)
      throw new Error(`typed-git: catFileBatch: git's output for ${b.name} is cut short`);
    const header = stdout.toString("utf8", at, eol);
    if (header !== `${b.sha} blob ${b.size}`) {
      throw new Error(`typed-git: catFileBatch: unexpected header for ${b.name} (expected "${b.sha} blob ${b.size}", got "${header}")`);
    }
    const start = eol + 1;
    const end = start + b.size;
    if (end >= stdout.length) {
      throw new Error(`typed-git: catFileBatch: git's output for ${b.name} is cut short`);
    }
    const bytes = stdout.subarray(start, end);
    const binary = bytes.subarray(0, BINARY_WINDOW2).includes(0);
    out.set(b.name, { kind: binary ? "binary" : "text", sha: b.sha, size: b.size, bytes });
    at = end + 1;
  }
  return out;
}
function inOrder2(names, entries) {
  const out = new Map;
  for (const name of names)
    out.set(name, entries.get(name));
  return out;
}
function* planCatFileBatch2(names, opts = {}) {
  const unique = checkNames2(names);
  const maxBytes = limit2("maxBytes", opts.maxBytes, Infinity, true);
  const chunkBytes = limit2("chunkBytes", opts.chunkBytes, DEFAULT_CHUNK_BYTES2, false);
  const settled = new Map;
  const wanted = [];
  for (let i = 0;i < unique.length; i += CHECK_NAMES2) {
    const part = unique.slice(i, i + CHECK_NAMES2);
    const stdout = yield {
      type: "run",
      argv: ["cat-file", "--batch-check"],
      input: part.join(`
`) + `
`,
      maxOutputBytes: undefined
    };
    for (const f of parseCheck2(stdout, part, settled)) {
      if (f.type !== "blob") {
        settled.set(f.name, { kind: "not-blob", type: f.type, sha: f.sha, size: f.size });
      } else if (f.size > maxBytes) {
        settled.set(f.name, { kind: "too-large", sha: f.sha, size: f.size });
      } else {
        wanted.push(f);
      }
    }
  }
  let group = [];
  let groupBytes = 0;
  const groups = [];
  for (const f of wanted) {
    if (group.length > 0 && groupBytes + f.size > chunkBytes) {
      groups.push(group);
      group = [];
      groupBytes = 0;
    }
    group.push(f);
    groupBytes += f.size;
  }
  if (group.length > 0)
    groups.push(group);
  if (groups.length === 0) {
    yield { type: "chunk", entries: settled };
    return;
  }
  let first = true;
  for (const g of groups) {
    const stdout = yield {
      type: "run",
      argv: ["cat-file", "--batch"],
      input: g.map((f) => f.sha).join(`
`) + `
`,
      maxOutputBytes: g.reduce((sum, f) => sum + f.size + OBJECT_OVERHEAD2, 0)
    };
    const entries = parseContent2(stdout, g);
    if (first)
      for (const [name, entry] of settled)
        entries.set(name, entry);
    first = false;
    yield { type: "chunk", entries };
  }
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/node_modules/@osdlc/result/dist/index.js
class FailureError5 extends Error {
  failure;
  constructor(failure) {
    super(failure.message, failure.cause === undefined ? undefined : { cause: failure.cause });
    this.name = "FailureError";
    this.failure = failure;
  }
}
function isFailure5(x) {
  return typeof x === "object" && x !== null && typeof x.kind === "string" && typeof x.message === "string";
}
function describe2(failure) {
  return failure.hint === undefined || failure.hint === "" ? failure.message : `${failure.message} ${failure.hint}`;
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/failure.js
class UnreadableLine2 extends CommandFailed3 {
  line;
  constructor(argv, result, line) {
    super(argv, result);
    this.line = line;
  }
}
var INSTALL_HINT3 = "Install git from https://git-scm.com.";
function classifyGitFailure2(failed) {
  const failure = classifyRun2(failed);
  return failed instanceof UnreadableLine2 ? { ...failure, unreadable: failed.line } : failure;
}
function classifyRun2(failed) {
  const base = classifyFailed2(failed, { binary: "git", installHint: INSTALL_HINT3 });
  if (base.kind !== "exit")
    return base;
  const text = `${failed.result.stderr}
${failed.result.stdout}`;
  const remote = /No such remote:? '([^']+)'/.exec(text)?.[1];
  const notARemote = /fatal: '([^']+)' does not appear to be a git repository/.exec(text)?.[1];
  if (/not a git repository/i.test(text)) {
    return {
      ...base,
      kind: "not-a-repo",
      message: "This is not a git repository.",
      hint: "Run it inside a git repository, or create one with `git init`."
    };
  }
  if (/No such remote/.test(text)) {
    return {
      ...base,
      kind: "no-remote",
      message: remote === undefined ? "That remote does not exist." : `The remote '${remote}' does not exist.`,
      hint: "List the remotes with `git remote -v`."
    };
  }
  const status = /unable to access[^\n]*returned error: (\d{3})/.exec(text)?.[1];
  if (/Authentication failed|Permission denied \(publickey\)|could not read (Username|Password)/i.test(text) || status === "401" || status === "403") {
    return {
      ...base,
      kind: "not-authenticated",
      message: "The remote refused the credentials.",
      hint: "Check that you are signed in to the host, or that your SSH key is added."
    };
  }
  if (status === "404") {
    return {
      ...base,
      kind: "not-found",
      message: "The remote repository was not found, or you cannot see it.",
      hint: "Check the remote URL, and that your account can see the repository."
    };
  }
  if (/unable to access[^\n]*SSL certificate problem|SSL certificate problem/i.test(text)) {
    return {
      ...base,
      kind: "tls",
      message: "The remote's TLS certificate could not be verified.",
      hint: "Check the system clock and CA certificates, or the remote's certificate."
    };
  }
  if (notARemote !== undefined) {
    return {
      ...base,
      kind: "no-remote",
      message: `The remote '${notARemote}' does not exist or is not a git repository.`,
      hint: "List the remotes with `git remote -v`."
    };
  }
  if (/Could not read from remote repository|Could not resolve host|unable to access/.test(text)) {
    return {
      ...base,
      kind: "remote-unreachable",
      message: "The remote could not be reached.",
      hint: "Check your network connection and the remote URL."
    };
  }
  return base;
}
function gitVerb2(argv) {
  for (let i = 0;i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-c" || arg === "-C")
      i++;
    else if (!arg.startsWith("-"))
      return arg;
  }
  return;
}
function describeGitFailure2(failure) {
  const verb = gitVerb2(failure.argv);
  const line = describe2(failure);
  return verb === undefined ? `git: ${line}` : `git ${verb}: ${line}`;
}
function gitFailureError2(error) {
  if (!isCommandFailed2(error))
    return error;
  const failure = classifyGitFailure2(error);
  const thrown = new FailureError5(failure);
  thrown.message = describeGitFailure2(failure);
  return thrown;
}
function thrownGitFailure2(error) {
  if (isCommandFailed2(error))
    return classifyGitFailure2(error);
  if (typeof error === "object" && error !== null) {
    const carried = error.failure;
    if (isFailure5(carried))
      return carried;
  }
  return null;
}

class UnsupportedRequest2 extends Error {
  kind;
  constructor(kind, backend) {
    super(`${backend} cannot perform '${kind}'`);
    this.name = "UnsupportedRequest";
    this.kind = kind;
  }
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/git-version.js
import { tmpdir as tmpdir4 } from "node:os";

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/verbs.js
import { normalize as normalize2 } from "node:path";
function gate2(verb, result, argv) {
  try {
    if (runFailed2(result, (r) => verb.absent.includes(r.exitCode))) {
      throw new CommandFailed3(argv ?? verb.argv, result);
    }
    return verb.parse(result, argv ?? verb.argv);
  } catch (error) {
    throw gitFailureError2(error);
  }
}
function gateBytes2(result, argv) {
  try {
    if (runFailed2(result))
      throw new CommandFailed3(argv, result);
    return result;
  } catch (error) {
    throw gitFailureError2(error);
  }
}
function bytesRunnerFor2(opts, spawnDefault) {
  return opts.bytesRunner ?? (opts.runner === undefined ? spawnDefault() : undefined);
}
function mergeEnv2(base, call) {
  if (base === undefined)
    return call;
  if (call === undefined)
    return base;
  return { ...base, ...call };
}
function configPrefix2(entries) {
  const argv = [];
  for (const [key, value] of entries ?? []) {
    if (key === "" || !key.includes(".") || key.startsWith("-") || key.startsWith(".") || key.endsWith(".") || /[=\n]/.test(key)) {
      throw new TypeError(`typed-git: config: key must be <section>.<name>, without "=" (got ${JSON.stringify(key)})`);
    }
    argv.push("-c", `${key}=${value}`);
  }
  return argv;
}
function splitTrailingOptions2(args) {
  const last = args[args.length - 1];
  if (last !== undefined && typeof last !== "string") {
    return [args.slice(0, -1), last];
  }
  return [args, {}];
}
function repoPrefix2(gitDir, workTree) {
  const prefix = [];
  if (gitDir !== undefined)
    prefix.push(`--git-dir=${gitDir}`);
  if (workTree !== undefined)
    prefix.push(`--work-tree=${workTree}`);
  return prefix;
}
function trimmedOrNull2(r) {
  if (r.exitCode !== 0)
    return null;
  const out = r.stdout.trim();
  return out === "" ? null : out;
}
function nativePath2(path) {
  return process.platform === "win32" ? normalize2(path) : path;
}
function pathOrNull2(r) {
  const out = trimmedOrNull2(r);
  return out === null ? null : nativePath2(out);
}
function splitLines2(out) {
  return out.split(`
`).filter((l) => l.trim() !== "");
}
function lines2(r) {
  if (r.exitCode !== 0)
    return [];
  return splitLines2(r.stdout);
}
function trimmedLines2(r) {
  return lines2(r).map((l) => l.trim());
}
function nulFields2(r) {
  return r.stdout.split("\x00").filter((f) => f !== "");
}
function nameStatusEntries2(r) {
  const fields = nulFields2(r);
  const out = [];
  for (let i = 0;i < fields.length; ) {
    const status = fields[i];
    const renamed = status.startsWith("R") || status.startsWith("C");
    const path = fields[i + (renamed ? 2 : 1)];
    if (path === undefined)
      break;
    out.push(renamed ? { status, path, from: fields[i + 1] } : { status, path });
    i += renamed ? 3 : 2;
  }
  return out;
}
function nothing3() {}
var NONE2 = [];
function positional2(verb, param, value) {
  const message = (v) => `typed-git: ${verb}: ${param} must not start with "-" (got ${JSON.stringify(v)})`;
  return notAnOption2(value, (v) => new TypeError(message(v)));
}
function configKey2(verb, key) {
  positional2(verb, "key", key);
  if (!key.includes(".") || key.startsWith(".") || key.endsWith(".")) {
    throw new TypeError(`typed-git: ${verb}: key must be <section>.<name> (got ${JSON.stringify(key)})`);
  }
  return key;
}
function depthArg2(verb, depth) {
  if (!Number.isSafeInteger(depth) || depth < 1) {
    throw new TypeError(`typed-git: ${verb}: depth must be a positive integer (got ${shown2(depth)})`);
  }
  return `--depth=${depth}`;
}
function optionalPositional2(verb, param, value) {
  return value === undefined ? undefined : positional2(verb, param, value);
}
function pushRevAndPaths2(argv, rev, paths) {
  pushRevsAndPaths2(argv, rev === undefined ? [] : [rev], paths);
}
function pushRevsAndPaths2(argv, revs, paths) {
  argv.push(...revs);
  if (revs.length > 0 || paths !== undefined && paths.length > 0)
    argv.push("--");
  argv.push(...paths ?? []);
}
var PLAIN_PATCH2 = [
  "--no-color",
  "--no-ext-diff",
  "--no-textconv",
  "--src-prefix=a/",
  "--dst-prefix=b/",
  "--no-relative",
  "--submodule=short",
  "--inter-hunk-context=0"
];
var PLAIN_PATCH_ENV2 = Object.freeze({
  GIT_DIFF_OPTS: undefined
});
var DEFAULT_CONTEXT2 = 3;
function unifiedArg2(verb, context) {
  return countArg2(verb, "context", "unified", context ?? DEFAULT_CONTEXT2);
}
function countArg2(verb, name, flag, n, least = 0) {
  if (!Number.isSafeInteger(n) || n < least) {
    const kind = least === 0 ? "a non-negative" : "a positive";
    throw new TypeError(`typed-git: ${verb}: ${name} must be ${kind} integer (got ${shown2(n)})`);
  }
  return `--${flag}=${n}`;
}
function maxCountArg2(verb, n) {
  return countArg2(verb, "maxCount", "max-count", n);
}
function shown2(value) {
  return typeof value === "number" ? String(value) : JSON.stringify(value);
}
var DIGITS2 = /^[0-9]+$/;
var C_LOCALE2 = Object.freeze({ LC_ALL: "C" });
function showAtRev2(rev, relPath) {
  return {
    argv: ["show", `${positional2("showAtRev", "rev", rev)}:${relPath}`, "--"],
    absent: [128],
    parse: (r) => r.exitCode === 0 ? r.stdout : null
  };
}
function showAtRevChecked2(rev, relPath) {
  return {
    argv: ["show", `${positional2("showAtRevChecked", "rev", rev)}:${relPath}`, "--"],
    absent: NONE2,
    parse: (r) => r.stdout
  };
}
function revParse2(...args) {
  return { argv: ["rev-parse", ...args], absent: [1], parse: trimmedOrNull2 };
}
function resolveRef2(ref) {
  return {
    argv: ["rev-parse", "--verify", "--quiet", positional2("resolveRef", "ref", ref)],
    absent: [1],
    parse: trimmedOrNull2
  };
}
function headRef2() {
  return {
    argv: ["rev-parse", "--abbrev-ref", "HEAD"],
    absent: NONE2,
    parse: trimmedOrNull2
  };
}
function topLevel2() {
  return { argv: ["rev-parse", "--show-toplevel"], absent: [128], parse: pathOrNull2 };
}
function gitCommonDir2() {
  return {
    argv: ["rev-parse", "--path-format=absolute", "--git-common-dir"],
    absent: [128],
    parse: pathOrNull2
  };
}
function gitDir2() {
  return { argv: ["rev-parse", "--absolute-git-dir"], absent: [128], parse: pathOrNull2 };
}
function symbolicRef2(ref) {
  return {
    argv: ["symbolic-ref", positional2("symbolicRef", "ref", ref)],
    absent: [128],
    parse: trimmedOrNull2
  };
}
function currentBranch2() {
  return { argv: ["branch", "--show-current"], absent: NONE2, parse: trimmedOrNull2 };
}
function statusPorcelain2(opts = {}) {
  const argv = ["status", "--porcelain", "--untracked-files=normal"];
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: NONE2,
    parse: (r) => lines2(r).map((l) => l.replace(/\r$/, ""))
  };
}
function statusEntries2(opts = {}) {
  const argv = ["status", "--porcelain", "-z", "--untracked-files=all"];
  if (opts.ignored === true)
    argv.push("--ignored");
  return {
    argv,
    absent: NONE2,
    parse(r) {
      const fields = nulFields2(r);
      const out = [];
      for (let i = 0;i < fields.length; i++) {
        const f = fields[i];
        if (f.length < 4)
          continue;
        const x = f[0];
        const y = f[1];
        out.push({ x, y, path: f.slice(3) });
        if (x === "R" || x === "C" || y === "R" || y === "C")
          i++;
      }
      return out;
    }
  };
}
var UNTRACKED_MODES2 = new Set(["all", "normal", "no"]);
function statusReport2(opts = {}) {
  const mode = opts.untrackedFiles ?? "all";
  if (!UNTRACKED_MODES2.has(mode)) {
    throw new TypeError(`typed-git: statusReport: untrackedFiles must be all, normal or no (got ${JSON.stringify(mode)})`);
  }
  const argv = [
    "status",
    "--porcelain=v2",
    "--branch",
    "-z",
    `--untracked-files=${mode}`,
    opts.noRenames ? "--no-renames" : "--renames",
    "--ahead-behind"
  ];
  if (opts.ignored === true)
    argv.push("--ignored");
  argv.push(...ignoreSubmodulesArg2("statusReport", opts.ignoreSubmodules));
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: NONE2,
    parse(r, ranArgv) {
      const report = parseStatusV22(r.stdout);
      if (report === null)
        throw new CommandFailed3(ranArgv, r);
      return report;
    }
  };
}
var CHANGE_CODES2 = new Set([".", "M", "T", "A", "D", "R", "C"]);
var CONFLICT_CODES2 = new Set(["DD", "AU", "UD", "UA", "DU", "AA", "UU"]);
var SCORE2 = /^[RC](?:100|[1-9]?[0-9])$/;
function splitFields2(record, count) {
  const out = [];
  let at = 0;
  for (let i = 0;i < count; i++) {
    const sp = record.indexOf(" ", at);
    if (sp < 0)
      return null;
    out.push(record.slice(at, sp));
    at = sp + 1;
  }
  out.push(record.slice(at));
  return out;
}
function submoduleField2(sub) {
  if (!sub.startsWith("S"))
    return null;
  return { commitChanged: sub[1] === "C", modified: sub[2] === "M", untracked: sub[3] === "U" };
}
function parseStatusV22(stdout) {
  const report = {
    branch: null,
    head: null,
    upstream: null,
    ahead: null,
    behind: null,
    entries: []
  };
  const fields = stdout.split("\x00");
  for (let i = 0;i < fields.length; i++) {
    const record = fields[i];
    if (record === "")
      continue;
    const space = record.indexOf(" ");
    if (space < 0)
      continue;
    const kind = record.slice(0, space);
    if (kind === "#") {
      const header = splitFields2(record, 2);
      if (header === null)
        continue;
      const [, key, value] = header;
      if (key === "branch.oid")
        report.head = value === "(initial)" ? null : value;
      else if (key === "branch.head")
        report.branch = value === "(detached)" ? null : value;
      else if (key === "branch.upstream")
        report.upstream = value;
      else if (key === "branch.ab") {
        const m = /^\+([0-9]+) -([0-9]+)$/.exec(value);
        if (m !== null) {
          report.ahead = Number(m[1]);
          report.behind = Number(m[2]);
        }
      }
      continue;
    }
    if (kind === "?" || kind === "!") {
      const path = record.slice(2);
      const untracked = kind === "?";
      report.entries.push({
        kind: untracked ? "untracked" : "ignored",
        path,
        from: null,
        x: kind,
        y: kind,
        staged: false,
        unstaged: false,
        untracked,
        unmerged: false,
        score: null,
        submodule: null
      });
      continue;
    }
    const width = kind === "1" ? 8 : kind === "2" ? 9 : kind === "u" ? 10 : -1;
    if (width < 0)
      continue;
    const f = splitFields2(record, width);
    if (f === null || f[width] === "")
      return null;
    const xy = f[1];
    const unmerged = kind === "u";
    const renamed = kind === "2";
    if (unmerged ? !CONFLICT_CODES2.has(xy) : xy.length !== 2)
      return null;
    const x = xy[0];
    const y = xy[1];
    if (!unmerged && !(CHANGE_CODES2.has(x) && CHANGE_CODES2.has(y)))
      return null;
    if (renamed && !SCORE2.test(f[8]))
      return null;
    const from = renamed ? fields[++i] ?? "" : null;
    if (from === "")
      return null;
    report.entries.push({
      kind: unmerged ? "unmerged" : renamed ? "renamed" : "changed",
      path: f[width],
      from,
      x,
      y,
      staged: !unmerged && x !== ".",
      unstaged: !unmerged && y !== ".",
      untracked: false,
      unmerged,
      score: renamed ? f[8] : null,
      submodule: submoduleField2(f[2])
    });
  }
  return report;
}
function gitPath2(name) {
  return {
    argv: [
      "rev-parse",
      "--path-format=absolute",
      "--git-path",
      positional2("gitPath", "name", name)
    ],
    absent: NONE2,
    parse: (r) => nativePath2(r.stdout.replace(/\r?\n$/, ""))
  };
}
function gitPaths2(names) {
  if (names.length === 0)
    throw new TypeError("typed-git: gitPaths: names must not be empty");
  const argv = ["rev-parse", "--path-format=absolute"];
  for (const name of names)
    argv.push("--git-path", positional2("gitPaths", "names", name));
  return {
    argv,
    absent: NONE2,
    parse(r, ranArgv) {
      const paths = r.stdout.split(`
`).map((l) => l.replace(/\r$/, "")).filter((l) => l !== "").map(nativePath2);
      if (paths.length !== names.length)
        throw new CommandFailed3(ranArgv, r);
      return paths;
    }
  };
}
var REPO_STATE_MARKERS2 = [
  "MERGE_HEAD",
  "rebase-merge",
  "rebase-apply",
  "rebase-apply/applying",
  "CHERRY_PICK_HEAD",
  "REVERT_HEAD",
  "BISECT_LOG"
];
function repoStateFrom2(exists, symbolicHead) {
  const [merge, rebaseMerge, rebaseApply, applying, cherryPick, revert, bisect] = exists;
  return {
    merging: merge === true,
    rebasing: rebaseMerge === true || rebaseApply === true && applying !== true,
    applyingMailbox: applying === true,
    cherryPicking: cherryPick === true,
    reverting: revert === true,
    bisecting: bisect === true,
    detached: !symbolicHead
  };
}
function branches2(pattern) {
  const argv = ["branch", "--list", "--format=%(refname:lstrip=2)"];
  if (pattern !== undefined)
    argv.push(positional2("branches", "pattern", pattern));
  return { argv, absent: NONE2, parse: trimmedLines2 };
}
function worktrees2() {
  return {
    argv: ["worktree", "list", "--porcelain", "-z"],
    absent: NONE2,
    parse: (r) => worktreeRecords2(r.stdout.split("\x00")),
    needs: "worktree list -z",
    fallback: {
      argv: ["worktree", "list", "--porcelain"],
      absent: NONE2,
      parse: (r) => worktreeRecords2(r.stdout.split(`
`))
    }
  };
}
function worktreeRecords2(lines) {
  const out = [];
  let cur = null;
  const flush = () => {
    if (cur?.path !== undefined) {
      out.push({
        path: cur.path,
        head: cur.head ?? null,
        branch: cur.branch ?? null,
        detached: cur.detached ?? false,
        bare: cur.bare ?? false,
        locked: cur.locked ?? false,
        lockReason: cur.lockReason ?? null
      });
    }
  };
  for (const line of lines) {
    if (line.startsWith("worktree ")) {
      flush();
      cur = { path: nativePath2(line.slice("worktree ".length)) };
    } else if (cur !== null && line.startsWith("HEAD ")) {
      cur.head = line.slice("HEAD ".length);
    } else if (cur !== null && line.startsWith("branch ")) {
      cur.branch = line.slice("branch ".length).replace(/^refs\/heads\//, "");
    } else if (cur !== null && line === "detached") {
      cur.detached = true;
    } else if (cur !== null && line === "bare") {
      cur.bare = true;
    } else if (cur !== null && (line === "locked" || line.startsWith("locked "))) {
      cur.locked = true;
      cur.lockReason = line.slice("locked ".length) || null;
    }
  }
  flush();
  return out;
}
function hasErrorLine2(stderr) {
  return stderr.split(`
`).some((line) => line.startsWith("error:") || line.startsWith("fatal:"));
}
function mergeBase2(a, b) {
  return {
    argv: ["merge-base", positional2("mergeBase", "a", a), positional2("mergeBase", "b", b)],
    env: C_LOCALE2,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0 && hasErrorLine2(r.stderr))
        throw new CommandFailed3(ranArgv, r);
      return trimmedOrNull2(r);
    }
  };
}
function logSubject2(ref) {
  return {
    argv: ["log", "-1", "--format=%s", positional2("logSubject", "ref", ref), "--"],
    absent: [128],
    parse(r) {
      if (r.exitCode !== 0)
        return null;
      const out = r.stdout.replace(/\n+$/, "");
      return out === "" ? null : out;
    }
  };
}
function configRead2(flags, key, opts) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push(...flags, key);
  return argv;
}
function configGet2(key, opts = {}) {
  return {
    argv: configRead2(["--get"], configKey2("configGet", key), opts),
    absent: [1],
    parse: trimmedOrNull2
  };
}
function configGetAll2(key, opts = {}) {
  return {
    argv: configRead2(["--get-all", "-z"], configKey2("configGetAll", key), opts),
    absent: [1],
    parse(r) {
      if (r.exitCode !== 0)
        return [];
      return r.stdout.split("\x00").slice(0, -1);
    }
  };
}
function configGetBool2(key, opts = {}) {
  return {
    argv: configRead2(["--type=bool", "--get"], configKey2("configGetBool", key), opts),
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return null;
      const out = r.stdout.trim();
      if (out === "true")
        return true;
      if (out === "false")
        return false;
      throw new CommandFailed3(ranArgv, r);
    }
  };
}
function objectExists2(rev) {
  return {
    argv: ["cat-file", "-e", positional2("objectExists", "rev", rev)],
    absent: [1, 128],
    parse: (r) => r.exitCode === 0
  };
}
function lsRemote2(remote, pattern, opts = {}) {
  const argv = ["ls-remote"];
  if (opts.heads)
    argv.push("--heads");
  if (opts.tags)
    argv.push("--tags");
  argv.push(positional2("lsRemote", "remote", remote));
  if (pattern !== undefined)
    argv.push(positional2("lsRemote", "pattern", pattern));
  return {
    argv,
    absent: NONE2,
    parse: (r) => parseRefRows2(splitLines2(r.stdout))
  };
}
function checkIgnore2(relPaths) {
  return {
    argv: ["check-ignore", "--stdin", "-z"],
    input: relPaths.join("\x00") + "\x00",
    absent: [1],
    parse: (r) => new Set(r.stdout.split("\x00").filter((c) => c !== ""))
  };
}
function checkIgnoreVerbose2(relPaths) {
  return {
    argv: ["check-ignore", "-v", "--stdin", "-z"],
    input: relPaths.join("\x00") + "\x00",
    absent: [1],
    parse: (r, ranArgv) => {
      const f = r.stdout.split("\x00");
      const out = [];
      for (let i = 0;i + 3 < f.length; i += 4) {
        if (!DIGITS2.test(f[i + 1]))
          throw new CommandFailed3(ranArgv, r);
        out.push({ source: f[i], line: Number(f[i + 1]), pattern: f[i + 2], path: f[i + 3] });
      }
      return out;
    }
  };
}
function checkAttr2(attrs, relPaths) {
  return {
    argv: ["check-attr", "--stdin", "-z", ...attrs.map((a) => positional2("checkAttr", "attr", a))],
    input: relPaths.join("\x00") + "\x00",
    absent: NONE2,
    parse: (r) => {
      const f = r.stdout.split("\x00");
      const out = [];
      for (let i = 0;i + 2 < f.length; i += 3) {
        out.push({ path: f[i], attr: f[i + 1], value: f[i + 2] });
      }
      return out;
    }
  };
}
function lsFiles2(opts = {}) {
  const argv = ["ls-files", "-z"];
  if (opts.withTree !== undefined) {
    argv.push(`--with-tree=${positional2("lsFiles", "withTree", opts.withTree)}`);
  }
  if (opts.cached)
    argv.push("--cached");
  if (opts.others)
    argv.push("--others");
  if (opts.excludeStandard)
    argv.push("--exclude-standard");
  if (opts.directory)
    argv.push("--directory");
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return { argv, absent: NONE2, parse: nulFields2 };
}
function lsFilesTagged2() {
  return {
    argv: ["ls-files", "-v", "-z"],
    absent: NONE2,
    parse(r) {
      const rows = [];
      for (const chunk of r.stdout.split("\x00")) {
        if (chunk.length < 3 || chunk[1] !== " ")
          continue;
        rows.push({ tag: chunk[0], path: chunk.slice(2) });
      }
      return rows;
    }
  };
}
var STAGE_ROW2 = /^(\d+) ([0-9a-f]+) ([0123])\t(.*)$/s;
function submodules2() {
  return {
    argv: ["ls-files", "--stage", "-z"],
    absent: NONE2,
    parse(r) {
      const rows = [];
      const seen = new Set;
      for (const chunk of r.stdout.split("\x00")) {
        const m = STAGE_ROW2.exec(chunk);
        if (m === null || m[1] !== "160000" || seen.has(m[4]))
          continue;
        seen.add(m[4]);
        rows.push({ path: m[4], commit: m[2] });
      }
      return rows;
    }
  };
}
var REF_FORMAT2 = "%(objectname)%09%(refname)";
function forEachRef2(pattern, opts = {}) {
  const argv = ["for-each-ref", `--format=${opts.format ?? REF_FORMAT2}`];
  if (opts.sort !== undefined)
    argv.push(`--sort=${opts.sort}`);
  if (opts.count !== undefined)
    argv.push(countArg2("forEachRef", "count", "count", opts.count, 1));
  if (opts.contains !== undefined)
    argv.push(`--contains=${opts.contains}`);
  for (const p of typeof pattern === "string" ? [pattern] : pattern) {
    argv.push(positional2("forEachRef", "pattern", p));
  }
  return { argv, absent: NONE2, parse: lines2 };
}
function parseRefRows2(rows) {
  const out = [];
  for (const row of rows) {
    const tab = row.indexOf("\t");
    if (tab <= 0)
      continue;
    out.push({ sha: row.slice(0, tab), ref: row.slice(tab + 1) });
  }
  return out;
}
function diffNameOnly2(opts = {}) {
  const argv = ["diff", "--name-only", "-z"];
  if (opts.cached)
    argv.push("--cached");
  if (opts.diffFilter !== undefined)
    argv.push(`--diff-filter=${opts.diffFilter}`);
  argv.push(renameArgs2("diffNameOnly", opts));
  const range = (opts.rangeArgs ?? []).map((t) => positional2("diffNameOnly", "rangeArgs", t));
  pushRevsAndPaths2(argv, range, opts.paths);
  return { argv, absent: NONE2, parse: nulFields2 };
}
function diffStat2(opts = {}) {
  const argv = ["diff", "--stat"];
  const range = (opts.rangeArgs ?? []).map((t) => positional2("diffStat", "rangeArgs", t));
  pushRevsAndPaths2(argv, range, opts.paths);
  return { argv, absent: NONE2, parse: (r) => r.stdout };
}
function diffCheck2(opts = {}) {
  const argv = ["diff", "--check"];
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: [1, 2],
    parse: (r) => ({ ok: r.exitCode === 0, output: r.stdout })
  };
}
function hasStagedChanges2(opts = {}) {
  const argv = ["diff", "--cached", "--quiet"];
  if (opts.allSubmodules)
    argv.push("--ignore-submodules=none");
  if (opts.intentToAdd)
    argv.push("--ita-visible-in-index");
  return { argv, absent: [1], parse: (r) => r.exitCode === 1 };
}
var IGNORE_SUBMODULES2 = new Set(["none", "untracked", "dirty", "all"]);
function renameArgs2(verb, opts) {
  const threshold = opts.renameThreshold;
  if (threshold !== undefined) {
    if (opts.noRenames) {
      throw new TypeError(`typed-git: ${verb}: renameThreshold and noRenames cannot both be set`);
    }
    if (!Number.isInteger(threshold) || threshold < 0 || threshold > 100) {
      throw new RangeError(`typed-git: ${verb}: renameThreshold must be an integer from 0 to 100 (got ${threshold})`);
    }
    return `--find-renames=${threshold}%`;
  }
  return opts.noRenames ? "--no-renames" : "--find-renames";
}
function ignoreSubmodulesArg2(verb, when) {
  if (when === undefined)
    return [];
  if (!IGNORE_SUBMODULES2.has(when)) {
    throw new TypeError(`typed-git: ${verb}: ignoreSubmodules must be none, untracked, dirty or all (got ${JSON.stringify(when)})`);
  }
  return [`--ignore-submodules=${when}`];
}
function diffNameStatus2(opts = {}) {
  const argv = ["diff", "--no-color", "--no-relative", "--name-status", "-z"];
  if (opts.cached)
    argv.push("--cached");
  argv.push(renameArgs2("diffNameStatus", opts));
  argv.push(...ignoreSubmodulesArg2("diffNameStatus", opts.ignoreSubmodules));
  const range = optionalPositional2("diffNameStatus", "range", opts.range);
  pushRevAndPaths2(argv, range, opts.paths);
  return { argv, absent: NONE2, parse: nameStatusEntries2 };
}
function refSetArgs2(verb, param, sets) {
  const pattern = (key, value) => {
    if (value === "")
      throw new TypeError(`typed-git: ${verb}: ${param}.${key} is empty`);
    return value;
  };
  const argv = [];
  for (const key of ["remotes", "branches", "tags"]) {
    const value = sets[key];
    if (value === true)
      argv.push(`--${key}`);
    else if (typeof value === "string")
      argv.push(`--${key}=${pattern(key, value)}`);
  }
  for (const glob of sets.glob ?? [])
    argv.push(`--glob=${pattern("glob", glob)}`);
  return argv;
}
function logRevs2(verb, opts) {
  const revs = [];
  if (opts.rev !== undefined)
    revs.push(positional2(verb, "rev", opts.rev));
  if (opts.range !== undefined)
    revs.push(positional2(verb, "range", opts.range));
  revs.push(...refSetArgs2(verb, "refSets", opts.refSets ?? {}));
  const excluded = [
    ...(opts.notRefs ?? []).map((ref) => positional2(verb, "notRefs", ref)),
    ...refSetArgs2(verb, "notRefSets", opts.notRefSets ?? {})
  ];
  if (excluded.length > 0)
    revs.push("--not", ...excluded);
  return revs;
}
function log2(opts = {}) {
  const argv = ["log"];
  if (opts.format !== undefined)
    argv.push(`--format=${opts.format}`);
  if (opts.maxCount !== undefined)
    argv.push(maxCountArg2("log", opts.maxCount));
  if (opts.noMerges)
    argv.push("--no-merges");
  if (opts.reverse)
    argv.push("--reverse");
  if (opts.noRenames)
    argv.push("--no-renames");
  if (opts.nameStatus)
    argv.push("--name-status");
  if (opts.numstat)
    argv.push("--numstat");
  if (opts.relative)
    argv.push("--relative");
  if (opts.patch) {
    const pinned = opts.relative ? PLAIN_PATCH2.filter((f) => f !== "--no-relative") : PLAIN_PATCH2;
    argv.push("--patch", ...pinned, unifiedArg2("log", opts.context));
  } else if (opts.context !== undefined) {
    throw new TypeError("typed-git: log: context needs patch");
  }
  pushRevsAndPaths2(argv, logRevs2("log", opts), opts.paths);
  const verb = { argv, absent: NONE2, parse: (r) => r.stdout };
  if (opts.patch)
    verb.env = PLAIN_PATCH_ENV2;
  return verb;
}
function lsTree2(rev, opts = {}) {
  const argv = ["ls-tree", "-z"];
  if (opts.recursive)
    argv.push("-r");
  if (opts.long)
    argv.push("--long");
  argv.push(positional2("lsTree", "rev", rev));
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return {
    argv,
    absent: NONE2,
    parse(r) {
      const out = [];
      for (const record of nulFields2(r)) {
        const tab = record.indexOf("\t");
        if (tab < 0)
          continue;
        const meta = record.slice(0, tab).split(/\s+/).filter((f) => f !== "");
        const [mode, type, sha, size] = meta;
        if (mode === undefined || type === undefined || sha === undefined)
          continue;
        out.push({
          mode,
          type,
          sha,
          sizeBytes: size === undefined || size === "-" ? null : Number(size),
          path: record.slice(tab + 1)
        });
      }
      return out;
    }
  };
}
function diffText2(rev, opts = {}) {
  const argv = ["diff", ...PLAIN_PATCH2, unifiedArg2("diffText", opts.context)];
  if (opts.staged === true)
    argv.push("--cached");
  if (opts.binary === true)
    argv.push("--binary");
  if (opts.findRenames === true)
    argv.push("-M");
  pushRevAndPaths2(argv, optionalPositional2("diffText", "rev", rev), opts.paths);
  return { argv, env: PLAIN_PATCH_ENV2, absent: NONE2, parse: (r) => r.stdout };
}
function diffAddedFile2(relPath, opts = {}) {
  return {
    argv: [
      "diff",
      ...PLAIN_PATCH2,
      unifiedArg2("diffAddedFile", opts.context),
      "--no-index",
      "--",
      "/dev/null",
      relPath
    ],
    env: PLAIN_PATCH_ENV2,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0 && r.stdout === "")
        throw new CommandFailed3(ranArgv, r);
      return r.stdout;
    }
  };
}
function diffNoIndex2(a, b, opts = {}) {
  const path = (param, value) => {
    if (value === "-") {
      throw new TypeError(`typed-git: diffNoIndex: ${param} is "-", which git reads as stdin; pass "./-" for a file named -`);
    }
    return value;
  };
  const summary = opts.stat === true || opts.numstat === true;
  if (opts.stat === true && opts.numstat === true) {
    throw new TypeError("typed-git: diffNoIndex: stat and numstat are exclusive");
  }
  if (summary && (opts.context !== undefined || opts.binary === true)) {
    throw new TypeError("typed-git: diffNoIndex: context and binary make a patch; not with stat or numstat");
  }
  const argv = ["diff", ...PLAIN_PATCH2];
  if (opts.stat === true)
    argv.push("--stat");
  else if (opts.numstat === true)
    argv.push("--numstat");
  else
    argv.push(unifiedArg2("diffNoIndex", opts.context));
  if (opts.binary === true)
    argv.push("--binary");
  if (opts.findRenames === true)
    argv.push("-M");
  argv.push("--no-index", "--", path("a", a), path("b", b));
  return {
    argv,
    env: { ...PLAIN_PATCH_ENV2, ...C_LOCALE2 },
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0 && (r.stdout === "" || hasErrorLine2(r.stderr))) {
        throw new CommandFailed3(ranArgv, r);
      }
      return r.stdout;
    }
  };
}
function diffTree2(rev, opts = {}) {
  const argv = ["diff-tree", "-r", "--no-commit-id"];
  if (opts.root)
    argv.push("--root");
  if (opts.noRenames)
    argv.push("--no-renames");
  if (opts.findRenames)
    argv.push("-M");
  argv.push("--name-status", "-z");
  pushRevAndPaths2(argv, positional2("diffTree", "rev", rev), opts.paths);
  return { argv, absent: NONE2, parse: nameStatusEntries2 };
}
function diffTreeNumstat2(rev, opts = {}) {
  const argv = ["diff-tree", "-r", "--no-commit-id"];
  if (opts.root)
    argv.push("--root");
  if (opts.noRenames)
    argv.push("--no-renames");
  argv.push("--numstat", "-z");
  pushRevAndPaths2(argv, positional2("diffTreeNumstat", "rev", rev), opts.paths);
  return {
    argv,
    absent: NONE2,
    parse(r, ranArgv) {
      const count = (field) => {
        if (field === "-")
          return null;
        if (!DIGITS2.test(field))
          throw new CommandFailed3(ranArgv, r);
        return Number(field);
      };
      const out = [];
      for (const record of nulFields2(r)) {
        const firstTab = record.indexOf("\t");
        const secondTab = firstTab < 0 ? -1 : record.indexOf("\t", firstTab + 1);
        if (secondTab < 0)
          continue;
        const added = record.slice(0, firstTab);
        const deleted = record.slice(firstTab + 1, secondTab);
        out.push({
          path: record.slice(secondTab + 1),
          linesAdded: count(added),
          linesDeleted: count(deleted)
        });
      }
      return out;
    }
  };
}
function grep2(pattern, opts = {}) {
  const argv = ["grep"];
  if (opts.lineNumber)
    argv.push("-n");
  if (opts.extendedRegexp)
    argv.push("-E");
  if (opts.noColor)
    argv.push("--no-color");
  argv.push("-e", pattern);
  pushRevAndPaths2(argv, optionalPositional2("grep", "rev", opts.rev), opts.paths);
  return { argv, absent: [1], parse: lines2 };
}
function isAncestor2(a, b) {
  return {
    argv: [
      "merge-base",
      "--is-ancestor",
      positional2("isAncestor", "a", a),
      positional2("isAncestor", "b", b)
    ],
    absent: [1],
    parse: (r) => r.exitCode === 0
  };
}
function cherry2(upstream, head) {
  const argv = ["cherry", positional2("cherry", "upstream", upstream)];
  if (head !== undefined)
    argv.push(positional2("cherry", "head", head));
  return {
    argv,
    absent: NONE2,
    parse(r, ranArgv) {
      const out = [];
      for (const line of r.stdout.split(`
`)) {
        if (line === "")
          continue;
        const m = /^([+-]) ([0-9a-f]{40}|[0-9a-f]{64})$/.exec(line);
        if (m === null)
          throw new CommandFailed3(ranArgv, r);
        out.push({ sha: m[2], equivalent: m[1] === "-" });
      }
      return out;
    }
  };
}
function commitTree2(tree, opts) {
  const argv = ["commit-tree", positional2("commitTree", "tree", tree)];
  for (const parent of opts.parents ?? []) {
    argv.push("-p", positional2("commitTree", "parent", parent));
  }
  argv.push("-m", opts.message);
  return { argv, absent: NONE2, parse: shaReply2 };
}
function readTree2(rev) {
  return { argv: ["read-tree", positional2("readTree", "rev", rev)], absent: NONE2, parse: nothing3 };
}
function writeTree2() {
  return { argv: ["write-tree"], absent: NONE2, parse: shaReply2 };
}
var FULL_SHA2 = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
function shaReply2(r, ranArgv) {
  const sha = r.stdout.trim();
  if (!FULL_SHA2.test(sha))
    throw new CommandFailed3(ranArgv, r);
  return sha;
}
var OBJECT_TYPES2 = new Set(["blob", "tree", "commit", "tag"]);
function objectTypeArgs2(verb, type) {
  if (type === undefined)
    return [];
  if (!OBJECT_TYPES2.has(type)) {
    throw new TypeError(`typed-git: ${verb}: type must be blob, tree, commit or tag (got ${JSON.stringify(type)})`);
  }
  return ["-t", type];
}
function hashObject2(content, opts = {}) {
  const argv = ["hash-object", ...objectTypeArgs2("hashObject", opts.type)];
  if (opts.write)
    argv.push("-w");
  argv.push("--stdin");
  return { argv, input: content, absent: NONE2, parse: shaReply2 };
}
var TREE_MODE_TYPES2 = {
  "100644": "blob",
  "100755": "blob",
  "120000": "blob",
  "040000": "tree",
  "160000": "commit"
};
var HFS_IGNORED2 = /[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/gu;
var asciiLower2 = (s) => s.replace(/[A-Z]/g, (c) => c.toLowerCase());
function hfsReadsAs2(name, needle) {
  return asciiLower2(name.replace(HFS_IGNORED2, "")) === `.${needle}`;
}
function ntfsTailIsEmpty2(rest) {
  return /^[. ]*(?:$|:)/.test(rest);
}
function hfsPart2(name) {
  return process.platform === "win32" ? name.split("\\")[0] : name;
}
function readsAsDotGit2(name) {
  if (hfsReadsAs2(hfsPart2(name), "git"))
    return true;
  for (const part of name.split("\\")) {
    const lower = asciiLower2(part);
    if (lower.startsWith(".git") && ntfsTailIsEmpty2(part.slice(4)))
      return true;
    if (lower.startsWith("git~1") && ntfsTailIsEmpty2(part.slice(5)))
      return true;
    if (part.includes(":"))
      return false;
  }
  return false;
}
function readsAsDotGitmodules2(name) {
  if (hfsReadsAs2(hfsPart2(name), "gitmodules"))
    return true;
  if (ntfsReadsAsDotGitmodules2(name))
    return true;
  for (let i = name.indexOf("\\");i !== -1; i = name.indexOf("\\", i + 1)) {
    if (ntfsReadsAsDotGitmodules2(name.slice(i + 1)))
      return true;
  }
  return false;
}
function ntfsReadsAsDotGitmodules2(name) {
  const lower = asciiLower2(name);
  if (lower.startsWith(".gitmodules"))
    return ntfsTailIsEmpty2(name.slice(11));
  if (/^gitmod~[1-4]/.test(lower))
    return ntfsTailIsEmpty2(name.slice(8));
  const prefix = "gi7eba";
  let sawTilde = false;
  let i = 0;
  for (;i < 8; i++) {
    const c = lower[i];
    if (c === undefined)
      return false;
    if (sawTilde) {
      if (c < "0" || c > "9")
        return false;
    } else if (c === "~") {
      i++;
      const d = lower[i];
      if (d === undefined || d < "1" || d > "9")
        return false;
      sawTilde = true;
    } else if (i >= 6 || c !== prefix[i]) {
      return false;
    }
  }
  return ntfsTailIsEmpty2(name.slice(i));
}
function mktree2(entries) {
  const names = new Set;
  const records = [];
  for (const { mode, type: given, sha, path } of entries) {
    const bad = (why) => new TypeError(`typed-git: mktree: entry ${JSON.stringify(path)} ${why}`);
    const type = TREE_MODE_TYPES2[mode];
    if (type === undefined)
      throw bad(`has mode ${JSON.stringify(mode)}, which git does not write`);
    if (given !== undefined && given !== type) {
      throw bad(`has type ${JSON.stringify(given)}, but mode ${mode} is a ${type}`);
    }
    if (!FULL_SHA2.test(sha))
      throw bad(`needs a full sha (got ${JSON.stringify(sha)})`);
    if (path === "" || path === "." || path === ".." || readsAsDotGit2(path)) {
      throw bad("is not a name git allows in a tree");
    }
    if (path.includes("/") || path.includes("\x00")) {
      throw bad('must be one name, without "/" or NUL');
    }
    if (mode !== "100644" && mode !== "100755" && readsAsDotGitmodules2(path)) {
      throw bad(`is read by git as .gitmodules, which must be a file (got mode ${mode})`);
    }
    if (names.has(path))
      throw bad("appears twice");
    names.add(path);
    records.push(`${mode} ${type} ${sha}	${path}\x00`);
  }
  return { argv: ["mktree", "-z"], input: records.join(""), absent: NONE2, parse: shaReply2 };
}
function aheadBehind2(base, tip) {
  positional2("aheadBehind", "tip", tip);
  const argv = [
    "rev-list",
    "--left-right",
    "--count",
    `${positional2("aheadBehind", "base", base)}...${tip}`,
    "--"
  ];
  return {
    argv,
    absent: NONE2,
    parse(r, ranArgv) {
      const m = /^(\d+)\s+(\d+)/.exec(r.stdout);
      if (m === null)
        throw new CommandFailed3(ranArgv, r);
      return { behind: Number(m[1]), ahead: Number(m[2]) };
    }
  };
}
function remotes2() {
  return { argv: ["remote"], absent: NONE2, parse: trimmedLines2 };
}
function remoteGetUrl2(name, opts = {}) {
  const argv = ["remote", "get-url"];
  if (opts.push)
    argv.push("--push");
  argv.push(positional2("remoteGetUrl", "name", name));
  return { argv, absent: [2], parse: trimmedOrNull2 };
}
function remoteGetUrls2(name, opts = {}) {
  const argv = ["remote", "get-url", "--all"];
  if (opts.push)
    argv.push("--push");
  argv.push(positional2("remoteGetUrls", "name", name));
  return { argv, absent: [2], parse: trimmedLines2 };
}
function remoteHead2(remote) {
  return {
    argv: ["ls-remote", "--symref", positional2("remoteHead", "remote", remote), "HEAD"],
    absent: NONE2,
    parse(r) {
      for (const line of splitLines2(r.stdout)) {
        const m = /^ref: (\S+)\tHEAD$/.exec(line);
        if (m !== null)
          return m[1];
      }
      return null;
    }
  };
}
function fetch2(remote, refspec, opts = {}) {
  const argv = ["fetch"];
  if (opts.quiet)
    argv.push("--quiet");
  pushFetchFlags2(argv, opts);
  if (opts.depth !== undefined)
    argv.push(depthArg2("fetch", opts.depth));
  if (opts.noTags)
    argv.push("--no-tags");
  argv.push(positional2("fetch", "remote", remote));
  if (refspec !== undefined) {
    for (const spec of typeof refspec === "string" ? [refspec] : refspec) {
      argv.push(positional2("fetch", "refspec", spec));
    }
  }
  return { argv, absent: NONE2, parse: nothing3 };
}
function pushFetchFlags2(argv, opts) {
  if (opts.prune === true)
    argv.push("--prune");
  else if (opts.prune === false)
    argv.push("--no-prune");
  if (opts.refmap !== undefined)
    argv.push(`--refmap=${opts.refmap}`);
  if (opts.noWriteFetchHead)
    argv.push("--no-write-fetch-head");
}
function fetchMany2(remotes, opts = {}) {
  if (remotes.length === 0)
    throw new TypeError("typed-git: fetchMany: no remote given");
  const argv = ["fetch", "--multiple"];
  if (opts.quiet)
    argv.push("--quiet");
  pushFetchFlags2(argv, { ...opts, refmap: undefined });
  if (opts.noTags)
    argv.push("--no-tags");
  if (opts.jobs !== undefined) {
    if (!Number.isSafeInteger(opts.jobs) || opts.jobs < 1) {
      throw new TypeError(`typed-git: fetchMany: jobs must be a positive integer (got ${shown2(opts.jobs)})`);
    }
    argv.push(`--jobs=${opts.jobs}`);
  }
  for (const remote of remotes)
    argv.push(positional2("fetchMany", "remote", remote));
  return { argv, absent: NONE2, parse: nothing3 };
}
function add2(paths, opts = {}) {
  const argv = ["add"];
  if (opts.all)
    argv.push("--all");
  if (opts.update)
    argv.push("--update");
  if (opts.intentToAdd)
    argv.push("--intent-to-add");
  argv.push("--", ...paths);
  return { argv, absent: NONE2, parse: nothing3 };
}
function commit2(opts) {
  if (opts.paths !== undefined && opts.paths.length === 0) {
    throw new TypeError("typed-git: commit: paths is empty; omit it to commit everything staged");
  }
  const pathArgs = opts.paths === undefined ? [] : ["--", ...opts.paths];
  const argv = ["commit"];
  if (opts.allowEmpty)
    argv.push("--allow-empty");
  if (opts.amend)
    argv.push("--amend");
  if (opts.noVerify)
    argv.push("--no-verify");
  if (opts.signoff)
    argv.push("--signoff");
  if (opts.author !== undefined)
    argv.push(`--author=${opts.author}`);
  if (opts.messageStdin !== undefined) {
    argv.push("-F", "-", ...pathArgs);
    return { argv, input: opts.messageStdin, absent: NONE2, parse: nothing3 };
  }
  if (opts.messageFile !== undefined)
    argv.push("-F", opts.messageFile);
  else {
    argv.push("-m", opts.message ?? "");
    if (opts.body !== undefined)
      argv.push("-m", opts.body);
  }
  argv.push(...pathArgs);
  return { argv, absent: NONE2, parse: nothing3 };
}
function configSet2(key, value, opts = {}) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push(positional2("configSet", "key", key), value);
  return { argv, absent: NONE2, parse: nothing3 };
}
function configRemoveSection2(name) {
  return {
    argv: ["config", "--remove-section", positional2("configRemoveSection", "name", name)],
    absent: [128],
    parse: (r) => r.exitCode === 0
  };
}
function init2(path, opts = {}) {
  const argv = ["init"];
  if (opts.quiet)
    argv.push("--quiet");
  if (opts.bare)
    argv.push("--bare");
  if (opts.initialBranch !== undefined)
    argv.push("-b", opts.initialBranch);
  const target = optionalPositional2("init", "path", path);
  if (target !== undefined)
    argv.push(target);
  return { argv, absent: NONE2, parse: nothing3 };
}
function clone2(url, dest, opts = {}) {
  const argv = ["clone"];
  if (opts.quiet)
    argv.push("--quiet");
  if (opts.bare)
    argv.push("--bare");
  if (opts.mirror)
    argv.push("--mirror");
  if (opts.singleBranch)
    argv.push("--single-branch");
  if (opts.noTags)
    argv.push("--no-tags");
  if (opts.noCheckout)
    argv.push("--no-checkout");
  if (opts.depth !== undefined)
    argv.push(depthArg2("clone", opts.depth));
  if (opts.branch !== undefined)
    argv.push("--branch", opts.branch);
  argv.push(positional2("clone", "url", url));
  const target = optionalPositional2("clone", "dest", dest);
  if (target !== undefined)
    argv.push(target);
  return { argv, absent: NONE2, parse: nothing3 };
}
function forceWithLeaseArg2(lease) {
  if (lease.ref === "")
    throw new TypeError("force-with-lease: ref is empty");
  if (lease.expect === "") {
    throw new TypeError(`force-with-lease: empty expected oid for ${lease.ref}; use null for "absent"`);
  }
  return `--force-with-lease=${lease.ref}:${lease.expect ?? ""}`;
}
function forceWithLeaseArgs2(verb, lease) {
  if (lease === undefined || lease === false)
    return [];
  if (lease === true)
    return ["--force-with-lease"];
  if (Array.isArray(lease)) {
    if (lease.length === 0)
      throw new TypeError(`typed-git: ${verb}: forceWithLease list is empty`);
    return lease.map(forceWithLeaseArg2);
  }
  if (typeof lease === "object" && lease !== null)
    return [forceWithLeaseArg2(lease)];
  throw new Error(`force-with-lease: unsupported value ${JSON.stringify(lease)}`);
}
var GIT_PUSH_DOCS2 = "https://git-scm.com/docs/git-push";
var PUSH_REJECTIONS2 = Object.freeze({
  stale: {
    message: "The remote ref is not where the lease expected it.",
    explanation: "With `--force-with-lease`, git compares the remote ref with the expected value before it sends anything. They differed, so someone else pushed to the ref since you last looked, and git refused rather than overwrite their work. A create-only lease fails this way when the ref exists. `remote ref updated since checkout` is the same check under `--force-if-includes`.",
    hint: "Fetch, look at what changed, and push again with the new expected value.",
    docs: `${GIT_PUSH_DOCS2}#Documentation/git-push.txt---force-with-lease`
  },
  "non-fast-forward": {
    message: "The push would discard commits on the remote.",
    explanation: "The remote ref has commits that the pushed commit does not contain, and the push was not forced. `fetch first` says the same when this git does not have the remote commits at all; `needs force` when the remote ref or the pushed object is not a commit.",
    hint: "Fetch and integrate the remote commits, or force the push with a pinned lease.",
    docs: `${GIT_PUSH_DOCS2}#_note_about_fast_forwards`
  },
  "tag-exists": {
    message: "The tag already exists on the remote.",
    explanation: "git does not move an existing tag unless the push is forced, so a retry fails the same way.",
    hint: "Push a new tag name, or force the push if replacing the tag is intended.",
    docs: `${GIT_PUSH_DOCS2}#_push_rules`
  },
  "already-exists": {
    message: "Another push created the ref first.",
    explanation: "The push would have created the ref, but when the remote locked it, it already existed: another writer won a race on the remote. git before 2.51 reports this as `failed to update ref`, with `reference already exists` in a `remote: error:` line.",
    hint: "Fetch, look at the ref the other push created, and decide whether to push again.",
    docs: `${GIT_PUSH_DOCS2}#Documentation/git-push.txt---force-with-lease`
  },
  "ref-conflict": {
    message: "The ref name collides with another ref on the remote.",
    explanation: "Ref names are paths, so `refs/heads/x` and `refs/heads/x/child` cannot both exist: one would have to be a file and a directory at once. The remote already has one of them. git before 2.51 reports this as `failed to update ref`, with the cause in a `remote: error:` line.",
    hint: "Pick a name that is not a prefix or an extension of an existing ref, or delete the other ref first.",
    docs: `${GIT_PUSH_DOCS2}#_output`
  },
  "lock-failed": {
    message: "The remote ref moved while the push was updating it.",
    explanation: "The lease check passed, but when the remote locked the ref to update it, the ref no longer held the expected value, or no longer existed. Another push won a race on the remote. git before 2.51 reports this as `failed to update ref`, with `is at … but expected …` in a `remote: error:` line.",
    hint: "Treat it like a stale lease: fetch, look at what changed, and push again.",
    docs: `${GIT_PUSH_DOCS2}#Documentation/git-push.txt---force-with-lease`
  },
  "hook-declined": {
    message: "A hook on the remote refused the push.",
    explanation: "The remote's `pre-receive` hook refuses the whole push; its `update` hook refuses one ref. GitHub reports branch protection as `protected branch hook declined`. The hook's own message is in the `remote:` lines on stderr.",
    hint: "Read the hook's message on stderr, which says what the remote requires.",
    docs: "https://git-scm.com/docs/githooks#pre-receive"
  },
  "atomic-failed": {
    message: "Another ref in this atomic push failed, so this one was not updated.",
    explanation: "With `--atomic` the remote updates every ref or none. This ref was fine on its own; another ref in the same push carries the real reason. The client says `atomic push failed` when it refused locally, the remote `atomic transaction failed`.",
    hint: "Look at the other refs in the report for the cause.",
    docs: `${GIT_PUSH_DOCS2}#Documentation/git-push.txt---atomic`
  },
  other: {
    message: "git refused the ref for a reason this library does not classify.",
    explanation: "The reason text is kept verbatim. Common ones are a stale lock file or an unwritable refs directory on the remote, and the remote's safety settings, such as `receive.denyCurrentBranch` or `receive.denyDeletes`.",
    hint: "Read the ref's raw reason and detail, and the remote lines on stderr.",
    docs: `${GIT_PUSH_DOCS2}#_output`
  }
});
var PUSH_REF_LINE2 = /^([ +\-*!=])\t([^\t]*)\t(.*)$/;
var LOCK_DETAIL2 = /^remote: (?:error: )?(cannot lock ref '([^']+)': .*?)\s*$/gm;
var LOCK_FILE2 = /unable to create '[^']*\.lock'/;
function pushRejection2(reason, detail) {
  const r = (reason ?? "").toLowerCase();
  const d = (detail ?? "").toLowerCase();
  if (r === "stale info" || r === "remote ref updated since checkout")
    return "stale";
  if (r === "non-fast-forward" || r === "fetch first" || r === "needs force") {
    return "non-fast-forward";
  }
  if (r === "already exists")
    return "tag-exists";
  if (r.includes("hook declined"))
    return "hook-declined";
  if (r === "atomic push failed" || r === "atomic transaction failed")
    return "atomic-failed";
  if (r === "refname conflict")
    return "ref-conflict";
  if (r === "incorrect old value provided" || r === "reference does not exist") {
    return "lock-failed";
  }
  const text = `${r}
${d}`;
  if (LOCK_FILE2.test(text))
    return "other";
  if (/' exists; cannot create '/.test(text))
    return "ref-conflict";
  if (text.includes(" but expected ") || text.includes("unable to resolve reference")) {
    return "lock-failed";
  }
  if (text.includes("reference already exists"))
    return "already-exists";
  return "other";
}
function parsePushReport2(stdout, stderr) {
  const details = new Map;
  for (const m of stderr.matchAll(LOCK_DETAIL2)) {
    const queue = details.get(m[2]) ?? [];
    queue.push(m[1]);
    details.set(m[2], queue);
  }
  const refs = [];
  for (const line of stdout.split(`
`)) {
    const m = PUSH_REF_LINE2.exec(line.replace(/\r$/, ""));
    if (m === null)
      continue;
    const [, flag, pair, status] = m;
    const colon = pair.indexOf(":");
    const dst = pair.slice(colon + 1);
    const open = status.indexOf(" (");
    const hasReason = open >= 0 && status.endsWith(")");
    const rawReason = hasReason ? status.slice(open + 2, -1) : null;
    const fields = {
      src: pair.slice(0, colon),
      dst,
      summary: hasReason ? status.slice(0, open) : status,
      rawReason
    };
    if (flag === "!") {
      const detail = details.get(dst)?.shift() ?? null;
      refs.push({ ...fields, flag, rejection: pushRejection2(rawReason, detail), detail });
    } else {
      refs.push({ ...fields, flag });
    }
  }
  return { refs, stderr };
}
function push2(remote, refspec, opts = {}) {
  const specs = typeof refspec === "string" ? [refspec] : refspec;
  if (specs.length === 0)
    throw new TypeError("typed-git: push: refspec list is empty");
  const argv = ["push", "--porcelain"];
  if (opts.delete)
    argv.push("--delete");
  if (opts.atomic)
    argv.push("--atomic");
  argv.push(...forceWithLeaseArgs2("push", opts.forceWithLease));
  argv.push(positional2("push", "remote", remote));
  for (const spec of specs)
    argv.push(positional2("push", "refspec", spec));
  return {
    argv,
    env: C_LOCALE2,
    absent: [1],
    parse(r, ranArgv) {
      const report = parsePushReport2(r.stdout, r.stderr);
      if (r.exitCode !== 0 && !report.refs.some((ref) => ref.flag === "!")) {
        throw new CommandFailed3(ranArgv, r);
      }
      return report;
    }
  };
}
function resetHard2(rev) {
  return {
    argv: ["reset", "--hard", positional2("resetHard", "rev", rev), "--"],
    absent: NONE2,
    parse: nothing3
  };
}
function resetMerge2(rev) {
  return {
    argv: ["reset", "--merge", positional2("resetMerge", "rev", rev), "--"],
    absent: NONE2,
    parse: nothing3
  };
}
function clean2(opts = {}) {
  const flags = `${opts.nested ? "-ff" : "-f"}${opts.directories ? "d" : ""}`;
  return { argv: ["clean", flags], absent: NONE2, parse: nothing3 };
}
function deleteBranch2(name, opts = {}) {
  return {
    argv: ["branch", opts.force ? "-D" : "-d", positional2("deleteBranch", "name", name)],
    absent: NONE2,
    parse: nothing3
  };
}
function deleteRef2(ref, opts) {
  return {
    argv: [
      "update-ref",
      "-d",
      positional2("deleteRef", "ref", ref),
      positional2("deleteRef", "expected", opts.expected)
    ],
    absent: NONE2,
    parse: nothing3
  };
}
function updateRef2(ref, sha, opts) {
  const name = positional2("updateRef", "ref", ref);
  if (name !== "HEAD" && !name.startsWith("refs/")) {
    throw new TypeError(`typed-git: updateRef: ref must be HEAD or start with "refs/" (got ${JSON.stringify(ref)})`);
  }
  const argv = ["update-ref"];
  if (opts.reason !== undefined)
    argv.push("-m", opts.reason);
  argv.push(name, positional2("updateRef", "sha", sha));
  if (opts.oldSha === null) {
    argv.push("");
  } else if (opts.oldSha === undefined) {
    throw new TypeError('typed-git: updateRef: oldSha is required: the sha the ref holds now, or null for "must not exist"');
  } else {
    const old = positional2("updateRef", "oldSha", opts.oldSha);
    if (!FULL_SHA2.test(old)) {
      throw new TypeError(`typed-git: updateRef: oldSha must be a full sha, or null for "must not exist" (got ${JSON.stringify(old)})`);
    }
    argv.push(old);
  }
  return { argv, absent: NONE2, parse: nothing3 };
}
function worktreeAdd2(path, opts = {}) {
  if (opts.resetBranch && opts.branch === undefined) {
    throw new TypeError("typed-git: worktreeAdd: resetBranch needs a branch");
  }
  const argv = opts.hooksPath === undefined ? ["worktree", "add"] : [...configPrefix2([["core.hooksPath", opts.hooksPath]]), "worktree", "add"];
  if (opts.detach)
    argv.push("--detach");
  if (opts.branch !== undefined) {
    argv.push(opts.resetBranch ? "-B" : "-b", positional2("worktreeAdd", "branch", opts.branch));
  }
  argv.push(positional2("worktreeAdd", "path", path));
  const start = optionalPositional2("worktreeAdd", "startPoint", opts.startPoint);
  if (start !== undefined)
    argv.push(start);
  return { argv, absent: NONE2, parse: nothing3 };
}
function worktreeRemove2(path, opts = {}) {
  const argv = ["worktree", "remove"];
  if (opts.force)
    argv.push("--force");
  argv.push(positional2("worktreeRemove", "path", path));
  return { argv, absent: NONE2, parse: nothing3 };
}
function worktreeMove2(from, to, opts = {}) {
  const argv = ["worktree", "move"];
  if (opts.force)
    argv.push("--force");
  argv.push(positional2("worktreeMove", "from", from), positional2("worktreeMove", "to", to));
  return { argv, absent: NONE2, parse: nothing3 };
}
function worktreeUnlock2(path) {
  return {
    argv: ["worktree", "unlock", positional2("worktreeUnlock", "path", path)],
    absent: NONE2,
    parse: nothing3
  };
}
var PRUNE_LINE2 = /^Removing worktrees\/(.+): (.+)$/;
function worktreePrune2(opts = {}) {
  const argv = ["worktree", "prune", "--verbose"];
  if (opts.dryRun)
    argv.push("--dry-run");
  if (opts.expire !== undefined) {
    argv.push(`--expire=${positional2("worktreePrune", "expire", opts.expire)}`);
  }
  return {
    argv,
    env: C_LOCALE2,
    absent: NONE2,
    parse(r, ranArgv) {
      const out = [];
      for (const stream of [r.stdout, r.stderr]) {
        for (const raw of splitLines2(stream)) {
          const line = raw.replace(/\r$/, "");
          const m = PRUNE_LINE2.exec(line);
          if (m !== null)
            out.push({ name: m[1], reason: m[2] });
          else if (opts.strict === true && line.trim() !== "") {
            throw new UnreadableLine2(ranArgv, r, line);
          }
        }
      }
      return out;
    }
  };
}
function submoduleUpdate2() {
  return {
    argv: [
      "-c",
      "protocol.file.allow=never",
      "-c",
      "protocol.ext.allow=never",
      "submodule",
      "update",
      "--init",
      "--recursive",
      "--checkout"
    ],
    absent: NONE2,
    parse: nothing3
  };
}
function remoteAdd2(name, url) {
  return {
    argv: [
      "remote",
      "add",
      positional2("remoteAdd", "name", name),
      positional2("remoteAdd", "url", url)
    ],
    absent: NONE2,
    parse: nothing3
  };
}
function remoteSetHead2(remote, opts) {
  const given = [opts.branch !== undefined, opts.auto === true, opts.delete === true];
  if (given.filter(Boolean).length !== 1) {
    throw new TypeError("typed-git: remoteSetHead: pass exactly one of branch, auto, delete");
  }
  const argv = ["remote", "set-head", positional2("remoteSetHead", "remote", remote)];
  if (opts.branch !== undefined)
    argv.push(positional2("remoteSetHead", "branch", opts.branch));
  else if (opts.auto)
    argv.push("--auto");
  else
    argv.push("--delete");
  return { argv, absent: NONE2, parse: nothing3 };
}
function remoteSetBranches2(remote, branches, opts = {}) {
  if (branches.length === 0) {
    throw new TypeError("typed-git: remoteSetBranches: branches is empty");
  }
  const argv = ["remote", "set-branches"];
  if (opts.add)
    argv.push("--add");
  argv.push(positional2("remoteSetBranches", "remote", remote));
  for (const b of branches)
    argv.push(positional2("remoteSetBranches", "branch", b));
  return { argv, absent: NONE2, parse: nothing3 };
}
function gc2(opts = {}) {
  const argv = ["gc"];
  if (opts.auto)
    argv.push("--auto");
  if (opts.aggressive)
    argv.push("--aggressive");
  if (opts.prune === false)
    argv.push("--no-prune");
  else if (opts.prune !== undefined) {
    if (opts.prune === "")
      throw new TypeError("typed-git: gc: prune is empty");
    argv.push(`--prune=${opts.prune}`);
  }
  if (opts.quiet)
    argv.push("--quiet");
  return { argv, absent: NONE2, parse: nothing3 };
}
var CONFLICT_MERGE_IN2 = /^CONFLICT \([^)]*\): Merge conflict in (.+)$/;
var CONFLICT_MODIFY_DELETE2 = /^CONFLICT \(modify\/delete\): (.+?) deleted in .+? and modified in /;
var RERERE_RESOLVED2 = /^Resolved '(.+)' using previous resolution\.$/;
function rerereReplayed2(stderr) {
  const seen = new Set;
  for (const line of stderr.split(`
`)) {
    const m = RERERE_RESOLVED2.exec(line.replace(/\r$/, ""));
    if (m?.[1] !== undefined)
      seen.add(m[1]);
  }
  return [...seen];
}
function conflictPaths2(stdout) {
  const seen = new Set;
  for (const line of stdout.split(`
`)) {
    const m = CONFLICT_MERGE_IN2.exec(line) ?? CONFLICT_MODIFY_DELETE2.exec(line);
    if (m?.[1] !== undefined)
      seen.add(m[1]);
  }
  return [...seen];
}
function conflictOrThrow2(argv, r) {
  if (r.stdout.trim() === "")
    throw new CommandFailed3(argv, r);
  const replayed = rerereReplayed2(r.stderr);
  return {
    status: "conflict",
    conflicts: conflictPaths2(r.stdout),
    ...replayed.length > 0 ? { rerereReplayed: replayed } : {}
  };
}
function merge2(ref, opts = {}) {
  const argv = ["merge", "--no-edit"];
  if (opts.noFf)
    argv.push("--no-ff");
  if (opts.noCommit)
    argv.push("--no-commit");
  if (opts.ffOnly)
    argv.push("--ff-only");
  if (opts.message !== undefined)
    argv.push("-m", opts.message);
  argv.push(positional2("merge", "ref", ref));
  const verb = {
    argv,
    env: C_LOCALE2,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return conflictOrThrow2(ranArgv, r);
      return {
        status: "clean",
        fastForward: /^Fast-forward$/m.test(r.stdout),
        alreadyUpToDate: /^Already up[- ]to[- ]date\.?$/m.test(r.stdout)
      };
    }
  };
  return verb;
}
function mergeAbort2() {
  return { argv: ["merge", "--abort"], absent: NONE2, parse: nothing3 };
}
function rebase2(onto, opts = {}) {
  const argv = ["rebase"];
  if (opts.autostash)
    argv.push("--autostash");
  if (opts.upstream === undefined) {
    if (opts.forkPoint)
      argv.push("--fork-point");
    argv.push(positional2("rebase", "onto", onto));
  } else {
    argv.push("--onto", positional2("rebase", "onto", onto), positional2("rebase", "upstream", opts.upstream));
  }
  const verb = {
    argv,
    env: C_LOCALE2,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return conflictOrThrow2(ranArgv, r);
      return {
        status: "clean",
        alreadyUpToDate: /is up to date/m.test(r.stdout)
      };
    }
  };
  return verb;
}
function rebaseAbort2() {
  return { argv: ["rebase", "--abort"], absent: NONE2, parse: nothing3 };
}
function rebaseContinue2() {
  const verb = {
    argv: ["-c", "core.editor=true", "rebase", "--continue"],
    env: C_LOCALE2,
    absent: [1],
    parse(r, ranArgv) {
      if (r.exitCode !== 0)
        return conflictOrThrow2(ranArgv, r);
      return { status: "clean", alreadyUpToDate: false };
    }
  };
  return verb;
}
function mergeTree2(ours, theirs, opts = {}) {
  const argv = ["merge-tree", "--write-tree", "--name-only", "-z"];
  if (opts.mergeBase !== undefined)
    argv.push(`--merge-base=${opts.mergeBase}`);
  argv.push(positional2("mergeTree", "ours", ours), positional2("mergeTree", "theirs", theirs));
  return {
    argv,
    needs: opts.mergeBase === undefined ? "merge-tree --write-tree" : "merge-tree --merge-base",
    absent: [1],
    parse(r, ranArgv) {
      const fields = r.stdout.split("\x00");
      const tree = fields[0] ?? "";
      if (tree === "")
        throw new CommandFailed3(ranArgv, r);
      if (r.exitCode === 0)
        return { status: "clean", tree };
      const conflicts = [];
      for (const field of fields.slice(1)) {
        if (field === "")
          break;
        conflicts.push(field);
      }
      return { status: "conflict", tree, conflicts };
    }
  };
}
var UNMERGED_ROW2 = /^(\d+) ([0-9a-f]+) ([123])\t(.*)$/s;
function lsFilesUnmerged2() {
  return {
    argv: ["ls-files", "-u", "-z"],
    absent: NONE2,
    parse(r) {
      const rows = [];
      for (const chunk of r.stdout.split("\x00")) {
        const m = UNMERGED_ROW2.exec(chunk);
        if (m === null)
          continue;
        rows.push({
          mode: m[1],
          sha: m[2],
          stage: Number(m[3]),
          path: m[4]
        });
      }
      return rows;
    }
  };
}
function checkoutSide2(side, paths) {
  return {
    argv: ["checkout", `--${side}`, "--", ...paths],
    absent: NONE2,
    parse: nothing3
  };
}
function checkout2(ref, opts = {}) {
  const argv = ["checkout"];
  if (opts.force)
    argv.push("--force");
  if (opts.branch !== undefined) {
    argv.push(opts.resetBranch ? "-B" : "-b", positional2("checkout", "branch", opts.branch));
    if (opts.noTrack)
      argv.push("--no-track");
  }
  argv.push(positional2("checkout", "ref", ref), "--");
  return { argv, absent: NONE2, parse: nothing3 };
}
function revert2(rev, opts = {}) {
  const argv = ["revert", "--no-edit"];
  if (opts.noCommit)
    argv.push("--no-commit");
  if (opts.mainline !== undefined) {
    if (!Number.isInteger(opts.mainline) || opts.mainline < 1) {
      throw new RangeError(`typed-git: revert: mainline must be a positive integer (got ${opts.mainline})`);
    }
    argv.push("-m", String(opts.mainline));
  }
  argv.push(positional2("revert", "rev", rev));
  return { argv, absent: NONE2, parse: nothing3 };
}
function revertAbort2() {
  return { argv: ["revert", "--abort"], absent: NONE2, parse: nothing3 };
}
function revertQuit2() {
  return { argv: ["revert", "--quit"], absent: NONE2, parse: nothing3 };
}
function restore2(paths, opts = {}) {
  if (paths.length === 0)
    throw new TypeError("typed-git: restore: paths must not be empty");
  const argv = ["restore"];
  if (opts.source !== undefined) {
    argv.push(`--source=${positional2("restore", "source", opts.source)}`);
  }
  if (opts.staged)
    argv.push("--staged");
  if (opts.worktree)
    argv.push("--worktree");
  argv.push("--", ...paths);
  return { argv, absent: NONE2, parse: nothing3 };
}
function commitPaths2(rev) {
  return {
    argv: [
      "diff-tree",
      "-r",
      "-z",
      "--no-commit-id",
      "--root",
      "--no-renames",
      "--ignore-submodules=none",
      "--name-only",
      positional2("commitPaths", "rev", rev),
      "--"
    ],
    absent: NONE2,
    parse: nulFields2
  };
}
function shortSha2(rev, opts = {}) {
  const argv = ["rev-parse", "--verify", "--quiet"];
  if (opts.length === undefined)
    argv.push("--short");
  else {
    if (!Number.isInteger(opts.length) || opts.length < 4) {
      throw new RangeError(`typed-git: shortSha: length must be an integer of at least 4 (got ${opts.length})`);
    }
    argv.push(`--short=${opts.length}`);
  }
  argv.push(positional2("shortSha", "rev", rev));
  return { argv, absent: [1], parse: trimmedOrNull2 };
}
var ONELINE_OWN2 = [
  "format",
  "nameStatus",
  "numstat",
  "patch",
  "context",
  "relative"
];
function logOneline2(opts = {}) {
  const set = opts;
  if (ONELINE_OWN2.some((k) => set[k] !== undefined && set[k] !== false)) {
    const named = `${ONELINE_OWN2.slice(0, -1).join(", ")} or ${ONELINE_OWN2.at(-1)}`;
    throw new TypeError(`typed-git: logOneline: takes no ${named}`);
  }
  const { argv, env, absent } = log2({ ...opts, format: "tformat:%h %s" });
  const verb = { argv, absent, parse: lines2 };
  if (env !== undefined)
    verb.env = env;
  return verb;
}
function fileBytesAtArgv2(rev, path) {
  return ["cat-file", "blob", `${positional2("fileBytesAt", "rev", rev)}:${path}`];
}
function fileBytesAtResult2(result, argv) {
  if (result.exitCode === 128 && result.neverExited !== true)
    return null;
  return gateBytes2(result, argv).stdout;
}
function refused2(error) {
  return thrownGitFailure2(error)?.kind === "exit";
}
function worktreeId2(id) {
  if (id === "" || id === "." || id === ".." || /[/\\]/.test(id)) {
    throw new TypeError(`typed-git: worktreeCreate: id must be one folder name (got ${JSON.stringify(id)})`);
  }
  return id;
}
function stateFailure2(argv, message) {
  throw gitFailureError2(new CommandFailed3(argv, { exitCode: 1, stdout: "", stderr: `${message}
` }));
}
function revertLeftChanges2(error) {
  return thrownGitFailure2(error)?.exitCode === 1;
}
var REVERT_ONLY_MARKERS2 = [
  "MERGE_HEAD",
  "CHERRY_PICK_HEAD",
  "REVERT_HEAD",
  "rebase-merge",
  "rebase-apply",
  "sequencer"
];
var REVERT_ONLY_INDEX2 = { allSubmodules: true, intentToAdd: true };
function underWayMarker2(present) {
  const at = present.indexOf(true);
  return at === -1 ? undefined : REVERT_ONLY_MARKERS2[at];
}
function refuseUnderWay2(argv, marker) {
  return stateFailure2(argv, `typed-git: revertOnly: ${marker} exists: a merge, cherry-pick, revert, rebase or am is under way; finish or abort it first`);
}
function refuseStaged2(argv) {
  return stateFailure2(argv, "typed-git: revertOnly: changes are staged; commit or unstage them first");
}
function failedStep2(failure) {
  const line = describeGitFailure2(failure);
  const code = failure.exitCode;
  return code === null || failure.message === `exit ${code}` ? line : `${line} (exit ${code})`;
}
function rollbackFailed2(original, rollback) {
  const failed = thrownGitFailure2(original);
  const first = failed === null ? String(original) : failedStep2(failed);
  const failure = {
    ...rollback,
    message: `typed-git: revertOnly: ${first}; the rollback failed too: ${failedStep2(rollback)}, so the revert is left in place: restore the files it names (git restore <path>), then run git revert --abort`
  };
  const thrown = new FailureError5(failure);
  thrown.message = describeGitFailure2(failure);
  throw thrown;
}
function literalPathspecs2(opts) {
  return { ...opts, env: { ...opts.env, GIT_LITERAL_PATHSPECS: "1" } };
}
function objectFormat2() {
  return {
    argv: ["rev-parse", "--show-object-format"],
    absent: NONE2,
    parse(r, ranArgv) {
      const format = r.stdout.trim();
      if (format !== "sha1" && format !== "sha256")
        throw new CommandFailed3(ranArgv, r);
      return format;
    }
  };
}
function hashObjectFile2(path, opts = {}) {
  const argv = ["hash-object", ...objectTypeArgs2("hashObjectFile", opts.type)];
  if (opts.write)
    argv.push("-w");
  if (opts.noFilters)
    argv.push("--no-filters");
  argv.push("--", path);
  return { argv, absent: NONE2, parse: shaReply2 };
}
function configAdd2(key, value, opts = {}) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push("--add", configKey2("configAdd", key), value);
  return { argv, absent: NONE2, parse: nothing3 };
}
function configGetRegexp2(pattern, opts = {}) {
  return {
    argv: configRead2(["--get-regexp", "-z"], positional2("configGetRegexp", "pattern", pattern), opts),
    absent: [1],
    parse(r) {
      if (r.exitCode !== 0)
        return [];
      const out = [];
      for (const record of r.stdout.split("\x00").slice(0, -1)) {
        const nl = record.indexOf(`
`);
        out.push(nl < 0 ? { key: record, value: null } : { key: record.slice(0, nl), value: record.slice(nl + 1) });
      }
      return out;
    }
  };
}
function configUnsetAll2(key, opts = {}) {
  const argv = ["config"];
  if (opts.scope !== undefined)
    argv.push(`--${opts.scope}`);
  argv.push("--unset-all", configKey2("configUnsetAll", key));
  return { argv, absent: [5], parse: (r) => r.exitCode === 0 };
}
function worktreeLock2(path, opts = {}) {
  const argv = ["worktree", "lock"];
  if (opts.reason !== undefined)
    argv.push(`--reason=${opts.reason}`);
  argv.push(positional2("worktreeLock", "path", path));
  return { argv, absent: NONE2, parse: nothing3 };
}
function revListCount2(opts) {
  const revs = logRevs2("revListCount", opts);
  if (opts.rev === undefined && opts.range === undefined && refSetArgs2("revListCount", "refSets", opts.refSets ?? {}).length === 0) {
    throw new TypeError("typed-git: revListCount: needs rev, range or refSets");
  }
  const argv = ["rev-list", "--count"];
  pushRevsAndPaths2(argv, revs, opts.paths);
  return {
    argv,
    absent: NONE2,
    parse(r, ranArgv) {
      const out = r.stdout.trim();
      const n = Number(out);
      if (!DIGITS2.test(out) || !Number.isSafeInteger(n))
        throw new CommandFailed3(ranArgv, r);
      return n;
    }
  };
}
function reflog2(ref = "HEAD", opts = {}) {
  const argv = ["log", "-g", "-z", "--format=%H%x1f%gD%x1f%gs"];
  if (opts.maxCount !== undefined)
    argv.push(maxCountArg2("reflog", opts.maxCount));
  argv.push(positional2("reflog", "ref", ref), "--");
  return {
    argv,
    absent: NONE2,
    parse(r) {
      const out = [];
      for (const record of r.stdout.split("\x00")) {
        if (record === "")
          continue;
        const [sha, selector, ...message] = record.split("\x1F");
        out.push({ sha, selector: selector ?? "", message: message.join("\x1F") });
      }
      return out;
    }
  };
}
function checkoutIndex2(paths = [], opts = {}) {
  if (opts.all === true === paths.length > 0) {
    throw new TypeError("typed-git: checkoutIndex: give paths or all, not both or neither");
  }
  const argv = ["checkout-index"];
  if (opts.force)
    argv.push("-f");
  if (opts.prefix !== undefined)
    argv.push(`--prefix=${opts.prefix}`);
  if (opts.all)
    argv.push("-a");
  else
    argv.push("--", ...paths);
  return { argv, absent: NONE2, parse: nothing3 };
}
function pull2(remote, refspec, opts = {}) {
  if (refspec !== undefined && remote === undefined) {
    throw new TypeError("typed-git: pull: a refspec needs a remote");
  }
  const argv = ["pull", "--no-edit"];
  if (opts.ffOnly)
    argv.push("--ff-only");
  if (opts.noFf)
    argv.push("--no-ff");
  if (opts.rebase !== undefined)
    argv.push(opts.rebase ? "--rebase" : "--no-rebase");
  if (opts.autostash)
    argv.push("--autostash");
  if (opts.quiet)
    argv.push("--quiet");
  const r = optionalPositional2("pull", "remote", remote);
  if (r !== undefined)
    argv.push(r);
  for (const spec of typeof refspec === "string" ? [refspec] : refspec ?? []) {
    argv.push(positional2("pull", "refspec", spec));
  }
  return { argv, absent: NONE2, parse: nothing3 };
}
function maintenanceRun2(opts = {}) {
  const argv = ["maintenance", "run"];
  if (opts.auto)
    argv.push("--auto");
  if (opts.quiet)
    argv.push("--quiet");
  for (const task of opts.tasks ?? []) {
    argv.push(`--task=${positional2("maintenanceRun", "tasks", task)}`);
  }
  return { argv, absent: NONE2, parse: nothing3 };
}
function submoduleSync2(opts = {}) {
  const argv = ["submodule", "sync"];
  if (opts.recursive)
    argv.push("--recursive");
  if (opts.quiet)
    argv.push("--quiet");
  if (opts.paths !== undefined && opts.paths.length > 0)
    argv.push("--", ...opts.paths);
  return { argv, absent: NONE2, parse: nothing3 };
}
function mergeBaseRevs2(verb, revs, min) {
  if (revs.length < min) {
    throw new TypeError(`typed-git: ${verb}: needs at least ${min} revs (got ${revs.length})`);
  }
  return revs.map((rev) => positional2(verb, "revs", rev));
}
function mergeBaseIndependent2(revs) {
  return {
    argv: ["merge-base", "--independent", ...mergeBaseRevs2("mergeBaseIndependent", revs, 1)],
    absent: NONE2,
    parse: trimmedLines2
  };
}
function mergeBaseOctopus2(revs) {
  return {
    argv: ["merge-base", "--octopus", ...mergeBaseRevs2("mergeBaseOctopus", revs, 2)],
    absent: [1],
    parse: (r) => r.exitCode === 0 ? trimmedLines2(r)[0] ?? null : null
  };
}
function rmCached2(paths, opts = {}) {
  if (paths.length === 0)
    throw new TypeError("typed-git: rmCached: paths must not be empty");
  const argv = ["rm", "--cached"];
  if (opts.recursive)
    argv.push("-r");
  if (opts.ignoreUnmatch)
    argv.push("--ignore-unmatch");
  if (opts.quiet)
    argv.push("-q");
  argv.push("--", ...paths);
  return { argv, absent: NONE2, parse: nothing3 };
}
var REMOTE_V_LINE2 = /^([^\t]+)\t(?:(.*) \((fetch|push)\)(?: \[[^\]]*\])?)?$/;
function remotesWithUrls2() {
  return {
    argv: ["remote", "-v"],
    absent: NONE2,
    parse(r) {
      const byName = new Map;
      for (const line of splitLines2(r.stdout)) {
        const m = REMOTE_V_LINE2.exec(line.replace(/\r$/, ""));
        if (m === null)
          continue;
        const [, name, url, kind] = m;
        let entry = byName.get(name);
        if (entry === undefined) {
          entry = { name, fetchUrls: [], pushUrls: [] };
          byName.set(name, entry);
        }
        if (url === undefined || kind === undefined)
          continue;
        (kind === "fetch" ? entry.fetchUrls : entry.pushUrls).push(url);
      }
      return [...byName.values()];
    }
  };
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/git-version.js
var VERSION_LINE2 = /^git version (\d+)\.(\d+)(?:\.(\d+))?\S*(?:\s.*)?$/;
function parseGitVersion2(output) {
  const line = output.trim().split(/\r?\n/, 1)[0]?.trim() ?? "";
  const m = VERSION_LINE2.exec(line);
  if (m === null)
    return null;
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: m[3] === undefined ? 0 : Number(m[3]),
    text: line.slice("git version ".length)
  };
}
function compareGitVersions2(a, b) {
  return a.major - b.major || a.minor - b.minor || a.patch - b.patch;
}
function formatGitVersion2(v) {
  return `${v.major}.${v.minor}.${v.patch}`;
}
function versionVerb2() {
  return {
    argv: ["--version"],
    absent: [],
    env: { LC_ALL: "C" },
    parse(r, ranArgv) {
      const version = parseGitVersion2(r.stdout);
      if (version === null) {
        const first = r.stdout.trim().split(/\r?\n/, 1)[0] ?? "";
        const said = first === "" ? "nothing" : JSON.stringify(first);
        throw new CommandFailed3(ranArgv, {
          ...r,
          stderr: r.stderr.trim() === "" ? `git --version printed ${said}, not a version` : r.stderr
        });
      }
      return version;
    }
  };
}
var PROBE_TIMEOUT_MS2 = 15000;
function probeCwd2() {
  return tmpdir4();
}
function probeOptions2(env, verb, timeoutMs) {
  return { cwd: probeCwd2(), env: { ...env, ...verb.env }, timeoutMs };
}
function effective2(env, name) {
  const merged = { ...process.env, ...env };
  if (process.platform !== "win32")
    return merged[name];
  let value;
  for (const [key, v] of Object.entries(merged))
    if (key.toUpperCase() === name)
      value = v;
  return value;
}
function pathKey2(env) {
  const path = effective2(env, "PATH") ?? "\x00unset";
  return process.platform === "win32" ? `${path}\x00${effective2(env, "PATHEXT") ?? ""}` : path;
}
var known2 = new WeakMap;
var inFlight2 = new WeakMap;
function knownFor2(runner, key) {
  return known2.get(runner)?.get(key);
}
function remember2(runner, key, version) {
  let byPath = known2.get(runner);
  if (byPath === undefined)
    known2.set(runner, byPath = new Map);
  byPath.set(key, version);
  return version;
}
function probeGitVersion2(runner, call) {
  const key = pathKey2(call.env);
  const cached = knownFor2(runner, key);
  if (cached !== undefined)
    return cached;
  const timeoutMs = Math.min(call.timeoutMs ?? PROBE_TIMEOUT_MS2, PROBE_TIMEOUT_MS2);
  return remember2(runner, key, runGitVersion2(runner, { ...call, timeoutMs }));
}
function runGitVersion2(runner, call) {
  const verb = versionVerb2();
  const result = runner.run(verb.argv, probeOptions2(call.env, verb, call.timeoutMs ?? PROBE_TIMEOUT_MS2));
  return gate2(verb, result, call.report);
}
function pinnedGitVersion2(value) {
  if (value === undefined)
    return;
  const text = value.trim();
  const version = parseGitVersion2(text.startsWith("git version ") ? text : `git version ${text}`);
  if (version === null) {
    throw new RangeError(`gitVersion must be a git version such as '2.55.0'; got '${value}'`);
  }
  return version;
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/features.js
var GIT_FLOOR2 = Object.freeze({ major: 2, minor: 34, patch: 0 });
var release2 = (major, minor) => Object.freeze({ major, minor, patch: 0 });
var GIT_FEATURES2 = Object.freeze({
  "merge-tree --write-tree": { minimum: release2(2, 38), usedBy: ["mergeTree"] },
  "merge-tree --merge-base": { minimum: release2(2, 40), usedBy: ["mergeTree({ mergeBase })"] },
  "worktree list -z": {
    minimum: release2(2, 36),
    usedBy: ["worktrees"],
    fallback: "newline-split `worktree list --porcelain`: a path with a newline breaks it, and a lock reason comes back C-quoted"
  }
});
function gitSupports2(feature, have) {
  return compareGitVersions2(have, GIT_FEATURES2[feature].minimum) >= 0;
}
function formatMinimum2(v) {
  return v.patch === 0 ? `${v.major}.${v.minor}` : formatGitVersion2(v);
}
function unsupportedGitFailure2(feature, needs, have, argv) {
  const want = formatMinimum2(needs);
  return {
    kind: "unsupported-git",
    message: `${feature} needs git ${want} or later; found ${formatGitVersion2(have)}.`,
    hint: `Upgrade git to ${want} or later from https://git-scm.com.`,
    detail: `git version ${have.text}`,
    argv,
    exitCode: null,
    unsupported: { feature, needs, have }
  };
}
function throwUnsupported2(feature, needs, have, argv) {
  const failure = unsupportedGitFailure2(feature, needs, have, argv);
  const thrown = new FailureError5(failure);
  thrown.message = describeGitFailure2(failure);
  throw thrown;
}
function versionedVerb2(verb, have, prefix = []) {
  const feature = verb.needs;
  if (feature === undefined)
    return verb;
  const argv = [...prefix, ...verb.argv];
  if (compareGitVersions2(have, GIT_FLOOR2) < 0)
    throwUnsupported2("typed-git", GIT_FLOOR2, have, argv);
  if (gitSupports2(feature, have))
    return verb;
  const spec = GIT_FEATURES2[feature];
  if (spec.fallback !== undefined && verb.fallback !== undefined) {
    return versionedVerb2(verb.fallback, have, prefix);
  }
  return throwUnsupported2(feature, spec.minimum, have, argv);
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/outcome.js
function triedSync3(client) {
  return tryMethods2(client, thrownGitFailure2);
}
function fallbackFor2(table, name) {
  const kind = table[name];
  if (kind === undefined) {
    throw new TypeError(`git.soft.${name} has no absence value; call it through git.try (or the plain verb) instead`);
  }
  return kind === "empty" ? [] : kind === "null" ? null : false;
}
function softSync3(client, table) {
  return methodFacade2(client, (call, name) => {
    try {
      return call();
    } catch (error) {
      if (thrownGitFailure2(error) !== null)
        return fallbackFor2(table, name);
      throw error;
    }
  });
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/remote-url.js
function scpParts2(url) {
  if (url.includes("://"))
    return null;
  const m = /^(?:([^@/:\\]+)@)?([^@/:\\]+):(.+)$/.exec(url);
  if (m === null)
    return null;
  const [, user, host, path] = m;
  if (user === undefined && /^[A-Za-z]$/.test(host))
    return null;
  return { host, path };
}
function parseRemoteUrl2(url) {
  const trimmed = url.trim();
  if (/^file:/i.test(trimmed))
    return null;
  const scp = scpParts2(trimmed);
  const uri = /^[a-z][a-z0-9+.-]*:\/\/(?:[^@/]+@)?([^/:]+)(?::(\d+))?\/(.+)$/i.exec(trimmed);
  if (scp === null && uri === null)
    return null;
  const host = scp?.host ?? uri[1];
  const port = uri !== null && /^https?:/i.test(trimmed) && uri[2] !== undefined ? Number(uri[2]) : null;
  const rest = scp?.path ?? uri[3];
  const path = rest.replace(/^\/+|\/+$/g, "").replace(/\.git$/, "");
  const parts = path.split("/").filter((p) => p !== "");
  if (parts.length < 2)
    return null;
  return { host, port, owner: parts[parts.length - 2], repo: parts[parts.length - 1] };
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/repository-vars.js
var REPOSITORY_VARS2 = Object.freeze([
  "GIT_DIR",
  "GIT_WORK_TREE",
  "GIT_COMMON_DIR",
  "GIT_INDEX_FILE",
  "GIT_OBJECT_DIRECTORY",
  "GIT_ALTERNATE_OBJECT_DIRECTORIES",
  "GIT_CEILING_DIRECTORIES"
]);
function unsetRepositoryVars2() {
  return Object.fromEntries(REPOSITORY_VARS2.map((name) => [name, undefined]));
}
function withoutRepositoryEnv2(env) {
  return { ...env, ...unsetRepositoryVars2() };
}

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/soft.js
var SOFT_TABLE2 = {
  showAtRev: "null",
  revParse: "null",
  resolveRef: "null",
  hasHistory: "false",
  headRef: "null",
  topLevel: "null",
  gitCommonDir: "null",
  gitDir: "null",
  symbolicRef: "null",
  mainCheckout: "null",
  currentBranch: "null",
  statusPorcelain: "empty",
  statusEntries: "empty",
  isDirty: "false",
  hasStagedChanges: "false",
  branches: "empty",
  branchExists: "false",
  worktrees: "empty",
  mergeBase: "null",
  logSubject: "null",
  configGet: "null",
  configGetAll: "empty",
  configGetBool: "null",
  objectExists: "false",
  lsRemote: "empty",
  lsFiles: "empty",
  lsFilesTagged: "empty",
  submodules: "empty",
  refs: "empty",
  forEachRef: "empty",
  diffNameOnly: "empty",
  diffNameStatus: "empty",
  logLines: "empty",
  lsTree: "empty",
  diffTree: "empty",
  diffTreeNumstat: "empty",
  grep: "empty",
  isAncestor: "false",
  cherry: "empty",
  remotes: "empty",
  remoteGetUrl: "null",
  remoteGetUrls: "empty",
  remoteHead: "null",
  remoteOwnerRepo: "null",
  lsFilesUnmerged: "empty",
  checkIgnoreVerbose: "empty",
  checkAttr: "empty",
  gitPaths: "empty",
  commitPaths: "empty",
  shortSha: "null",
  logOneline: "empty",
  fileBytesAt: "null",
  revertOnly: "null",
  upstreamOfHead: "null",
  pushUpstream: "null",
  worktreeIsHealthy: "false",
  configUnsetAll: "false",
  configGetRegexp: "empty",
  reflog: "empty",
  mergeBaseIndependent: "empty",
  mergeBaseOctopus: "null",
  remotesWithUrls: "empty",
  worktreePrune: "empty"
};

// node_modules/@osdlc/ref-lease/node_modules/@osdlc/typed-git/dist/sync.js
class Git2 {
  cwd;
  runner;
  bytesRunner;
  boundGitDir;
  workTree;
  env;
  config;
  timeoutMs;
  gitVersionOption;
  pinnedVersion;
  tried;
  softened;
  constructor(cwd, opts = {}) {
    this.cwd = cwd;
    this.gitVersionOption = opts.gitVersion;
    this.pinnedVersion = pinnedGitVersion2(opts.gitVersion);
    this.runner = opts.runner ?? spawnRunner2("git", { absolutePathOnly: true });
    this.bytesRunner = bytesRunnerFor2(opts, () => spawnRunnerBytes2("git", { absolutePathOnly: true }));
    this.boundGitDir = opts.gitDir;
    this.workTree = opts.workTree;
    this.env = opts.env;
    configPrefix2(opts.config);
    this.config = opts.config;
    this.timeoutMs = opts.timeoutMs;
  }
  at(cwd) {
    return new Git2(cwd, {
      ...this.sharedOptions(),
      gitDir: this.boundGitDir,
      workTree: this.workTree,
      env: this.env
    });
  }
  unboundAt(cwd) {
    return new Git2(cwd, { ...this.sharedOptions(), env: withoutRepositoryEnv2(this.env) });
  }
  sharedOptions() {
    return {
      runner: this.runner,
      bytesRunner: this.bytesRunner,
      config: this.config,
      timeoutMs: this.timeoutMs,
      gitVersion: this.gitVersionOption
    };
  }
  get try() {
    return this.tried ??= triedSync3(this);
  }
  get soft() {
    return this.softened ??= softSync3(this, SOFT_TABLE2);
  }
  raw(argv, opts = {}) {
    return this.runner.run(this.argv(argv, opts), this.runOpts(opts));
  }
  rawChecked(argv, opts = {}) {
    const verb = { argv, absent: [], parse: (r) => r };
    if (opts.input !== undefined)
      verb.input = opts.input;
    return this.exec(verb, opts);
  }
  rawBytes(argv, opts = {}) {
    return this.bytes().run(this.argv(argv, opts), this.runOpts(opts));
  }
  rawBytesChecked(argv, opts = {}) {
    const ran = this.argv(argv, opts);
    return gateBytes2(this.bytes().run(ran, this.runOpts(opts)), ran);
  }
  catFileBatch(names, opts = {}) {
    const all = new Map;
    for (const chunk of this.catFileBatchChunks(names, opts)) {
      for (const [name, entry] of chunk)
        all.set(name, entry);
    }
    return inOrder2(names, all);
  }
  *catFileBatchChunks(names, opts = {}) {
    const { maxBytes, chunkBytes, ...call } = opts;
    const plan = planCatFileBatch2(names, { maxBytes, chunkBytes });
    let step = plan.next();
    while (step.done !== true) {
      if (step.value.type === "chunk") {
        yield step.value.entries;
        step = plan.next();
      } else {
        const { argv, input, maxOutputBytes } = step.value;
        const run = { ...call, input, maxOutputBytes: call.maxOutputBytes ?? maxOutputBytes };
        step = plan.next(this.rawBytesChecked(argv, run).stdout);
      }
    }
  }
  bytes() {
    if (this.bytesRunner === undefined) {
      throw new UnsupportedRequest2("rawBytes", "Git with a runner and no bytesRunner");
    }
    return this.bytesRunner;
  }
  argv(argv, opts = {}) {
    const prefix = this.prefix(opts);
    return prefix.length === 0 ? argv : [...prefix, ...argv];
  }
  prefix(opts) {
    return [
      ...repoPrefix2(this.boundGitDir, this.workTree),
      ...configPrefix2(this.config),
      ...configPrefix2(opts.config)
    ];
  }
  runOpts(opts) {
    const run = { cwd: this.cwd };
    const timeoutMs = opts.timeoutMs ?? this.timeoutMs;
    if (timeoutMs !== undefined)
      run.timeoutMs = timeoutMs;
    if (opts.maxOutputBytes !== undefined)
      run.maxOutputBytes = opts.maxOutputBytes;
    const env = mergeEnv2(this.env, opts.env);
    if (env !== undefined)
      run.env = env;
    if (opts.input !== undefined)
      run.input = opts.input;
    return run;
  }
  exec(gated, opts = {}) {
    const run = this.runOpts(opts);
    let verb = gated;
    if (gated.needs !== undefined) {
      const prefix = this.prefix(opts);
      const have = this.pinnedVersion ?? probeGitVersion2(this.runner, {
        env: run.env,
        timeoutMs: run.timeoutMs,
        report: [...prefix, ...gated.argv]
      });
      verb = versionedVerb2(gated, have, prefix);
    }
    if (verb.input !== undefined)
      run.input = verb.input;
    if (verb.env !== undefined)
      run.env = { ...run.env, ...verb.env };
    const argv = this.argv(verb.argv, opts);
    return gate2(verb, this.runner.run(argv, run), argv);
  }
  version(opts = {}) {
    if (this.pinnedVersion !== undefined)
      return this.pinnedVersion;
    const run = this.runOpts(opts);
    return probeGitVersion2(this.runner, {
      env: run.env,
      timeoutMs: run.timeoutMs,
      report: ["--version"]
    });
  }
  showAtRev(rev, relPath, opts = {}) {
    return this.exec(showAtRev2(rev, relPath), opts);
  }
  showAtRevChecked(rev, relPath, opts = {}) {
    return this.exec(showAtRevChecked2(rev, relPath), opts);
  }
  revParse(...args) {
    const [argv, opts] = splitTrailingOptions2(args);
    return this.exec(revParse2(...argv), opts);
  }
  resolveRef(ref, opts = {}) {
    return this.exec(resolveRef2(ref), opts);
  }
  shortSha(rev, opts = {}) {
    return this.exec(shortSha2(rev, opts), opts);
  }
  hasHistory(opts = {}) {
    return this.resolveRef("HEAD", opts) !== null;
  }
  headRef(opts = {}) {
    return this.exec(headRef2(), opts);
  }
  topLevel(opts = {}) {
    return this.exec(topLevel2(), opts);
  }
  gitCommonDir(opts = {}) {
    return this.exec(gitCommonDir2(), opts);
  }
  gitDir(opts = {}) {
    return this.exec(gitDir2(), opts);
  }
  gitPath(name, opts = {}) {
    return this.exec(gitPath2(name), opts);
  }
  gitPaths(names, opts = {}) {
    return this.exec(gitPaths2(names), opts);
  }
  objectFormat(opts = {}) {
    return this.exec(objectFormat2(), opts);
  }
  symbolicRef(ref, opts = {}) {
    return this.exec(symbolicRef2(ref), opts);
  }
  mainCheckout(opts = {}) {
    const common = this.gitCommonDir(opts);
    if (common === null)
      return null;
    if (basename2(common) === ".git")
      return dirname2(common);
    const configured = this.configGet("core.worktree", opts);
    if (configured !== null)
      return resolve4(common, configured);
    if (this.gitDir(opts) === common)
      return this.topLevel(opts);
    const main = this.worktrees(opts)[0];
    return main === undefined || main.bare ? null : main.path;
  }
  currentBranch(opts = {}) {
    return this.exec(currentBranch2(), opts);
  }
  statusPorcelain(opts = {}) {
    return this.exec(statusPorcelain2(opts), opts);
  }
  statusEntries(opts = {}) {
    return this.exec(statusEntries2(opts), opts);
  }
  statusReport(opts = {}) {
    return this.exec(statusReport2(opts), opts);
  }
  repoState(opts = {}) {
    const paths = this.gitPaths(REPO_STATE_MARKERS2, opts);
    return repoStateFrom2(paths.map((p) => existsSync2(p)), this.symbolicRef("HEAD", opts) !== null);
  }
  hasStagedChanges(opts = {}) {
    return this.exec(hasStagedChanges2(opts), opts);
  }
  isDirty(opts = {}) {
    return this.statusPorcelain(opts).length > 0;
  }
  branches(pattern, opts = {}) {
    return this.exec(branches2(pattern), opts);
  }
  branchExists(name, opts = {}) {
    return this.branches(name, opts).includes(name);
  }
  worktrees(opts = {}) {
    return this.exec(worktrees2(), opts);
  }
  mergeBase(a, b, opts = {}) {
    return this.exec(mergeBase2(a, b), opts);
  }
  mergeBaseIndependent(revs, opts = {}) {
    return this.exec(mergeBaseIndependent2(revs), opts);
  }
  mergeBaseOctopus(revs, opts = {}) {
    return this.exec(mergeBaseOctopus2(revs), opts);
  }
  logSubject(ref, opts = {}) {
    return this.exec(logSubject2(ref), opts);
  }
  configGet(key, opts = {}) {
    return this.exec(configGet2(key, opts), opts);
  }
  configGetAll(key, opts = {}) {
    return this.exec(configGetAll2(key, opts), opts);
  }
  configGetRegexp(pattern, opts = {}) {
    return this.exec(configGetRegexp2(pattern, opts), opts);
  }
  configGetBool(key, opts = {}) {
    return this.exec(configGetBool2(key, opts), opts);
  }
  objectExists(rev, opts = {}) {
    return this.exec(objectExists2(rev), opts);
  }
  lsRemote(remote, pattern, opts = {}) {
    return this.exec(lsRemote2(remote, pattern, opts), opts);
  }
  checkIgnore(relPaths, opts = {}) {
    if (relPaths.length === 0)
      return new Set;
    return this.exec(checkIgnore2(relPaths), opts);
  }
  checkIgnoreVerbose(relPaths, opts = {}) {
    if (relPaths.length === 0)
      return [];
    return this.exec(checkIgnoreVerbose2(relPaths), opts);
  }
  checkAttr(attrs, relPaths, opts = {}) {
    if (attrs.length === 0 || relPaths.length === 0)
      return [];
    return this.exec(checkAttr2(attrs, relPaths), opts);
  }
  lsFiles(opts = {}) {
    return this.exec(lsFiles2(opts), opts);
  }
  lsFilesTagged(opts = {}) {
    return this.exec(lsFilesTagged2(), opts);
  }
  submodules(opts = {}) {
    return this.exec(submodules2(), opts);
  }
  diffText(rev, opts = {}) {
    return this.exec(diffText2(rev, opts), opts);
  }
  diffAddedFile(relPath, opts = {}) {
    return this.exec(diffAddedFile2(relPath, opts), opts);
  }
  diffNoIndex(a, b, opts = {}) {
    return this.exec(diffNoIndex2(a, b, opts), opts);
  }
  forEachRef(pattern, opts = {}) {
    return this.exec(forEachRef2(pattern, opts), opts);
  }
  refs(pattern, opts = {}) {
    return parseRefRows2(this.forEachRef(pattern, opts));
  }
  diffNameOnly(opts = {}) {
    return this.exec(diffNameOnly2(opts), opts);
  }
  diffStat(opts = {}) {
    return this.exec(diffStat2(opts), opts);
  }
  diffCheck(opts = {}) {
    return this.exec(diffCheck2(opts), opts);
  }
  diffNameStatus(opts = {}) {
    return this.exec(diffNameStatus2(opts), opts);
  }
  log(opts = {}) {
    return this.exec(log2(opts), opts);
  }
  logOneline(opts = {}) {
    return this.exec(logOneline2(opts), opts);
  }
  logLines(opts = {}) {
    return splitLines2(this.log(opts));
  }
  lsTree(rev, opts = {}) {
    return this.exec(lsTree2(rev, opts), opts);
  }
  diffTree(rev, opts = {}) {
    return this.exec(diffTree2(rev, opts), opts);
  }
  diffTreeNumstat(rev, opts = {}) {
    return this.exec(diffTreeNumstat2(rev, opts), opts);
  }
  commitPaths(rev, opts = {}) {
    return this.exec(commitPaths2(rev), opts);
  }
  grep(pattern, opts = {}) {
    return this.exec(grep2(pattern, opts), opts);
  }
  isAncestor(a, b, opts = {}) {
    return this.exec(isAncestor2(a, b), opts);
  }
  aheadBehind(base, tip, opts = {}) {
    return this.exec(aheadBehind2(base, tip), opts);
  }
  revListCount(opts = {}) {
    return this.exec(revListCount2(opts), opts);
  }
  reflog(ref, opts = {}) {
    return this.exec(reflog2(ref, opts), opts);
  }
  cherry(upstream, head, opts = {}) {
    return this.exec(cherry2(upstream, head), opts);
  }
  commitTree(tree, commitOpts, opts = {}) {
    return this.exec(commitTree2(tree, commitOpts), opts);
  }
  hashObject(content, opts = {}) {
    return this.exec(hashObject2(content, opts), opts);
  }
  hashObjectFile(path, opts = {}) {
    return this.exec(hashObjectFile2(path, opts), opts);
  }
  mktree(entries, opts = {}) {
    return this.exec(mktree2(entries), opts);
  }
  readTree(rev, opts = {}) {
    this.exec(readTree2(rev), opts);
  }
  writeTree(opts = {}) {
    return this.exec(writeTree2(), opts);
  }
  remotes(opts = {}) {
    return this.exec(remotes2(), opts);
  }
  remotesWithUrls(opts = {}) {
    return this.exec(remotesWithUrls2(), opts);
  }
  remoteGetUrl(name, opts = {}) {
    return this.exec(remoteGetUrl2(name, opts), opts);
  }
  remoteGetUrls(name, opts = {}) {
    return this.exec(remoteGetUrls2(name, opts), opts);
  }
  remoteHead(remote, opts = {}) {
    return this.exec(remoteHead2(remote), opts);
  }
  remoteOwnerRepo(remote = "origin", opts = {}) {
    const url = this.remoteGetUrl(remote, opts);
    return url === null ? null : parseRemoteUrl2(url);
  }
  fetch(remote, refspec, opts = {}) {
    this.exec(fetch2(remote, refspec, opts), opts);
  }
  fetchMany(remotes, opts = {}) {
    this.exec(fetchMany2(remotes, opts), opts);
  }
  pull(remote, refspec, opts = {}) {
    this.exec(pull2(remote, refspec, opts), opts);
  }
  add(paths, opts = {}) {
    this.exec(add2(paths, opts), opts);
  }
  rmCached(paths, opts = {}) {
    this.exec(rmCached2(paths, opts), opts);
  }
  commit(opts) {
    this.exec(commit2(opts), opts);
  }
  configSet(key, value, opts = {}) {
    this.exec(configSet2(key, value, opts), opts);
  }
  configAdd(key, value, opts = {}) {
    this.exec(configAdd2(key, value, opts), opts);
  }
  configUnsetAll(key, opts = {}) {
    return this.exec(configUnsetAll2(key, opts), opts);
  }
  init(path, opts = {}) {
    this.exec(init2(path, opts), opts);
  }
  clone(url, dest, opts = {}) {
    this.exec(clone2(url, dest, opts), opts);
  }
  push(remote, refspec, opts = {}) {
    return this.exec(push2(remote, refspec, opts), opts);
  }
  clean(opts = {}) {
    this.exec(clean2(opts), opts);
  }
  resetHard(rev, opts = {}) {
    this.exec(resetHard2(rev), opts);
  }
  resetMerge(rev, opts = {}) {
    this.exec(resetMerge2(rev), opts);
  }
  deleteBranch(name, opts = {}) {
    this.exec(deleteBranch2(name, opts), opts);
  }
  configRemoveSection(name, opts = {}) {
    return this.exec(configRemoveSection2(name), opts);
  }
  deleteRef(ref, opts) {
    this.exec(deleteRef2(ref, opts), opts);
  }
  updateRef(ref, sha, opts) {
    this.exec(updateRef2(ref, sha, opts), opts);
  }
  worktreeAdd(path, opts = {}) {
    this.exec(worktreeAdd2(path, opts), opts);
  }
  worktreeRemove(path, opts = {}) {
    this.exec(worktreeRemove2(path, opts), opts);
  }
  worktreeMove(from, to, opts = {}) {
    this.exec(worktreeMove2(from, to, opts), opts);
  }
  worktreeUnlock(path, opts = {}) {
    this.exec(worktreeUnlock2(path), opts);
  }
  worktreeLock(path, opts = {}) {
    this.exec(worktreeLock2(path, opts), opts);
  }
  worktreePrune(opts = {}) {
    return this.exec(worktreePrune2(opts), opts);
  }
  submoduleUpdate(opts = {}) {
    this.exec(submoduleUpdate2(), opts);
  }
  submoduleSync(opts = {}) {
    this.exec(submoduleSync2(opts), opts);
  }
  remoteAdd(name, url, opts = {}) {
    this.exec(remoteAdd2(name, url), opts);
  }
  remoteSetHead(remote, opts) {
    this.exec(remoteSetHead2(remote, opts), opts);
  }
  remoteSetBranches(remote, branches, opts = {}) {
    this.exec(remoteSetBranches2(remote, branches, opts), opts);
  }
  gc(opts = {}) {
    this.exec(gc2(opts), opts);
  }
  maintenanceRun(opts = {}) {
    this.exec(maintenanceRun2(opts), opts);
  }
  merge(ref, opts = {}) {
    return this.exec(merge2(ref, opts), opts);
  }
  mergeAbort(opts = {}) {
    this.exec(mergeAbort2(), opts);
  }
  rebase(onto, opts = {}) {
    return this.exec(rebase2(onto, opts), opts);
  }
  rebaseAbort(opts = {}) {
    this.exec(rebaseAbort2(), opts);
  }
  rebaseContinue(opts = {}) {
    return this.exec(rebaseContinue2(), opts);
  }
  mergeTree(ours, theirs, opts = {}) {
    return this.exec(mergeTree2(ours, theirs, opts), opts);
  }
  lsFilesUnmerged(opts = {}) {
    return this.exec(lsFilesUnmerged2(), opts);
  }
  checkoutSide(side, paths, opts = {}) {
    if (paths.length === 0)
      return;
    this.exec(checkoutSide2(side, paths), opts);
  }
  checkout(ref, opts = {}) {
    this.exec(checkout2(ref, opts), opts);
  }
  revert(rev, opts = {}) {
    this.exec(revert2(rev, opts), opts);
  }
  revertAbort(opts = {}) {
    this.exec(revertAbort2(), opts);
  }
  revertQuit(opts = {}) {
    this.exec(revertQuit2(), opts);
  }
  restore(paths, opts = {}) {
    this.exec(restore2(paths, opts), opts);
  }
  checkoutIndex(paths, opts = {}) {
    this.exec(checkoutIndex2(paths, opts), opts);
  }
  fileBytesAt(rev, path, opts = {}) {
    const ran = this.argv(fileBytesAtArgv2(rev, path), opts);
    return fileBytesAtResult2(this.bytes().run(ran, this.runOpts(opts)), ran);
  }
  commitOnly(paths, message, opts = {}) {
    const { author, ...call } = opts;
    this.commit(literalPathspecs2({ ...call, message, paths, author }));
    return this.headSha("typed-git: commitOnly: HEAD names no commit", call);
  }
  headSha(none, call) {
    return this.resolveRef("HEAD", call) ?? stateFailure2(this.argv(resolveRef2("HEAD").argv, call), none);
  }
  revertOnly(rev, message, opts = {}) {
    const { author, ...call } = opts;
    if (this.commitPaths(rev, call).length === 0)
      return null;
    const marker = underWayMarker2(this.gitPaths(REVERT_ONLY_MARKERS2, call).map(existsSync2));
    if (marker !== undefined) {
      refuseUnderWay2(this.argv(gitPaths2(REVERT_ONLY_MARKERS2).argv, call), marker);
    }
    const index = { ...call, ...REVERT_ONLY_INDEX2 };
    if (this.hasStagedChanges(index)) {
      refuseStaged2(this.argv(hasStagedChanges2(REVERT_ONLY_INDEX2).argv, call));
    }
    try {
      this.revert(rev, { ...call, noCommit: true });
    } catch (error) {
      if (revertLeftChanges2(error))
        this.rollBackRevert(error, call);
      throw error;
    }
    if (!this.hasStagedChanges(index)) {
      this.revertQuit(call);
      return null;
    }
    try {
      this.commit({ ...call, message, author, allowEmpty: true });
    } catch (error) {
      this.rollBackRevert(error, call);
      throw error;
    }
    return this.headSha("typed-git: revertOnly: HEAD names no commit", call);
  }
  rollBackRevert(original, call) {
    const reset = this.try.resetMerge("HEAD", call);
    if (!reset.ok)
      rollbackFailed2(original, reset.error);
    this.try.revertQuit(call);
  }
  upstreamOfHead(opts = {}) {
    const branch = this.currentBranch(opts);
    if (branch === null)
      return null;
    const remote = this.configGet(`branch.${branch}.remote`, opts);
    const merge = this.configGet(`branch.${branch}.merge`, opts);
    return remote === null || merge === null ? null : { remote, merge };
  }
  pushUpstream(opts = {}) {
    const upstream = this.upstreamOfHead(opts);
    if (upstream === null)
      return null;
    const env = { ...opts.env, GIT_TERMINAL_PROMPT: "0" };
    return this.push(upstream.remote, `HEAD:${upstream.merge}`, { ...opts, env });
  }
  cloneAtRef(url, dest, ref, opts = {}) {
    const free = this.unboundAt(this.cwd);
    if (ref !== undefined) {
      positional2("cloneAtRef", "ref", ref);
      try {
        free.clone(url, dest, { ...opts, quiet: true, depth: 1, branch: ref });
        return;
      } catch (error) {
        if (!refused2(error))
          throw error;
      }
    }
    free.clone(url, dest, { ...opts, quiet: true });
    if (ref !== undefined)
      this.unboundAt(resolve4(this.cwd, dest)).checkout(ref, opts);
  }
  refreshToRef(ref = "HEAD", opts = {}) {
    try {
      this.fetch("origin", ref, { ...opts, quiet: true, depth: 1 });
    } catch (error) {
      if (!refused2(error))
        throw error;
      this.fetch("origin", ref, { ...opts, quiet: true });
    }
    this.checkout("FETCH_HEAD", { ...opts, force: true });
  }
  cachedCheckout(url, dest, ref, opts = {}) {
    const dir = resolve4(this.cwd, dest);
    const existing = existsSync2(join4(dir, ".git"));
    const at = this.unboundAt(dir);
    if (existing)
      at.refreshToRef(ref, opts);
    else
      this.cloneAtRef(url, dir, ref, opts);
    const sha = at.headSha(`typed-git: cachedCheckout: ${dir} has no HEAD commit`, opts);
    return { sha, cloned: !existing };
  }
  worktreeCreate(base, branch, id, opts = {}) {
    const dir = resolve4(this.cwd, base);
    const path = join4(dir, worktreeId2(id));
    if (existsSync2(path))
      return path;
    mkdirSync2(dir, { recursive: true });
    if (this.branchExists(branch, opts))
      this.worktreeAdd(path, { ...opts, startPoint: branch });
    else
      this.worktreeAdd(path, { ...opts, branch });
    return path;
  }
  worktreeIsHealthy(path, opts = {}) {
    const dir = resolve4(this.cwd, path);
    if (!existsSync2(dir))
      return false;
    const at = this.unboundAt(dir);
    const top = at.topLevel(opts);
    if (top === null || realpathSync2.native(top) !== realpathSync2.native(dir))
      return false;
    return at.soft.hasHistory(opts);
  }
  worktreeDiscard(path, opts = {}) {
    if (!existsSync2(resolve4(this.cwd, path)))
      return;
    this.worktreeRemove(path, { ...opts, force: true });
  }
}
// node_modules/@osdlc/ref-lease/dist/classify.js
var LOST_RACE = new Set([
  "stale",
  "already-exists",
  "lock-failed",
  "non-fast-forward"
]);
function pushOutcome(ref, keepsSha) {
  if (ref.flag === "!")
    return LOST_RACE.has(ref.rejection ?? "") ? "cas-failed" : "git-failed";
  if (ref.flag === "=")
    return keepsSha ? "ok" : "cas-failed";
  return "ok";
}
var NOT_FOUND_MARKERS = [
  "couldn't find remote ref",
  "couldn't find remote",
  "did not match any refs",
  "fatal: couldn't find",
  "no such ref"
];
var LOCAL_LOCK_MARKERS = [".lock': file exists", "but expected"];
var has = (text, markers) => {
  const low = text.toLowerCase();
  return markers.some((m) => low.includes(m));
};
function fetchFailure(stderr) {
  if (has(stderr, NOT_FOUND_MARKERS))
    return "ref-not-found";
  if (has(stderr, LOCAL_LOCK_MARKERS))
    return "lock-contention";
  return "git-failed";
}

// node_modules/@osdlc/ref-lease/dist/refs.js
var RESERVED = ["refs/heads", "refs/tags", "refs/remotes"];
function checkLeaseRef(ref, what) {
  if (!/^refs\/[^/]/.test(ref)) {
    throw new TypeError(`${what} ${JSON.stringify(ref)} must be a path under refs/, such as refs/locks`);
  }
  const reserved = RESERVED.find((r) => ref === r || ref.startsWith(`${r}/`));
  if (reserved !== undefined) {
    throw new TypeError(`${what} ${JSON.stringify(ref)} is under ${reserved}, which holds your own refs; ` + "use a namespace of your own, such as refs/locks");
  }
}
var OID = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
function checkSha(sha, what) {
  if (!OID.test(sha)) {
    throw new TypeError(`${what} ${JSON.stringify(sha)} is not a full lowercase object id`);
  }
}

// node_modules/@osdlc/ref-lease/dist/errors.js
class RefLeaseError extends Error {
  kind = "other";
  constructor(message, options) {
    super(message, options);
    this.name = "RefLeaseError";
  }
}

class CasFailed extends RefLeaseError {
  kind = "cas-failed";
  ref;
  expectedSha;
  actualSha;
  constructor(init) {
    const actualSha = init.actualSha ?? null;
    super(init.message ?? `CAS failed on ref ${JSON.stringify(init.ref)}: ` + `expected_sha=${JSON.stringify(init.expectedSha)} ` + `actual_sha=${JSON.stringify(actualSha)}`);
    this.name = "CasFailed";
    this.ref = init.ref;
    this.expectedSha = init.expectedSha;
    this.actualSha = actualSha;
  }
}

class RefNotFound extends RefLeaseError {
  kind = "ref-not-found";
  ref;
  constructor(init) {
    super(init.message ?? `ref not found: ${JSON.stringify(init.ref)}`);
    this.name = "RefNotFound";
    this.ref = init.ref;
  }
}
class GitFailed extends RefLeaseError {
  kind = "git-failed";
  op;
  exitCode;
  stderr;
  constructor(init) {
    super(init.message, init.cause === undefined ? undefined : { cause: init.cause });
    this.name = "GitFailed";
    this.op = init.op;
    this.exitCode = init.exitCode;
    this.stderr = init.stderr;
  }
}

class PayloadUnreadable extends RefLeaseError {
  kind = "payload-unreadable";
  ref;
  sha;
  constructor(init) {
    super(init.message, init.cause === undefined ? undefined : { cause: init.cause });
    this.name = "PayloadUnreadable";
    this.ref = init.ref;
    this.sha = init.sha;
  }
}

// node_modules/@osdlc/ref-lease/dist/git.js
function client2(opts) {
  return new Git2(opts.cwd ?? process.cwd(), {
    ...opts.env === undefined ? {} : { env: { ...opts.env } },
    ...opts.runner === undefined ? {} : { runner: opts.runner }
  });
}
var C_LOCALE3 = { env: { LC_ALL: "C" } };
function failureResult(failure) {
  return failure.cause?.result ?? {
    exitCode: failure.exitCode ?? 1,
    stdout: "",
    stderr: failure.message
  };
}
function gitFailed(op, what, res, cause) {
  const stderr = stderrOrError2(res);
  return new GitFailed({
    op,
    exitCode: res.exitCode,
    stderr,
    message: `${what}: exit=${res.exitCode} stderr=${JSON.stringify(stderr)}`,
    ...cause === undefined ? {} : { cause }
  });
}
function gitFailedFrom(op, what, failure) {
  return gitFailed(op, what, failureResult(failure), failure);
}
function sleepSync2(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

// node_modules/@osdlc/ref-lease/dist/primitives.js
var DEFAULT_PAYLOAD_FILE = "lease.json";
var FETCH_LOCK_ATTEMPTS = 6;
var FETCH_LOCK_BACKOFF_MS = 25;
function cas(op, authority, ref, expectedSha, newSha, opts) {
  const label = `CAS-${op.toUpperCase()}`;
  checkLeaseRef(ref, `${label}: ref`);
  if (expectedSha !== null)
    checkSha(expectedSha, `${label}: expected sha`);
  if (newSha !== null)
    checkSha(newSha, `${label}: new sha`);
  const git = client2(opts);
  const pushed = git.try.push(authority, newSha === null ? ref : `${newSha}:${ref}`, {
    forceWithLease: { ref, expect: expectedSha },
    delete: newSha === null
  });
  if (!pushed.ok) {
    throw gitFailedFrom(label, `git push failed for ${label} on ${JSON.stringify(ref)}`, pushed.error);
  }
  const { refs, stderr } = pushed.value;
  const result = refs.find((r) => r.dst === ref);
  if (result === undefined) {
    throw gitFailed(label, `git push reported no result for ${JSON.stringify(ref)}`, {
      exitCode: 1,
      stderr
    });
  }
  const reason = [result.rawReason, result.detail].filter(Boolean).join("; ");
  switch (pushOutcome(result, expectedSha !== null && expectedSha === newSha)) {
    case "cas-failed": {
      const upToDate = result.flag === "=";
      const detail = upToDate ? expectedSha === null ? `ref already exists at authority with the same sha ${JSON.stringify(newSha)}` : `ref is already at ${JSON.stringify(newSha)}, not at expected_sha=${JSON.stringify(expectedSha)}` : expectedSha === null ? `ref already exists at authority (${reason})` : `expected_sha=${JSON.stringify(expectedSha)} (${reason})`;
      throw new CasFailed({
        ref,
        expectedSha,
        actualSha: upToDate ? newSha : null,
        message: `${label} failed on ref ${JSON.stringify(ref)}: ${detail}`
      });
    }
    case "git-failed":
      throw gitFailed(label, `git push failed for ${label} on ${JSON.stringify(ref)}: ${result.rejection} (${reason})`, { exitCode: 1, stderr });
    case "ok":
      syncLocalMirror(git, ref, expectedSha, newSha, opts);
  }
}
function syncLocalMirror(git, ref, oldSha, newSha, opts) {
  if (newSha === null) {
    const expected = oldSha;
    if (!git.try.deleteRef(ref, { expected }).ok) {
      opts.onMirrorSkip?.({ ref, expectedSha: expected, newSha });
    }
    return;
  }
  if (!git.try.updateRef(ref, newSha, { oldSha }).ok) {
    opts.onMirrorSkip?.({ ref, expectedSha: oldSha ?? "0".repeat(newSha.length), newSha });
  }
}
function casCreate(authority, ref, newSha, opts = {}) {
  cas("create", authority, ref, null, newSha, opts);
}
function casReplace(authority, ref, expectedSha, newSha, opts = {}) {
  cas("replace", authority, ref, expectedSha, newSha, opts);
}
function casDelete(authority, ref, expectedSha, opts = {}) {
  cas("delete", authority, ref, expectedSha, null, opts);
}
function fetchWithLockRetry(run) {
  let out = run();
  for (let attempt = 1;attempt < FETCH_LOCK_ATTEMPTS; attempt++) {
    if (out.ok)
      return out;
    if (fetchFailure(failureResult(out.error).stderr) !== "lock-contention")
      return out;
    sleepSync2(FETCH_LOCK_BACKOFF_MS * attempt);
    out = run();
  }
  return out;
}
function fetchRef(authority, ref, opts = {}) {
  checkLeaseRef(ref, "FETCH-REF: ref");
  const git = client2(opts);
  const payloadFile = opts.payloadFile ?? DEFAULT_PAYLOAD_FILE;
  const fetched = fetchWithLockRetry(() => git.try.fetch(authority, `+${ref}:${ref}`, { noWriteFetchHead: true, ...C_LOCALE3 }));
  if (!fetched.ok) {
    if (fetchFailure(failureResult(fetched.error).stderr) === "ref-not-found") {
      throw new RefNotFound({ ref });
    }
    throw gitFailedFrom("FETCH-REF", `git fetch failed for FETCH-REF on ${JSON.stringify(ref)}`, fetched.error);
  }
  const rev = git.try.resolveRef(ref);
  if (!rev.ok || rev.value === null)
    throw new RefNotFound({ ref });
  const sha = rev.value;
  const show = git.try.showAtRev(sha, payloadFile);
  if (!show.ok || show.value === null) {
    const res = show.ok ? null : failureResult(show.error);
    const detail = res === null ? `no ${payloadFile} in that commit` : `exit=${res.exitCode} stderr=${JSON.stringify(res.stderr)}`;
    throw new PayloadUnreadable({
      ref,
      sha,
      message: `git show failed reading ${payloadFile} at ${JSON.stringify(sha)}: ${detail}`
    });
  }
  let parsed;
  try {
    parsed = JSON.parse(show.value);
  } catch (exc) {
    throw new PayloadUnreadable({
      ref,
      sha,
      message: `${payloadFile} at ${JSON.stringify(ref)}/${JSON.stringify(sha)} is not valid JSON: ` + exc.message,
      cause: exc
    });
  }
  return { sha, payload: opts.decode ? opts.decode(parsed) : parsed };
}
// node_modules/@osdlc/ref-lease/dist/canonical-json.js
function canonicalJson(value) {
  return encode(value, new Set);
}
function encode(value, path) {
  if (value === null)
    return "null";
  switch (typeof value) {
    case "boolean":
    case "string":
    case "number":
      return JSON.stringify(value);
    case "object": {
      const toJSON = value.toJSON;
      if (typeof toJSON === "function")
        return encode(toJSON.call(value), path);
      if (path.has(value))
        throw new TypeError("canonicalJson: the value contains itself");
      path.add(value);
      try {
        if (Array.isArray(value))
          return "[" + value.map((v) => encode(v, path)).join(",") + "]";
        const proto = Object.getPrototypeOf(value);
        if (proto !== Object.prototype && proto !== null) {
          const kind = value.constructor?.name ?? "object";
          throw new TypeError(`canonicalJson: a ${kind} is not a plain object`);
        }
        const obj = value;
        const parts = [];
        for (const key of Object.keys(obj).sort()) {
          parts.push(JSON.stringify(key) + ":" + encode(obj[key], path));
        }
        return "{" + parts.join(",") + "}";
      } finally {
        path.delete(value);
      }
    }
    default:
      throw new TypeError(`canonicalJson: unsupported value type ${typeof value}`);
  }
}

// node_modules/@osdlc/ref-lease/dist/commit.js
var DEFAULT_IDENTITY = Object.freeze({
  name: "ref-lease",
  email: "ref-lease@local"
});
function checkSegment(name) {
  if (name === "" || name === "." || name === ".." || /[/\x00-\x1f\x7f]/.test(name)) {
    throw new TypeError(`buildLeaseCommit: ${JSON.stringify(name)} is not a single path segment`);
  }
}
function nowCommitDate() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "+0000");
}
function buildLeaseCommit(payload, opts = {}) {
  const payloadFile = opts.payloadFile ?? DEFAULT_PAYLOAD_FILE;
  checkSegment(payloadFile);
  const files = opts.files ?? {};
  for (const name of Object.keys(files)) {
    checkSegment(name);
    if (name === payloadFile) {
      throw new TypeError(`buildLeaseCommit: ${JSON.stringify(name)} is the payload file`);
    }
  }
  const git = client2(opts);
  const blob = (content) => {
    const written = git.try.hashObject(content, { write: true });
    if (!written.ok)
      throw gitFailedFrom("BUILD-COMMIT", "git hash-object failed", written.error);
    return written.value;
  };
  const entries = [
    { mode: "100644", sha: blob(canonicalJson(payload)), path: payloadFile }
  ];
  for (const [name, content] of Object.entries(files)) {
    entries.push({ mode: "100644", sha: blob(content), path: name });
  }
  const made = git.try.mktree(entries);
  if (!made.ok)
    throw gitFailedFrom("BUILD-COMMIT", "git mktree failed", made.error);
  const tree = made.value;
  const { name, email } = opts.identity ?? DEFAULT_IDENTITY;
  const date = opts.commitDate ?? nowCommitDate();
  const parents = [
    ...opts.parentSha == null ? [] : [opts.parentSha],
    ...opts.extraParentShas ?? []
  ];
  const committed = git.try.commitTree(tree, { parents, message: opts.message ?? "lease" }, {
    env: {
      GIT_AUTHOR_NAME: name,
      GIT_AUTHOR_EMAIL: email,
      GIT_COMMITTER_NAME: name,
      GIT_COMMITTER_EMAIL: email,
      GIT_AUTHOR_DATE: date,
      GIT_COMMITTER_DATE: date
    }
  });
  if (!committed.ok)
    throw gitFailedFrom("BUILD-COMMIT", "git commit-tree failed", committed.error);
  return committed.value;
}
// node_modules/@osdlc/review-state/dist/store.js
var STATE_FILE = "state.json";
var IDENTITY = { name: "pr-review", email: "pr-review@local" };
function openGit(cwd, runner = spawnRunner("git")) {
  const probe = new Git(cwd, { runner });
  if (probe.soft.gitDir() !== null)
    return { cwd, runner };
  const dir = join5(tmpdir5(), "review-state-git");
  if (!existsSync3(join5(dir, "HEAD"))) {
    try {
      probe.rawChecked(["init", "--bare", "--quiet", dir]);
    } catch (e) {
      throw new Exit(1, `git init failed: ${errText(e)}`);
    }
  }
  return { cwd, runner, env: { GIT_DIR: dir } };
}
var liveRef = (pr) => `refs/pr-review/${pr}`;
var archiveRef = (pr) => `refs/pr-review/archive/${pr}`;
function gitStep(what, fn) {
  try {
    return fn();
  } catch (e) {
    if (e instanceof Exit)
      throw e;
    const detail = e instanceof RefLeaseError && "stderr" in e ? String(e.stderr).trim() : "";
    throw new Exit(1, `${what} failed: ${detail || errText(e)}`);
  }
}
function fetchState(s, ref) {
  return gitStep("fetch", () => {
    try {
      return fetchRef(s.remote, ref, { ...s.git, payloadFile: STATE_FILE });
    } catch (e) {
      if (e instanceof PayloadUnreadable)
        return { sha: e.sha, payload: undefined };
      if (!(e instanceof RefNotFound))
        throw e;
      new Git(s.git.cwd ?? process.cwd(), {
        ...s.git.runner ? { runner: s.git.runner } : {},
        ...s.git.env ? { env: { ...s.git.env } } : {}
      }).rawChecked(["update-ref", "-d", ref]);
      return null;
    }
  });
}
function readState(fetched, tolerant = false) {
  if (!fetched)
    return null;
  const state = fetched.payload;
  if (state && typeof state === "object" && Array.isArray(state.findings))
    return state;
  if (tolerant)
    return null;
  throw new Exit(1, "corrupt state; run rebuild");
}
function emptyState(pr) {
  return { schema: 1, pr, head: null, base: null, round: 0, claim: null, findings: [] };
}
function commitState(s, state, parents, message) {
  const [first = null, ...rest] = parents.filter((p) => Boolean(p));
  return gitStep("commit", () => buildLeaseCommit(state, {
    ...s.git,
    payloadFile: STATE_FILE,
    parentSha: first,
    extraParentShas: rest,
    identity: IDENTITY,
    commitDate: s.git.env?.["GIT_COMMITTER_DATE"] ?? process.env["GIT_COMMITTER_DATE"] ?? null,
    message
  }));
}
function cas2(what, write) {
  return gitStep(what, () => {
    try {
      write();
      return true;
    } catch (e) {
      if (e instanceof CasFailed)
        return false;
      throw e;
    }
  });
}
function casPush(s, ref, old, sha) {
  return cas2("push", () => old === null ? casCreate(s.remote, ref, sha, s.git) : casReplace(s.remote, ref, old, sha, s.git));
}
function casDelete2(s, ref, old) {
  return cas2("delete", () => casDelete(s.remote, ref, old, s.git));
}
function mutate(s, pr, event, fn, { tolerant = false } = {}) {
  for (let attempt = 0;attempt < 2; attempt++) {
    const old = fetchState(s, liveRef(pr));
    const result = fn(readState(old, tolerant));
    if (!result.state)
      return result.out;
    const sha = commitState(s, result.state, [old?.sha ?? null], `${event} #${pr}`);
    if (casPush(s, liveRef(pr), old?.sha ?? null, sha))
      return result.out;
  }
  throw new Exit(3, `lost the race for ${liveRef(pr)} twice`);
}
function refuseForeignClaim(state, owner, staleMs) {
  const c = state?.claim;
  if (c && c.owner !== owner && Date.now() - Date.parse(c.at) < staleMs) {
    throw new Exit(4, `claimed by ${c.owner}`, { claim: c });
  }
}

// node_modules/@osdlc/review-state/dist/commands.js
var optStr = (x) => x === undefined || x === null || typeof x === "string";
function read(s, pr) {
  const fetched = fetchState(s, liveRef(pr));
  const state = readState(fetched);
  return state && fetched ? { exists: true, commit: fetched.sha, state } : { exists: false };
}
function claim2(s, pr, args) {
  return mutate(s, pr, "claim", (cur) => {
    const state = cur ?? emptyState(Number(pr));
    const c = state.claim;
    refuseForeignClaim(state, args.owner, args.staleMs);
    const tookOver = c && c.owner !== args.owner ? c : null;
    state.claim = { owner: args.owner, at: new Date().toISOString() };
    return { state, out: { claimed: true, tookOver, claim: state.claim } };
  });
}
function checkRecordInput(input) {
  if (!Array.isArray(input))
    throw new Exit(1, "findings file must be a JSON array");
  input.forEach((f, i) => {
    const o = isRecord2(f) ? f : null;
    const line = o?.["line"];
    const lineOk = line === undefined || line === null || Number.isInteger(line);
    if (!o || !optStr(o["path"]) || !optStr(o["title"]) || !optStr(o["comment"]) || !lineOk) {
      throw new Exit(1, `findings[${i}] must be an object with string path/title/comment and integer line`);
    }
  });
  return input;
}
function record2(s, pr, args) {
  return mutate(s, pr, "record", (cur) => {
    refuseForeignClaim(cur, args.owner, args.staleMs);
    const state = cur ?? emptyState(Number(pr));
    state.round += 1;
    state.head = args.head;
    state.base = args.base;
    const ids = args.findings.map((f, i) => {
      const id = `r${state.round}-${i + 1}`;
      state.findings.push({
        id,
        round: state.round,
        path: f.path ?? null,
        line: f.line ?? null,
        title: f.title ?? "",
        comment: f.comment ?? null,
        status: "open",
        reason: null,
        fixedIn: null
      });
      return { index: i, id };
    });
    return { state, out: { round: state.round, ids } };
  });
}
function answer(s, pr, args) {
  return mutate(s, pr, `answer ${args.id}`, (cur) => {
    const f = cur?.findings.find((x) => x.id === args.id);
    if (!cur || !f)
      throw new Exit(1, `unknown finding ${args.id}`);
    f.status = args.status;
    f.reason = args.reason ?? null;
    f.fixedIn = args.fixedIn ?? null;
    return { state: cur, out: { id: f.id, status: f.status } };
  });
}
function release4(s, pr, args) {
  return mutate(s, pr, "release", (cur) => {
    if (!cur?.claim || cur.claim.owner !== args.owner)
      return { out: { released: false } };
    cur.claim = null;
    return { state: cur, out: { released: true } };
  });
}
function checkRebuildSource(src) {
  if (!isRecord2(src) || src["findings"] !== undefined && !Array.isArray(src["findings"])) {
    throw new Exit(1, "rebuild file must be an object with a findings array");
  }
  const input = src["findings"] ?? [];
  input.forEach((f, i) => {
    const o = isRecord2(f) ? f : null;
    if (!o || typeof o["id"] !== "string" || !/^r\d+-\d+$/.test(o["id"])) {
      throw new Exit(1, `findings[${i}] needs an id like r2-1`);
    }
    const status = o["status"];
    if (status !== undefined && !["open", "fixed", "declined"].includes(status)) {
      throw new Exit(1, `findings[${i}].status must be open, fixed or declined`);
    }
  });
  return src;
}
function rebuild(s, pr, src) {
  const input = src.findings ?? [];
  return mutate(s, pr, "rebuild", (cur) => {
    const prior = new Map((cur?.findings ?? []).map((x) => [x.id, x]));
    const findings = input.map((f) => {
      const p = prior.get(f.id);
      const keepSha = p?.fixedIn && f.fixedIn && p.fixedIn.toLowerCase().startsWith(f.fixedIn.toLowerCase());
      return {
        id: f.id,
        round: Number(/^r(\d+)-/.exec(f.id)[1]),
        path: f.path ?? null,
        line: f.line ?? null,
        title: p?.title || (f.title ?? ""),
        comment: f.comment ?? null,
        status: f.status ?? "open",
        reason: f.reason ?? null,
        fixedIn: keepSha ? p.fixedIn : f.fixedIn ?? null
      };
    });
    const state = {
      ...emptyState(Number(pr)),
      head: src.head ?? null,
      base: src.base ?? null,
      round: Math.max(Number(src.round) || 0, ...findings.map((f) => f.round)),
      claim: cur?.claim ?? null,
      findings
    };
    return {
      state,
      out: { rebuilt: true, round: state.round, findings: findings.length }
    };
  }, { tolerant: true });
}
function archive(s, pr) {
  for (let attempt = 0;attempt < 2; attempt++) {
    const old = fetchState(s, liveRef(pr));
    if (!old)
      return { archived: false, reason: "no live state" };
    const dest = archiveRef(pr);
    const prior = fetchState(s, dest)?.sha ?? null;
    const sha = commitState(s, readState(old), [old.sha, prior], `archive #${pr}`);
    if (!casPush(s, dest, prior, sha))
      continue;
    if (!casDelete2(s, liveRef(pr), old.sha))
      continue;
    return { archived: true, ref: dest, commit: sha };
  }
  throw new Exit(3, `lost the race archiving #${pr} twice`);
}

// node_modules/@osdlc/review-state/dist/parse.js
function parseJsonArrays(text) {
  if (text.trim() === "")
    throw new Error("empty, where gh prints at least `[]`");
  const pages = parseJsonPages(text);
  if (pages === null)
    throw new Error("not the JSON `gh api --paginate` prints, or cut short");
  if (!pages.every(Array.isArray))
    throw new Error("holds a value that is not a list");
  const items = pages.flat(Infinity);
  if (!items.every(isRecord2))
    throw new Error("holds an item that is not an object");
  return items;
}
var REVIEW_MARKER = /<!--\s*pr-review:\s*head=(\S+)\s+base=(\S+)[^>]*-->/g;
var FINDING_MARKER = /<!--\s*pr-review:\s*finding=(r\d+-\d+)\s*-->/g;
var idRound = (id) => Number(/^r(\d+)-/.exec(id)[1]);
var timeOf = (x) => Date.parse(x.submitted_at ?? x.created_at ?? "") || 0;
function stripSignature(text) {
  return text.replace(/<!--[\s\S]*?-->/g, "").replace(/<sub>[\s\S]*?<\/sub>/g, "").trim();
}
function firstLine3(text) {
  const line = text.split(`
`).find((l) => l.trim()) ?? "";
  const plain = line.trim().replace(/^(?:[-*]|\d+\.)\s+/, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]+/g, "").trim().replace(/^[A-Za-z][A-Za-z /-]{0,29}:\s+/, "");
  return plain.length > 120 ? `${plain.slice(0, 119).trimEnd()}…` : plain;
}
function parseReviewState(input) {
  const { reviews, comments, me, author } = input;
  const eq = (a, b) => (a ?? "").toLowerCase() === (b ?? "").toLowerCase();
  const ours = reviews.filter((r) => eq(r.user?.login, me));
  const marked = ours.flatMap((r) => {
    const m = [...(r.body ?? "").matchAll(REVIEW_MARKER)].at(-1);
    return m ? [{ r, head: m[1], base: m[2] }] : [];
  }).sort((a, b) => timeOf(a.r) - timeOf(b.r));
  const newest = marked.at(-1);
  const found = new Map;
  const threadRoot = new Map;
  for (const c of comments) {
    if (!eq(c.user?.login, me) || (c.in_reply_to_id ?? null) !== null)
      continue;
    const m = [...(c.body ?? "").matchAll(FINDING_MARKER)].at(-1);
    if (!m || found.has(m[1]))
      continue;
    threadRoot.set(c.id, m[1]);
    found.set(m[1], {
      id: m[1],
      path: c.path ?? null,
      line: c.original_line ?? c.line ?? null,
      title: firstLine3(stripSignature((c.body ?? "").slice(0, m.index))),
      comment: c.html_url ?? null,
      status: "open",
      reason: null,
      fixedIn: null
    });
  }
  for (const r of ours) {
    const body = r.body ?? "";
    for (const m of body.matchAll(FINDING_MARKER)) {
      if (found.has(m[1]))
        continue;
      const before = stripSignature(body.slice(0, m.index));
      const para = before.split(/\n\s*\n/).at(-1) ?? "";
      const loc = /`?([^\s`:]+\.[A-Za-z0-9]+):(\d+)`?/.exec(para);
      const title = firstLine3(para).replace(/^`?[^\s`:]+\.[A-Za-z0-9]+:\d+`?\s*[:—–-]*\s*/, "").trim();
      found.set(m[1], {
        id: m[1],
        path: loc ? loc[1] : null,
        line: loc ? Number(loc[2]) : null,
        title,
        comment: r.html_url ?? null,
        status: "open",
        reason: null,
        fixedIn: null
      });
    }
  }
  const replies = comments.filter((c) => c.in_reply_to_id != null && threadRoot.has(c.in_reply_to_id) && (eq(c.user?.login, me) || eq(c.user?.login, author))).sort((a, b) => timeOf(a) - timeOf(b) || a.id - b.id);
  for (const c of replies) {
    const f = found.get(threadRoot.get(c.in_reply_to_id));
    const text = stripSignature(c.body ?? "");
    const declined = /^declined:\s*([\s\S]*)$/i.exec(text);
    const fixed = /^fixed in\s+`?([0-9a-f]{7,40})\b/i.exec(text);
    if (declined) {
      f.status = "declined";
      f.reason = declined[1].split(/\n\s*\n/)[0].trim() || null;
      f.fixedIn = null;
    } else if (fixed) {
      f.status = "fixed";
      f.fixedIn = fixed[1];
      f.reason = null;
    }
  }
  const findings = [...found.values()].sort((a, b) => {
    const [ra, ia] = a.id.slice(1).split("-").map(Number);
    const [rb, ib] = b.id.slice(1).split("-").map(Number);
    return ra - rb || ia - ib;
  });
  const round = Math.max(marked.length, ...findings.map((f) => idRound(f.id)));
  return {
    head: newest?.head ?? null,
    base: newest?.base ?? null,
    round,
    findings
  };
}

// node_modules/@osdlc/review-state/dist/post.js
var NO_SINK = { stamp: () => {} };

class PostError extends Error {
  kind;
  constructor(kind, message) {
    super(message);
    this.kind = kind;
  }
}
function unknownKeys2(o, allowed, at) {
  return Object.keys(o).filter((k) => !allowed.includes(k)).map((k) => `${at}: unknown key "${k}"`);
}
function checkReviewPayload(input) {
  if (!isRecord2(input))
    throw new PostError("invalid", "review payload must be a JSON object");
  const errors = unknownKeys2(input, ["commit_id", "event", "body", "comments"], "payload");
  if (typeof input["commit_id"] !== "string" || input["commit_id"] === "")
    errors.push("payload: commit_id must be a non-empty string");
  if (typeof input["body"] !== "string")
    errors.push("payload: body must be a string");
  if (input["event"] !== undefined && input["event"] !== "COMMENT")
    errors.push("payload: event must be COMMENT (the only event this client posts)");
  const comments = input["comments"] ?? [];
  if (!Array.isArray(comments))
    errors.push("payload: comments must be an array");
  else
    comments.forEach((c, i) => {
      const at = `comments[${i}]`;
      if (!isRecord2(c))
        return void errors.push(`${at}: must be an object`);
      errors.push(...unknownKeys2(c, ["path", "line", "side", "body"], at));
      if (typeof c["path"] !== "string" || c["path"] === "")
        errors.push(`${at}: path must be a non-empty string`);
      if (!Number.isInteger(c["line"]) || c["line"] < 1)
        errors.push(`${at}: line must be a positive integer`);
      if (c["side"] !== undefined && c["side"] !== "RIGHT")
        errors.push(`${at}: side must be RIGHT (the only side this client posts)`);
      if (typeof c["body"] !== "string" || c["body"] === "")
        errors.push(`${at}: body must be a non-empty string`);
    });
  if (errors.length > 0)
    throw new PostError("invalid", errors.join("; "));
  return input;
}
function timestampAt(gh, endpoint, field) {
  const r = gh.api(endpoint);
  const v = isRecord2(r.body) ? r.body[field] : undefined;
  return r.ok && typeof v === "string" ? v : null;
}
function stampAndReport(sink, pr, url, at) {
  if (at !== null)
    sink.stamp(pr, at);
  return { url, stampedAt: at };
}
function postReview(gh, pr, payload, sink = NO_SINK) {
  const view = gh.prView(pr, { fields: ["headRefOid"] });
  if (view === null)
    throw new PostError("failed", `pr ${pr}: not found`);
  const head = view.headRefOid;
  if (head === null)
    throw new PostError("failed", `pr ${pr}: GitHub returned no head sha`);
  if (head.toLowerCase() !== payload.commit_id.toLowerCase()) {
    throw new PostError("head-moved", `pr ${pr}: the payload is for ${payload.commit_id} but the PR head is ${head}; nothing posted`);
  }
  const url = gh.createReview(pr, {
    commitId: payload.commit_id,
    body: payload.body,
    comments: (payload.comments ?? []).map((c) => ({ path: c.path, line: c.line, body: c.body }))
  });
  const id = /#pullrequestreview-(\d+)$/.exec(url)?.[1];
  const at = id === undefined ? null : timestampAt(gh, `repos/{owner}/{repo}/pulls/${pr}/reviews/${id}`, "submitted_at");
  return stampAndReport(sink, pr, url, at);
}
var REPLY_MUTATION = `mutation($threadId: ID!, $body: String!) {
  addPullRequestReviewThreadReply(input: { pullRequestReviewThreadId: $threadId, body: $body }) {
    comment { url createdAt pullRequestReview { submittedAt } }
  }
}`;
var RESOLVE_MUTATION = `mutation($threadId: ID!) {
  resolveReviewThread(input: { threadId: $threadId }) { thread { isResolved } }
}`;
function checkThreadId(thread) {
  if (thread === "" || thread.startsWith("-"))
    throw new PostError("invalid", "thread must be a review thread id (PRRT_...)");
}
function mutation2(gh, query, vars) {
  const argv = ["api", "graphql"];
  for (const [k, v] of Object.entries(vars))
    argv.push("-f", `${k}=${v}`);
  argv.push("-f", `query=${query}`);
  const out = gh.rawChecked(argv).stdout;
  try {
    const data = JSON.parse(out).data;
    if (isRecord2(data))
      return data;
  } catch {}
  throw new PostError("failed", `GitHub's reply to the mutation was not readable: ${out.slice(0, 200)}`);
}
function reply(gh, pr, thread, body, sink = NO_SINK) {
  checkThreadId(thread);
  if (body.trim() === "")
    throw new PostError("invalid", "reply body is empty");
  const data = mutation2(gh, REPLY_MUTATION, { threadId: thread, body });
  const comment = data["addPullRequestReviewThreadReply"]?.comment;
  if (!isRecord2(comment))
    throw new PostError("failed", "GitHub returned no comment for the reply");
  const review = comment["pullRequestReview"];
  const submitted = isRecord2(review) ? review["submittedAt"] : undefined;
  const created = comment["createdAt"];
  const at = typeof submitted === "string" ? submitted : typeof created === "string" ? created : null;
  return stampAndReport(sink, pr, typeof comment["url"] === "string" ? comment["url"] : "", at);
}
function comment(gh, pr, body, sink = NO_SINK) {
  if (body.trim() === "")
    throw new PostError("invalid", "comment body is empty");
  const url = gh.prComment(pr, body);
  const id = /#issuecomment-(\d+)$/.exec(url)?.[1];
  const at = id === undefined ? null : timestampAt(gh, `repos/{owner}/{repo}/issues/comments/${id}`, "created_at");
  return stampAndReport(sink, pr, url, at);
}
function resolveThread(gh, thread) {
  checkThreadId(thread);
  const data = mutation2(gh, RESOLVE_MUTATION, { threadId: thread });
  const out = data["resolveReviewThread"]?.thread;
  return { resolved: out?.isResolved === true };
}

// node_modules/@osdlc/review-state/dist/cli.js
var USAGE = `usage:
  review-state.mjs read <pr> [--remote origin]
  review-state.mjs claim <pr> --owner <session> [--stale-min 60]
  review-state.mjs record <pr> --owner <session> --head <sha> --base <sha> --findings <file.json> [--stale-min 60]
  review-state.mjs answer <pr> --id <finding-id> --status fixed|declined [--reason <text>] [--fixed-in <sha>]
  review-state.mjs release <pr> --owner <session>
  review-state.mjs archive <pr>
  review-state.mjs rebuild <pr> --from <file.json>
  review-state.mjs from-pr <pr> --reviews <file.json> --comments <file.json> --me <login> --author <login> [--out <file>]
  review-state.mjs post <pr> --payload <review.json> [--repo <owner/name>]
  review-state.mjs reply <pr> --thread <id> --body-file <file> [--repo <owner/name>]
  review-state.mjs comment <pr> --body-file <file> [--repo <owner/name>]
  review-state.mjs resolve-thread <pr> --thread <id>
  review-state.mjs validate-findings --file <file.json> --diff <file.diff>
  review-state.mjs validate-answers --file <file.json> --items <file.json>
the state subcommands take --remote <name-or-url> (default origin); every subcommand prints JSON.
flags take a value: \`--flag value\` or \`--flag=value\`.
exit: 0 ok, 1 failure, 2 usage, 3 lost a race, 4 claimed by someone else`;
function usageFor(deps) {
  const name = deps.name ?? "review-state.mjs";
  return USAGE.split(`
`).filter((line) => {
    const cmd = /^ {2}review-state\.mjs ([\w-]+)/.exec(line)?.[1];
    return cmd === undefined || deps.only === undefined || deps.only.includes(cmd);
  }).join(`
`).replaceAll("review-state.mjs", name);
}
function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0;i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const eq = a.indexOf("=");
      if (eq > 0)
        flags[a.slice(2, eq)] = a.slice(eq + 1);
      else {
        const v = argv[i + 1];
        if (v === undefined)
          throw new Exit(2, `${a} needs a value`);
        flags[a.slice(2)] = v;
        i++;
      }
    } else
      positional.push(a);
  }
  return { positional, flags };
}
function need(flags, ...names) {
  for (const n of names)
    if (!flags[n])
      throw new Exit(2, `missing --${n}`);
}
function staleMsOf(flags) {
  const ms = Number(flags["stale-min"] ?? 60) * 60000;
  if (!Number.isFinite(ms) || ms < 0)
    throw new Exit(2, "--stale-min must be a non-negative number");
  return ms;
}
function readText(path, what) {
  try {
    return readFileSync3(path, "utf8");
  } catch (e) {
    throw new Exit(1, `cannot read ${what} ${path}: ${errText(e)}`);
  }
}
function readJsonFile(path, what) {
  const text = readText(path, what);
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Exit(1, `cannot read ${what} ${path}: ${errText(e)}`);
  }
}
function readJsonArrays(path, what) {
  try {
    return parseJsonArrays(readFileSync3(path, "utf8"));
  } catch (e) {
    throw new Exit(1, `cannot read ${what} ${path}: ${errText(e)}`);
  }
}
function valid(v, what) {
  if (v.ok)
    return v.value;
  throw new Exit(1, `invalid ${what}: ${v.errors.length} problem(s)`, { errors: v.errors });
}
function posting(fn) {
  try {
    return fn();
  } catch (e) {
    if (e instanceof PostError)
      throw new Exit(1, e.message, { kind: e.kind });
    throw new Exit(1, errText(e));
  }
}
var store = (flags, deps) => ({
  git: openGit(deps.cwd, deps.git),
  remote: flags["remote"] ?? "origin"
});
var ghFor = (flags, deps) => new Gh(deps.cwd, {
  runner: deps.gh ?? spawnRunner("gh"),
  ...flags["repo"] ? { repo: flags["repo"] } : {}
});
var COMMANDS = {
  read: (pr, flags, deps) => read(store(flags, deps), pr),
  claim(pr, flags, deps) {
    need(flags, "owner");
    return claim2(store(flags, deps), pr, { owner: flags["owner"], staleMs: staleMsOf(flags) });
  },
  record(pr, flags, deps) {
    need(flags, "owner", "head", "base", "findings");
    const staleMs = staleMsOf(flags);
    const findings = checkRecordInput(readJsonFile(flags["findings"], "findings"));
    return record2(store(flags, deps), pr, {
      owner: flags["owner"],
      head: flags["head"],
      base: flags["base"],
      staleMs,
      findings
    });
  },
  answer(pr, flags, deps) {
    need(flags, "id", "status");
    const status = flags["status"];
    if (status !== "fixed" && status !== "declined")
      throw new Exit(2, "--status must be fixed or declined");
    return answer(store(flags, deps), pr, {
      id: flags["id"],
      status,
      ...flags["reason"] !== undefined ? { reason: flags["reason"] } : {},
      ...flags["fixed-in"] !== undefined ? { fixedIn: flags["fixed-in"] } : {}
    });
  },
  release(pr, flags, deps) {
    need(flags, "owner");
    return release4(store(flags, deps), pr, { owner: flags["owner"] });
  },
  rebuild(pr, flags, deps) {
    need(flags, "from");
    const src = checkRebuildSource(readJsonFile(flags["from"], "rebuild file"));
    return rebuild(store(flags, deps), pr, src);
  },
  "from-pr"(_pr, flags) {
    need(flags, "reviews", "comments", "me", "author");
    const result = parseReviewState({
      reviews: readJsonArrays(flags["reviews"], "reviews"),
      comments: readJsonArrays(flags["comments"], "comments"),
      me: flags["me"],
      author: flags["author"]
    });
    if (!flags["out"])
      return result;
    writeFileSync3(flags["out"], JSON.stringify(result, null, 2) + `
`);
    return { written: flags["out"], round: result.round, findings: result.findings.length };
  },
  archive: (pr, flags, deps) => archive(store(flags, deps), pr),
  post(pr, flags, deps) {
    need(flags, "payload");
    return posting(() => {
      const payload = checkReviewPayload(readJsonFile(flags["payload"], "payload"));
      return postReview(ghFor(flags, deps), Number(pr), payload, deps.sink);
    });
  },
  reply(pr, flags, deps) {
    need(flags, "thread", "body-file");
    const body = readText(flags["body-file"], "body file");
    return posting(() => reply(ghFor(flags, deps), Number(pr), flags["thread"], body, deps.sink));
  },
  comment(pr, flags, deps) {
    need(flags, "body-file");
    const body = readText(flags["body-file"], "body file");
    return posting(() => comment(ghFor(flags, deps), Number(pr), body, deps.sink));
  },
  "resolve-thread"(_pr, flags, deps) {
    need(flags, "thread");
    return posting(() => resolveThread(ghFor(flags, deps), flags["thread"]));
  },
  "validate-findings"(_pr, flags) {
    need(flags, "file", "diff");
    const files = diffFiles(readText(flags["diff"], "diff"));
    const findings = valid(validateFindings(readJsonFile(flags["file"], "findings"), files), "findings");
    return { ok: true, findings: findings.length };
  },
  "validate-answers"(_pr, flags) {
    need(flags, "file", "items");
    const ids = valid(parseItemIds(readJsonFile(flags["items"], "items")), "items");
    const answers = valid(validateAnswers(readJsonFile(flags["file"], "answers"), ids), "answers");
    return { ok: true, answers: answers.length };
  }
};
var PR_LESS = new Set(["validate-findings", "validate-answers"]);
function main(argv, deps) {
  if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h") {
    deps.stdout(usageFor(deps) + `
`);
    return argv.length === 0 ? 2 : 0;
  }
  try {
    const [name, ...rest] = argv;
    const run = COMMANDS[name];
    if (!run || deps.only && !deps.only.includes(name))
      throw new Exit(2, `unknown subcommand ${name}`);
    const { positional, flags } = parseArgs(rest);
    const pr = positional[0] ?? "";
    if (!PR_LESS.has(name) && !/^[1-9]\d*$/.test(pr))
      throw new Exit(2, "the first argument must be a PR number without leading zeros");
    deps.stdout(JSON.stringify(run(pr, flags, deps)) + `
`);
    return 0;
  } catch (err) {
    const e = err instanceof Exit ? err : new Exit(1, `unexpected error: ${errText(err)}`);
    deps.stdout(JSON.stringify({ error: e.message, ...e.extra }) + `
`);
    deps.stderr(e.message + `
`);
    if (e.code === 2)
      deps.stderr(usageFor(deps) + `
`);
    return e.code;
  }
}
// scripts/entries/review-state.ts
var script = process.argv[1];
if (script && realpathSync3(script) === realpathSync3(fileURLToPath(import.meta.url))) {
  process.exitCode = main(process.argv.slice(2), {
    stdout: (t) => process.stdout.write(t),
    stderr: (t) => process.stderr.write(t),
    cwd: process.cwd()
  });
}
export {
  diffFiles,
  main,
  parseJsonArrays,
  parseReviewState,
  validateAnswers,
  validateFindings
};
