var e = { env: { NODE_ENV: "production" } }, 
// \0rolldown/runtime.js
t = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), 
// node_modules/react/cjs/react.production.js
n = /* @__PURE__ */ t(((t) => {
	var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), c = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), m = Symbol.for("react.view_transition"), h = Symbol.iterator, g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	function b() {}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, b.prototype = y.prototype;
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var x = ee.prototype = new b();
	x.constructor = ee, _(x, y.prototype), x.isPureReactComponent = !0;
	var te = Array.isArray;
	function ne() {}
	var S = {
		H: null,
		A: null,
		T: null,
		S: null
	}, C = Object.prototype.hasOwnProperty;
	function re(e, t, r) {
		var i = r.ref;
		return {
			$$typeof: n,
			type: e,
			key: t,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ie(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}
	var ae = /\/+/g;
	function oe(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function se(e, t, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case n:
				case r:
					c = !0;
					break;
				case f: return c = e._init, se(c(e._payload), t, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + oe(e, 0) : a, te(o) ? (i = "", c != null && (i = c.replace(ae, "$&/") + "/"), se(o, t, i, "", function(e) {
			return e;
		})) : o != null && (ie(o) && (o = function(e, t) {
			return re(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ae, "$&/") + "/") + c)), t.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (te(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + oe(a, u), c += se(a, t, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = h && e[h] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + oe(a, u++), c += se(a, t, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return se(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(ne, ne) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), t, i, a, o);
			throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ce(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return se(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function le(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ue = typeof reportError == "function" ? reportError : function(t) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var n = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof t == "object" && t && typeof t.message == "string" ? String(t.message) : String(t),
				error: t
			});
			if (!window.dispatchEvent(n)) return;
		} else if (typeof e == "object" && typeof e.emit == "function") {
			e.emit("uncaughtException", t);
			return;
		}
		console.error(t);
	};
	function de(e) {
		var t = S.T, n = {};
		n.types = t === null ? null : t.types, S.T = n;
		try {
			var r = e(), i = S.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ne, ue);
		} catch (e) {
			ue(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), S.T = t;
		}
	}
	function fe(e) {
		var t = S.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else de(fe.bind(null, e));
	}
	var pe = {
		map: ce,
		forEach: function(e, t, n) {
			ce(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ce(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ce(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ie(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	t.Activity = p, t.Children = pe, t.Component = y, t.Fragment = i, t.Profiler = o, t.PureComponent = ee, t.StrictMode = a, t.Suspense = u, t.ViewTransition = m, t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S, t.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return S.H.useMemoCache(e);
		}
	}, t.addTransitionType = fe, t.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, t.cacheSignal = function() {
		return null;
	}, t.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !C.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return re(e.type, i, r);
	}, t.createContext = function(e) {
		return e = {
			$$typeof: c,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: s,
			_context: e
		}, e;
	}, t.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) C.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return re(e, a, i);
	}, t.createRef = function() {
		return { current: null };
	}, t.forwardRef = function(e) {
		return {
			$$typeof: l,
			render: e
		};
	}, t.isValidElement = ie, t.lazy = function(e) {
		return {
			$$typeof: f,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: le
		};
	}, t.memo = function(e, t) {
		return {
			$$typeof: d,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, t.startTransition = de, t.unstable_useCacheRefresh = function() {
		return S.H.useCacheRefresh();
	}, t.use = function(e) {
		return S.H.use(e);
	}, t.useActionState = function(e, t, n) {
		return S.H.useActionState(e, t, n);
	}, t.useCallback = function(e, t) {
		return S.H.useCallback(e, t);
	}, t.useContext = function(e) {
		return S.H.useContext(e);
	}, t.useDebugValue = function() {}, t.useDeferredValue = function(e, t) {
		return S.H.useDeferredValue(e, t);
	}, t.useEffect = function(e, t) {
		return S.H.useEffect(e, t);
	}, t.useEffectEvent = function(e) {
		return S.H.useEffectEvent(e);
	}, t.useId = function() {
		return S.H.useId();
	}, t.useImperativeHandle = function(e, t, n) {
		return S.H.useImperativeHandle(e, t, n);
	}, t.useInsertionEffect = function(e, t) {
		return S.H.useInsertionEffect(e, t);
	}, t.useLayoutEffect = function(e, t) {
		return S.H.useLayoutEffect(e, t);
	}, t.useMemo = function(e, t) {
		return S.H.useMemo(e, t);
	}, t.useOptimistic = function(e, t) {
		return S.H.useOptimistic(e, t);
	}, t.useReducer = function(e, t, n) {
		return S.H.useReducer(e, t, n);
	}, t.useRef = function(e) {
		return S.H.useRef(e);
	}, t.useState = function(e) {
		return S.H.useState(e);
	}, t.useSyncExternalStore = function(e, t, n) {
		return S.H.useSyncExternalStore(e, t, n);
	}, t.useTransition = function() {
		return S.H.useTransition();
	}, t.version = "19.3.1";
})), 
// node_modules/react/index.js
r = /* @__PURE__ */ t(((e, t) => {
	t.exports = n();
})), 
// node_modules/scheduler/cjs/scheduler.production.js
i = /* @__PURE__ */ t(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, x || (x = !0, ie());
			else {
				var t = n(l);
				t !== null && se(ee, t.startTime - e);
			}
		}
	}
	var x = !1, te = -1, ne = 5, S = -1;
	function C() {
		return g ? !0 : !(e.unstable_now() - S < ne);
	}
	function re() {
		if (g = !1, x) {
			var t = e.unstable_now();
			S = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(te), te = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && C());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && se(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ie() : x = !1;
			}
		}
	}
	var ie;
	if (typeof y == "function") ie = function() {
		y(re);
	};
	else if (typeof MessageChannel < "u") {
		var ae = new MessageChannel(), oe = ae.port2;
		ae.port1.onmessage = re, ie = function() {
			oe.postMessage(null);
		};
	} else ie = function() {
		_(re, 0);
	};
	function se(t, n) {
		te = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ne = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(te), te = -1) : h = !0, se(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, x || (x = !0, ie()))), r;
	}, e.unstable_shouldYield = C, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
a = /* @__PURE__ */ t(((e, t) => {
	t.exports = i();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
o = /* @__PURE__ */ t(((e) => {
	var t = r();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function i() {}
	var a = {
		d: {
			f: i,
			r: function() {
				throw Error(n(522));
			},
			D: i,
			C: i,
			L: i,
			m: i,
			X: i,
			S: i,
			M: i
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), c = Symbol.for("react.optimistic_key"), l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: o,
				key: r == null ? null : r === c ? c : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = a.p;
		try {
			if (l.T = null, a.p = 2, e) return e();
		} finally {
			l.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/index.js
s = /* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = o();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
c = /* @__PURE__ */ t(((t) => {
	var E = a(), n = r(), i = s();
	function c(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function l(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(c(188));
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = p(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function m(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && m(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function _(e) {
		var t = [null, null], n = h(e);
		return n === null || v(t, e, n.child, { foundSelf: !1 }), t;
	}
	function v(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && v(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function y(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(c(559));
		}
	}
	var b = null, ee = null;
	function x(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function te(e, t, n) {
		return e === n ? (ee = e, !1) : e === t && (ee !== null && (b = e), !0);
	}
	function ne(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function S(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var C = Object.assign, re = Symbol.for("react.element"), ie = Symbol.for("react.transitional.element"), ae = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), se = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), de = Symbol.for("react.forward_ref"), fe = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), me = Symbol.for("react.memo"), he = Symbol.for("react.lazy"), ge = Symbol.for("react.activity"), _e = Symbol.for("react.legacy_hidden"), ve = Symbol.for("react.memo_cache_sentinel"), ye = Symbol.for("react.view_transition"), be = Symbol.for("react.recoverable"), xe = Symbol.iterator;
	function Se(e) {
		return typeof e != "object" || !e ? null : typeof (e = xe && e[xe] || e["@@iterator"]) == "function" ? e : null;
	}
	var Ce = Symbol.for("react.client.reference");
	function we(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Ce ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case oe: return "Fragment";
			case ce: return "Profiler";
			case se: return "StrictMode";
			case fe: return "Suspense";
			case pe: return "SuspenseList";
			case ge: return "Activity";
			case ye: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ae: return "Portal";
			case ue: return e.displayName || "Context";
			case le: return (e._context.displayName || "Context") + ".Consumer";
			case de:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case me: return (t = e.displayName || null) === null ? we(e.type) || "Memo" : t;
			case he:
				t = e._payload, e = e._init;
				try {
					return we(e(t));
				} catch {}
		}
		return null;
	}
	var Te = Array.isArray, w = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, T = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ee = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, et = [], tt = -1;
	function o(e) {
		return { current: e };
	}
	function nt(e) {
		0 > tt || (e.current = et[tt], et[tt] = null, tt--);
	}
	function D(e, t) {
		tt++, et[tt] = e.current, e.current = t;
	}
	var rt = o(null), it = o(null), at = o(null), ot = o(null);
	function st(e, t) {
		switch (D(at, t), D(it, e), D(rt, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? _6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = _6(t), e = v6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		nt(rt), D(rt, e);
	}
	function ct() {
		nt(rt), nt(it), nt(at);
	}
	function lt(e) {
		var t = e.memoizedState;
		t !== null && (wx._currentValue = t.memoizedState, D(ot, e)), t = rt.current;
		var n = v6(t, e.type);
		t !== n && (D(it, e), D(rt, n));
	}
	function ut(e) {
		it.current === e && (nt(rt), nt(it)), ot.current === e && (nt(ot), wx._currentValue = Ee);
	}
	var dt, ft;
	function pt(e) {
		if (dt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			dt = t && t[1] || "", ft = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + dt + e + ft;
	}
	var mt = !1;
	function ht(e, t) {
		if (!e || mt) return "";
		mt = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			mt = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? pt(n) : "";
	}
	function gt(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return pt(e.type);
			case 16: return pt("Lazy");
			case 13: return e.child !== t && t !== null ? pt("Suspense Fallback") : pt("Suspense");
			case 19: return pt("SuspenseList");
			case 0:
			case 15: return ht(e.type, !1);
			case 11: return ht(e.type.render, !1);
			case 1: return ht(e.type, !0);
			case 31: return pt("Activity");
			case 30: return pt("ViewTransition");
			default: return "";
		}
	}
	function _t(e) {
		try {
			var t = "", n = null;
			do
				t += gt(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var vt = Object.prototype.hasOwnProperty, yt = E.unstable_scheduleCallback, bt = E.unstable_cancelCallback, xt = E.unstable_shouldYield, St = E.unstable_requestPaint, Ct = E.unstable_now, wt = E.unstable_getCurrentPriorityLevel, Tt = E.unstable_ImmediatePriority, Et = E.unstable_UserBlockingPriority, en = E.unstable_NormalPriority, tn = E.unstable_LowPriority, nn = E.unstable_IdlePriority, rn = E.log, an = E.unstable_setDisableYieldValue, on = null, sn = null;
	function cn(e) {
		if (typeof rn == "function" && an(e), sn && typeof sn.setStrictMode == "function") try {
			sn.setStrictMode(on, e);
		} catch {}
	}
	var ln = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (un(e) / dn | 0) | 0;
	}, un = Math.log, dn = Math.LN2, fn = 256, pn = 262144, mn = 4194304;
	function hn(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function gn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = hn(n)) : i = hn(o) : i = hn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = hn(n)) : i = hn(o) : i = hn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function _n(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function vn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - ln(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function yn(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function bn() {
		var e = mn;
		return !((mn <<= 1) & 62914560) && (mn = 4194304), e;
	}
	function xn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Sn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Cn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ln(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function wn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ln(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Tn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : En(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function En(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function er(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function tr() {
		var e = T.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : d5(e.type) : e;
	}
	function nr(e, t) {
		var n = T.p;
		try {
			return T.p = e, t();
		} finally {
			T.p = n;
		}
	}
	var rr = Math.random().toString(36).slice(2), ir = "__reactFiber$" + rr, ar = "__reactProps$" + rr, or = "__reactContainer$" + rr, sr = "__reactEvents$" + rr, cr = "__reactListeners$" + rr, lr = "__reactHandles$" + rr, ur = "__reactResources$" + rr, dr = "__reactMarker$" + rr, fr = "__reactLoad$" + rr;
	function pr(e) {
		delete e[ir], delete e[ar], delete e[cr], delete e[lr];
	}
	function mr(e) {
		var t;
		if (t = e[ir]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[or] || n[ir]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = h8(e); e !== null;) {
					if (n = e[ir]) return n;
					e = h8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function hr(e) {
		if (e = e[ir] || e[or]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function gr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(c(33));
	}
	function _r(e) {
		var t = e[ur];
		return t ||= e[ur] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function vr(e) {
		e[dr] = !0;
	}
	function yr(e) {
		e[fr] = void 0;
	}
	var br = /* @__PURE__ */ new Set(), xr = {};
	function Sr(e, t) {
		Cr(e, t), Cr(e + "Capture", t);
	}
	function Cr(e, t) {
		for (xr[e] = t, e = 0; e < t.length; e++) br.add(t[e]);
	}
	var wr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Tr = {}, Er = {}, O = !1;
	function ei() {
		var e = O;
		return O = !1, e;
	}
	function ti(e, t, n) {
		if (vt.call(Er, t) || !vt.call(Tr, t) && (wr.test(t) ? Er[t] = !0 : (Tr[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function ni(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function ri(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function ii(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ai(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function oi(e) {
		if (!e._valueTracker) {
			var t = ai(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function si(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ai(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var ci = /[\n"\\]/g;
	function li(e) {
		return e.replace(ci, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function ui(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ii(t)) : e.value !== "" + ii(t) && (e.value = "" + ii(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : fi(e, ii(n)) : o === "number" && e.value == t ? fi(e, ii(e.value)) : fi(e, ii(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + ii(s) : e.removeAttribute("name");
	}
	function di(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				oi(e);
				return;
			}
			n = n == null ? "" : "" + ii(n), t = t == null ? n : "" + ii(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), oi(e);
	}
	function fi(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function pi(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ii(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function mi(e, t, n) {
		t != null && ((t = "" + ii(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + ii(n);
	}
	function hi(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(c(92));
				if (Te(r)) {
					if (1 < r.length) throw Error(c(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = ii(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), oi(e);
	}
	function gi(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var _i = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function vi(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || _i.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function yi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(c(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", O = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (vi(e, i, r), O = !0);
		} else for (var a in t) t.hasOwnProperty(a) && vi(e, a, t[a]);
	}
	function bi(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var xi = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Si = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Ci(e) {
		return Si.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function wi() {}
	var Ti = null;
	function Ei(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var ea = null, ta = null;
	function na(e) {
		var t = hr(e);
		if (t && (e = t.stateNode)) {
			var n = e[ar] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (ui(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + li("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[ar] || null;
								if (!i) throw Error(c(90));
								ui(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && si(r);
					}
					break;
				case "textarea":
					mi(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && pi(e, !!n.multiple, t, !1);
			}
		}
	}
	var ra = !1;
	function ia(e, t, n) {
		if (ra) return e(t, n);
		ra = !0;
		try {
			return e(t);
		} finally {
			if (ra = !1, (ea !== null || ta !== null) && (E2(), ea && (t = ea, e = ta, ta = ea = null, na(t), e))) for (t = 0; t < e.length; t++) na(e[t]);
		}
	}
	function aa(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[ar] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(c(231, t, typeof n));
		return n;
	}
	var oa = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, sa = !1;
	if (oa) try {
		var ca = {};
		Object.defineProperty(ca, "passive", { get: function() {
			sa = !0;
		} }), window.addEventListener("test", ca, ca), window.removeEventListener("test", ca, ca);
	} catch {
		sa = !1;
	}
	var la = null, ua = null, da = null;
	function fa() {
		if (da) return da;
		var e, t = ua, n = t.length, r, i = "value" in la ? la.value : la.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return da = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function pa(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ma() {
		return !0;
	}
	function ha() {
		return !1;
	}
	function ga(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ma : ha, this.isPropagationStopped = ha, this;
		}
		return C(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ma);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ma);
			},
			persist: function() {},
			isPersistent: ma
		}), t;
	}
	var _a = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, va = ga(_a), ya = C({}, _a, {
		view: 0,
		detail: 0
	}), ba = ga(ya), xa, Sa, Ca, wa = C({}, ya, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: co,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Ca && (Ca && e.type === "mousemove" ? (xa = e.screenX - Ca.screenX, Sa = e.screenY - Ca.screenY) : Sa = xa = 0, Ca = e), xa);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Sa;
		}
	}), Ta = ga(wa), Ea = ga(C({}, wa, { dataTransfer: 0 })), eo = ga(C({}, ya, { relatedTarget: 0 })), to = ga(C({}, _a, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), no = ga(C({}, _a, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), ro = ga(C({}, _a, { data: 0 })), io = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, ao = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, oo = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function so(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = oo[e]) ? !!t[e] : !1;
	}
	function co() {
		return so;
	}
	var lo = ga(C({}, ya, {
		key: function(e) {
			if (e.key) {
				var t = io[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = pa(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? ao[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: co,
		charCode: function(e) {
			return e.type === "keypress" ? pa(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? pa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), uo = ga(C({}, wa, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), fo = ga(C({}, _a, { submitter: 0 })), po = ga(C({}, ya, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: co
	})), mo = ga(C({}, _a, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ho = ga(C({}, wa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), go = ga(C({}, _a, {
		newState: 0,
		oldState: 0,
		source: 0
	})), _o = [
		9,
		13,
		27,
		32
	], vo = oa && "CompositionEvent" in window, yo = null;
	oa && "documentMode" in document && (yo = document.documentMode);
	var bo = oa && "TextEvent" in window && !yo, xo = oa && (!vo || yo && 8 < yo && 11 >= yo), So = " ", Co = !1;
	function wo(e, t) {
		switch (e) {
			case "keyup": return _o.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function To(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var Eo = !1, es = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function ts(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!es[e.type] : t === "textarea";
	}
	function ns(e, t, n, r) {
		ea ? ta ? ta.push(r) : ta = [r] : ea = r, t = n6(t, "onChange"), 0 < t.length && (n = new va("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var rs = null, is = null;
	function as(e) {
		S3(e, 0);
	}
	function os(e) {
		if (si(gr(e))) return e;
	}
	function ss(e, t) {
		if (e === "change") return t;
	}
	var cs = !1;
	if (oa) {
		var ls;
		if (oa) {
			var us = "oninput" in document;
			if (!us) {
				var ds = document.createElement("div");
				ds.setAttribute("oninput", "return;"), us = typeof ds.oninput == "function";
			}
			ls = us;
		} else ls = !1;
		cs = ls && (!document.documentMode || 9 < document.documentMode);
	}
	function fs() {
		rs && (rs.detachEvent("onpropertychange", ps), is = rs = null);
	}
	function ps(e) {
		if (e.propertyName === "value" && os(is)) {
			var t = [];
			ns(t, is, e, Ei(e)), ia(as, t);
		}
	}
	function ms(e, t, n) {
		e === "focusin" ? (fs(), rs = t, is = n, rs.attachEvent("onpropertychange", ps)) : e === "focusout" && fs();
	}
	function hs(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return os(is);
	}
	function gs(e, t) {
		if (e === "click") return os(t);
	}
	function _s(e, t) {
		if (e === "input" || e === "change") return os(t);
	}
	var vs = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ys(e, t) {
		if (vs(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!vt.call(t, i) || !vs(e[i], t[i])) return !1;
		}
		return !0;
	}
	function bs(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function xs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Ss(e, t) {
		var n = xs(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = xs(n);
		}
	}
	function Cs(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Cs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ws(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = bs(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = bs(e.document);
		}
		return t;
	}
	function Ts(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Es = oa && "documentMode" in document && 11 >= document.documentMode, ec = null, tc = null, nc = null, rc = !1;
	function ic(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		rc || ec == null || ec !== bs(r) || (r = ec, "selectionStart" in r && Ts(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), nc && ys(nc, r) || (nc = r, r = n6(tc, "onSelect"), 0 < r.length && (t = new va("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ec)));
	}
	function ac(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var oc = {
		animationend: ac("Animation", "AnimationEnd"),
		animationiteration: ac("Animation", "AnimationIteration"),
		animationstart: ac("Animation", "AnimationStart"),
		transitionrun: ac("Transition", "TransitionRun"),
		transitionstart: ac("Transition", "TransitionStart"),
		transitioncancel: ac("Transition", "TransitionCancel"),
		transitionend: ac("Transition", "TransitionEnd")
	}, sc = {}, cc = {};
	oa && (cc = document.createElement("div").style, "AnimationEvent" in window || (delete oc.animationend.animation, delete oc.animationiteration.animation, delete oc.animationstart.animation), "TransitionEvent" in window || delete oc.transitionend.transition);
	function lc(e) {
		if (sc[e]) return sc[e];
		if (!oc[e]) return e;
		var t = oc[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in cc) return sc[e] = t[n];
		return e;
	}
	var uc = lc("animationend"), dc = lc("animationiteration"), fc = lc("animationstart"), pc = lc("transitionrun"), mc = lc("transitionstart"), hc = lc("transitioncancel"), gc = lc("transitionend"), _c = /* @__PURE__ */ new Map(), vc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	vc.push("scrollEnd");
	function yc(e, t) {
		_c.set(e, t), Sr(t, [e]);
	}
	var bc = 0;
	function xc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = s2.identifierPrefix;
		var n = bc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function Sc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = h2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Cc(e, t) {
		return e = Sc(e), (t = Sc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var wc = typeof reportError == "function" ? reportError : function(t) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var n = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof t == "object" && t && typeof t.message == "string" ? String(t.message) : String(t),
				error: t
			});
			if (!window.dispatchEvent(n)) return;
		} else if (typeof e == "object" && typeof e.emit == "function") {
			e.emit("uncaughtException", t);
			return;
		}
		console.error(t);
	}, Tc = [], Ec = 0, el = 0;
	function tl() {
		for (var e = Ec, t = el = Ec = 0; t < e;) {
			var n = Tc[t];
			Tc[t++] = null;
			var r = Tc[t];
			Tc[t++] = null;
			var i = Tc[t];
			Tc[t++] = null;
			var a = Tc[t];
			if (Tc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && al(n, i, a);
		}
	}
	function nl(e, t, n, r) {
		Tc[Ec++] = e, Tc[Ec++] = t, Tc[Ec++] = n, Tc[Ec++] = r, el |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function rl(e, t, n, r) {
		return nl(e, t, n, r), ol(e);
	}
	function il(e, t) {
		return nl(e, null, null, t), ol(e);
	}
	function al(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ln(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ol(e) {
		if (50 < g2) throw g2 = 0, _2 = null, Error(c(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var sl = {};
	function cl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ll(e, t, n, r) {
		return new cl(e, t, n, r);
	}
	function ul(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function dl(e, t) {
		var n = e.alternate;
		return n === null ? (n = ll(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function fl(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function pl(e, t, n, r, i, a) {
		var o = 0;
		if (typeof (r = e) == "function") ul(r) && (o = 1);
		else if (typeof r == "string") o = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, rt.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ge: return e = ll(31, n, t, i), e.elementType = ge, e.lanes = a, e;
			case oe: return ml(n.children, i, a, t);
			case se:
				o = 8, i |= 24;
				break;
			case ce: return e = ll(12, n, t, i | 2), e.elementType = ce, e.lanes = a, e;
			case fe: return e = ll(13, n, t, i), e.elementType = fe, e.lanes = a, e;
			case pe: return e = ll(19, n, t, i), e.elementType = pe, e.lanes = a, e;
			case _e:
			case ye: return e = i | 32, e = ll(30, n, t, e), e.elementType = ye, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ue:
						o = 10;
						break e;
					case le:
						o = 9;
						break e;
					case de:
						o = 11;
						break e;
					case me:
						o = 14;
						break e;
					case he:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(c(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ll(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function ml(e, t, n, r) {
		return e = ll(7, e, r, t), e.lanes = n, e;
	}
	function hl(e, t, n) {
		return e = ll(6, e, null, t), e.lanes = n, e;
	}
	function gl(e) {
		var t = ll(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function _l(e, t, n) {
		return t = ll(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var vl = /* @__PURE__ */ new WeakMap();
	function yl(e, t) {
		if (typeof e == "object" && e) {
			var n = vl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: _t(t)
			}, vl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: _t(t)
		};
	}
	var bl = [], xl = 0, Sl = null, Cl = 0, wl = [], Tl = 0, El = null, eu = 1, tu = "";
	function nu(e, t) {
		bl[xl++] = Cl, bl[xl++] = Sl, Sl = e, Cl = t;
	}
	function ru(e, t, n) {
		wl[Tl++] = eu, wl[Tl++] = tu, wl[Tl++] = El, El = e;
		var r = eu;
		e = tu;
		var i = 32 - ln(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ln(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, eu = 1 << 32 - ln(t) + i | n << i | r, tu = a + e;
		} else eu = 1 << a | n << i | r, tu = e;
	}
	function iu(e) {
		e.return !== null && (nu(e, 1), ru(e, 1, 0));
	}
	function au(e) {
		for (; e === Sl;) Sl = bl[--xl], bl[xl] = null, Cl = bl[--xl], bl[xl] = null;
		for (; e === El;) El = wl[--Tl], wl[Tl] = null, tu = wl[--Tl], wl[Tl] = null, eu = wl[--Tl], wl[Tl] = null;
	}
	function ou(e, t) {
		wl[Tl++] = eu, wl[Tl++] = tu, wl[Tl++] = El, eu = t.id, tu = t.overflow, El = e;
	}
	var su = null, k = null, A = !1, cu = null, lu = !1, uu = Error(c(519));
	function du(e) {
		throw _u(yl(Error(c(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), uu;
	}
	function fu(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ir] = e, t[ar] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < b3.length; n++) Q(b3[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), di(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), hi(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || c6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = wi), t = !0) : t = !1, t || du(e, !0);
	}
	function pu(e) {
		for (su = e.return; su;) switch (su.tag) {
			case 5:
			case 31:
			case 13:
				lu = !1;
				return;
			case 27:
			case 3:
				lu = !0;
				return;
			default: su = su.return;
		}
	}
	function mu(e) {
		if (e !== su) return !1;
		if (!A) return pu(e), A = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || b6(e.type, e.memoizedProps)), n = !n), n && k && du(e), pu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(c(317));
			k = m8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(c(317));
			k = m8(e);
		} else t === 27 ? (t = k, tb(e.type) ? (e = p8, p8 = null, k = e) : k = t) : k = su ? f8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function hu() {
		k = su = null, A = !1;
	}
	function gu() {
		var e = cu;
		return e !== null && (e2 === null ? e2 = e : e2.push.apply(e2, e), cu = null), e;
	}
	function _u(e) {
		cu === null ? cu = [e] : cu.push(e);
	}
	var vu = o(null), yu = null, bu = null;
	function xu(e, t, n) {
		D(vu, t._currentValue), t._currentValue = n;
	}
	function Su(e) {
		e._currentValue = vu.current, nt(vu);
	}
	function Cu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function wu(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var s = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (s.context === t[l]) {
						a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), Cu(a.return, n, e), r || (o = null);
						break e;
					}
					a = s.next;
				}
			} else if (i.tag === 18) {
				if ((o = i.return) === null) throw Error(c(341));
				o.lanes |= n, (a = o.alternate) !== null && (a.lanes |= n), Cu(o, n, e), o = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, (o = i.alternate) !== null && (o.lanes |= n), Cu(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if ((i = o.sibling) !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function Tu(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(c(387));
				if ((o = o.memoizedProps) !== null) {
					var s = i.type;
					vs(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
				}
			} else if (i === ot.current) {
				if ((o = i.alternate) === null) throw Error(c(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [wx] : e.push(wx));
			}
			i = i.return;
		}
		return e !== null && wu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Eu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!vs(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ed(e) {
		yu = e, bu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function td(e) {
		return rd(yu, e);
	}
	function nd(e, t) {
		return yu === null && ed(e), rd(e, t);
	}
	function rd(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, bu === null) {
			if (e === null) throw Error(c(308));
			bu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else bu = bu.next = t;
		return n;
	}
	var id = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ad = E.unstable_scheduleCallback, od = E.unstable_NormalPriority, j = {
		$$typeof: ue,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function sd() {
		return {
			controller: new id(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function cd(e) {
		e.refCount--, e.refCount === 0 && ad(od, function() {
			e.controller.abort();
		});
	}
	function ld(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var ud = null, dd = null, fd = 0, pd = 0, md = null;
	function hd() {
		if (--fd === 0 && (ud = null, dd !== null)) {
			md !== null && (md.status = "fulfilled");
			var e = dd;
			dd = null, pd = 0, md = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function gd(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var _d = w.S;
	w.S = function(e, t) {
		if (r2 = Ct(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (dd === null) {
				var n = dd = [];
				fd = 0, pd = g3(), md = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return fd++, t.then(hd, hd), t;
		}(e, t), ud !== null) for (var n = r3; n !== null;) ld(n, ud), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = r3; r !== null;) ld(r, n), r = r.next;
			if (pd !== 0) {
				(r = ud) === null && (r = ud = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		_d !== null && _d(e, t);
	};
	var vd = o(null);
	function yd() {
		var e = vd.current;
		return e === null ? G.pooledCache : e;
	}
	function bd(e, t) {
		t === null ? D(vd, vd.current) : D(vd, t.pool);
	}
	function xd() {
		var e = yd();
		return e === null ? null : {
			parent: j._currentValue,
			pool: e
		};
	}
	var Sd = Error(c(460)), Cd = Error(c(474)), wd = Error(c(542)), Td = { then: function() {} };
	function Ed(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function ef(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(wi, wi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, af(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
			default:
				if (typeof t.status == "string") t.then(wi, wi);
				else {
					if ((e = G) !== null && 100 < e.shellSuspendCounter) throw Error(c(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, af(e), e;
				}
				throw nf = t, Sd;
		}
	}
	function tf(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (nf = e, Sd) : e;
		}
	}
	var nf = null;
	function rf() {
		if (nf === null) throw Error(c(459));
		var e = nf;
		return nf = null, e;
	}
	function af(e) {
		if (e === Sd || e === wd) throw Error(c(483));
	}
	var of = null, sf = 0;
	function cf(e) {
		var t = sf;
		return sf += 1, of === null && (of = []), ef(of, e, t);
	}
	function lf(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function uf(e, t) {
		throw t.$$typeof === re ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(c(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function df(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = dl(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function s(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? hl(n, e.mode, r) : i(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === oe ? (e = d(e, t, n.props.children, r, n.key), lf(e, n), e) : (t = t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === he && tf(a) === t.type) ? i(t, n.props) : pl(n.type, n.key, n.props, null, e.mode, r), lf(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? _l(n, e.mode, r) : i(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, a) {
			return t = t === null || t.tag !== 7 ? ml(n, e.mode, r, a) : i(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = hl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ie: return n = pl(t.type, t.key, t.props, null, e.mode, n), lf(n, t), n.return = e, n;
					case ae: return t = _l(t, e.mode, n), t.return = e, t;
					case he: return t = tf(t), f(e, t, n);
				}
				if (Te(t) || Se(t)) return t = ml(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, cf(t), n);
				if (t.$$typeof === ue) return f(e, nd(e, t), n);
				uf(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ie: return n.key === i ? l(e, t, n, r) : null;
					case ae: return n.key === i ? u(e, t, n, r) : null;
					case he: return n = tf(n), p(e, t, n, r);
				}
				if (Te(n) || Se(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, cf(n), r);
				if (n.$$typeof === ue) return p(e, t, nd(e, n), r);
				uf(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ie: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ae: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case he: return r = tf(r), m(e, t, n, r, i);
				}
				if (Te(r) || Se(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, cf(r), i);
				if (r.$$typeof === ue) return m(e, t, n, nd(t, r), i);
				uf(t, r);
			}
			return null;
		}
		function h(s, l, u, d) {
			if (typeof u == "object" && u && u.type === oe && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case ie:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === oe) {
										if (l.tag === 7) {
											n(s, l.sibling), d = i(l, u.props.children), lf(d, u), d.return = s, s = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === he && tf(g) === l.type) {
										n(s, l.sibling), d = i(l, u.props), lf(d, u), d.return = s, s = d;
										break e;
									}
									n(s, l);
									break;
								}
								t(s, l), l = l.sibling;
							}
							d = u.type === oe ? ml(u.props.children, s.mode, d, u.key) : pl(u.type, u.key, u.props, null, s.mode, d), lf(d, u), d.return = s, s = d;
						}
						return o(s);
					case ae:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(s, l.sibling), d = i(l, u.children || []), d.return = s, s = d;
										break e;
									}
									n(s, l);
									break;
								}
								t(s, l), l = l.sibling;
							}
							d = _l(u, s.mode, d), d.return = s, s = d;
						}
						return o(s);
					case he: return u = tf(u), h(s, l, u, d);
				}
				if (Te(u)) return function(i, o, s, c) {
					for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), A && nu(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
						return A && nu(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), A && nu(i, h), l;
				}(s, l, u, d);
				if (Se(u)) {
					if (typeof (g = Se(u)) != "function") throw Error(c(150));
					return u = g.call(u), function(i, o, s, l) {
						if (s == null) throw Error(c(151));
						for (var u = null, d = null, h = o, g = o = 0, _ = null, v = s.next(); h !== null && !v.done; g++, v = s.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(i, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(i, h), A && nu(i, g), u;
						if (h === null) {
							for (; !v.done; g++, v = s.next()) (v = f(i, v.value, l)) !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
							return A && nu(i, g), u;
						}
						for (h = r(h); !v.done; g++, v = s.next()) (v = m(h, i, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(i, e);
						}), A && nu(i, g), u;
					}(s, l, u, d);
				}
				if (typeof u.then == "function") return h(s, l, cf(u), d);
				if (u.$$typeof === ue) return h(s, l, nd(s, u), d);
				uf(s, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(s, l.sibling), d = i(l, u)) : (n(s, l), d = hl(u, s.mode, d)), d.return = s, s = d, o(s)) : n(s, l);
		}
		return function(e, t, n, r) {
			try {
				sf = 0;
				var i = h(e, t, n, r);
				return of = null, i;
			} catch (t) {
				if (t === Sd || t === wd) throw t;
				var a = ll(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var ff = df(!0), pf = df(!1), mf = !1;
	function hf(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function gf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function _f(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function vf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, W & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ol(e), al(e, null, n), t;
		}
		return nl(e, r, t, n), ol(e);
	}
	function yf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, wn(e, n);
		}
	}
	function bf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var xf = !1;
	function Sf() {
		if (xf) {
			var e = md;
			if (e !== null) throw e;
		}
	}
	function Cf(e, t, n, r) {
		xf = !1;
		var i = e.updateQueue;
		mf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (q & f) === f : (r & f) === f) {
					f !== 0 && f === pd && (xf = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = C({}, d, f);
								break e;
							case 2: mf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), xy |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function wf(e, t) {
		if (typeof e != "function") throw Error(c(191, e));
		e.call(t);
	}
	function Tf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) wf(n[e], t);
	}
	var Ef = o(null), ep = o(0);
	function tp(e, t) {
		e = by, D(ep, e), D(Ef, t), by = e | t.baseLanes;
	}
	function np() {
		D(ep, by), D(Ef, Ef.current);
	}
	function rp() {
		by = ep.current, nt(Ef), nt(ep);
	}
	var ip = o(null), ap = null;
	function op(e) {
		var t = e.alternate;
		D(dp, dp.current & 1), D(ip, e), ap === null && (t === null || Ef.current !== null || t.memoizedState !== null) && (ap = e);
	}
	function sp(e) {
		D(dp, dp.current), D(ip, e), ap === null && (ap = e);
	}
	function cp(e) {
		e.tag === 22 ? (D(dp, dp.current), D(ip, e), ap === null && (ap = e)) : lp();
	}
	function lp() {
		D(dp, dp.current), D(ip, ip.current);
	}
	function up(e) {
		nt(ip), ap === e && (ap = null), nt(dp);
	}
	var dp = o(0);
	function fp(e, t) {
		D(ip, ip.current), D(dp, t);
	}
	function pp(e) {
		nt(dp), nt(ip), ap === e && (ap = null);
	}
	function mp(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || l8(n) || u8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var hp = 0, M = null, N = null, P = null, gp = !1, _p = !1, vp = !1, yp = 0, bp = 0, xp = null, Sp = 0;
	function F() {
		throw Error(c(321));
	}
	function Cp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!vs(e[n], t[n])) return !1;
		return !0;
	}
	function wp(e, t, n, r, i, a) {
		return hp = a, M = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, w.H = e === null || e.memoizedState === null ? fg : pg, vp = !1, a = n(r, i), vp = !1, _p && (a = Ep(t, n, r, i)), Tp(e), a;
	}
	function Tp(e) {
		w.H = dg;
		var t = N !== null && N.next !== null;
		if (hp = 0, P = N = M = null, gp = !1, bp = 0, xp = null, t) throw Error(c(300));
		e === null || L || (e = e.dependencies) !== null && Eu(e) && (L = !0);
	}
	function Ep(e, t, n, r) {
		M = e;
		var i = 0;
		do {
			if (_p && (xp = null), bp = 0, _p = !1, 25 <= i) throw Error(c(301));
			if (i += 1, P = N = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			w.H = mg, a = t(n, r);
		} while (_p);
		return a;
	}
	function em() {
		var e = w.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? om(t) : t, e = e.useState()[0], (N === null ? null : N.memoizedState) !== e && (M.flags |= 1024), t;
	}
	function tm() {
		var e = yp !== 0;
		return yp = 0, e;
	}
	function nm(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function rm(e) {
		if (gp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			gp = !1;
		}
		hp = 0, P = N = M = null, _p = !1, bp = yp = 0, xp = null;
	}
	function im() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return P === null ? M.memoizedState = P = e : P = P.next = e, P;
	}
	function I() {
		if (N === null) {
			var e = M.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = N.next;
		var t = P === null ? M.memoizedState : P.next;
		if (t !== null) P = t, N = e;
		else {
			if (e === null) throw M.alternate === null ? Error(c(467)) : Error(c(310));
			N = e, e = {
				memoizedState: N.memoizedState,
				baseState: N.baseState,
				baseQueue: N.baseQueue,
				queue: N.queue,
				next: null
			}, P === null ? M.memoizedState = P = e : P = P.next = e;
		}
		return P;
	}
	function am() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function om(e) {
		var t = bp;
		return bp += 1, xp === null && (xp = []), e = ef(xp, e, t), t = M, (P === null ? t.memoizedState : P.next) === null && (t = t.alternate, w.H = t === null || t.memoizedState === null ? fg : pg), e;
	}
	function sm(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return om(e);
			if (e.$$typeof === be) return;
			if (e.$$typeof === ue) return td(e);
		}
		throw Error(c(438, String(e)));
	}
	function cm(e) {
		var t = null, n = M.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = M.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = am(), M.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ve;
		return t.index++, n;
	}
	function lm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function um(e) {
		return dm(I(), N, e);
	}
	function dm(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(c(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var s = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (hp & f) === f : (q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === pd && (d = !0);
					else if ((hp & p) === p) {
						u = u.next, p === pd && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (s = l = f, o = a) : l = l.next = f, M.lanes |= p, xy |= p;
					f = u.action, vp && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (s = l = p, o = a) : l = l.next = p, M.lanes |= f, xy |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = s, !vs(a, e.memoizedState) && (L = !0, d && (n = md) !== null)) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function fm(e) {
		var t = I(), n = t.queue;
		if (n === null) throw Error(c(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			vs(a, t.memoizedState) || (L = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function pm(e, t, n) {
		var r = M, i = I(), a = A;
		if (a) {
			if (n === void 0) throw Error(c(407));
			n = n();
		} else n = t();
		var o = !vs((N || i).memoizedState, n);
		if (o && (i.memoizedState = n, L = !0), i = i.queue, dh(gm.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || P !== null && !!(P.memoizedState.tag & 1), oh(e ? 9 : 8, { destroy: void 0 }, hm.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, G === null) throw Error(c(349));
			a || hp & 127 || mm(r, t, n);
		}
		return n;
	}
	function mm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = M.updateQueue) === null ? (t = am(), M.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function hm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, _m(t) && vm(e);
	}
	function gm(e, t, n) {
		return n(function() {
			_m(t) && vm(e);
		});
	}
	function _m(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !vs(e, n);
		} catch {
			return !0;
		}
	}
	function vm(e) {
		var t = il(e, 2);
		t !== null && x2(t, e, 2);
	}
	function ym(e) {
		var t = im();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), vp) {
				cn(!0);
				try {
					n();
				} finally {
					cn(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: lm,
			lastRenderedState: e
		}, t;
	}
	function bm(e, t, n, r) {
		return e.baseState = n, dm(e, N, typeof r == "function" ? r : lm);
	}
	function xm(e, t, n, r, i) {
		if (cg(e)) throw Error(c(485));
		if ((e = t.action) !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			w.T === null ? a.isTransition = !1 : n(!0), r(a), (n = t.pending) === null ? (a.next = t.pending = a, Sm(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function Sm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = w.T, o = {};
			o.types = a === null ? null : a.types, w.T = o;
			try {
				var s = n(i, r), c = w.S;
				c !== null && c(o, s), Cm(e, t, s);
			} catch (n) {
				Tm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), w.T = a;
			}
		} else try {
			a = n(i, r), Cm(e, t, a);
		} catch (n) {
			Tm(e, t, n);
		}
	}
	function Cm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			wm(e, t, n);
		}, function(n) {
			return Tm(e, t, n);
		}) : wm(e, t, n);
	}
	function wm(e, t, n) {
		t.status = "fulfilled", t.value = n, Em(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, Sm(e, n)));
	}
	function Tm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Em(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Em(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function eh(e, t) {
		return t;
	}
	function th(e, t) {
		if (A) {
			var n = G.formState;
			if (n !== null) {
				e: {
					var r = M;
					if (A) {
						if (k) {
							t: {
								for (var i = k, a = lu; i.nodeType !== 8;) if (!a || (i = f8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								k = f8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						du(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = im(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: eh,
			lastRenderedState: t
		}, n.queue = r, n = ag.bind(null, M, r), r.dispatch = n, r = ym(!1), a = sg.bind(null, M, !1, r.queue), r = im(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = xm.bind(null, M, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function nh(e) {
		return rh(I(), N, e);
	}
	function rh(e, t, n) {
		if (t = dm(e, t, eh)[0], e = um(lm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = om(t);
		} catch (e) {
			throw e === Sd ? wd : e;
		}
		else r = t;
		t = I();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (M.flags |= 2048, oh(9, { destroy: void 0 }, ih.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ih(e, t) {
		e.action = t;
	}
	function ah(e) {
		var t = I(), n = N;
		if (n !== null) return rh(t, n, e);
		I(), t = t.memoizedState, n = I();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function oh(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = M.updateQueue) === null && (t = am(), M.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function sh() {
		return I().memoizedState;
	}
	function ch(e, t, n, r) {
		var i = im();
		M.flags |= e, i.memoizedState = oh(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function lh(e, t, n, r) {
		var i = I();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		N !== null && r !== null && Cp(r, N.memoizedState.deps) ? i.memoizedState = oh(t, a, n, r) : (M.flags |= e, i.memoizedState = oh(1 | t, a, n, r));
	}
	function uh(e, t) {
		ch(8390656, 8, e, t);
	}
	function dh(e, t) {
		lh(2048, 8, e, t);
	}
	function fh(e) {
		var t = I().memoizedState;
		return function(e) {
			M.flags |= 4;
			var t = M.updateQueue;
			if (t === null) t = am(), M.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (W & 2) throw Error(c(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ph(e, t) {
		return lh(4, 2, e, t);
	}
	function mh(e, t) {
		return lh(4, 4, e, t);
	}
	function hh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function gh(e, t, n) {
		n = n == null ? null : n.concat([e]), lh(4, 4, hh.bind(null, t, e), n);
	}
	function _h() {}
	function vh(e, t) {
		var n = I();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Cp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function yh(e, t) {
		var n = I();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Cp(t, r[1])) return r[0];
		if (r = e(), vp) {
			cn(!0);
			try {
				e();
			} finally {
				cn(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function bh(e, t, n) {
		return n === void 0 || hp & 0x40000000 && !(q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = y2(), M.lanes |= e, xy |= e, n);
	}
	function xh(e, t, n, r) {
		return vs(n, t) ? n : Ef.current === null ? !(hp & 106) || hp & 0x40000000 && !(q & 261930) ? (L = !0, e.memoizedState = n) : (e = y2(), M.lanes |= e, xy |= e, t) : (e = bh(e, n, r), vs(e, t) || (L = !0), e);
	}
	function Sh(e, t, n, r, i) {
		var a = T.p;
		T.p = a !== 0 && 8 > a ? a : 8;
		var o = w.T, s = {};
		s.types = o === null ? null : o.types, w.T = s, sg(e, !1, t, n);
		try {
			var c = i(), l = w.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? og(e, t, gd(c, r), v2(e)) : og(e, t, r, v2(e));
		} catch (n) {
			og(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, v2());
		} finally {
			T.p = a, o !== null && s.types !== null && (o.types = s.types), w.T = o;
		}
	}
	function Ch() {}
	function wh(e, t, n, r) {
		if (e.tag !== 5) throw Error(c(476));
		Sh(e, Th(e).queue, t, Ee, n === null ? Ch : function() {
			return Eh(e), n(r);
		});
	}
	function Th(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Ee,
			baseState: Ee,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: lm,
				lastRenderedState: Ee
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: lm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function Eh(e) {
		var t = Th(e);
		t.next === null && (t = e.alternate.memoizedState), og(e, t.next.queue, {}, v2());
	}
	function eg() {
		return td(wx);
	}
	function tg() {
		return I().memoizedState;
	}
	function ng() {
		return I().memoizedState;
	}
	function rg(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = v2();
					e = _f(n);
					var r = vf(t, e, n);
					r !== null && (x2(r, t, n), yf(r, t, n)), t = { cache: sd() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ig(e, t, n) {
		var r = v2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, cg(e) ? lg(t, n) : (n = rl(e, t, n, r)) !== null && (x2(n, e, r), ug(n, t, r));
	}
	function ag(e, t, n) {
		og(e, t, n, v2());
	}
	function og(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (cg(e)) lg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, vs(s, o)) return nl(e, t, i, 0), G === null && tl(), !1;
			} catch {}
			if ((n = rl(e, t, i, r)) !== null) return x2(n, e, r), ug(n, t, r), !0;
		}
		return !1;
	}
	function sg(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: g3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, cg(e)) {
			if (t) throw Error(c(479));
		} else (t = rl(e, n, r, 2)) !== null && x2(t, e, 2);
	}
	function cg(e) {
		var t = e.alternate;
		return e === M || t !== null && t === M;
	}
	function lg(e, t) {
		_p = gp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ug(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, wn(e, n);
		}
	}
	var dg = {
		readContext: td,
		use: sm,
		useCallback: F,
		useContext: F,
		useEffect: F,
		useImperativeHandle: F,
		useLayoutEffect: F,
		useInsertionEffect: F,
		useMemo: F,
		useReducer: F,
		useRef: F,
		useState: F,
		useDebugValue: F,
		useDeferredValue: F,
		useTransition: F,
		useSyncExternalStore: F,
		useId: F,
		useHostTransitionStatus: F,
		useFormState: F,
		useActionState: F,
		useOptimistic: F,
		useMemoCache: F,
		useCacheRefresh: F,
		useEffectEvent: F
	}, fg = {
		readContext: td,
		use: sm,
		useCallback: function(e, t) {
			return im().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: td,
		useEffect: uh,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), ch(4194308, 4, hh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ch(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			ch(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = im();
			t = t === void 0 ? null : t;
			var r = e();
			if (vp) {
				cn(!0);
				try {
					e();
				} finally {
					cn(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = im();
			if (n !== void 0) {
				var i = n(t);
				if (vp) {
					cn(!0);
					try {
						n(t);
					} finally {
						cn(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ig.bind(null, M, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = im();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = ym(e);
			var t = e.queue, n = ag.bind(null, M, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: _h,
		useDeferredValue: function(e, t) {
			return bh(im(), e, t);
		},
		useTransition: function() {
			var e = ym(!1);
			return e = Sh.bind(null, M, e.queue, !0, !1), im().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = M, i = im();
			if (A) {
				if (n === void 0) throw Error(c(407));
				n = n();
			} else {
				if (n = t(), G === null) throw Error(c(349));
				q & 127 || mm(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, uh(gm.bind(null, r, a, e), [e]), r.flags |= 2048, oh(9, { destroy: void 0 }, hm.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = im(), t = G.identifierPrefix;
			if (A) {
				var n = tu, r = eu;
				n = (r & ~(1 << 32 - ln(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = yp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Sp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: eg,
		useFormState: th,
		useActionState: th,
		useOptimistic: function(e) {
			var t = im();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = sg.bind(null, M, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: cm,
		useCacheRefresh: function() {
			return im().memoizedState = rg.bind(null, M);
		},
		useEffectEvent: function(e) {
			var t = im(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (W & 2) throw Error(c(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, pg = {
		readContext: td,
		use: sm,
		useCallback: vh,
		useContext: td,
		useEffect: dh,
		useImperativeHandle: gh,
		useInsertionEffect: ph,
		useLayoutEffect: mh,
		useMemo: yh,
		useReducer: um,
		useRef: sh,
		useState: function() {
			return um(lm);
		},
		useDebugValue: _h,
		useDeferredValue: function(e, t) {
			return xh(I(), N.memoizedState, e, t);
		},
		useTransition: function() {
			var e = um(lm)[0], t = I().memoizedState;
			return [typeof e == "boolean" ? e : om(e), t];
		},
		useSyncExternalStore: pm,
		useId: tg,
		useHostTransitionStatus: eg,
		useFormState: nh,
		useActionState: nh,
		useOptimistic: function(e, t) {
			return bm(I(), N, e, t);
		},
		useMemoCache: cm,
		useCacheRefresh: ng,
		useEffectEvent: fh
	}, mg = {
		readContext: td,
		use: sm,
		useCallback: vh,
		useContext: td,
		useEffect: dh,
		useImperativeHandle: gh,
		useInsertionEffect: ph,
		useLayoutEffect: mh,
		useMemo: yh,
		useReducer: fm,
		useRef: sh,
		useState: function() {
			return fm(lm);
		},
		useDebugValue: _h,
		useDeferredValue: function(e, t) {
			var n = I();
			return N === null ? bh(n, e, t) : xh(n, N.memoizedState, e, t);
		},
		useTransition: function() {
			var e = fm(lm)[0], t = I().memoizedState;
			return [typeof e == "boolean" ? e : om(e), t];
		},
		useSyncExternalStore: pm,
		useId: tg,
		useHostTransitionStatus: eg,
		useFormState: ah,
		useActionState: ah,
		useOptimistic: function(e, t) {
			var n = I();
			return N === null ? (n.baseState = e, [e, n.queue.dispatch]) : bm(n, N, e, t);
		},
		useMemoCache: cm,
		useCacheRefresh: ng,
		useEffectEvent: fh
	};
	function hg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : C({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var gg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = v2(), i = _f(r);
			i.payload = t, n != null && (i.callback = n), (t = vf(e, i, r)) !== null && (x2(t, e, r), yf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = v2(), i = _f(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = vf(e, i, r)) !== null && (x2(t, e, r), yf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = v2(), r = _f(n);
			r.tag = 2, t != null && (r.callback = t), (t = vf(e, r, n)) !== null && (x2(t, e, n), yf(t, e, n));
		}
	};
	function _g(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ys(n, r) || !ys(i, a) : !0;
	}
	function vg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && gg.enqueueReplaceState(t, t.state, null);
	}
	function yg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = C({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function bg(e) {
		wc(e);
	}
	function xg(e) {
		console.error(e);
	}
	function Sg(e) {
		wc(e);
	}
	function Cg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function wg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Tg(e, t, n) {
		return n = _f(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Cg(e, t);
		}, n;
	}
	function Eg(e) {
		return e = _f(e), e.tag = 3, e;
	}
	function e_(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				wg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			wg(t, n, r), typeof i != "function" && (o2 === null ? o2 = /* @__PURE__ */ new Set([this]) : o2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function t_(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && Tu(t, n, i, !0), (n = ip.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return ap === null ? o4() : n.alternate === null && Y === 0 && (Y = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Td ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), T4(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Td ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), T4(e, r, i)), !1;
				}
				throw Error(c(435, n.tag));
			}
			return T4(e, r, i), o4(), !1;
		}
		if (A) return (t = ip.current) === null ? (r !== uu && (t = Error(c(423), { cause: r }), _u(yl(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = yl(r, n), i = Tg(e.stateNode, r, i), bf(e, i), Y !== 4 && (Y = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== uu && (e = Error(c(422), { cause: r }), _u(yl(e, n)))), !1;
		var a = Error(c(520), { cause: r });
		if (a = yl(a, n), Ey === null ? Ey = [a] : Ey.push(a), Y !== 4 && (Y = 2), t === null) return !0;
		r = yl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Tg(n.stateNode, r, e), bf(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (o2 === null || !o2.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Eg(i), e_(i, e, n, r), bf(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var n_ = Error(c(461)), L = !1;
	function R(e, t, n, r) {
		t.child = e === null ? pf(t, null, n, r) : ff(t, e.child, n, r);
	}
	function r_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return ed(t), r = wp(e, t, n, o, a, i), s = tm(), e !== null && !L ? (nm(e, t, i), r1(e, t, i)) : (A && s && iu(t), t.flags |= 1, R(e, t, r, i), t.child);
	}
	function i_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ul(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, a_(e, t, a, r, i)) : (e = pl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !i1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ys : n, n(o, r) && e.ref === t.ref) return r1(e, t, i);
		}
		return t.flags |= 1, e = dl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function a_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ys(a, r) && e.ref === t.ref) {
				if (L = !1, t.pendingProps = r = a, i1(e, i)) e.flags & 131072 && (L = !0);
				else return t.lanes = e.lanes, r1(e, t, i);
			}
		}
		return p_(e, t, n, r, i);
	}
	function o_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return c_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && bd(t, a === null ? null : a.cachePool), a === null ? np() : tp(t, a), cp(t);
			else return r = t.lanes = 536870912, c_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && bd(t, null), np(), lp()) : (bd(t, a.cachePool), tp(t, a), lp(), t.memoizedState = null);
		return R(e, t, i, n), t.child;
	}
	function s_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function c_(e, t, n, r, i) {
		var a = yd();
		return a = a === null ? null : {
			parent: j._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && bd(t, null), np(), cp(t), e !== null && Tu(e, t, r, !0), t.childLanes = i, null;
	}
	function l_(e, t) {
		return t = S_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function u_(e, t, n) {
		return ff(t, e.child, null, n), e = l_(t, t.pendingProps), e.flags |= 2, up(t), t.memoizedState = null, e;
	}
	function d_(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (A) {
				if (r.mode === "hidden") return e = l_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, s_(null, e);
				if (sp(t), (e = k) ? (e = c8(e, lu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: El === null ? null : {
						id: eu,
						overflow: tu
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = gl(e), n.return = t, t.child = n, su = t, k = null)) : e = null, e === null) throw du(t);
				return t.lanes = 536870912, null;
			}
			return l_(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (sp(t), i) {
				if (t.flags & 256) t.flags &= -257, t = u_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(c(558));
			} else if (L || Tu(e, t, n, !1), i = (n & e.childLanes) !== 0, L || i) {
				if (Ef.current === null) {
					if ((r = G) !== null && (o = Tn(r, n)) !== 0 && o !== a.retryLane) throw a.retryLane = o, il(e, o), x2(r, e, o), n_;
					o4();
				}
				t = u_(e, t, n);
			} else e = a.treeContext, k = f8(o.nextSibling), su = t, A = !0, cu = null, lu = !1, e !== null && ou(t, e), t = l_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = dl(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function f_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(c(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function p_(e, t, n, r, i) {
		return ed(t), n = wp(e, t, n, r, void 0, i), r = tm(), e !== null && !L ? (nm(e, t, i), r1(e, t, i)) : (A && r && iu(t), t.flags |= 1, R(e, t, n, i), t.child);
	}
	function m_(e, t, n, r, i, a) {
		return ed(t), t.updateQueue = null, n = Ep(t, r, n, i), Tp(e), r = tm(), e !== null && !L ? (nm(e, t, a), r1(e, t, a)) : (A && r && iu(t), t.flags |= 1, R(e, t, n, a), t.child);
	}
	function h_(e, t, n, r, i) {
		if (ed(t), t.stateNode === null) {
			var a = sl, o = n.contextType;
			typeof o == "object" && o && (a = td(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = gg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, hf(t), o = n.contextType, a.context = typeof o == "object" && o ? td(o) : sl, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (hg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && gg.enqueueReplaceState(a, a.state, null), Cf(t, r, a, i), Sf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = yg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = sl, typeof u == "object" && u && (o = td(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && vg(t, a, r, o), mf = !1;
			var f = t.memoizedState;
			a.state = f, Cf(t, r, a, i), Sf(), l = t.memoizedState, s || f !== l || mf ? (typeof d == "function" && (hg(t, n, d, r), l = t.memoizedState), (c = mf || _g(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, gf(e, t), o = t.memoizedProps, u = yg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = sl, typeof l == "object" && l && (c = td(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && vg(t, a, r, c), mf = !1, f = t.memoizedState, a.state = f, Cf(t, r, a, i), Sf();
			var p = t.memoizedState;
			o !== d || f !== p || mf || e !== null && e.dependencies !== null && Eu(e.dependencies) ? (typeof s == "function" && (hg(t, n, s, r), p = t.memoizedState), (u = mf || _g(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Eu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, f_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = ff(t, e.child, null, i), t.child = ff(t, null, n, i)) : R(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = r1(e, t, i), e;
	}
	function g_(e, t, n, r) {
		return hu(), t.flags |= 256, R(e, t, n, r), t.child;
	}
	var __ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function v_(e) {
		return {
			baseLanes: e,
			cachePool: xd()
		};
	}
	function y_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= wy), e;
	}
	function b_(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(dp.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (A) {
				if (i ? op(t) : lp(), (e = k) ? (e = c8(e, lu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: El === null ? null : {
						id: eu,
						overflow: tu
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = gl(e), n.return = t, t.child = n, su = t, k = null)) : e = null, e === null) throw du(t);
				return t.lanes = u8(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (lp(), i = t.mode, a = S_({
				mode: "hidden",
				children: a
			}, i), r = ml(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = v_(n), r.childLanes = y_(e, o, n), t.memoizedState = __, s_(null, r)) : (op(t), x_(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var l = s.dehydrated;
			if (l !== null) return function(e, t, n, r, i, a, o, s) {
				if (n) return t.flags & 256 ? (op(t), t.flags &= -257, C_(e, t, s)) : t.memoizedState === null ? (lp(), a = i.fallback, o = t.mode, i = S_({
					mode: "visible",
					children: i.children
				}, o), a = ml(a, o, s, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, ff(t, e.child, null, s), i = t.child, i.memoizedState = v_(s), i.childLanes = y_(e, r, s), t.memoizedState = __, s_(null, i)) : (lp(), t.child = e.child, t.flags |= 128, null);
				if (op(t), u8(a)) {
					if (r = a.nextSibling && a.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (i = Error(c(419)), i.stack = "", i.digest = r, _u({
						value: i,
						source: null,
						stack: null
					})), C_(e, t, s);
				}
				if (L || Tu(e, t, s, !1), r = (s & e.childLanes) !== 0, L || r) {
					if (Ef.current !== null) return C_(e, t, s);
					if ((r = G) !== null && (i = Tn(r, s)) !== 0 && i !== o.retryLane) throw o.retryLane = i, il(e, i), x2(r, e, i), n_;
					return l8(a) || o4(), C_(e, t, s);
				}
				return l8(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, k = f8(a.nextSibling), su = t, A = !0, cu = null, lu = !1, e !== null && ou(t, e), t = x_(t, i.children), t.flags |= 0x8001000, t);
			}(e, t, a, o, r, l, s, n);
		}
		return i ? (lp(), i = r.fallback, a = t.mode, s = e.child, l = s.sibling, r = dl(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, l === null ? (i = ml(i, a, n, null), i.flags |= 2) : i = dl(l, i), i.return = t, r.return = t, r.sibling = i, t.child = r, s_(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = v_(n) : ((a = i.cachePool) === null ? a = xd() : (s = j._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = y_(e, o, n), t.memoizedState = __, s_(e.child, r)) : (op(t), n = e.child, e = n.sibling, n = dl(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function x_(e, t) {
		return t = S_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function S_(e, t) {
		return e = ll(22, e, null, t), e.lanes = 0, e;
	}
	function C_(e, t, n) {
		return ff(t, e.child, null, n), e = x_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function w_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Cu(e.return, t, n);
	}
	function T_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && mp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function E_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function e1(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function t1(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = dp.current;
		if (t.flags & 128) return fp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, fp(t, o), i === "backwards" && e !== null ? (e1(e), R(e, t, r, n), e1(e)) : R(e, t, r, n), r = A ? Cl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && w_(e, n, t);
			else if (e.tag === 19) w_(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = T_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, e1(t)), E_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && mp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				E_(t, !0, n, null, a, r);
				break;
			case "together":
				E_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = T_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), E_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function n1(e, t, n) {
		var r = t.pendingProps;
		return xu(t, t.type, r.value), R(e, t, r.children, n), t.child;
	}
	function r1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), xy |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Tu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(c(153));
		if (t.child !== null) {
			for (e = t.child, n = dl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = dl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function i1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && Eu(e));
	}
	function a1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) L = !0;
			else {
				if (!i1(e, n) && !(t.flags & 128)) return L = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							st(t, t.stateNode.containerInfo), xu(t, j, e.memoizedState.cache), hu();
							break;
						case 27:
						case 5:
							lt(t);
							break;
						case 4:
							st(t, t.stateNode.containerInfo);
							break;
						case 10:
							xu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, sp(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return op(t), t.flags |= 128, null;
								r = Tu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? b_(e, t, n) : (op(t), (e = r1(e, t, n)) === null ? null : e.sibling);
							}
							op(t);
							break;
						case 19:
							if (t.flags & 128) return t1(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Tu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return t1(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), fp(t, dp.current), r) break;
							return null;
						case 22: return t.lanes = 0, o_(e, t, n, t.pendingProps);
						case 24: xu(t, j, e.memoizedState.cache);
					}
					return r1(e, t, n);
				}(e, t, n);
				L = !!(e.flags & 131072);
			}
		} else L = !1, A && t.flags & 1048576 && ru(t, Cl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = tf(t.elementType), t.type = e, typeof e == "function") ul(e) ? (r = yg(e, r), t.tag = 1, t = h_(null, t, e, r, n)) : (t.tag = 0, t = p_(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === de) {
								t.tag = 11, t = r_(null, t, e, r, n);
								break e;
							}
							if (i === me) {
								t.tag = 14, t = i_(null, t, e, r, n);
								break e;
							}
							if (i === ue) {
								t.tag = 10, t.type = e, t = n1(null, t, n);
								break e;
							}
						}
						throw t = we(e) || e, Error(c(306, t, ""));
					}
				}
				return t;
			case 0: return p_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = yg(r, t.pendingProps), h_(e, t, r, i, n);
			case 3:
				e: {
					if (st(t, t.stateNode.containerInfo), e === null) throw Error(c(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, gf(e, t), Cf(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, xu(t, j, r), r !== a.cache && wu(t, [j], n, !0), Sf(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = g_(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = yl(Error(c(424)), t), _u(i), t = g_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, k = f8(e.firstChild), su = t, A = !0, cu = null, lu = !0, n = pf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (hu(), r === i) {
							t = r1(e, t, n);
							break e;
						}
						R(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return f_(e, t), e === null ? (n = T8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : A || (t.stateNode = y6(t.type, t.pendingProps, at.current, t)) : t.memoizedState = T8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return lt(t), e === null && A && (r = t.stateNode = g8(t.type, t.pendingProps, at.current), su = t, lu = !0, i = k, tb(t.type) ? (p8 = i, k = f8(r.firstChild)) : k = i), R(e, t, t.pendingProps.children, n), f_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && A && ((i = r = k) && ((r = o8(r, t.type, t.pendingProps, lu)) === null ? i = !1 : (t.stateNode = r, su = t, k = f8(r.firstChild), lu = !1, i = !0)), i || du(t)), lt(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, b6(i, a) ? r = null : o !== null && b6(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = wp(e, t, em, null, null, n), wx._currentValue = i), f_(e, t), R(e, t, r, n), t.child;
			case 6: return e === null && A && ((e = n = k) && ((n = s8(n, t.pendingProps, lu)) === null ? e = !1 : (t.stateNode = n, su = t, k = null, e = !0)), e || du(t)), null;
			case 13: return b_(e, t, n);
			case 4: return st(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ff(t, null, r, n) : R(e, t, r, n), t.child;
			case 11: return r_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, f_(e, t), R(e, t, r, n), t.child;
			case 8:
			case 12: return R(e, t, t.pendingProps.children, n), t.child;
			case 10: return n1(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, ed(t), i = td(i), r = r(i), t.flags |= 1, R(e, t, r, n), t.child;
			case 14: return i_(e, t, t.type, t.pendingProps, n);
			case 15: return a_(e, t, t.type, t.pendingProps, n);
			case 19: return t1(e, t, n);
			case 31: return d_(e, t, n);
			case 22: return o_(e, t, n, t.pendingProps);
			case 24: return ed(t), r = td(j), e === null ? ((i = yd()) === null && (i = G, a = sd(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, hf(t), xu(t, j, i)) : ((e.lanes & n) !== 0 && (gf(e, t), Cf(t, null, null, n), Sf()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, xu(t, j, r), r !== i.cache && wu(t, [j], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), xu(t, j, r))), R(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : A && iu(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : f_(e, t), R(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(c(156, t.tag));
	}
	function o1(e) {
		e.flags |= 4;
	}
	function s1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? fx(t, r) : fx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (r4()) e.flags |= 8192;
				else throw nf = Td, Cd;
			}
		} else e.flags &= -16777217;
	}
	function c1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !px(t)) {
			if (r4()) e.flags |= 8192;
			else throw nf = Td, Cd;
		}
	}
	function l1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : bn(), e.lanes |= t, Ty |= t);
	}
	function u1(e, t) {
		if (!A) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function z(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function d1(e, t, n) {
		var r = t.pendingProps;
		switch (au(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return z(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Su(j), ct(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (mu(t) ? o1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, gu())), z(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (o1(t), a === null ? (z(t), s1(t, i, null, r, n)) : (z(t), c1(t, a))) : a ? a === e.memoizedState ? (z(t), t.flags &= -16777217) : (o1(t), z(t), c1(t, a)) : ((e = e.memoizedProps) !== r && o1(t), z(t), s1(t, i, e, r, n)), null;
			case 27:
				if (ut(t), n = at.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && o1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(c(166));
						return z(t), t.subtreeFlags &= -33554433, null;
					}
					e = rt.current, mu(t) ? fu(t, e) : (e = g8(i, r, n), t.stateNode = e, o1(t));
				}
				return z(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ut(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && o1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(c(166));
						return z(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = rt.current, mu(t)) fu(t, a);
					else {
						var o = g6(at.current);
						switch (a) {
							case 1:
								a = o.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = o.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? o.createElement("select", { is: r.is }) : o.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[ir] = t, a[ar] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, u6(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && o1(t);
					}
				}
				return z(t), t.subtreeFlags &= -33554433, s1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && o1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(c(166));
					if (e = at.current, mu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (i = su) !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[ir] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || c6(e.nodeValue, n))) || du(t, !0);
					} else e = g6(e).createTextNode(r), e[ir] = t, t.stateNode = e;
				}
				return z(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = mu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(c(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(c(557));
							e[ir] = t;
						} else hu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						z(t), e = !1;
					} else n = gu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (up(t), t) : (up(t), null);
					if (t.flags & 128) throw Error(c(558));
				}
				return z(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = mu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(c(318));
							if (i = t.memoizedState, !(i = i === null ? null : i.dehydrated)) throw Error(c(317));
							i[ir] = t;
						} else hu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						z(t), i = !1;
					} else i = gu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (up(t), t) : (up(t), null);
				}
				return up(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), l1(t, t.updateQueue), z(t), null);
			case 4: return ct(), e === null && T3(t.stateNode.containerInfo), t.flags |= 67108864, z(t), null;
			case 10: return Su(t.type), z(t), null;
			case 19:
				if (pp(t), (r = t.memoizedState) === null) return z(t), null;
				if (i = !!(t.flags & 128), (a = r.rendering) === null) {
					if (i) u1(r, !1);
					else {
						if (Y !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((a = mp(e)) !== null) {
								for (t.flags |= 128, u1(r, !1), e = a.updateQueue, t.updateQueue = e, l1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) fl(n, e), n = n.sibling;
								return fp(t, dp.current & 1 | 2), A && nu(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ct() > i2 && (t.flags |= 128, i = !0, u1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if ((e = mp(a)) !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, l1(t, e), u1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !A) return z(t), null;
						} else 2 * Ct() - r.renderingStartTime > i2 && n !== 536870912 && (t.flags |= 128, i = !0, u1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : ((e = r.last) === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ct(), e.sibling = null, a = dp.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || A ? fp(t, a) : (n = a, D(ip, t), D(dp, n), ap === null && (ap = t)), A && nu(t, r.treeForkCount), e;
				}
				return z(t), null;
			case 22:
			case 23: return up(t), rp(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (z(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : z(t), (n = t.updateQueue) !== null && l1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && nt(vd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Su(j), z(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, z(t), null;
		}
		throw Error(c(156, t.tag));
	}
	function f1(e, t) {
		switch (au(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Su(j), ct(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ut(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (up(t), t.alternate === null) throw Error(c(340));
					hu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (up(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(c(340));
					hu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return pp(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return ct(), null;
			case 10: return Su(t.type), null;
			case 22:
			case 23: return up(t), rp(), e !== null && nt(vd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Su(j), null;
			default: return null;
		}
	}
	function p1(e, t) {
		switch (au(t), t.tag) {
			case 3:
				Su(j), ct();
				break;
			case 26:
			case 27:
			case 5:
				ut(t);
				break;
			case 4:
				ct();
				break;
			case 31:
				t.memoizedState !== null && up(t);
				break;
			case 13:
				up(t);
				break;
			case 19:
				pp(t);
				break;
			case 10:
				Su(t.type);
				break;
			case 22:
			case 23:
				up(t), rp(), e !== null && nt(vd);
				break;
			case 24: Su(j);
		}
	}
	function m1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function h1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function g1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Tf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function _1(e, t, n) {
		n.props = yg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function v1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = xc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = fb(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new pb(e);
							m(e.child, !1, t8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function y1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function b1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) r8(e.stateNode, t[n]);
	}
	function x1(e) {
		for (var t = e.return; t !== null && (w1(t) && r8(e.stateNode, t.stateNode), !C1(t));) t = t.return;
	}
	function S1(e) {
		for (var t = e.return; t !== null && (w1(t) && i8(e.stateNode, t.stateNode), !C1(t));) t = t.return;
	}
	function C1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function w1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function T1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function E1(e, t, n) {
		try {
			var r = e.stateNode;
			f6(r, e.type, n, t), r[ar] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function e0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && tb(e.type) || e.tag === 4;
	}
	function t0(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || e0(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && tb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function n0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = wi)), b1(e, r), O = !0;
		else if (i !== 4 && (i === 27 && (b1(e, r), r = null, tb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (n0(e, t, n, r), e = e.sibling; e !== null;) n0(e, t, n, r), e = e.sibling;
	}
	function r0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), b1(e, r), O = !0;
		else if (i !== 4 && (i === 27 && (b1(e, r), r = null, tb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (r0(e, t, n, r), e = e.sibling; e !== null;) r0(e, t, n, r), e = e.sibling;
	}
	function i0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			u6(t, r, n), t[ir] = e, t[ar] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var a0 = !1, o0 = null;
	function s0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (a0 = !0);
	}
	var c0 = null;
	function l0() {
		var e = c0;
		return c0 = null, e;
	}
	var u0 = 0;
	function d0(e, t, n, r, i) {
		return u0 = 0, f0(e.child, t, n, r, i);
	}
	function f0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = sb(o);
					r.push(s), s.view && (a = !0);
				} else a || sb(o).view && (a = !0);
				a0 = !0, ib(o, u0 === 0 ? t : t + "_" + u0, n), u0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || f0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function p0(e, t) {
		for (; e !== null;) e.tag === 5 ? ab(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || p0(e.child, t), e = e.sibling;
	}
	function m0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (m0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(c(544));
				var n = t.name;
				(t = Cc(t.default, t.share)) !== "none" && (d0(e, n, t, null, !1) || p0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function h0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = xc(r, n), a = Cc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? m0(e) : d0(e, i, a, null, !1) ? (m0(e), n.paired || t || b2(e, r.onEnter)) : p0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) h0(e, t), e = e.sibling;
		else m0(e);
	}
	function g0(e) {
		if (o0 !== null && o0.size !== 0) {
			var t = o0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Cc(n.default, n.share);
								if (a !== "none" && (d0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, b2(e, n.onShare)) : p0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					g0(e);
				}
				e = e.sibling;
			}
		}
	}
	function _0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = xc(t, e.stateNode), r = o0 === null ? void 0 : o0.get(n), i = Cc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (d0(e, n, i, null, !1) ? r === void 0 ? b2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, o0.delete(n), b2(e, t.onShare)) : p0(e.child, !1)), o0 !== null && g0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) _0(e), e = e.sibling;
		else o0 !== null && g0(e);
	}
	function v0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = xc(t, e.stateNode);
				t = Cc(t.default, t.update), e.flags &= -5, t !== "none" && d0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && v0(e);
			e = e.sibling;
		}
	}
	function y0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, p0(e.child, !1));
				}
				y0(e);
			}
			e = e.sibling;
		}
	}
	function b0(e) {
		if (e.tag === 30) e.stateNode.paired = null, p0(e.child, !1), y0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) b0(e), e = e.sibling;
		else y0(e);
	}
	function x0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? p0(e.child, !1) : e.subtreeFlags & 33554432 && x0(e), e = e.sibling;
	}
	function S0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && u0 < a.length) {
					var l = a[u0], u = sb(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && ib(c, u0 === 0 ? n : n + "_" + u0, i), s && e.flags & 4 || (c0 === null && (c0 = []), c0.push(c, u0 === 0 ? r : r + "_" + u0, t.memoizedProps)), u0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : S0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function C0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = xc(n, r), a = Cc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(cb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				u0 = 0, i = S0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || b2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && C0(e, t);
			e = e.sibling;
		}
	}
	var B = !1, V = !1, w0 = !1, T0 = !1, E0 = typeof WeakSet == "function" ? WeakSet : Set, H = null, ev = !1, tv = !1, nv = !1, rv = !1;
	function iv(e, t, n) {
		if (e = e.containerInfo, m6 = i5, e = ws(e), Ts(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (h6 = {
			focusedElem: e,
			selectionRange: r
		}, i5 = !1, n = (n & 335544064) === n, H = t, t = n ? 9270 : 1024; H !== null;) {
			if (e = H, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && _0(r[a]);
			if (e.alternate === null && e.flags & 2) n && s0(e), av(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && _0(r), av(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && s0(e), av(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, H = r) : (n && v0(e), av(n));
			}
		}
		o0 = null;
	}
	function av(e) {
		for (; H !== null;) {
			var t = H, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var o = yg(t.type, i);
							n = a.getSnapshotBeforeUpdate(o, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) a8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								a8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = xc(r.memoizedProps, r.stateNode), i = t.memoizedProps, (i = Cc(i.default, i.update)) !== "none" && d0(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(c(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, H = r;
				break;
			}
			H = t.return;
		}
	}
	function ov(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				wv(e, n), r & 4 && m1(5, n);
				break;
			case 1:
				if (wv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = yg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && g1(n), r & 512 && v1(n, n.return);
				break;
			case 3:
				if (wv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Tf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && i0(n);
			case 26:
			case 5:
				wv(e, n), t === null && r & 4 && T1(n), r & 512 && v1(n, n.return);
				break;
			case 12:
				wv(e, n);
				break;
			case 31:
				wv(e, n), r & 4 && mv(e, n);
				break;
			case 13:
				wv(e, n), r & 4 && hv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = t3.bind(null, n), d8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || B)) {
					var a = t !== null && t.memoizedState !== null || V;
					t = B, i = V, B = r, (V = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Ev(e, n, r)) : wv(e, n), B = t, V = i;
				}
				break;
			case 30:
				wv(e, n), r & 512 && v1(n, n.return);
				break;
			case 7: r & 512 && v1(n, n.return);
			default: wv(e, n);
		}
	}
	function sv(e, t) {
		for (e = e.child; e !== null;) cv(e, t), e = e.sibling;
	}
	function cv(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				lv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, O = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? rb(s, !0) : rb(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && sv(e, t);
				break;
			default: sv(e, t);
		}
	}
	function lv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						cv(n, r);
						break e;
					case 22:
						n.memoizedState === null && lv(n, r);
						break e;
					default: lv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function uv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, uv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && pr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var U = null, dv = !1;
	function fv(e, t, n) {
		for (n = n.child; n !== null;) pv(e, t, n), n = n.sibling;
	}
	function pv(e, t, n) {
		if (sn && typeof sn.onCommitFiberUnmount == "function") try {
			sn.onCommitFiberUnmount(on, n);
		} catch {}
		switch (n.tag) {
			case 26:
				V || y1(n, t), fv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !V && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				V || y1(n, t), S1(n);
				var r = U, i = dv;
				tb(n.type) && (U = n.stateNode, dv = !1), fv(e, t, n), _8(n.stateNode, n.type, n.memoizedProps), U = r, dv = i;
				break;
			case 5: V || y1(n, t), S1(n);
			case 6:
				if (n.tag === 6 && S1(n), r = U, i = dv, U = null, fv(e, t, n), U = r, dv = i, U !== null) {
					if (dv) try {
						(U.nodeType === 9 ? U.body : U.nodeName === "HTML" ? U.ownerDocument.body : U).removeChild(n.stateNode), O = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						U.removeChild(n.stateNode), O = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				U !== null && (dv ? (e = U, nb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), n7(e)) : nb(U, n.stateNode));
				break;
			case 4:
				r = U, i = dv, U = n.stateNode.containerInfo, dv = !0, fv(e, t, n), U = r, dv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				h1(2, n, t), V || h1(4, n, t), fv(e, t, n);
				break;
			case 1:
				V || (y1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && _1(n, t, r)), fv(e, t, n);
				break;
			case 21:
				fv(e, t, n);
				break;
			case 22:
				V = (r = V) || n.memoizedState !== null, fv(e, t, n), V = r;
				break;
			case 30:
				y1(n, t), fv(e, t, n);
				break;
			case 7:
				V || y1(n, t), fv(e, t, n);
				break;
			default: fv(e, t, n);
		}
	}
	function mv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				n7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function hv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			n7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function gv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new E0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new E0()), t;
				default: throw Error(c(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = n3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function _v(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], o = e, s = t, l = s;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (tb(l.type)) {
							U = l.stateNode, dv = !1;
							break e;
						}
						break;
					case 5:
						U = l.stateNode, dv = !1;
						break e;
					case 3:
					case 4:
						U = l.stateNode.containerInfo, dv = !0;
						break e;
				}
				l = l.return;
			}
			if (U === null) throw Error(c(160));
			pv(o, s, a), U = null, dv = !1, (o = a.alternate) !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) yv(t, e, n), t = t.sibling;
	}
	var vv = null;
	function yv(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var a = 0; a < r.length; a++) {
					var o = r[a];
					o.ref.impl = o.nextImpl;
				}
				_v(t, e, n), bv(e), i & 4 && (h1(3, e, e.return), m1(3, e), h1(5, e, e.return));
				break;
			case 1:
				_v(t, e, n), bv(e), i & 512 && (V || r === null || y1(r, r.return)), i & 64 && B && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (a = vv, _v(t, e, n), bv(e), i & 512 && (V || r === null || y1(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (B) e.stateNode = y6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case "title":
												(!(r = i.getElementsByTagName("title")[0]) || r[dr] || r[ir] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), u6(r, t, n), r[ir] = e, vr(r), t = r;
												break e;
											case "link":
												if (a = ux("link", "href", i).get(t + (n.href || ""))) {
													for (o = 0; o < a.length; o++) if ((r = a[o]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), u6(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (a = ux("meta", "content", i).get(t + (n.content || ""))) {
													for (o = 0; o < a.length; o++) if ((r = a[o]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), u6(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(c(468, t));
										}
										r[ir] = e, vr(r), t = r;
									}
									e.stateNode = t;
								}
							} else B || dx(a, e.type, e.stateNode);
						} else e.stateNode = ax(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && E1(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode) === null || V || t.parentNode.removeChild(t) : i.count--, n === null ? B || dx(a, e.type, e.stateNode) : ax(a, n, e.memoizedProps));
				}
				break;
			case 27:
				_v(t, e, n), bv(e), i & 512 && (V || r === null || y1(r, r.return)), r !== null && i & 4 && E1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = w0, w0 = !1, _v(t, e, n), w0 = a, bv(e), i & 512 && (V || r === null || y1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						gi(t, ""), O = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, E1(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (T0 = !0);
				break;
			case 6:
				if (_v(t, e, n), bv(e), i & 4) {
					if (e.stateNode === null) throw Error(c(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, O = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (O = !1, lx = null, a = vv, vv = x8(t.containerInfo), _v(t, e, n), vv = a, bv(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					n7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				T0 && (T0 = !1, xv(e)), O = !1;
				break;
			case 4:
				i = w0, w0 = B, r = ei(), a = vv, vv = x8(e.stateNode.containerInfo), _v(t, e, n), bv(e), vv = a, O && tv && (nv = !0), O = r, w0 = i;
				break;
			case 12:
				_v(t, e, n), bv(e);
				break;
			case 31:
				_v(t, e, n), bv(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, gv(e, t));
				break;
			case 13:
				_v(t, e, n), bv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (n2 = Ct()), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, gv(e, t));
				break;
			case 22:
				a = e.memoizedState !== null, o = r !== null && r.memoizedState !== null;
				var s = B, l = V, u = w0;
				B = s || a, w0 = u || a, V = l || o, _v(t, e, n), V = l, w0 = u, B = s, bv(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || o || B || V || (t = o || V, n = B, r = V, B = a || B, V = t, Tv(e, 2), B = n, V = r), !a && w0 || sv(e, a)), i & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, gv(e, n));
				break;
			case 19:
				_v(t, e, n), bv(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, gv(e, t));
				break;
			case 30:
				i & 512 && (V || r === null || y1(r, r.return)), i = ei(), a = tv, o = (n & 335544064) === n, s = e.memoizedProps, tv = o && Cc(s.default, s.update) !== "none", _v(t, e, n), bv(e), o && r !== null && O && (e.flags |= 4), tv = a, O = i;
				break;
			case 21: break;
			case 7: i & 512 && (V || r === null || y1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: _v(t, e, n), bv(e);
		}
	}
	function bv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (e0(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (w1(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (C1(i)) break;
					i = i.return;
				}
				var o = r;
				if (n == null) throw Error(c(160));
				switch (n.tag) {
					case 27:
						var s = n.stateNode;
						r0(e, t0(e), s, o);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (gi(l, ""), n.flags &= -33), r0(e, t0(e), l, o);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						n0(e, t0(e), u, o);
						break;
					default: throw Error(c(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function xv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			xv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, i5 = !0, t.reset(), i5 = !1), e = e.sibling;
		}
	}
	function Sv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Cv(t, e), t = t.sibling;
		else C0(t, !1);
	}
	function Cv(e, t) {
		var n = e.alternate;
		if (n === null) h0(e, !1);
		else switch (e.tag) {
			case 3:
				if (rv = ev = !1, l0(), Sv(t, e), !ev && !nv) {
					if ((e = c0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ab(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), rv = !0;
				}
				c0 = null;
				break;
			case 5:
				Sv(t, e);
				break;
			case 4:
				r = ev, ev = !1, Sv(t, e), ev && (nv = !0), ev = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Sv(t, e) : h0(e, !1));
				break;
			case 30:
				r = ev, i = l0(), ev = !1, Sv(t, e), ev && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = xc(a, o), o = xc(n.memoizedProps, o);
				var s = Cc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, u0 = 0, t = S0(e, n, t, o, s, a, !0), u0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (b2(e, e.memoizedProps.onUpdate), c0 = i) : i !== null && (i.push.apply(i, c0), c0 = i), ev = e.flags & 32 ? !0 : r;
				break;
			default: Sv(t, e);
		}
	}
	function wv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) ov(e, t.alternate, t), t = t.sibling;
	}
	function Tv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					h1(4, n, n.return), Tv(n, r);
					break;
				case 1:
					y1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && _1(n, n.return, i), Tv(n, r);
					break;
				case 27: r & 2 && _8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					y1(n, n.return), n.tag !== 5 && n.tag !== 27 || S1(n), Tv(n, r);
					break;
				case 6:
					S1(n);
					break;
				case 26:
					y1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || V || i.parentNode.removeChild(i), Tv(n, r);
					break;
				case 22:
					n.memoizedState === null && Tv(n, r);
					break;
				case 30:
					y1(n, n.return), Tv(n, r);
					break;
				case 7: y1(n, n.return);
				default: Tv(n, r);
			}
			e = e.sibling;
		}
	}
	function Ev(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ev(i, a, n), m1(4, a);
					break;
				case 1:
					if (Ev(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) wf(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && g1(a), v1(a, a.return);
					break;
				case 27: n & 2 && i0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || x1(a), Ev(i, a, n), s && r === null && o & 4 && T1(a), v1(a, a.return);
					break;
				case 6:
					x1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || B || dx(x8(c.ownerDocument), a.type, c), Ev(i, a, n), s && r === null && o & 4 && T1(a), v1(a, a.return);
					break;
				case 12:
					Ev(i, a, n);
					break;
				case 31:
					Ev(i, a, n), s && o & 4 && mv(i, a);
					break;
				case 13:
					Ev(i, a, n), s && o & 4 && hv(i, a);
					break;
				case 22:
					a.memoizedState === null && Ev(i, a, n), v1(a, a.return);
					break;
				case 30:
					Ev(i, a, n), v1(a, a.return);
					break;
				case 7: v1(a, a.return);
				default: Ev(i, a, n);
			}
			t = t.sibling;
		}
	}
	function ey(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && cd(n));
	}
	function ty(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && cd(e));
	}
	function ny(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ry(e, t, n, r), t = t.sibling;
		else i && x0(t);
	}
	function ry(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && b0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				ny(e, t, n, r), a & 2048 && m1(9, t);
				break;
			case 1:
				ny(e, t, n, r);
				break;
			case 3:
				ny(e, t, n, r), i && rv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && cd(a)));
				break;
			case 12:
				if (a & 2048) {
					ny(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else ny(e, t, n, r);
				break;
			case 31:
			case 13:
				ny(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && b0(t), o._visibility & 2 ? ny(e, t, n, r) : (o._visibility |= 2, iy(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && b0(s), o._visibility & 2 ? ny(e, t, n, r) : ay(e, t)), a & 2048 && ey(s, t);
				break;
			case 24:
				ny(e, t, n, r), a & 2048 && ty(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (p0(a.child, !0), p0(t.child, !0)), ny(e, t, n, r);
				break;
			default: ny(e, t, n, r);
		}
	}
	function iy(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					iy(a, o, s, c, i), m1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, iy(a, o, s, c, i)) : u._visibility & 2 ? iy(a, o, s, c, i) : ay(a, o), i && l & 2048 && ey(o.alternate, o);
					break;
				case 24:
					iy(a, o, s, c, i), i && l & 2048 && ty(o.alternate, o);
					break;
				default: iy(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ay(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ay(n, r), i & 2048 && ey(r.alternate, r);
					break;
				case 24:
					ay(n, r), i & 2048 && ty(r.alternate, r);
					break;
				default: ay(n, r);
			}
			t = t.sibling;
		}
	}
	var oy = 8192;
	function sy(e, t, n) {
		if (e.subtreeFlags & oy) for (e = e.child; e !== null;) cy(e, t, n), e = e.sibling;
	}
	function cy(e, t, n) {
		switch (e.tag) {
			case 26:
				sy(e, t, n), e.flags & oy && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && hx(n, e)) : gx(n, vv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				sy(e, t, n), e.flags & oy && (e = e.stateNode, (t & 335544128) === t && hx(n, e));
				break;
			case 3:
			case 4:
				var r = vv;
				vv = x8(e.stateNode.containerInfo), sy(e, t, n), vv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = oy, oy = 16777216, sy(e, t, n), oy = r) : sy(e, t, n));
				break;
			case 30:
				if ((e.flags & oy) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, o0 === null && (o0 = /* @__PURE__ */ new Map()), o0.set(r, i);
				}
				sy(e, t, n);
				break;
			default: sy(e, t, n);
		}
	}
	function ly(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function uy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				H = r, py(r, e);
			}
			ly(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) dy(e), e = e.sibling;
	}
	function dy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				uy(e), e.flags & 2048 && h1(9, e, e.return);
				break;
			case 3:
			case 12:
				uy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, fy(e)) : uy(e);
				break;
			default: uy(e);
		}
	}
	function fy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				H = r, py(r, e);
			}
			ly(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					h1(8, t, t.return), fy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, fy(t));
					break;
				default: fy(t);
			}
			e = e.sibling;
		}
	}
	function py(e, t) {
		for (; H !== null;) {
			var n = H;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					h1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: cd(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, H = r;
			else for (n = e; H !== null;) {
				r = H;
				var i = r.sibling, a = r.return;
				if (uv(r), r === n) {
					H = null;
					break;
				}
				if (i !== null) {
					i.return = a, H = i;
					break;
				}
				H = a;
			}
		}
	}
	var my = {
		getCacheForType: function(e) {
			var t = td(j), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return td(j).controller.signal;
		}
	}, hy = typeof WeakMap == "function" ? WeakMap : Map, W = 0, G = null, K = null, q = 0, J = 0, gy = null, _y = !1, vy = !1, yy = !1, by = 0, Y = 0, xy = 0, Sy = 0, Cy = 0, wy = 0, Ty = 0, Ey = null, e2 = null, t2 = !1, n2 = 0, r2 = 0, i2 = 1e400, a2 = null, o2 = null, X = 0, s2 = null, c2 = null, l2 = 0, u2 = 0, d2 = null, f2 = null, p2 = null, m2 = null, h2 = null, g2 = 0, _2 = null;
	function v2() {
		return W & 2 && q !== 0 ? q & -q : w.T === null ? tr() : g3();
	}
	function y2() {
		if (wy === 0) {
			if (!(q & 536870912) || A) {
				var e = pn;
				!((pn <<= 1) & 3932160) && (pn = 262144), wy = e;
			} else wy = 536870912;
		}
		return (e = ip.current) !== null && (e.flags |= 32), wy;
	}
	function b2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = fb(xc(e.memoizedProps, n))), m2 === null && (m2 = []), m2.push(t.bind(null, r));
		}
	}
	function x2(e, t, n) {
		(e === G && (J === 2 || J === 9) || e.cancelPendingCommit !== null) && (t4(e, 0), T2(e, q, wy, !1)), Sn(e, n), W & 2 && e === G || (e === G && (!(W & 2) && (Sy |= n), Y === 4 && T2(e, q, wy, !1)), l3(e));
	}
	function S2(e, t, n) {
		if (W & 6) throw Error(c(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _n(e, t), i = r ? function(e, t) {
			var n = W;
			W |= 2;
			var r = i4(), i = a4();
			G !== e || q !== t ? (a2 = null, i2 = Ct() + 500, t4(e, t)) : vy = _n(e, t);
			e: do
				try {
					if (J !== 0 && K !== null) {
						t = K;
						var a = gy;
						t: switch (J) {
							case 1:
								J = 0, gy = null, f4(e, t, a, 1);
								break;
							case 2:
							case 9:
								if (Ed(a)) {
									J = 0, gy = null, d4(t);
									break;
								}
								t = function() {
									J !== 2 && J !== 9 || G !== e || (J = 7), l3(e);
								}, a.then(t, t);
								break e;
							case 3:
								J = 7;
								break e;
							case 4:
								J = 5;
								break e;
							case 7:
								Ed(a) ? (J = 0, gy = null, d4(t)) : (J = 0, gy = null, f4(e, t, a, 7));
								break;
							case 5:
								var o = null;
								switch (K.tag) {
									case 26: o = K.memoizedState;
									case 5:
									case 27:
										var s = K;
										if (o ? px(o) : s.stateNode.complete) {
											J = 0, gy = null;
											var l = s.sibling;
											if (l !== null) K = l;
											else {
												var u = s.return;
												u === null ? K = null : (K = u, p4(u));
											}
											break t;
										}
								}
								J = 0, gy = null, f4(e, t, a, 5);
								break;
							case 6:
								J = 0, gy = null, f4(e, t, a, 6);
								break;
							case 8:
								e4(), Y = 6;
								break e;
							default: throw Error(c(462));
						}
					}
					l4();
					break;
				} catch (t) {
					n4(e, t);
				}
			while (1);
			return bu = yu = null, w.H = r, w.A = i, W = n, K === null ? (G = null, q = 0, tl(), Y) : 0;
		}(e, t) : s4(e, t, !0), a = r;
		do {
			if (i === 0) {
				vy && !r && T2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !w2(n)) i = s4(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var s = e;
							i = Ey;
							var l = s.current.memoizedState.isDehydrated;
							if (l && (t4(s, o).flags |= 256), (o = s4(s, o, !1)) !== 2 && o !== 6) {
								if (yy && !l) {
									s.errorRecoveryDisabledLanes |= a, Sy |= a, i = 4;
									break e;
								}
								a = e2, e2 = i, a !== null && (e2 === null ? e2 = a : e2.push.apply(e2, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					t4(e, 0), T2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i) {
						case 0:
						case 1: throw Error(c(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							T2(r, t, wy, !_y);
							break e;
						case 2:
							e2 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(c(329));
					}
					if ((t & 62914560) === t && (i = n2 + 300 - Ct(), 10 < i)) {
						if (T2(r, t, wy, !_y), gn(r, 0, !0) !== 0) break e;
						l2 = t, r.timeoutHandle = S6(C2.bind(null, r, n, e2, a2, t2, t, wy, Sy, Ty, _y, a, "Throttled", -0, 0), i);
						break e;
					}
					C2(r, n, e2, a2, t2, t, wy, Sy, Ty, _y, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		l3(e);
	}
	function C2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: wi
		}, o0 = null, cy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = yx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? n2 - Ct() : (a & 4194048) === a ? r2 - Ct() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && Sx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && Sx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && _x === 0 && (_x = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && p6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && p6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Sx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > _x ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (l2 = a, e.cancelPendingCommit = m(h4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), T2(e, a, o, !l)) : h4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function w2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!vs(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function T2(e, t, n, r) {
		t = vn(e, t), t &= ~Cy, t &= ~Sy, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ln(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Cn(e, n, t);
	}
	function E2() {
		return W & 6 ? !0 : (u3(0, !1), !1);
	}
	function e4() {
		if (K !== null) {
			if (J === 0) var e = K.return;
			else e = K, bu = yu = null, rm(e), of = null, sf = 0, e = K;
			for (; e !== null;) p1(e.alternate, e), e = e.return;
			K = null;
		}
	}
	function t4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, C6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), l2 = 0, e4(), G = e, K = n = dl(e.current, null), q = t, J = 0, gy = null, _y = !1, vy = _n(e, t), yy = !1, Ty = wy = Cy = Sy = xy = Y = 0, e2 = Ey = null, t2 = !1, by = vn(e, t), tl(), n;
	}
	function n4(e, t) {
		M = null, w.H = dg, t === Sd || t === wd ? (t = rf(), J = 3) : t === Cd ? (t = rf(), J = 4) : J = t === n_ ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, gy = t, K === null && (Y = 1, Cg(e, yl(t, e.current)));
	}
	function r4() {
		var e = ip.current;
		return e === null ? !0 : (q & 4194048) === q ? ap === null : (q & 62914560) === q || q & 536870912 ? e === ap : !1;
	}
	function i4() {
		var e = w.H;
		return w.H = dg, e === null ? dg : e;
	}
	function a4() {
		var e = w.A;
		return w.A = my, e;
	}
	function o4() {
		Y = 4, _y || (q & 4194048) !== q && ip.current !== null || (vy = !0), !(xy & 0x7ffffff) && !(Sy & 0x7ffffff) || G === null || T2(G, q, wy, !1);
	}
	function s4(e, t, n) {
		var r = W;
		W |= 2;
		var i = i4(), a = a4();
		(G !== e || q !== t) && (a2 = null, t4(e, t)), t = !1;
		var o = Y;
		e: do
			try {
				if (J !== 0 && K !== null) {
					var s = K, c = gy;
					switch (J) {
						case 8:
							e4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							ip.current === null && (t = !0);
							var l = J;
							if (J = 0, gy = null, f4(e, s, c, l), n && vy) {
								o = 0;
								break e;
							}
							break;
						default: l = J, J = 0, gy = null, f4(e, s, c, l);
					}
				}
				c4(), o = Y;
				break;
			} catch (t) {
				n4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, bu = yu = null, W = r, w.H = i, w.A = a, K === null && (G = null, q = 0, tl()), o;
	}
	function c4() {
		for (; K !== null;) u4(K);
	}
	function l4() {
		for (; K !== null && !xt();) u4(K);
	}
	function u4(e) {
		var t = a1(e.alternate, e, by);
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : K = t;
	}
	function d4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = m_(n, t, t.pendingProps, t.type, void 0, q);
				break;
			case 11:
				t = m_(n, t, t.pendingProps, t.type.render, t.ref, q);
				break;
			case 5:
				rm(t);
				var r = t;
				r === su && (A ? (pu(r), r.tag === 5 && r.stateNode != null && (k = r.stateNode)) : (pu(r), A = !0));
			default: p1(n, t), t = K = fl(t, by), t = a1(n, t, by);
		}
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : K = t;
	}
	function f4(e, t, n, r) {
		bu = yu = null, rm(t), of = null, sf = 0;
		var i = t.return;
		try {
			if (t_(e, i, t, n, q)) {
				Y = 1, Cg(e, yl(n, e.current)), K = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw K = i, t;
			Y = 1, Cg(e, yl(n, e.current)), K = null;
			return;
		}
		t.flags & 32768 ? (A || r === 1 ? e = !0 : vy || q & 536870912 ? e = !1 : (_y = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ip.current) !== null && r.tag === 13 && (r.flags |= 16384)), m4(t, e)) : p4(t);
	}
	function p4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				m4(t, _y);
				return;
			}
			e = t.return;
			var n = d1(t.alternate, t, by);
			if (n !== null) {
				K = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				K = t;
				return;
			}
			K = t = e;
		} while (t !== null);
		Y === 0 && (Y = 5);
	}
	function m4(e, t) {
		do {
			var n = f1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, K = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				K = e;
				return;
			}
			K = e = n;
		} while (e !== null);
		Y = 6, K = null;
	}
	function h4(e, t, n, r, i, a, o, s, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			S4();
		while (X !== 0);
		if (W & 6) throw Error(c(327));
		if (t !== null) {
			if (t === e.current) throw Error(c(177));
			e === G && (K = G = null, q = 0), c2 = t, s2 = e, l2 = n, d2 = i, f2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (u2 = s, s |= el, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - ln(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && Cn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), m2 = null, (n & 335544064) === n ? (h2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (h2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return yt(e, t);
				}(en, function() {
					return C4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), a0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = w.T, w.T = null, i = T.p, T.p = 2, a = W, W |= 4;
					try {
						iv(e, t, n);
					} finally {
						W = a, T.p = i, w.T = r;
					}
				}
				X = 1, a0 ? p2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (lb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += mx(f)) > _x) {
												s.length = o;
												break;
											}
											f = new Promise(ub.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, h2, v4, y4, _4, b4, C4, g4, null, null) : (v4(), y4(), b4());
			}(e, t, n, o, s, l, f);
		}
	}
	function g4(e) {
		X !== 0 && (0, s2.onRecoverableError)(e, { componentStack: null });
	}
	function _4() {
		X === 3 && (X = 0, Cv(c2, s2), X = 4);
	}
	function v4() {
		if (X === 1) {
			X = 0;
			var e = s2, t = c2, n = l2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = w.T, w.T = null;
				var i = T.p;
				T.p = 2;
				var a = W;
				W |= 4;
				try {
					tv = nv = !1, yv(t, e, n), n = h6;
					var o = ws(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Cs(s.ownerDocument.documentElement, s)) {
						if (c !== null && Ts(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Ss(s, h), v = Ss(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					i5 = !!m6, h6 = m6 = null;
				} finally {
					W = a, T.p = i, w.T = r;
				}
			}
			e.current = t, X = 2;
		}
	}
	function y4() {
		if (X === 2) {
			X = 0;
			var e = s2, t = c2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = w.T, w.T = null;
				var r = T.p;
				T.p = 2;
				var i = W;
				W |= 4;
				try {
					ov(e, t.alternate, t);
				} finally {
					W = i, T.p = r, w.T = n;
				}
			}
			X = 3;
		}
	}
	function b4() {
		if (X === 4 || X === 3) {
			X = 0;
			var e = p2;
			p2 = null, St();
			var t = s2, n = c2, r = l2, i = f2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? X = 5 : (X = 0, c2 = s2 = null, x4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (o2 = null), er(r), n = n.stateNode, sn && typeof sn.onCommitFiberRoot == "function") try {
				sn.onCommitFiberRoot(on, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = w.T, a = T.p, T.p = 2, w.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					w.T = n, T.p = a;
				}
			}
			if (i = m2, o = h2, h2 = null, i !== null && (m2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			l2 & 3 && S4(), l3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === _2 ? g2++ : (g2 = 0, _2 = t) : (g2 = 0, _2 = null), u3(0, !1);
		}
	}
	function x4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, cd(t));
	}
	function S4() {
		return p2 !== null && (p2.skipTransition(), p2 = null), v4(), y4(), b4(), C4();
	}
	function C4() {
		if (X !== 5) return !1;
		var e = s2, t = u2;
		u2 = 0;
		var n = er(l2), r = w.T, i = T.p;
		try {
			T.p = 32 > n ? 32 : n, w.T = null, n = d2, d2 = null;
			var a = s2, o = l2;
			if (X = 0, c2 = s2 = null, l2 = 0, W & 6) throw Error(c(331));
			var s = W;
			if (W |= 4, dy(a.current), ry(a, a.current, o, n), W = s, u3(0, !1), sn && typeof sn.onPostCommitFiberRoot == "function") try {
				sn.onPostCommitFiberRoot(on, a);
			} catch {}
			return !0;
		} finally {
			T.p = i, w.T = r, x4(e, t);
		}
	}
	function w4(e, t, n) {
		t = yl(n, t), t = Tg(e.stateNode, t, 2), (e = vf(e, t, 2)) !== null && (Sn(e, 2), l3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) w4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				w4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (o2 === null || !o2.has(r))) {
					e = yl(n, e), n = Eg(2), (r = vf(t, n, 2)) !== null && (e_(n, r, t, e), Sn(r, 2), l3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new hy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (yy = !0, i.add(n), e = E4.bind(null, e, t, n), t.then(e, e));
	}
	function E4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, G === e && (q & n) === n && (Y === 4 || Y === 3 && (q & 62914560) === q && 300 > Ct() - n2 ? W & 2 ? Cy |= n : t4(e, 0) : Cy |= n, Ty === q && (Ty = 0)), l3(e);
	}
	function e3(e, t) {
		t === 0 && (t = bn()), (e = il(e, t)) !== null && (Sn(e, t), l3(e));
	}
	function t3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), e3(e, n);
	}
	function n3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(c(314));
		}
		r !== null && r.delete(t), e3(e, n);
	}
	var r3 = null, i3 = null, a3 = !1, o3 = !1, s3 = !1, c3 = 0;
	function l3(e) {
		e !== i3 && e.next === null && (i3 === null ? r3 = i3 = e : i3 = i3.next = e), o3 = !0, a3 || (a3 = !0, E6(function() {
			W & 6 ? yt(Tt, d3) : f3();
		}));
	}
	function u3(e, t) {
		if (!s3 && o3) {
			s3 = !0;
			do
				for (var n = !1, r = r3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ln(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, h3(r, a));
						} else a = q, !((a = gn(r, r === G ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || _n(r, a) || (n = !0, h3(r, a));
					}
					r = r.next;
				}
			while (n);
			s3 = !1;
		}
	}
	function d3() {
		f3();
	}
	function f3() {
		o3 = a3 = !1;
		var e = 0;
		c3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== x6 && (x6 = e, !0) : (x6 = null, !1);
		}() && (e = c3);
		for (var t = Ct(), n = null, r = r3; r !== null;) {
			var i = r.next, a = p3(r, t);
			a === 0 ? (r.next = null, n === null ? r3 = i : n.next = i, i === null && (i3 = n)) : (n = r, (e !== 0 || a & 3) && (o3 = !0)), r = i;
		}
		X !== 0 && X !== 5 || u3(e, !1), c3 !== 0 && (c3 = 0);
	}
	function p3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ln(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = yn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = G, n = q, n = gn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (J === 2 || J === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && bt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || _n(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && bt(r), er(n)) {
				case 2:
				case 8:
					n = Et;
					break;
				case 32:
					n = en;
					break;
				case 268435456:
					n = nn;
					break;
				default: n = en;
			}
			return r = m3.bind(null, e), n = yt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && bt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function m3(e, t) {
		if (X !== 0 && X !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (S4() && e.callbackNode !== n) return null;
		var r = q;
		return (r = gn(e, e === G ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (S2(e, r, t), p3(e, Ct()), e.callbackNode != null && e.callbackNode === n ? m3.bind(null, e) : null);
	}
	function h3(e, t) {
		if (S4()) return null;
		S2(e, t, !0);
	}
	function g3() {
		if (c3 === 0) {
			var e = pd;
			e === 0 && (e = fn, !((fn <<= 1) & 261888) && (fn = 256)), c3 = e;
		}
		return c3;
	}
	function _3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ci(e);
	}
	for (var v3 = 0; v3 < vc.length; v3++) {
		var y3 = vc[v3];
		yc(y3.toLowerCase(), "on" + (y3[0].toUpperCase() + y3.slice(1)));
	}
	yc(uc, "onAnimationEnd"), yc(dc, "onAnimationIteration"), yc(fc, "onAnimationStart"), yc("dblclick", "onDoubleClick"), yc("focusin", "onFocus"), yc("focusout", "onBlur"), yc(pc, "onTransitionRun"), yc(mc, "onTransitionStart"), yc(hc, "onTransitionCancel"), yc(gc, "onTransitionEnd"), Cr("onMouseEnter", ["mouseout", "mouseover"]), Cr("onMouseLeave", ["mouseout", "mouseover"]), Cr("onPointerEnter", ["pointerout", "pointerover"]), Cr("onPointerLeave", ["pointerout", "pointerover"]), Sr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Sr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Sr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Sr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Sr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Sr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var b3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), x3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(b3));
	function S3(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						wc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						wc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[sr];
		n === void 0 && (n = t[sr] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (E3(t, e, 2, !1), n.add(r));
	}
	function C3(e, t, n) {
		var r = 0;
		t && (r |= 4), E3(n, e, r, t);
	}
	var w3 = "_reactListening" + Math.random().toString(36).slice(2);
	function T3(e) {
		if (!e[w3]) {
			e[w3] = !0, br.forEach(function(t) {
				t !== "selectionchange" && (x3.has(t) || C3(t, !1, e), C3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[w3] || (t[w3] = !0, C3("selectionchange", !1, t));
		}
	}
	function E3(e, t, n, r) {
		switch (d5(t)) {
			case 2:
				var i = a5;
				break;
			case 8:
				i = o5;
				break;
			default: i = s5;
		}
		n = i.bind(null, t, n, e), i = void 0, !sa || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function e6(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if ((o = mr(s)) === null) return;
					if ((c = o.tag) === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		ia(function() {
			var r = a, i = Ei(n), o = [];
			e: {
				var s = _c.get(e);
				if (s !== void 0) {
					var c = va, u = e;
					switch (e) {
						case "keypress": if (pa(n) === 0) break e;
						case "keydown":
						case "keyup":
							c = lo;
							break;
						case "focusin":
							u = "focus", c = eo;
							break;
						case "focusout":
							u = "blur", c = eo;
							break;
						case "beforeblur":
						case "afterblur":
							c = eo;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = Ta;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = Ea;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = po;
							break;
						case uc:
						case dc:
						case fc:
							c = to;
							break;
						case gc:
							c = mo;
							break;
						case "scroll":
						case "scrollend":
							c = ba;
							break;
						case "wheel":
							c = ho;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = no;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = uo;
							break;
						case "submit":
							c = fo;
							break;
						case "toggle":
						case "beforetoggle": c = go;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = aa(m, p)) != null && d.push(t6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== Ti && (u = n.relatedTarget || n.fromElement) && (mr(u) || u[or])) break e;
					(s || c) && (u = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, (c = c ? mr(c) : null) !== null && (f = l(c), d = c.tag, c !== f || d !== 5 && d !== 27 && d !== 6) && (c = null)) : (s = null, c = r), s !== c && (d = Ta, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = uo, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? u : gr(s), h = c == null ? u : gr(c), u = new d(g, m + "leave", s, n, i), u.target = f, u.relatedTarget = h, g = null, mr(i) === r && (d = new d(p, m + "enter", c, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && c ? S(s, c, r6) : null, s !== null && i6(o, u, s, d, !1), c !== null && f !== null && i6(o, f, c, d, !0)));
				}
				e: {
					if (s = r ? gr(r) : window, (c = s.nodeName && s.nodeName.toLowerCase()) === "select" || c === "input" && s.type === "file") var _ = ss;
					else if (ts(s)) {
						if (cs) _ = _s;
						else {
							_ = hs;
							var v = ms;
						}
					} else !(c = s.nodeName) || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && bi(r.elementType) && (_ = ss) : _ = gs;
					if (_ &&= _(e, r)) {
						ns(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? gr(r) : window, e) {
					case "focusin":
						(ts(v) || v.contentEditable === "true") && (ec = v, tc = r, nc = null);
						break;
					case "focusout":
						nc = tc = ec = null;
						break;
					case "mousedown":
						rc = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						rc = !1, ic(o, n, i);
						break;
					case "selectionchange": if (Es) break;
					case "keydown":
					case "keyup": ic(o, n, i);
				}
				var y;
				if (vo) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else Eo ? wo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (xo && n.locale !== "ko" && (Eo || b !== "onCompositionStart" ? b === "onCompositionEnd" && Eo && (y = fa()) : (la = i, ua = "value" in la ? la.value : la.textContent, Eo = !0)), v = n6(r, b), 0 < v.length && (b = new ro(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), (y || (y = To(n)) !== null) && (b.data = y))), (y = bo ? function(e, t) {
					switch (e) {
						case "compositionend": return To(t);
						case "keypress": return t.which === 32 ? (Co = !0, So) : null;
						case "textInput": return (e = t.data) === So && Co ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (Eo) return e === "compositionend" || !vo && wo(e, t) ? (e = fa(), da = ua = la = null, Eo = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return xo && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = n6(r, "onBeforeInput"), 0 < b.length && (v = new ro("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = _3((i[ar] || null).action), o = r.submitter;
						o && (t = (t = o[ar] || null) ? _3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new va("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (c3 !== 0) {
											var e = new FormData(i, o);
											wh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), wh(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(o, e, r, n, i);
			}
			S3(o, t);
		});
	}
	function t6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function n6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = aa(e, n)) != null && r.unshift(t6(e, i, a)), (i = aa(e, t)) != null && r.push(t6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function r6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function i6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = aa(n, a)) != null && o.unshift(t6(n, l, c)) : i || (l = aa(n, a)) != null && o.push(t6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var a6 = /\r\n?/g, o6 = /\u0000|\uFFFD/g;
	function s6(e) {
		return (typeof e == "string" ? e : "" + e).replace(a6, "\n").replace(o6, "");
	}
	function c6(e, t) {
		return t = s6(t), s6(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || gi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && gi(e, "" + r);
				else return;
				break;
			case "className":
				ni(e, "class", r);
				break;
			case "tabIndex":
				ni(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				ni(e, n, r);
				break;
			case "style":
				yi(e, r, a);
				return;
			case "data": if (t !== "object") {
				ni(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Ci(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Ci(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = wi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(c(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(c(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Ci(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), ti(e, "popover", r);
				break;
			case "xlinkActuate":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				ri(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				ri(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				ri(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				ti(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = xi.get(n) || n, ti(e, n, r);
			else return;
		}
		O = !0;
	}
	function l6(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				yi(e, r, a);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(c(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(c(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") gi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") gi(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = wi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!xr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[ar] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					O = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : ti(e, n, r);
				}
				return;
		}
		O = !0;
	}
	function u6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(c(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var s = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							o = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							s = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(c(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				di(e, a, s, l, u, o, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i]) != null) switch (i) {
					case "value":
						a = s;
						break;
					case "defaultValue":
						o = s;
						break;
					case "multiple": r = s;
					default: $(e, t, i, s, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && pi(e, !!r, n, !0) : pi(e, !!r, t, !1);
				return;
			case "textarea":
				for (o in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o]) != null) switch (o) {
					case "value":
						r = s;
						break;
					case "defaultValue":
						i = s;
						break;
					case "children":
						a = s;
						break;
					case "dangerouslySetInnerHTML":
						if (s != null) throw Error(c(91));
						break;
					default: $(e, t, o, s, n, null);
				}
				hi(e, r, i, a);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < b3.length; r++) Q(b3[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(c(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (bi(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && l6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (s in n) n.hasOwnProperty(s) && (r = n[s]) != null && $(e, t, s, r, n, null);
	}
	var d6 = {};
	function f6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, o = null, s = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (O = !0), a = m;
							break;
						case "name":
							m !== f && (O = !0), i = m;
							break;
						case "checked":
							m !== f && (O = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (O = !0), d = m;
							break;
						case "value":
							m !== f && (O = !0), o = m;
							break;
						case "defaultValue":
							m !== f && (O = !0), s = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(c(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				ui(e, o, s, l, u, d, a, i);
				return;
			case "select":
				for (a in m = o = s = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						a !== l && (O = !0), p = a;
						break;
					case "defaultValue":
						a !== l && (O = !0), s = a;
						break;
					case "multiple": a !== l && (O = !0), o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = s, n = o, r = m, p == null ? !!r != !!n && (t == null ? pi(e, !!n, n ? [] : "", !1) : pi(e, !!n, t, !0)) : pi(e, !!n, p, !1);
				return;
			case "textarea":
				for (s in m = p = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
					case "value":
					case "children": break;
					default: $(e, t, s, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case "value":
						i !== a && (O = !0), p = i;
						break;
					case "defaultValue":
						i !== a && (O = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(c(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				mi(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (O = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(c(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (bi(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && l6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || l6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function p6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var m6 = null, h6 = null;
	function g6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function _6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function v6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function y6(e, t, n, r) {
		return n = g6(n).createElement(e), n[ir] = r, n[ar] = t, u6(n, e, t), vr(n), n;
	}
	function b6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var x6 = null, S6 = typeof setTimeout == "function" ? setTimeout : void 0, C6 = typeof clearTimeout == "function" ? clearTimeout : void 0, w6 = typeof Promise == "function" ? Promise : void 0, T6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : S6, E6 = typeof queueMicrotask == "function" ? queueMicrotask : w6 === void 0 ? S6 : function(e) {
		return w6.resolve(null).then(e).catch(eb);
	};
	function eb(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function tb(e) {
		return e === "head";
	}
	function nb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), n7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") v8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, v8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[dr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && v8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		n7(t);
	}
	function rb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function ib(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ab(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ob(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function sb(e) {
		return ob(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function cb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ob(t, n, e);
	}
	function lb(e) {
		return e.documentElement.clientHeight;
	}
	function ub(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function db(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function fb(e) {
		return {
			name: e,
			group: new db("group", e),
			imagePair: new db("image-pair", e),
			old: new db("old", e),
			new: new db("new", e)
		};
	}
	function pb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function mb(e, t, n, r) {
		return y(e).addEventListener(t, n, r), !1;
	}
	function hb(e, t, n, r) {
		return y(e).removeEventListener(t, n, r), !1;
	}
	function gb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function _b(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function vb(e, t, n, r) {
		if (e.length === 0) return -1;
		r = _b(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && _b(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function yb(e, t) {
		return e.tag !== 6 && (e = y(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function bb(e, t) {
		return t.push(e), !1;
	}
	function xb(e, t) {
		return e.tag === 6 ? !1 : (e = y(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function Sb(e, t) {
		return e.tag === 6 || (e = y(e), t.observe(e)), !1;
	}
	db.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : C({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, db.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, db.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, pb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (vb(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = gb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), m(this._fragmentFiber.child, !1, mb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, pb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = vb(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = gb(i.optionsOrUseCapture), m(this._fragmentFiber.child, !1, hb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, pb.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = y(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, gb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, gb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, pb.prototype.focus = function(e) {
		m(this._fragmentFiber.child, !0, yb, e, void 0, void 0);
	}, pb.prototype.focusLast = function(e) {
		var t = [];
		m(this._fragmentFiber.child, !0, bb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !yb(t[n], e); n--);
	}, pb.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = y(e), (e = g6(e).activeElement) !== null && m(this._fragmentFiber.child, !1, xb, e, void 0, void 0));
	}, pb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), m(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
	}, pb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), m(this._fragmentFiber.child, !1, Cb, e, void 0, void 0);
			for (var n = t = 0; n < wb.length; n++) {
				var r = wb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : wb[t++] = r;
			}
			wb.length = t;
		}
	};
	function Cb(e, t) {
		return e.tag === 6 || (e = y(e), t.unobserve(e)), !1;
	}
	var wb = [], Tb = !1;
	function Eb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = y(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function e8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	pb.prototype.getClientRects = function() {
		var e = [];
		return m(this._fragmentFiber.child, !1, Eb, e, void 0, void 0), e;
	}, pb.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : y(t).getRootNode(e);
	}, pb.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		m(this._fragmentFiber.child, !1, bb, n, void 0, void 0);
		var r = y(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = _(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = y(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = y(n[0]), i = y(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = mr(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = h(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = S(n, a, ne)) === null ? t = !1 : (m(t, !0, x, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = S(r, a, ne)) === null ? t = !1 : (m(t, !0, te, a, r), a = b, ee = b = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, pb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(c(566));
		var t = [];
		m(this._fragmentFiber.child, !1, bb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = _(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = y(r), e8(e, n);
				return;
			}
			if ((r = y(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = y(i), e8(i, n)) : y(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function t8(e, t) {
		return e = y(e), n8(e, t), !1;
	}
	function n8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, gb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < wb.length; i++) {
				var a = wb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (wb[r++] = a);
			}
			wb.length = r, n.observe(e);
		}), n8(e, t));
	}
	function i8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, gb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				wb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), Tb || (Tb = !0, function(e) {
					T6(function() {
						T6(function(t) {
							return e(t);
						});
					});
				}(function() {
					Tb = !1;
					var e = wb;
					wb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function a8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					a8(n), pr(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function o8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[dr]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = f8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function s8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = f8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = f8(e.nextSibling)) === null) return null;
		return e;
	}
	function l8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function u8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function d8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function f8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var p8 = null;
	function m8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return f8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function h8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function g8(e, t, n) {
		switch (t = g6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(c(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(c(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(c(454));
				return e;
			default: throw Error(c(451));
		}
	}
	function _8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, d6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === wi && (e.onclick = null), pr(e);
	}
	function v8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		pr(e);
	}
	var y8 = /* @__PURE__ */ new Map(), b8 = /* @__PURE__ */ new Set();
	function x8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var S8 = T.d;
	T.d = {
		f: function() {
			var e = S8.f(), t = E2();
			return e || t;
		},
		r: function(e) {
			var t = hr(e);
			t !== null && t.tag === 5 && t.type === "form" ? Eh(t) : S8.r(e);
		},
		D: function(e) {
			S8.D(e), w8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			S8.C(e, t), w8("preconnect", e, t);
		},
		L: function(e, t, n) {
			S8.L(e, t, n);
			var r = C8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + li(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + li(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + li(n.imageSizes) + "\"]")) : i += "[href=\"" + li(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = E8(e);
						break;
					case "script": a = rx(e);
				}
				if (!(y8.has(a) || (e = C({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), y8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(ex(a)) || t === "script" && r.querySelector(ix(a))))) {
					var o = r.createElement("link");
					u6(o, "link", e), t === "style" && (o[fr] = !0, o.onload = o.onerror = function() {
						yr(o);
					}), vr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			S8.m(e, t);
			var n = C8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + li(r) + "\"][href=\"" + li(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = rx(e);
				}
				if (!y8.has(a) && (e = C({
					rel: "modulepreload",
					href: e
				}, t), y8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(ix(a))) return;
					}
					r = n.createElement("link"), u6(r, "link", e), vr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			S8.X(e, t);
			var n = C8;
			if (n && e) {
				var r = _r(n).hoistableScripts, i = rx(e), a = r.get(i);
				a || ((a = n.querySelector(ix(i))) || (e = C({
					src: e,
					async: !0
				}, t), (t = y8.get(i)) && cx(e, t), a = n.createElement("script"), vr(a), u6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			S8.S(e, t, n);
			var r = C8;
			if (r && e) {
				var i = _r(r).hoistableStyles, a = E8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(ex(a))) s.loading = 5;
					else {
						e = C({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = y8.get(a)) && sx(e, n);
						var c = o = r.createElement("link");
						vr(c), u6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ox(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			S8.M(e, t);
			var n = C8;
			if (n && e) {
				var r = _r(n).hoistableScripts, i = rx(e), a = r.get(i);
				a || ((a = n.querySelector(ix(i))) || (e = C({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = y8.get(i)) && cx(e, t), a = n.createElement("script"), vr(a), u6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var C8 = typeof document > "u" ? null : document;
	function w8(e, t, n) {
		var r = C8;
		if (r && typeof t == "string" && t) {
			var i = li(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), b8.has(i) || (b8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), u6(t, "link", e), vr(t), r.head.appendChild(t)));
		}
	}
	function T8(e, t, n, r) {
		var i = (i = at.current) ? x8(i) : null;
		if (!i) throw Error(c(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = E8(n.href), t = _r(i).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = E8(n.href);
					var a = _r(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(ex(e))) ? a._p || (o.instance = a, o.state.loading = 5) : ((a = y8.get(e)) || (a = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, y8.set(e, a)), nx(i, e, a, o.state))), t && r === null) throw Error(c(528, ""));
					return o;
				}
				if (t && r !== null) throw Error(c(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = rx(n), t = _r(i).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(c(444, e));
		}
	}
	function E8(e) {
		return "href=\"" + li(e) + "\"";
	}
	function ex(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function tx(e) {
		return C({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function nx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[fr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[fr] = !0, t.onload = t.onerror = yr.bind(null, t), u6(t, "link", n), vr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function rx(e) {
		return "[src=\"" + li(e) + "\"]";
	}
	function ix(e) {
		return "script[async]" + e;
	}
	function ax(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + li(n.href) + "\"]");
				if (r) return t.instance = r, vr(r), r;
				var i = C({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), vr(r), u6(r, "style", i), ox(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = E8(n.href);
				var a = e.querySelector(ex(i));
				if (a) return t.state.loading |= 4, t.instance = a, vr(a), a;
				r = tx(n), (i = y8.get(i)) && sx(r, i), a = (e.ownerDocument || e).createElement("link"), vr(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), u6(a, "link", r), t.state.loading |= 4, ox(a, n.precedence, e), t.instance = a;
			case "script": return a = rx(n.src), (i = e.querySelector(ix(a))) ? (t.instance = i, vr(i), i) : (r = n, (i = y8.get(a)) && (r = C({}, n), cx(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), vr(i), u6(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(c(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ox(r, n.precedence, e));
		return t.instance;
	}
	function ox(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function cx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var lx = null;
	function ux(e, t, n) {
		if (lx === null) {
			var r = /* @__PURE__ */ new Map(), i = lx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = lx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[dr] || a[ir] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function dx(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function fx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function px(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function mx(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function hx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += mx(t), e.suspenseyImages.push(t)), e = bx.bind(e), t.decode().then(e, e));
	}
	function gx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = E8(r.href), a = t.querySelector(ex(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = yx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, vr(a);
					return;
				}
				a = t.ownerDocument || t, r = tx(r), (i = y8.get(i)) && sx(r, i), a = a.createElement("link"), vr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), u6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = yx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var _x = 0;
	function vx(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) Sx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function yx() {
		this.count--, vx(this);
	}
	function bx() {
		this.imgCount--, vx(this);
	}
	var xx = null;
	function Sx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, xx = /* @__PURE__ */ new Map(), t.forEach(Cx, e), xx = null, yx.call(e));
	}
	function Cx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = xx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), xx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = yx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var wx = {
		$$typeof: ue,
		Provider: null,
		Consumer: null,
		_currentValue: Ee,
		_currentValue2: Ee,
		_threadCount: 0
	};
	function Tx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = xn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = xn(0), this.hiddenUpdates = xn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Ex(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = sl : sl;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = _f(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = vf(e, r, t)) !== null && (x2(n, e, t), yf(n, e, t));
	}
	function e5(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function t5(e, t) {
		e5(e, t), (e = e.alternate) && e5(e, t);
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = il(e, 67108864);
			t !== null && x2(t, e, 67108864), t5(e, 67108864);
		}
	}
	function r5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = v2();
			t = En(t);
			var n = il(e, t);
			n !== null && x2(n, e, t), t5(e, t);
		}
	}
	var i5 = !0;
	function a5(e, t, n, r) {
		var i = w.T;
		w.T = null;
		var a = T.p;
		try {
			T.p = 2, s5(e, t, n, r);
		} finally {
			T.p = a, w.T = i;
		}
	}
	function o5(e, t, n, r) {
		var i = w.T;
		w.T = null;
		var a = T.p;
		try {
			T.p = 8, s5(e, t, n, r);
		} finally {
			T.p = a, w.T = i;
		}
	}
	function s5(e, t, n, r) {
		if (i5) {
			var i = c5(r);
			if (i === null) e6(e, t, r, l5, n), b5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return p5 = x5(p5, e, t, n, r, i), !0;
					case "dragenter": return m5 = x5(m5, e, t, n, r, i), !0;
					case "mouseover": return h5 = x5(h5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return g5.set(a, x5(g5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, _5.set(a, x5(_5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (b5(e, r), t & 4 && -1 < y5.indexOf(e)) {
				for (; i !== null;) {
					var a = hr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = hn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ln(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									l3(a), !(W & 6) && (i2 = Ct() + 500, u3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = il(a, 2)) !== null && x2(s, a, 2), E2(), t5(a, 2);
					}
					if ((a = c5(r)) === null && e6(e, t, r, l5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else e6(e, t, r, null, n);
		}
	}
	function c5(e) {
		return e = Ei(e), u5(e);
	}
	var l5 = null;
	function u5(e) {
		if (l5 = null, (e = mr(e)) !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = u(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = d(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return l5 = e, null;
	}
	function d5(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (wt()) {
				case Tt: return 2;
				case Et: return 8;
				case en:
				case tn: return 32;
				case nn: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var f5 = !1, p5 = null, m5 = null, h5 = null, g5 = /* @__PURE__ */ new Map(), _5 = /* @__PURE__ */ new Map(), v5 = [], y5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function b5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				p5 = null;
				break;
			case "dragenter":
			case "dragleave":
				m5 = null;
				break;
			case "mouseover":
			case "mouseout":
				h5 = null;
				break;
			case "pointerover":
			case "pointerout":
				g5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": _5.delete(t.pointerId);
		}
	}
	function x5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = hr(t)) !== null && n5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function S5(e) {
		var t = mr(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = u(n)) !== null) {
						e.blockedOn = t, nr(e.priority, function() {
							r5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = d(n)) !== null) {
						e.blockedOn = t, nr(e.priority, function() {
							r5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function C5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = c5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Ti = r, n.target.dispatchEvent(r), Ti = null;
			} else return (t = hr(n)) !== null && n5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function w5(e, t, n) {
		C5(e) && n.delete(t);
	}
	function T5() {
		f5 = !1, p5 !== null && C5(p5) && (p5 = null), m5 !== null && C5(m5) && (m5 = null), h5 !== null && C5(h5) && (h5 = null), g5.forEach(w5), _5.forEach(w5);
	}
	function E5(e, t) {
		e.blockedOn === t && (e.blockedOn = null, f5 || (f5 = !0, E.unstable_scheduleCallback(E.unstable_NormalPriority, T5)));
	}
	var e7 = null;
	function t7(e) {
		e7 !== e && (e7 = e, E.unstable_scheduleCallback(E.unstable_NormalPriority, function() {
			e7 === e && (e7 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (u5(r || n) === null) continue;
					break;
				}
				var a = hr(n);
				a !== null && (e.splice(t, 3), t -= 3, wh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function n7(e) {
		function t(t) {
			return E5(t, e);
		}
		p5 !== null && E5(p5, e), m5 !== null && E5(m5, e), h5 !== null && E5(h5, e), g5.forEach(t), _5.forEach(t);
		for (var n = 0; n < v5.length; n++) {
			var r = v5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < v5.length && (n = v5[0]).blockedOn === null;) S5(n), n.blockedOn === null && v5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[ar] || null;
			if (typeof a == "function") o || t7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[ar] || null) s = o.formAction;
					else if (u5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), t7(n);
			}
		}
	}
	function r7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function i7(e) {
		this._internalRoot = e;
	}
	function a7(e) {
		this._internalRoot = e;
	}
	a7.prototype.render = i7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(c(409));
		Ex(t.current, v2(), e, t, null, null);
	}, a7.prototype.unmount = i7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Ex(e.current, 2, null, e, null, null), E2(), t[or] = null;
		}
	}, a7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = tr();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < v5.length && t !== 0 && t < v5[n].priority; n++);
			v5.splice(n, 0, e), n === 0 && S5(e);
		}
	};
	var o7 = n.version;
	if (o7 !== "19.3.1") throw Error(c(527, o7, "19.3.1"));
	T.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = l(e)) === null) throw Error(c(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var a = i.alternate;
				if (a === null) {
					if ((r = i.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === a.child) {
					for (a = i.child; a;) {
						if (a === n) return f(i), e;
						if (a === r) return f(i), t;
						a = a.sibling;
					}
					throw Error(c(188));
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var o = !1, s = i.child; s;) {
						if (s === n) {
							o = !0, n = i, r = a;
							break;
						}
						if (s === r) {
							o = !0, r = i, n = a;
							break;
						}
						s = s.sibling;
					}
					if (!o) {
						for (s = a.child; s;) {
							if (s === n) {
								o = !0, n = a, r = i;
								break;
							}
							if (s === r) {
								o = !0, r = a, n = i;
								break;
							}
							s = s.sibling;
						}
						if (!o) throw Error(c(189));
					}
				}
				if (n.alternate !== r) throw Error(c(190));
			}
			if (n.tag !== 3) throw Error(c(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode;
	};
	var s7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: w,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var c7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!c7.isDisabled && c7.supportsFiber) try {
			on = c7.inject(s7), sn = c7;
		} catch {}
	}
	t.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(c(299));
		var n = !1, r = "", i = bg, a = xg, o = Sg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Tx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ll(3, null, null, t), e.current = a, a.stateNode = e, t = sd(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, hf(a), e;
		}(e, 1, !1, null, null, n, r, null, i, a, o, r7), e[or] = t.current, T3(e), new i7(t);
	};
})), 
// node_modules/react-dom/client.js
l = /* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = c();
})), 
// src/polarCore.js
u = r(), d = l(), f = (e) => e * Math.PI / 180;
function p(e, t) {
	return t > 0 ? Math.round(e / t) * t : Math.round(e * 10) / 10;
}
function m(e, t) {
	return e.snapR > 0 ? e.snapR : t.stepR;
}
function h(e, t) {
	return e.snapTheta > 0 ? e.snapTheta : t.stepTheta;
}
function g(e) {
	return e.view === "full" ? {
		x: 340,
		y: 280,
		u: 215 / e.rMax,
		w: 680,
		h: 560,
		full: !0,
		angleEnd: 360
	} : {
		x: 50,
		y: 500,
		u: 440 / e.rMax,
		w: 560,
		h: 540,
		full: !1,
		angleEnd: 90
	};
}
function _(e, t, n) {
	let r = f(n);
	return [e.x + t * e.u * Math.cos(r), e.y - t * e.u * Math.sin(r)];
}
function v(e, t, n, r) {
	let i = t.view === "full";
	if (!Number.isFinite(n) || !Number.isFinite(r)) return null;
	let a = { ...e };
	a.r = Math.min(t.rMax, Math.max(0, p(n, m(e, t))));
	let o = p(r, h(e, t));
	return a.theta = i ? (o % 360 + 360) % 360 : Math.min(90, Math.max(0, o)), a;
}
function y(e, t) {
	let n = e.readout ? t.map((e) => `r = ${e.r}, θ = ${e.theta}°`).join("  |  ") : "";
	if (e.measure && t.length > 1) {
		let e = `distance ${function(e, t) {
			return Math.sqrt(Math.max(0, e.r * e.r + t.r * t.r - 2 * e.r * t.r * Math.cos(f(e.theta - t.theta)))).toFixed(2);
		}(t[0], t[1])}`;
		n = n ? `${n}  |  ${e}` : e;
	}
	return n;
}
function b(e) {
	return e.map((e) => ({
		drag: e.drag ?? "free",
		snapR: e.snapR ?? 0,
		snapTheta: e.snapTheta ?? 0,
		r: Number(e.r) || 0,
		theta: Number(e.theta) || 0,
		target: e.target ? {
			r: Number(e.target.r),
			theta: Number(e.target.theta)
		} : null,
		color: e.color,
		label: e.label,
		labelPos: e.labelPos
	}));
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var ee = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.jsx = n, e.jsxs = n;
})), 
// src/PolarControls.jsx
x = (/* @__PURE__ */ t(((e, t) => {
	t.exports = ee();
})))();
function te({ cfg: e, points: t, disabled: n, onFieldChange: r }) {
	let i = ["fields", "sliders"].filter((t) => e.controls.includes(t));
	if (!i.length) return null;
	let a = e.view === "full" ? 359 : 90;
	return /* @__PURE__ */ x.jsx("div", {
		className: "srv-widget__controls",
		children: t.map((t, o) => i.map((i) => /* @__PURE__ */ x.jsx("div", {
			className: "srv-widget__control-row",
			children: [[
				"r",
				"r",
				e.rMax,
				m(t, e)
			], [
				"theta",
				"θ",
				a,
				h(t, e)
			]].map(([e, a, s, c]) => {
				let l = n || t.drag === "none" || t.drag === "radial" && e === "theta" || t.drag === "angular" && e === "r", u = e === "r" ? t.r : t.theta;
				return i === "fields" ? /* @__PURE__ */ x.jsxs("label", {
					className: "srv-widget__field",
					children: [/* @__PURE__ */ x.jsx("span", {
						className: "srv-widget__field-name",
						children: a
					}), /* @__PURE__ */ x.jsx("input", {
						type: "number",
						className: "srv-widget__number",
						min: 0,
						max: s,
						step: c,
						value: u,
						disabled: l,
						onChange: (n) => {
							if (n.target.value === "") return;
							let i = Number(n.target.value);
							e === "r" ? r(o, i, t.theta) : r(o, t.r, i);
						}
					})]
				}, e) : /* @__PURE__ */ x.jsxs("label", {
					className: "srv-widget__slider-field",
					children: [/* @__PURE__ */ x.jsxs("span", {
						className: "srv-widget__field-name",
						children: [
							a,
							" ",
							u
						]
					}), /* @__PURE__ */ x.jsx("input", {
						type: "range",
						className: "srv-widget__range",
						min: 0,
						max: s,
						step: c,
						value: u,
						disabled: l,
						onInput: (n) => {
							let i = Number(n.target.value);
							e === "r" ? r(o, i, t.theta) : r(o, t.r, i);
						}
					})]
				}, e);
			})
		}, `${i}-${o}`)))
	});
}
// src/PolarPlane.jsx
function ne({ x1: e, y1: t, x2: n, y2: r, stroke: i, width: a = 1 }) {
	return /* @__PURE__ */ x.jsx("line", {
		x1: e,
		y1: t,
		x2: n,
		y2: r,
		stroke: i,
		strokeWidth: a
	});
}
function S({ x: e, y: t, text: n, anchor: r = "middle" }) {
	return /* @__PURE__ */ x.jsx("text", {
		x: e,
		y: t,
		textAnchor: r,
		dominantBaseline: "middle",
		className: "srv-widget__svg-label",
		children: n
	});
}
function C({ cfg: e, points: t, activeIndex: n, setActiveIndex: r, feedbackState: i, inputsLocked: a, onMove: o }) {
	let s = u.useRef(null), c = g(e), l = c.full, d = c.angleEnd, f = _(c, 0, 0), p = e.controls.includes("drag") && !a, v = u.useCallback((e) => {
		if (!p || !s.current) return;
		let n = s.current, i = n.getScreenCTM();
		if (!i) return;
		let a = new DOMPoint(e.clientX, e.clientY).matrixTransform(i.inverse()), l = t.map((e, t) => {
			if (e.drag === "none") return null;
			let [n, r] = _(c, e.r, e.theta);
			return {
				i: t,
				d: Math.hypot(n - a.x, r - a.y)
			};
		}).filter(Boolean).sort((e, t) => e.d - t.d)[0];
		!l || l.d > 28 || (r(l.i), n.setPointerCapture(e.pointerId), o(l.i, e.clientX, e.clientY, n));
	}, [
		c,
		p,
		o,
		t,
		r
	]), y = u.useCallback((e) => {
		n !== null && s.current && o(n, e.clientX, e.clientY, s.current);
	}, [n, o]), b = u.useCallback(() => {
		r(null);
	}, [r]), ee = u.useCallback((n, r) => {
		let i = {
			ArrowUp: [1, 0],
			ArrowDown: [-1, 0],
			ArrowLeft: [0, 1],
			ArrowRight: [0, -1]
		}[r.key];
		if (!i) return;
		r.preventDefault();
		let a = t[n];
		o(n, null, null, null, {
			r: a.drag === "angular" ? a.r : a.r + i[0] * m(a, e),
			theta: a.drag === "radial" ? a.theta : a.theta + i[1] * h(a, e)
		});
	}, [
		e,
		o,
		t
	]), te = [];
	for (let t = 1; t <= e.rMax; t++) if (l) te.push(/* @__PURE__ */ x.jsx("circle", {
		cx: c.x,
		cy: c.y,
		r: t * c.u,
		fill: "none",
		className: "srv-widget__grid"
	}, `c-${t}`));
	else {
		let [e, n] = _(c, t, 0), [r, i] = _(c, t, 90), a = `M ${e} ${n} A ${t * c.u} ${t * c.u} 0 0 0 ${r} ${i}`;
		te.push(/* @__PURE__ */ x.jsx("path", {
			d: a,
			fill: "none",
			className: "srv-widget__grid"
		}, `a-${t}`));
	}
	let C = [], re = Math.max(5, e.angleStep);
	for (let t = 0; t <= d; t += re) {
		let [n, r] = _(c, e.rMax + .2, t);
		C.push(/* @__PURE__ */ x.jsx(ne, {
			x1: f[0],
			y1: f[1],
			x2: n,
			y2: r,
			stroke: "var(--srv-grid)"
		}, `al-${t}`));
	}
	let ie = (l ? [
		0,
		90,
		180,
		270
	] : [0, 90]).map((t) => {
		let [n, r] = _(c, e.rMax + .2, t), [i, a] = _(c, e.rMax + .65, t);
		return /* @__PURE__ */ x.jsxs("g", { children: [/* @__PURE__ */ x.jsx(ne, {
			x1: f[0],
			y1: f[1],
			x2: n,
			y2: r,
			stroke: "var(--srv-fg)",
			width: 2
		}), /* @__PURE__ */ x.jsx(S, {
			x: i,
			y: a,
			text: `${t}°`
		})] }, `ma-${t}`);
	}), ae = l ? null : [30, 60].map((t) => {
		let [n, r] = _(c, e.rMax + .45, t);
		return /* @__PURE__ */ x.jsx(S, {
			x: n,
			y: r,
			text: `${t}°`
		}, `mi-${t}`);
	}), oe = [];
	for (let t = 1; t <= e.rMax; t++) {
		let [e, n] = _(c, t, 0);
		oe.push(/* @__PURE__ */ x.jsxs("g", { children: [/* @__PURE__ */ x.jsx(ne, {
			x1: e,
			y1: n - 7,
			x2: e,
			y2: n + 7,
			stroke: "var(--srv-fg)",
			width: 2
		}), /* @__PURE__ */ x.jsx(S, {
			x: e,
			y: n + 22,
			text: String(t)
		})] }, `rl-${t}`));
	}
	let se = null;
	if (e.measure && t.length > 1) {
		let e = _(c, t[0].r, t[0].theta), n = _(c, t[1].r, t[1].theta);
		se = /* @__PURE__ */ x.jsx(ne, {
			x1: e[0],
			y1: e[1],
			x2: n[0],
			y2: n[1],
			stroke: "var(--srv-fg)",
			width: 2
		});
	}
	let ce = t.map((e, t) => {
		let { fill: n, line: r } = function(e, t) {
			return t === "ok" ? {
				fill: "#7ee08a",
				line: "#45b8a8"
			} : t === "no" ? {
				fill: "#f0c44c",
				line: "#45b8a8"
			} : e.drag === "none" ? {
				fill: e.color || "#45b8a8",
				line: e.color || "#45b8a8"
			} : {
				fill: "#ffffff",
				line: "#45b8a8"
			};
		}(e, i), [a, o] = _(c, e.r, e.theta), s = e.drag !== "none" && p, l = null;
		if (e.label) {
			let t = e.labelPos === "right", n = t ? a + 20 : a, r = t ? o : o - 28, i = e.label === !0 ? `r = ${e.r}, θ = ${e.theta}°` : String(e.label);
			l = /* @__PURE__ */ x.jsx("text", {
				x: n,
				y: r,
				textAnchor: t ? "start" : "middle",
				dominantBaseline: "middle",
				className: "srv-widget__point-label",
				children: i
			});
		}
		return /* @__PURE__ */ x.jsxs("g", { children: [
			/* @__PURE__ */ x.jsx(ne, {
				x1: f[0],
				y1: f[1],
				x2: a,
				y2: o,
				stroke: r,
				width: 2
			}),
			/* @__PURE__ */ x.jsx("circle", {
				cx: a,
				cy: o,
				r: 6,
				fill: n,
				stroke: "none",
				tabIndex: s ? 0 : void 0,
				"data-point-index": t,
				className: ["srv-widget__point", s ? "srv-widget__point--interactive" : ""].filter(Boolean).join(" "),
				"aria-label": `Point ${t + 1}, r ${e.r}, angle ${e.theta} degrees`,
				onKeyDown: (e) => s && ee(t, e)
			}),
			l
		] }, `pt-${t}`);
	});
	return /* @__PURE__ */ x.jsx("div", {
		className: "srv-widget__plane-wrap",
		children: /* @__PURE__ */ x.jsxs("svg", {
			ref: s,
			className: "srv-widget__plane",
			viewBox: `0 0 ${c.w} ${c.h}`,
			"aria-hidden": !1,
			onPointerDown: v,
			onPointerMove: y,
			onPointerUp: b,
			onPointerCancel: b,
			children: [
				te,
				C,
				ie,
				ae,
				oe,
				se,
				ce
			]
		})
	});
}
// src/playSelectionClick.js
var re = "toggle_001.ogg", ie = /* @__PURE__ */ new Map();
// src/widget.jsx
function ae({ config: e, onEvent: t, hasNextStep: n = !1 }) {
	let r = u.useMemo(() => (
	// src/normalizeConfig.js
	function(e) {
		let t = Array.isArray(e?.controls) ? [...e.controls] : ["drag"], n = Array.isArray(e?.points) ? e.points : [];
		if (n.length === 0) return { error: "Config must include at least one point." };
		let r = Math.min(20, Math.max(1, Math.round(Number(e?.rMax) || 6))), i = (e, t) => {
			let n = Number(e);
			return Number.isFinite(n) && n > 0 ? n : t;
		}, a = i(e?.step, 1), o = i(e?.step_r ?? e?.pointer_step_r, a), s = i(e?.step_theta ?? e?.pointer_step_theta, a);
		return {
			error: null,
			prompt: String(e?.prompt ?? "").trim(),
			view: e?.view === "full" ? "full" : "quadrant",
			rMax: r,
			angleStep: Number(e?.angleStep) || 15,
			step: a,
			stepR: o,
			stepTheta: s,
			controls: t,
			readout: e?.readout !== !1,
			measure: !!e?.measure,
			continueLabel: String(e?.continue_label ?? e?.button ?? "").trim() || "Continue",
			points: n
		};
	})(e), [e]), i = u.useMemo(() => r.error ? [] : b(r.points), [r]), [a, o] = u.useState(i), [s, c] = u.useState(null), [l, d] = u.useState(!1), [p, m] = u.useState(!1), [h, _] = u.useState(""), [ee, ne] = u.useState(""), [S, ae] = u.useState("");
	u.useEffect(() => {
		if (r.error) return;
		let e = b(r.points);
		o(e), c(null), d(!1), m(!1), _(""), ae(""), ne(y(r, e));
	}, [e, r]);
	let oe = a.some((e) => e.target), se = !oe, ce = l && p, le = u.useCallback((e) => {
		r.error || (ne(y(r, e)), h || ae(""));
	}, [r, h]), ue = u.useCallback((e, t, n) => {
		r.error || (o((i) => {
			let a = [...i], o = a[e], s = v(a[e], r, t, n);
			return !s || o.r === s.r && o.theta === s.theta ? i : (function() {
				let e = `${function() {
					let e = document.querySelector("script[src*=\"/widgets/\"]");
					if (e?.src) try {
						return `${new URL(e.src, window.location.href).origin}/sounds`;
					} catch {}
					return "http://127.0.0.1:5050/sounds";
				}()}/${re}`, t = ie.get(e);
				t || (t = new Audio(e), ie.set(e, t)), t.currentTime = 0, t.play().catch(() => {});
			}(), a[e] = s, l && !p ? (d(!1), m(!1), _("")) : h || le(a), a);
		}), h && p) || (_(""), ae(""));
	}, [
		r,
		l,
		h,
		p,
		le
	]), de = u.useCallback((e, t, n, i, o) => {
		if (o) {
			ue(e, o.r, o.theta);
			return;
		}
		if (!i) return;
		let s = a[e], c = function(e, t, n, r, i, a) {
			let o = a.getScreenCTM();
			if (!o) return null;
			let s = new DOMPoint(r, i).matrixTransform(o.inverse()), c = s.x - e.x, l = e.y - s.y, u = Math.hypot(c, l) / e.u, d = Math.atan2(l, c) * 180 / Math.PI;
			return n.drag === "radial" && (u = Math.max(0, (c * Math.cos(f(n.theta)) + l * Math.sin(f(n.theta))) / e.u), d = n.theta), n.drag === "angular" && (u = n.r), t.view === "full" && d < 0 && (d += 360), v(n, t, u, d);
		}(g(r), r, s, t, n, i);
		c && ue(e, c.r, c.theta);
	}, [
		ue,
		r,
		a
	]);
	function fe() {
		o(b(r.points)), d(!1), m(!1), _(""), c(null), ae(""), le(b(r.points));
	}
	function pe() {
		let n = e?.continue_speak?.trim();
		n && t?.("speak", { text: n }), t?.("next_step", { text: "" });
	}
	if (r.error) return /* @__PURE__ */ x.jsx("div", {
		className: "srv-widget",
		children: /* @__PURE__ */ x.jsx("p", {
			className: "srv-widget__error",
			children: r.error
		})
	});
	let me = l && !p, he = e?.last_step === !0 || !n, ge = l && p && n && !he, _e = l && p && he, ve = oe && !l && !me, ye = r.controls.length > 0 && !se && !l, be = se && (n || r.continueLabel);
	return /* @__PURE__ */ x.jsxs("div", {
		className: "srv-widget",
		children: [/* @__PURE__ */ x.jsxs("div", {
			className: "srv-widget__main",
			children: [
				r.prompt ? /* @__PURE__ */ x.jsx("p", {
					className: "srv-widget__prompt",
					children: r.prompt
				}) : null,
				/* @__PURE__ */ x.jsx(C, {
					cfg: r,
					points: a,
					activeIndex: s,
					setActiveIndex: c,
					feedbackState: h,
					inputsLocked: ce,
					onMove: de
				}),
				/* @__PURE__ */ x.jsx(te, {
					cfg: r,
					points: a,
					disabled: ce,
					onFieldChange: (e, t, n) => ue(e, t, n)
				}),
				/* @__PURE__ */ x.jsx("p", {
					className: `srv-widget__msg ${S}`,
					"aria-live": "polite",
					children: ee || (r.readout ? "\xA0" : "")
				})
			]
		}), /* @__PURE__ */ x.jsxs("footer", {
			className: ["srv-widget__footer", ye && ve ? "srv-widget__footer--split" : ""].filter(Boolean).join(" "),
			children: [(ye || se && r.controls.length > 0) && /* @__PURE__ */ x.jsx("button", {
				type: "button",
				className: "srv-widget__help",
				onClick: fe,
				disabled: ce && se,
				children: "Start over"
			}), /* @__PURE__ */ x.jsxs("div", {
				className: "srv-widget__primary-slot",
				children: [
					ve && /* @__PURE__ */ x.jsx("button", {
						type: "button",
						className: "srv-widget__check srv-widget__primary-action",
						onClick: function() {
							let n = a.every((e) => {
								if (!e.target) return !0;
								let t = e.target, n = Math.abs(((e.theta - t.theta) % 360 + 540) % 360 - 180);
								return Math.abs(e.r - t.r) < .05 && (t.r === 0 || n < .5);
							}), r = n ? e?.correct_answer_speak?.trim() || "Correct!" : e?.wrong_answer_speak?.trim() || "Not yet. Check the angle (counterclockwise from 0°), then the distance.";
							if (d(!0), m(n), _(n ? "ok" : "no"), ne(r), ae(n ? "srv-widget__msg--ok" : "srv-widget__msg--no"), t?.("speak", { text: r }), n) {
								t?.("correct_answer", { text: r });
								let n = Number(e?.increase_xp_on_correct_answer);
								Number.isFinite(n) && n > 0 && t?.("increase_xp", { amount: n });
							} else t?.("wrong_answer", { text: r });
						},
						children: "Check"
					}),
					me && /* @__PURE__ */ x.jsx("button", {
						type: "button",
						className: "srv-widget__try-again srv-widget__primary-action",
						onClick: function() {
							fe();
						},
						children: "Try again"
					}),
					(ge || _e) && /* @__PURE__ */ x.jsx("button", {
						type: "button",
						className: "srv-widget__try-again srv-widget__primary-action",
						onClick: pe,
						children: r.continueLabel
					}),
					be && !ge && /* @__PURE__ */ x.jsx("button", {
						type: "button",
						className: "srv-widget__try-again srv-widget__primary-action",
						disabled: !n,
						onClick: pe,
						children: r.continueLabel
					})
				]
			})]
		})]
	});
}
function oe(e, t) {
	let n = d.createRoot(e);
	return n.render(/* @__PURE__ */ x.jsx(ae, { ...t })), () => n.unmount();
}
export { ae as default, oe as mount };
