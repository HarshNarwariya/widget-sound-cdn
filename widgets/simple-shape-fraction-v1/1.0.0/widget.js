var l = { env: { NODE_ENV: "production" } }, 
// \0rolldown/runtime.js
e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), 
// node_modules/react/cjs/react.production.js
nr = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), m = Symbol.for("react.view_transition"), h = Symbol.iterator, g = {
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
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var k = /\/+/g;
	function ee(e, t) {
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
	function A(e, r, i, a, o) {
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
				case t:
				case n:
					c = !0;
					break;
				case f: return c = e._init, A(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ee(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(k, "$&/") + "/"), A(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = function(e, t) {
			return D(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(k, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ee(a, u), c += A(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = h && e[h] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ee(a, u++), c += A(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return A(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function j(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return A(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function te(e) {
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
	var ne = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof l == "object" && typeof l.emit == "function") {
			l.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function re(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, ne);
		} catch (e) {
			ne(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function M(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else re(M.bind(null, e));
	}
	var ie = {
		map: j,
		forEach: function(e, t, n) {
			j(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return j(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return j(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = p, e.Children = ie, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = u, e.ViewTransition = m, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = M, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: f,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: te
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: d,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = re, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), 
// node_modules/react/index.js
dr = /* @__PURE__ */ e(((e, t) => {
	t.exports = nr();
})), 
// node_modules/scheduler/cjs/scheduler.production.js
i = /* @__PURE__ */ e(((e) => {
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
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && A(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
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
								u !== null && A(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), ee = k.port2;
		k.port1.onmessage = D, O = function() {
			ee.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function A(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, A(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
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
a = /* @__PURE__ */ e(((e, t) => {
	t.exports = i();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
o = /* @__PURE__ */ e(((e) => {
	var t = dr();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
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
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/index.js
s = /* @__PURE__ */ e(((e, t) => {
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
c = /* @__PURE__ */ e(((e) => {
	var t = a(), n = dr(), r = s();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function c(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function u(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function f(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = f(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function p(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function m(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function h(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function g(e) {
		var t = [null, null], n = m(e);
		return n === null || _(t, e, n.child, { foundSelf: !1 }), t;
	}
	function _(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && _(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function v(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var y = null, b = null;
	function x(e, t, n) {
		return e === n || e === t && (y = e, !0);
	}
	function S(e, t, n) {
		return e === n ? (b = e, !1) : e === t && (b !== null && (y = e), !0);
	}
	function C(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function w(e, t, n) {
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
	var T = Object.assign, E = Symbol.for("react.element"), D = Symbol.for("react.transitional.element"), O = Symbol.for("react.portal"), k = Symbol.for("react.fragment"), ee = Symbol.for("react.strict_mode"), A = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), te = Symbol.for("react.context"), ne = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), M = Symbol.for("react.suspense_list"), ie = Symbol.for("react.memo"), N = Symbol.for("react.lazy"), ae = Symbol.for("react.activity"), oe = Symbol.for("react.legacy_hidden"), se = Symbol.for("react.memo_cache_sentinel"), ce = Symbol.for("react.view_transition"), le = Symbol.for("react.recoverable"), ue = Symbol.iterator;
	function de(e) {
		return typeof e != "object" || !e ? null : typeof (e = ue && e[ue] || e["@@iterator"]) == "function" ? e : null;
	}
	var fe = Symbol.for("react.client.reference");
	function pe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === fe ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case k: return "Fragment";
			case A: return "Profiler";
			case ee: return "StrictMode";
			case re: return "Suspense";
			case M: return "SuspenseList";
			case ae: return "Activity";
			case ce: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case O: return "Portal";
			case te: return e.displayName || "Context";
			case j: return (e._context.displayName || "Context") + ".Consumer";
			case ne:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case ie: return (t = e.displayName || null) === null ? pe(e.type) || "Memo" : t;
			case N:
				t = e._payload, e = e._init;
				try {
					return pe(e(t));
				} catch {}
		}
		return null;
	}
	var me = Array.isArray, P = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ge = [], _e = -1;
	function ve(e) {
		return { current: e };
	}
	function ye(e) {
		0 > _e || (e.current = ge[_e], ge[_e] = null, _e--);
	}
	function be(e, t) {
		_e++, ge[_e] = e.current, e.current = t;
	}
	var xe = ve(null), Se = ve(null), Ce = ve(null), we = ve(null);
	function Te(e, t) {
		switch (be(Ce, t), be(Se, e), be(xe, null), t.nodeType) {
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
		ye(xe), be(xe, e);
	}
	function Ee() {
		ye(xe), ye(Se), ye(Ce);
	}
	function et(e) {
		var t = e.memoizedState;
		t !== null && (wx._currentValue = t.memoizedState, be(we, e)), t = xe.current;
		var n = v6(t, e.type);
		t !== n && (be(Se, e), be(xe, n));
	}
	function tt(e) {
		Se.current === e && (ye(xe), ye(Se)), we.current === e && (ye(we), wx._currentValue = he);
	}
	var nt, rt;
	function it(e) {
		if (nt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			nt = t && t[1] || "", rt = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + nt + e + rt;
	}
	var at = !1;
	function ot(e, t) {
		if (!e || at) return "";
		at = !0;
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
			at = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? it(n) : "";
	}
	function st(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return it(e.type);
			case 16: return it("Lazy");
			case 13: return e.child !== t && t !== null ? it("Suspense Fallback") : it("Suspense");
			case 19: return it("SuspenseList");
			case 0:
			case 15: return ot(e.type, !1);
			case 11: return ot(e.type.render, !1);
			case 1: return ot(e.type, !0);
			case 31: return it("Activity");
			case 30: return it("ViewTransition");
			default: return "";
		}
	}
	function ct(e) {
		try {
			var t = "", n = null;
			do
				t += st(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var lt = Object.prototype.hasOwnProperty, ut = t.unstable_scheduleCallback, dt = t.unstable_cancelCallback, ft = t.unstable_shouldYield, pt = t.unstable_requestPaint, mt = t.unstable_now, ht = t.unstable_getCurrentPriorityLevel, gt = t.unstable_ImmediatePriority, _t = t.unstable_UserBlockingPriority, vt = t.unstable_NormalPriority, yt = t.unstable_LowPriority, bt = t.unstable_IdlePriority, xt = t.log, St = t.unstable_setDisableYieldValue, Ct = null, wt = null;
	function Tt(e) {
		if (typeof xt == "function" && St(e), wt && typeof wt.setStrictMode == "function") try {
			wt.setStrictMode(Ct, e);
		} catch {}
	}
	var Et = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (en(e) / tn | 0) | 0;
	}, en = Math.log, tn = Math.LN2, nn = 256, rn = 262144, an = 4194304;
	function on(e) {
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
	function sn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = on(n)) : i = on(o) : i = on(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = on(n)) : i = on(o) : i = on(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function cn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function ln(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Et(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function un(e, t) {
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
	function dn() {
		var e = an;
		return !((an <<= 1) & 62914560) && (an = 4194304), e;
	}
	function fn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function pn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function mn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Et(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function hn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Et(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function gn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : _n(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function _n(e) {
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
	function vn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function yn() {
		var e = F.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : d5(e.type) : e;
	}
	function bn(e, t) {
		var n = F.p;
		try {
			return F.p = e, t();
		} finally {
			F.p = n;
		}
	}
	var xn = Math.random().toString(36).slice(2), Sn = "__reactFiber$" + xn, Cn = "__reactProps$" + xn, wn = "__reactContainer$" + xn, Tn = "__reactEvents$" + xn, En = "__reactListeners$" + xn, er = "__reactHandles$" + xn, tr = "__reactResources$" + xn, nr = "__reactMarker$" + xn, rr = "__reactLoad$" + xn;
	function ir(e) {
		delete e[Sn], delete e[Cn], delete e[En], delete e[er];
	}
	function ar(e) {
		var t;
		if (t = e[Sn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[wn] || n[Sn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = h8(e); e !== null;) {
					if (n = e[Sn]) return n;
					e = h8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function or(e) {
		if (e = e[Sn] || e[wn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function sr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function cr(e) {
		var t = e[tr];
		return t ||= e[tr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function lr(e) {
		e[nr] = !0;
	}
	function ur(e) {
		e[rr] = void 0;
	}
	var fr = /* @__PURE__ */ new Set(), pr = {};
	function mr(e, t) {
		hr(e, t), hr(e + "Capture", t);
	}
	function hr(e, t) {
		for (pr[e] = t, e = 0; e < t.length; e++) fr.add(t[e]);
	}
	var gr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), _r = {}, vr = {}, I = !1;
	function yr() {
		var e = I;
		return I = !1, e;
	}
	function br(e, t, n) {
		if (lt.call(vr, t) || !lt.call(_r, t) && (gr.test(t) ? vr[t] = !0 : (_r[t] = !0, 0))) {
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
	function xr(e, t, n) {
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
	function Sr(e, t, n, r) {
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
	function Cr(e) {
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
	function wr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Tr(e) {
		if (!e._valueTracker) {
			var t = wr(e) ? "checked" : "value";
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
	function Er(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = wr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var L = /[\n"\\]/g;
	function ei(e) {
		return e.replace(L, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function ti(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Cr(t)) : e.value !== "" + Cr(t) && (e.value = "" + Cr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ri(e, Cr(n)) : o === "number" && e.value == t ? ri(e, Cr(e.value)) : ri(e, Cr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Cr(s) : e.removeAttribute("name");
	}
	function ni(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Tr(e);
				return;
			}
			n = n == null ? "" : "" + Cr(n), t = t == null ? n : "" + Cr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Tr(e);
	}
	function ri(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ii(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Cr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function ai(e, t, n) {
		t != null && ((t = "" + Cr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Cr(n);
	}
	function oi(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (me(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = Cr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), Tr(e);
	}
	function si(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var ci = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function li(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || ci.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function ui(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", I = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (li(e, a, r), I = !0);
		} else for (var o in t) t.hasOwnProperty(o) && li(e, o, t[o]);
	}
	function R(e) {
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
	var di = /* @__PURE__ */ new Map([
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
	]), fi = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function pi(e) {
		return fi.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function mi() {}
	var hi = null;
	function gi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var _i = null, vi = null;
	function yi(e) {
		var t = or(e);
		if (t && (e = t.stateNode)) {
			var n = e[Cn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (ti(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + ei("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Cn] || null;
								if (!a) throw Error(i(90));
								ti(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && Er(r);
					}
					break;
				case "textarea":
					ai(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ii(e, !!n.multiple, t, !1);
			}
		}
	}
	var bi = !1;
	function xi(e, t, n) {
		if (bi) return e(t, n);
		bi = !0;
		try {
			return e(t);
		} finally {
			if (bi = !1, (_i !== null || vi !== null) && (E2(), _i && (t = _i, e = vi, vi = _i = null, yi(t), e))) for (t = 0; t < e.length; t++) yi(e[t]);
		}
	}
	function Si(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Cn] || null;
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
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Ci = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, wi = !1;
	if (Ci) try {
		var Ti = {};
		Object.defineProperty(Ti, "passive", { get: function() {
			wi = !0;
		} }), window.addEventListener("test", Ti, Ti), window.removeEventListener("test", Ti, Ti);
	} catch {
		wi = !1;
	}
	var Ei = null, ea = null, ta = null;
	function na() {
		if (ta) return ta;
		var e, t = ea, n = t.length, r, i = "value" in Ei ? Ei.value : Ei.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ta = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ra(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ia() {
		return !0;
	}
	function aa() {
		return !1;
	}
	function oa(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ia : aa, this.isPropagationStopped = aa, this;
		}
		return T(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ia);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ia);
			},
			persist: function() {},
			isPersistent: ia
		}), t;
	}
	var sa = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ca = oa(sa), la = T({}, sa, {
		view: 0,
		detail: 0
	}), ua = oa(la), da, fa, pa, ma = T({}, la, {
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
		getModifierState: Ta,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== pa && (pa && e.type === "mousemove" ? (da = e.screenX - pa.screenX, fa = e.screenY - pa.screenY) : fa = da = 0, pa = e), da);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : fa;
		}
	}), ha = oa(ma), ga = oa(T({}, ma, { dataTransfer: 0 })), _a = oa(T({}, la, { relatedTarget: 0 })), va = oa(T({}, sa, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ya = oa(T({}, sa, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), ba = oa(T({}, sa, { data: 0 })), xa = {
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
	}, Sa = {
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
	}, Ca = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function wa(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Ca[e]) ? !!t[e] : !1;
	}
	function Ta() {
		return wa;
	}
	var Ea = oa(T({}, la, {
		key: function(e) {
			if (e.key) {
				var t = xa[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ra(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? Sa[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Ta,
		charCode: function(e) {
			return e.type === "keypress" ? ra(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ra(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), eo = oa(T({}, ma, {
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
	})), to = oa(T({}, sa, { submitter: 0 })), no = oa(T({}, la, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Ta
	})), ro = oa(T({}, sa, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), io = oa(T({}, ma, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), ao = oa(T({}, sa, {
		newState: 0,
		oldState: 0,
		source: 0
	})), oo = [
		9,
		13,
		27,
		32
	], so = Ci && "CompositionEvent" in window, co = null;
	Ci && "documentMode" in document && (co = document.documentMode);
	var lo = Ci && "TextEvent" in window && !co, uo = Ci && (!so || co && 8 < co && 11 >= co), fo = " ", po = !1;
	function mo(e, t) {
		switch (e) {
			case "keyup": return oo.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function ho(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var go = !1, _o = {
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
	function vo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!_o[e.type] : t === "textarea";
	}
	function yo(e, t, n, r) {
		_i ? vi ? vi.push(r) : vi = [r] : _i = r, t = n6(t, "onChange"), 0 < t.length && (n = new ca("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var bo = null, xo = null;
	function So(e) {
		S3(e, 0);
	}
	function Co(e) {
		if (Er(sr(e))) return e;
	}
	function wo(e, t) {
		if (e === "change") return t;
	}
	var To = !1;
	if (Ci) {
		var Eo;
		if (Ci) {
			var es = "oninput" in document;
			if (!es) {
				var ts = document.createElement("div");
				ts.setAttribute("oninput", "return;"), es = typeof ts.oninput == "function";
			}
			Eo = es;
		} else Eo = !1;
		To = Eo && (!document.documentMode || 9 < document.documentMode);
	}
	function ns() {
		bo && (bo.detachEvent("onpropertychange", rs), xo = bo = null);
	}
	function rs(e) {
		if (e.propertyName === "value" && Co(xo)) {
			var t = [];
			yo(t, xo, e, gi(e)), xi(So, t);
		}
	}
	function is(e, t, n) {
		e === "focusin" ? (ns(), bo = t, xo = n, bo.attachEvent("onpropertychange", rs)) : e === "focusout" && ns();
	}
	function as(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Co(xo);
	}
	function os(e, t) {
		if (e === "click") return Co(t);
	}
	function ss(e, t) {
		if (e === "input" || e === "change") return Co(t);
	}
	var cs = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ls(e, t) {
		if (cs(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!lt.call(t, i) || !cs(e[i], t[i])) return !1;
		}
		return !0;
	}
	function us(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ds(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function fs(e, t) {
		var n = ds(e);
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
			n = ds(n);
		}
	}
	function ps(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ps(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ms(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = us(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = us(e.document);
		}
		return t;
	}
	function hs(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var gs = Ci && "documentMode" in document && 11 >= document.documentMode, z = null, _s = null, vs = null, ys = !1;
	function bs(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ys || z == null || z !== us(r) || (r = z, "selectionStart" in r && hs(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), vs && ls(vs, r) || (vs = r, r = n6(_s, "onSelect"), 0 < r.length && (t = new ca("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = z)));
	}
	function xs(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Ss = {
		animationend: xs("Animation", "AnimationEnd"),
		animationiteration: xs("Animation", "AnimationIteration"),
		animationstart: xs("Animation", "AnimationStart"),
		transitionrun: xs("Transition", "TransitionRun"),
		transitionstart: xs("Transition", "TransitionStart"),
		transitioncancel: xs("Transition", "TransitionCancel"),
		transitionend: xs("Transition", "TransitionEnd")
	}, Cs = {}, ws = {};
	Ci && (ws = document.createElement("div").style, "AnimationEvent" in window || (delete Ss.animationend.animation, delete Ss.animationiteration.animation, delete Ss.animationstart.animation), "TransitionEvent" in window || delete Ss.transitionend.transition);
	function Ts(e) {
		if (Cs[e]) return Cs[e];
		if (!Ss[e]) return e;
		var t = Ss[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ws) return Cs[e] = t[n];
		return e;
	}
	var Es = Ts("animationend"), ec = Ts("animationiteration"), tc = Ts("animationstart"), nc = Ts("transitionrun"), rc = Ts("transitionstart"), ic = Ts("transitioncancel"), ac = Ts("transitionend"), oc = /* @__PURE__ */ new Map(), sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	sc.push("scrollEnd");
	function cc(e, t) {
		oc.set(e, t), mr(t, [e]);
	}
	var lc = 0;
	function uc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = s2.identifierPrefix;
		var n = lc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function dc(e) {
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
	function fc(e, t) {
		return e = dc(e), (t = dc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var pc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof l == "object" && typeof l.emit == "function") {
			l.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, mc = [], hc = 0, gc = 0;
	function _c() {
		for (var e = hc, t = gc = hc = 0; t < e;) {
			var n = mc[t];
			mc[t++] = null;
			var r = mc[t];
			mc[t++] = null;
			var i = mc[t];
			mc[t++] = null;
			var a = mc[t];
			if (mc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && xc(n, i, a);
		}
	}
	function vc(e, t, n, r) {
		mc[hc++] = e, mc[hc++] = t, mc[hc++] = n, mc[hc++] = r, gc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function yc(e, t, n, r) {
		return vc(e, t, n, r), Sc(e);
	}
	function bc(e, t) {
		return vc(e, null, null, t), Sc(e);
	}
	function xc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Et(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Sc(e) {
		if (50 < g2) throw g2 = 0, _2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Cc = {};
	function wc(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Tc(e, t, n, r) {
		return new wc(e, t, n, r);
	}
	function Ec(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function el(e, t) {
		var n = e.alternate;
		return n === null ? (n = Tc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function tl(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function nl(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") Ec(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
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
		}(e, n, xe.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ae: return e = Tc(31, n, t, a), e.elementType = ae, e.lanes = o, e;
			case k: return rl(n.children, a, o, t);
			case ee:
				s = 8, a |= 24;
				break;
			case A: return e = Tc(12, n, t, a | 2), e.elementType = A, e.lanes = o, e;
			case re: return e = Tc(13, n, t, a), e.elementType = re, e.lanes = o, e;
			case M: return e = Tc(19, n, t, a), e.elementType = M, e.lanes = o, e;
			case oe:
			case ce: return e = a | 32, e = Tc(30, n, t, e), e.elementType = ce, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case te:
						s = 10;
						break e;
					case j:
						s = 9;
						break e;
					case ne:
						s = 11;
						break e;
					case ie:
						s = 14;
						break e;
					case N:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Tc(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function rl(e, t, n, r) {
		return e = Tc(7, e, r, t), e.lanes = n, e;
	}
	function il(e, t, n) {
		return e = Tc(6, e, null, t), e.lanes = n, e;
	}
	function al(e) {
		var t = Tc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ol(e, t, n) {
		return t = Tc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var sl = /* @__PURE__ */ new WeakMap();
	function B(e, t) {
		if (typeof e == "object" && e) {
			var n = sl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ct(t)
			}, sl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ct(t)
		};
	}
	var cl = [], ll = 0, ul = null, dl = 0, fl = [], pl = 0, ml = null, hl = 1, gl = "";
	function _l(e, t) {
		cl[ll++] = dl, cl[ll++] = ul, ul = e, dl = t;
	}
	function vl(e, t, n) {
		fl[pl++] = hl, fl[pl++] = gl, fl[pl++] = ml, ml = e;
		var r = hl;
		e = gl;
		var i = 32 - Et(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Et(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, hl = 1 << 32 - Et(t) + i | n << i | r, gl = a + e;
		} else hl = 1 << a | n << i | r, gl = e;
	}
	function yl(e) {
		e.return !== null && (_l(e, 1), vl(e, 1, 0));
	}
	function bl(e) {
		for (; e === ul;) ul = cl[--ll], cl[ll] = null, dl = cl[--ll], cl[ll] = null;
		for (; e === ml;) ml = fl[--pl], fl[pl] = null, gl = fl[--pl], fl[pl] = null, hl = fl[--pl], fl[pl] = null;
	}
	function xl(e, t) {
		fl[pl++] = hl, fl[pl++] = gl, fl[pl++] = ml, hl = t.id, gl = t.overflow, ml = e;
	}
	var Sl = null, V = null, H = !1, U = null, Cl = !1, wl = Error(i(519));
	function Tl(e) {
		throw iu(B(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), wl;
	}
	function El(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Sn] = e, t[Cn] = r, n) {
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
				Q("invalid", t), ni(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), oi(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || c6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = mi), t = !0) : t = !1, t || Tl(e, !0);
	}
	function eu(e) {
		for (Sl = e.return; Sl;) switch (Sl.tag) {
			case 5:
			case 31:
			case 13:
				Cl = !1;
				return;
			case 27:
			case 3:
				Cl = !0;
				return;
			default: Sl = Sl.return;
		}
	}
	function tu(e) {
		if (e !== Sl) return !1;
		if (!H) return eu(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || b6(e.type, e.memoizedProps)), n = !n), n && V && Tl(e), eu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = m8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = m8(e);
		} else t === 27 ? (t = V, tb(e.type) ? (e = p8, p8 = null, V = e) : V = t) : V = Sl ? f8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function nu() {
		V = Sl = null, H = !1;
	}
	function ru() {
		var e = U;
		return e !== null && (Ey === null ? Ey = e : Ey.push.apply(Ey, e), U = null), e;
	}
	function iu(e) {
		U === null ? U = [e] : U.push(e);
	}
	var au = ve(null), ou = null, su = null;
	function cu(e, t, n) {
		be(au, t._currentValue), t._currentValue = n;
	}
	function lu(e) {
		e._currentValue = au.current, ye(au);
	}
	function uu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function du(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), uu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), uu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), uu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function fu(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					cs(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === we.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [wx] : e.push(wx));
			}
			a = a.return;
		}
		return e !== null && du(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function pu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!cs(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function mu(e) {
		ou = e, su = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function hu(e) {
		return _u(ou, e);
	}
	function gu(e, t) {
		return ou === null && mu(e), _u(e, t);
	}
	function _u(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, su === null) {
			if (e === null) throw Error(i(308));
			su = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else su = su.next = t;
		return n;
	}
	var vu = typeof AbortController < "u" ? AbortController : function() {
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
	}, yu = t.unstable_scheduleCallback, bu = t.unstable_NormalPriority, xu = {
		$$typeof: te,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Su() {
		return {
			controller: new vu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Cu(e) {
		e.refCount--, e.refCount === 0 && yu(bu, function() {
			e.controller.abort();
		});
	}
	function wu(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Tu = null, Eu = null, ed = 0, td = 0, nd = null;
	function rd() {
		if (--ed === 0 && (Tu = null, Eu !== null)) {
			nd !== null && (nd.status = "fulfilled");
			var e = Eu;
			Eu = null, td = 0, nd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function id(e, t) {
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
	var ad = P.S;
	P.S = function(e, t) {
		if (n2 = mt(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (Eu === null) {
				var n = Eu = [];
				ed = 0, td = g3(), nd = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return ed++, t.then(rd, rd), t;
		}(e, t), Tu !== null) for (var n = r3; n !== null;) wu(n, Tu), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = r3; r !== null;) wu(r, n), r = r.next;
			if (td !== 0) {
				(r = Tu) === null && (r = Tu = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		ad !== null && ad(e, t);
	};
	var od = ve(null);
	function sd() {
		var e = od.current;
		return e === null ? py.pooledCache : e;
	}
	function cd(e, t) {
		t === null ? be(od, od.current) : be(od, t.pool);
	}
	function ld() {
		var e = sd();
		return e === null ? null : {
			parent: xu._currentValue,
			pool: e
		};
	}
	var ud = Error(i(460)), dd = Error(i(474)), fd = Error(i(542)), pd = { then: function() {} };
	function md(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function hd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(mi, mi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, yd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(mi, mi);
				else {
					if ((e = py) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, yd(e), e;
				}
				throw _d = t, ud;
		}
	}
	function gd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (_d = e, ud) : e;
		}
	}
	var _d = null;
	function vd() {
		if (_d === null) throw Error(i(459));
		var e = _d;
		return _d = null, e;
	}
	function yd(e) {
		if (e === ud || e === fd) throw Error(i(483));
	}
	var bd = null, xd = 0;
	function Sd(e) {
		var t = xd;
		return xd += 1, bd === null && (bd = []), hd(bd, e, t);
	}
	function Cd(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function wd(e, t) {
		throw t.$$typeof === E ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Td(e) {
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
		function a(e, t) {
			return e = el(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? il(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === k ? (e = d(e, t, n.props.children, r, n.key), Cd(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === N && gd(i) === t.type) ? a(t, n.props) : nl(n.type, n.key, n.props, null, e.mode, r), Cd(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ol(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? rl(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = il("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case D: return n = nl(t.type, t.key, t.props, null, e.mode, n), Cd(n, t), n.return = e, n;
					case O: return t = ol(t, e.mode, n), t.return = e, t;
					case N: return t = gd(t), f(e, t, n);
				}
				if (me(t) || de(t)) return t = rl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Sd(t), n);
				if (t.$$typeof === te) return f(e, gu(e, t), n);
				wd(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case D: return n.key === i ? l(e, t, n, r) : null;
					case O: return n.key === i ? u(e, t, n, r) : null;
					case N: return n = gd(n), p(e, t, n, r);
				}
				if (me(n) || de(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Sd(n), r);
				if (n.$$typeof === te) return p(e, t, gu(e, n), r);
				wd(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case D: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case O: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case N: return r = gd(r), m(e, t, n, r, i);
				}
				if (me(r) || de(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Sd(r), i);
				if (r.$$typeof === te) return m(e, t, n, gu(t, r), i);
				wd(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === k && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case D:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === k) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), Cd(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === N && gd(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), Cd(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === k ? rl(u.props.children, c.mode, d, u.key) : nl(u.type, u.key, u.props, null, c.mode, d), Cd(d, u), d.return = c, c = d;
						}
						return s(c);
					case O:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = ol(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case N: return u = gd(u), h(c, l, u, d);
				}
				if (me(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), H && _l(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return H && _l(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), H && _l(i, h), l;
				}(c, l, u, d);
				if (de(u)) {
					if (typeof (g = de(u)) != "function") throw Error(i(150));
					return u = g.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(a, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(a, h), H && _l(a, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return H && _l(a, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(a, e);
						}), H && _l(a, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, Sd(u), d);
				if (u.$$typeof === te) return h(c, l, gu(c, u), d);
				wd(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = il(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				xd = 0;
				var i = h(e, t, n, r);
				return bd = null, i;
			} catch (t) {
				if (t === ud || t === fd) throw t;
				var a = Tc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ed = Td(!0), ef = Td(!1), tf = !1;
	function nf(e) {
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
	function rf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function af(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function of(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, q & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Sc(e), xc(e, null, n), t;
		}
		return vc(e, r, t, n), Sc(e);
	}
	function sf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
		}
	}
	function cf(e, t) {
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
	var lf = !1;
	function uf() {
		if (lf) {
			var e = nd;
			if (e !== null) throw e;
		}
	}
	function df(e, t, n, r) {
		lf = !1;
		var i = e.updateQueue;
		tf = !1;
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
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === td && (lf = !0), u !== null && (u = u.next = {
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
								d = T({}, d, f);
								break e;
							case 2: tf = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), by |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function ff(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function pf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ff(n[e], t);
	}
	var mf = ve(null), hf = ve(0);
	function gf(e, t) {
		e = vy, be(hf, e), be(mf, t), vy = e | t.baseLanes;
	}
	function _f() {
		be(hf, vy), be(mf, mf.current);
	}
	function vf() {
		vy = hf.current, ye(mf), ye(hf);
	}
	var yf = ve(null), bf = null;
	function xf(e) {
		var t = e.alternate;
		be(Ef, Ef.current & 1), be(yf, e), bf === null && (t === null || mf.current !== null || t.memoizedState !== null) && (bf = e);
	}
	function Sf(e) {
		be(Ef, Ef.current), be(yf, e), bf === null && (bf = e);
	}
	function Cf(e) {
		e.tag === 22 ? (be(Ef, Ef.current), be(yf, e), bf === null && (bf = e)) : wf();
	}
	function wf() {
		be(Ef, Ef.current), be(yf, yf.current);
	}
	function Tf(e) {
		ye(yf), bf === e && (bf = null), ye(Ef);
	}
	var Ef = ve(0);
	function ep(e, t) {
		be(yf, yf.current), be(Ef, t);
	}
	function tp(e) {
		ye(Ef), ye(yf), bf === e && (bf = null);
	}
	function np(e) {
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
	var rp = 0, W = null, G = null, ip = null, ap = !1, op = !1, sp = !1, cp = 0, lp = 0, up = null, dp = 0;
	function fp() {
		throw Error(i(321));
	}
	function pp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!cs(e[n], t[n])) return !1;
		return !0;
	}
	function mp(e, t, n, r, i, a) {
		return rp = a, W = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, P.H = e === null || e.memoizedState === null ? rg : ig, sp = !1, a = n(r, i), sp = !1, op && (a = gp(t, n, r, i)), hp(e), a;
	}
	function hp(e) {
		P.H = ng;
		var t = G !== null && G.next !== null;
		if (rp = 0, ip = G = W = null, ap = !1, lp = 0, up = null, t) throw Error(i(300));
		e === null || xg || (e = e.dependencies) !== null && pu(e) && (xg = !0);
	}
	function gp(e, t, n, r) {
		W = e;
		var a = 0;
		do {
			if (op && (up = null), lp = 0, op = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ip = G = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			P.H = ag, o = t(n, r);
		} while (op);
		return o;
	}
	function _p() {
		var e = P.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? wp(t) : t, e = e.useState()[0], (G === null ? null : G.memoizedState) !== e && (W.flags |= 1024), t;
	}
	function vp() {
		var e = cp !== 0;
		return cp = 0, e;
	}
	function yp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function bp(e) {
		if (ap) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ap = !1;
		}
		rp = 0, ip = G = W = null, op = !1, lp = cp = 0, up = null;
	}
	function xp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ip === null ? W.memoizedState = ip = e : ip = ip.next = e, ip;
	}
	function Sp() {
		if (G === null) {
			var e = W.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = G.next;
		var t = ip === null ? W.memoizedState : ip.next;
		if (t !== null) ip = t, G = e;
		else {
			if (e === null) throw W.alternate === null ? Error(i(467)) : Error(i(310));
			G = e, e = {
				memoizedState: G.memoizedState,
				baseState: G.baseState,
				baseQueue: G.baseQueue,
				queue: G.queue,
				next: null
			}, ip === null ? W.memoizedState = ip = e : ip = ip.next = e;
		}
		return ip;
	}
	function Cp() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function wp(e) {
		var t = lp;
		return lp += 1, up === null && (up = []), e = hd(up, e, t), t = W, (ip === null ? t.memoizedState : ip.next) === null && (t = t.alternate, P.H = t === null || t.memoizedState === null ? rg : ig), e;
	}
	function Tp(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return wp(e);
			if (e.$$typeof === le) return;
			if (e.$$typeof === te) return hu(e);
		}
		throw Error(i(438, String(e)));
	}
	function Ep(e) {
		var t = null, n = W.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = W.alternate;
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
		}, n === null && (n = Cp(), W.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = se;
		return t.index++, n;
	}
	function em(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function tm(e) {
		return nm(Sp(), G, e);
	}
	function nm(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (rp & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === td && (d = !0);
					else if ((rp & p) === p) {
						u = u.next, p === td && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, W.lanes |= p, by |= p;
					f = u.action, sp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, W.lanes |= f, by |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !cs(o, e.memoizedState) && (xg = !0, d && (n = nd) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function rm(e) {
		var t = Sp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			cs(o, t.memoizedState) || (xg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function im(e, t, n) {
		var r = W, a = Sp(), o = H;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !cs((G || a).memoizedState, n);
		if (s && (a.memoizedState = n, xg = !0), a = a.queue, nh(sm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || ip !== null && !!(ip.memoizedState.tag & 1), wm(e ? 9 : 8, { destroy: void 0 }, om.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, py === null) throw Error(i(349));
			o || rp & 127 || am(r, t, n);
		}
		return n;
	}
	function am(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = W.updateQueue) === null ? (t = Cp(), W.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function om(e, t, n, r) {
		t.value = n, t.getSnapshot = r, cm(t) && lm(e);
	}
	function sm(e, t, n) {
		return n(function() {
			cm(t) && lm(e);
		});
	}
	function cm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !cs(e, n);
		} catch {
			return !0;
		}
	}
	function lm(e) {
		var t = bc(e, 2);
		t !== null && x2(t, e, 2);
	}
	function um(e) {
		var t = xp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), sp) {
				Tt(!0);
				try {
					n();
				} finally {
					Tt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: em,
			lastRenderedState: e
		}, t;
	}
	function dm(e, t, n, r) {
		return e.baseState = n, nm(e, G, typeof r == "function" ? r : em);
	}
	function fm(e, t, n, r, a) {
		if (Eh(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			P.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, pm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function pm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = P.T, o = {};
			o.types = a === null ? null : a.types, P.T = o;
			try {
				var s = n(i, r), c = P.S;
				c !== null && c(o, s), mm(e, t, s);
			} catch (n) {
				gm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), P.T = a;
			}
		} else try {
			a = n(i, r), mm(e, t, a);
		} catch (n) {
			gm(e, t, n);
		}
	}
	function mm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			hm(e, t, n);
		}, function(n) {
			return gm(e, t, n);
		}) : hm(e, t, n);
	}
	function hm(e, t, n) {
		t.status = "fulfilled", t.value = n, _m(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, pm(e, n)));
	}
	function gm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, _m(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function _m(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function vm(e, t) {
		return t;
	}
	function ym(e, t) {
		if (H) {
			var n = py.formState;
			if (n !== null) {
				e: {
					var r = W;
					if (H) {
						if (V) {
							t: {
								for (var i = V, a = Cl; i.nodeType !== 8;) if (!a || (i = f8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								V = f8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						Tl(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = xp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: vm,
			lastRenderedState: t
		}, n.queue = r, n = Ch.bind(null, W, r), r.dispatch = n, r = um(!1), a = Th.bind(null, W, !1, r.queue), r = xp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = fm.bind(null, W, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function bm(e) {
		return xm(Sp(), G, e);
	}
	function xm(e, t, n) {
		if (t = nm(e, t, vm)[0], e = tm(em)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = wp(t);
		} catch (e) {
			throw e === ud ? fd : e;
		}
		else r = t;
		t = Sp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (W.flags |= 2048, wm(9, { destroy: void 0 }, Sm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Sm(e, t) {
		e.action = t;
	}
	function Cm(e) {
		var t = Sp(), n = G;
		if (n !== null) return xm(t, n, e);
		Sp(), t = t.memoizedState, n = Sp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function wm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = W.updateQueue) === null && (t = Cp(), W.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Tm() {
		return Sp().memoizedState;
	}
	function Em(e, t, n, r) {
		var i = xp();
		W.flags |= e, i.memoizedState = wm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function eh(e, t, n, r) {
		var i = Sp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		G !== null && r !== null && pp(r, G.memoizedState.deps) ? i.memoizedState = wm(t, a, n, r) : (W.flags |= e, i.memoizedState = wm(1 | t, a, n, r));
	}
	function th(e, t) {
		Em(8390656, 8, e, t);
	}
	function nh(e, t) {
		eh(2048, 8, e, t);
	}
	function rh(e) {
		var t = Sp().memoizedState;
		return function(e) {
			W.flags |= 4;
			var t = W.updateQueue;
			if (t === null) t = Cp(), W.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (q & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ih(e, t) {
		return eh(4, 2, e, t);
	}
	function ah(e, t) {
		return eh(4, 4, e, t);
	}
	function oh(e, t) {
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
	function sh(e, t, n) {
		n = n == null ? null : n.concat([e]), eh(4, 4, oh.bind(null, t, e), n);
	}
	function ch() {}
	function lh(e, t) {
		var n = Sp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && pp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function uh(e, t) {
		var n = Sp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && pp(t, r[1])) return r[0];
		if (r = e(), sp) {
			Tt(!0);
			try {
				e();
			} finally {
				Tt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function dh(e, t, n) {
		return n === void 0 || rp & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = y2(), W.lanes |= e, by |= e, n);
	}
	function fh(e, t, n, r) {
		return cs(n, t) ? n : mf.current === null ? !(rp & 106) || rp & 0x40000000 && !(Y & 261930) ? (xg = !0, e.memoizedState = n) : (e = y2(), W.lanes |= e, by |= e, t) : (e = dh(e, n, r), cs(e, t) || (xg = !0), e);
	}
	function ph(e, t, n, r, i) {
		var a = F.p;
		F.p = a !== 0 && 8 > a ? a : 8;
		var o = P.T, s = {};
		s.types = o === null ? null : o.types, P.T = s, Th(e, !1, t, n);
		try {
			var c = i(), l = P.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? wh(e, t, id(c, r), v2(e)) : wh(e, t, r, v2(e));
		} catch (n) {
			wh(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, v2());
		} finally {
			F.p = a, o !== null && s.types !== null && (o.types = s.types), P.T = o;
		}
	}
	function mh() {}
	function hh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		ph(e, gh(e).queue, t, he, n === null ? mh : function() {
			return _h(e), n(r);
		});
	}
	function gh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: he,
			baseState: he,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: em,
				lastRenderedState: he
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
				lastRenderedReducer: em,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function _h(e) {
		var t = gh(e);
		t.next === null && (t = e.alternate.memoizedState), wh(e, t.next.queue, {}, v2());
	}
	function vh() {
		return hu(wx);
	}
	function yh() {
		return Sp().memoizedState;
	}
	function bh() {
		return Sp().memoizedState;
	}
	function xh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = v2();
					e = af(n);
					var r = of(t, e, n);
					r !== null && (x2(r, t, n), sf(r, t, n)), t = { cache: Su() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Sh(e, t, n) {
		var r = v2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Eh(e) ? eg(t, n) : (n = yc(e, t, n, r)) !== null && (x2(n, e, r), tg(n, t, r));
	}
	function Ch(e, t, n) {
		wh(e, t, n, v2());
	}
	function wh(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Eh(e)) eg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, cs(s, o)) return vc(e, t, i, 0), py === null && _c(), !1;
			} catch {}
			if ((n = yc(e, t, i, r)) !== null) return x2(n, e, r), tg(n, t, r), !0;
		}
		return !1;
	}
	function Th(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: g3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Eh(e)) {
			if (t) throw Error(i(479));
		} else (t = yc(e, n, r, 2)) !== null && x2(t, e, 2);
	}
	function Eh(e) {
		var t = e.alternate;
		return e === W || t !== null && t === W;
	}
	function eg(e, t) {
		op = ap = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function tg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
		}
	}
	var ng = {
		readContext: hu,
		use: Tp,
		useCallback: fp,
		useContext: fp,
		useEffect: fp,
		useImperativeHandle: fp,
		useLayoutEffect: fp,
		useInsertionEffect: fp,
		useMemo: fp,
		useReducer: fp,
		useRef: fp,
		useState: fp,
		useDebugValue: fp,
		useDeferredValue: fp,
		useTransition: fp,
		useSyncExternalStore: fp,
		useId: fp,
		useHostTransitionStatus: fp,
		useFormState: fp,
		useActionState: fp,
		useOptimistic: fp,
		useMemoCache: fp,
		useCacheRefresh: fp,
		useEffectEvent: fp
	}, rg = {
		readContext: hu,
		use: Tp,
		useCallback: function(e, t) {
			return xp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: hu,
		useEffect: th,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Em(4194308, 4, oh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Em(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Em(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = xp();
			t = t === void 0 ? null : t;
			var r = e();
			if (sp) {
				Tt(!0);
				try {
					e();
				} finally {
					Tt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = xp();
			if (n !== void 0) {
				var i = n(t);
				if (sp) {
					Tt(!0);
					try {
						n(t);
					} finally {
						Tt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Sh.bind(null, W, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = xp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = um(e);
			var t = e.queue, n = Ch.bind(null, W, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ch,
		useDeferredValue: function(e, t) {
			return dh(xp(), e, t);
		},
		useTransition: function() {
			var e = um(!1);
			return e = ph.bind(null, W, e.queue, !0, !1), xp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = W, a = xp();
			if (H) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), py === null) throw Error(i(349));
				Y & 127 || am(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, th(sm.bind(null, r, o, e), [e]), r.flags |= 2048, wm(9, { destroy: void 0 }, om.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = xp(), t = py.identifierPrefix;
			if (H) {
				var n = gl, r = hl;
				n = (r & ~(1 << 32 - Et(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = cp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = dp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: vh,
		useFormState: ym,
		useActionState: ym,
		useOptimistic: function(e) {
			var t = xp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Th.bind(null, W, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Ep,
		useCacheRefresh: function() {
			return xp().memoizedState = xh.bind(null, W);
		},
		useEffectEvent: function(e) {
			var t = xp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (q & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, ig = {
		readContext: hu,
		use: Tp,
		useCallback: lh,
		useContext: hu,
		useEffect: nh,
		useImperativeHandle: sh,
		useInsertionEffect: ih,
		useLayoutEffect: ah,
		useMemo: uh,
		useReducer: tm,
		useRef: Tm,
		useState: function() {
			return tm(em);
		},
		useDebugValue: ch,
		useDeferredValue: function(e, t) {
			return fh(Sp(), G.memoizedState, e, t);
		},
		useTransition: function() {
			var e = tm(em)[0], t = Sp().memoizedState;
			return [typeof e == "boolean" ? e : wp(e), t];
		},
		useSyncExternalStore: im,
		useId: yh,
		useHostTransitionStatus: vh,
		useFormState: bm,
		useActionState: bm,
		useOptimistic: function(e, t) {
			return dm(Sp(), G, e, t);
		},
		useMemoCache: Ep,
		useCacheRefresh: bh,
		useEffectEvent: rh
	}, ag = {
		readContext: hu,
		use: Tp,
		useCallback: lh,
		useContext: hu,
		useEffect: nh,
		useImperativeHandle: sh,
		useInsertionEffect: ih,
		useLayoutEffect: ah,
		useMemo: uh,
		useReducer: rm,
		useRef: Tm,
		useState: function() {
			return rm(em);
		},
		useDebugValue: ch,
		useDeferredValue: function(e, t) {
			var n = Sp();
			return G === null ? dh(n, e, t) : fh(n, G.memoizedState, e, t);
		},
		useTransition: function() {
			var e = rm(em)[0], t = Sp().memoizedState;
			return [typeof e == "boolean" ? e : wp(e), t];
		},
		useSyncExternalStore: im,
		useId: yh,
		useHostTransitionStatus: vh,
		useFormState: Cm,
		useActionState: Cm,
		useOptimistic: function(e, t) {
			var n = Sp();
			return G === null ? (n.baseState = e, [e, n.queue.dispatch]) : dm(n, G, e, t);
		},
		useMemoCache: Ep,
		useCacheRefresh: bh,
		useEffectEvent: rh
	};
	function og(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var sg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = v2(), i = af(r);
			i.payload = t, n != null && (i.callback = n), (t = of(e, i, r)) !== null && (x2(t, e, r), sf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = v2(), i = af(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = of(e, i, r)) !== null && (x2(t, e, r), sf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = v2(), r = af(n);
			r.tag = 2, t != null && (r.callback = t), (t = of(e, r, n)) !== null && (x2(t, e, n), sf(t, e, n));
		}
	};
	function cg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ls(n, r) || !ls(i, a) : !0;
	}
	function lg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && sg.enqueueReplaceState(t, t.state, null);
	}
	function ug(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = T({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function dg(e) {
		pc(e);
	}
	function fg(e) {
		console.error(e);
	}
	function pg(e) {
		pc(e);
	}
	function mg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function hg(e, t, n) {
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
	function gg(e, t, n) {
		return n = af(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			mg(e, t);
		}, n;
	}
	function _g(e) {
		return e = af(e), e.tag = 3, e;
	}
	function vg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				hg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			hg(t, n, r), typeof i != "function" && (a2 === null ? a2 = /* @__PURE__ */ new Set([this]) : a2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function yg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && fu(t, n, a, !0), (n = yf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return bf === null ? o4() : n.alternate === null && yy === 0 && (yy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === pd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), T4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === pd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), T4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return T4(e, r, a), o4(), !1;
		}
		if (H) return (t = yf.current) === null ? (r !== wl && (t = Error(i(423), { cause: r }), iu(B(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = B(r, n), a = gg(e.stateNode, r, a), cf(e, a), yy !== 4 && (yy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== wl && (e = Error(i(422), { cause: r }), iu(B(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = B(o, n), Ty === null ? Ty = [o] : Ty.push(o), yy !== 4 && (yy = 2), t === null) return !0;
		r = B(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = gg(n.stateNode, r, e), cf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (a2 === null || !a2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = _g(a), vg(a, e, n, r), cf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var bg = Error(i(461)), xg = !1;
	function Sg(e, t, n, r) {
		t.child = e === null ? ef(t, null, n, r) : Ed(t, e.child, n, r);
	}
	function Cg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return mu(t), r = mp(e, t, n, o, a, i), s = vp(), e !== null && !xg ? (yp(e, t, i), C_(e, t, i)) : (H && s && yl(t), t.flags |= 1, Sg(e, t, r, i), t.child);
	}
	function wg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ec(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Tg(e, t, a, r, i)) : (e = nl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !w_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ls : n, n(o, r) && e.ref === t.ref) return C_(e, t, i);
		}
		return t.flags |= 1, e = el(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Tg(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ls(a, r) && e.ref === t.ref) {
				if (xg = !1, t.pendingProps = r = a, w_(e, i)) e.flags & 131072 && (xg = !0);
				else return t.lanes = e.lanes, C_(e, t, i);
			}
		}
		return o_(e, t, n, r, i);
	}
	function Eg(e, t, n, r) {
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
				return t_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && cd(t, a === null ? null : a.cachePool), a === null ? _f() : gf(t, a), Cf(t);
			else return r = t.lanes = 536870912, t_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && cd(t, null), _f(), wf()) : (cd(t, a.cachePool), gf(t, a), wf(), t.memoizedState = null);
		return Sg(e, t, i, n), t.child;
	}
	function e_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function t_(e, t, n, r, i) {
		var a = sd();
		return a = a === null ? null : {
			parent: xu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && cd(t, null), _f(), Cf(t), e !== null && fu(e, t, r, !0), t.childLanes = i, null;
	}
	function n_(e, t) {
		return t = h_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function r_(e, t, n) {
		return Ed(t, e.child, null, n), e = n_(t, t.pendingProps), e.flags |= 2, Tf(t), t.memoizedState = null, e;
	}
	function i_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = n_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e_(null, e);
				if (Sf(t), (e = V) ? (e = c8(e, Cl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ml === null ? null : {
						id: hl,
						overflow: gl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = al(e), n.return = t, t.child = n, Sl = t, V = null)) : e = null, e === null) throw Tl(t);
				return t.lanes = 536870912, null;
			}
			return n_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Sf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = r_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (xg || fu(e, t, n, !1), a = (n & e.childLanes) !== 0, xg || a) {
				if (mf.current === null) {
					if ((r = py) !== null && (s = gn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, bc(e, s), x2(r, e, s), bg;
					o4();
				}
				t = r_(e, t, n);
			} else e = o.treeContext, V = f8(s.nextSibling), Sl = t, H = !0, U = null, Cl = !1, e !== null && xl(t, e), t = n_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = el(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function a_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function o_(e, t, n, r, i) {
		return mu(t), n = mp(e, t, n, r, void 0, i), r = vp(), e !== null && !xg ? (yp(e, t, i), C_(e, t, i)) : (H && r && yl(t), t.flags |= 1, Sg(e, t, n, i), t.child);
	}
	function s_(e, t, n, r, i, a) {
		return mu(t), t.updateQueue = null, n = gp(t, r, n, i), hp(e), r = vp(), e !== null && !xg ? (yp(e, t, a), C_(e, t, a)) : (H && r && yl(t), t.flags |= 1, Sg(e, t, n, a), t.child);
	}
	function c_(e, t, n, r, i) {
		if (mu(t), t.stateNode === null) {
			var a = Cc, o = n.contextType;
			typeof o == "object" && o && (a = hu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = sg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, nf(t), o = n.contextType, a.context = typeof o == "object" && o ? hu(o) : Cc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (og(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && sg.enqueueReplaceState(a, a.state, null), df(t, r, a, i), uf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = ug(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Cc, typeof u == "object" && u && (o = hu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && lg(t, a, r, o), tf = !1;
			var f = t.memoizedState;
			a.state = f, df(t, r, a, i), uf(), l = t.memoizedState, s || f !== l || tf ? (typeof d == "function" && (og(t, n, d, r), l = t.memoizedState), (c = tf || cg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, rf(e, t), o = t.memoizedProps, u = ug(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Cc, typeof l == "object" && l && (c = hu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && lg(t, a, r, c), tf = !1, f = t.memoizedState, a.state = f, df(t, r, a, i), uf();
			var p = t.memoizedState;
			o !== d || f !== p || tf || e !== null && e.dependencies !== null && pu(e.dependencies) ? (typeof s == "function" && (og(t, n, s, r), p = t.memoizedState), (u = tf || cg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && pu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, a_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ed(t, e.child, null, i), t.child = Ed(t, null, n, i)) : Sg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = C_(e, t, i), e;
	}
	function l_(e, t, n, r) {
		return nu(), t.flags |= 256, Sg(e, t, n, r), t.child;
	}
	var u_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function d_(e) {
		return {
			baseLanes: e,
			cachePool: ld()
		};
	}
	function f_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Cy), e;
	}
	function p_(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(Ef.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (a ? xf(t) : wf(), (e = V) ? (e = c8(e, Cl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ml === null ? null : {
						id: hl,
						overflow: gl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = al(e), n.return = t, t.child = n, Sl = t, V = null)) : e = null, e === null) throw Tl(t);
				return t.lanes = u8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (wf(), a = t.mode, o = h_({
				mode: "hidden",
				children: o
			}, a), r = rl(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = d_(n), r.childLanes = f_(e, s, n), t.memoizedState = u_, e_(null, r)) : (xf(t), m_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (xf(t), t.flags &= -257, g_(e, t, c)) : t.memoizedState === null ? (wf(), o = a.fallback, s = t.mode, a = h_({
					mode: "visible",
					children: a.children
				}, s), o = rl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Ed(t, e.child, null, c), a = t.child, a.memoizedState = d_(c), a.childLanes = f_(e, r, c), t.memoizedState = u_, e_(null, a)) : (wf(), t.child = e.child, t.flags |= 128, null);
				if (xf(t), u8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, iu({
						value: a,
						source: null,
						stack: null
					})), g_(e, t, c);
				}
				if (xg || fu(e, t, c, !1), r = (c & e.childLanes) !== 0, xg || r) {
					if (mf.current !== null) return g_(e, t, c);
					if ((r = py) !== null && (a = gn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, bc(e, a), x2(r, e, a), bg;
					return l8(o) || o4(), g_(e, t, c);
				}
				return l8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, V = f8(o.nextSibling), Sl = t, H = !0, U = null, Cl = !1, e !== null && xl(t, e), t = m_(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (wf(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = el(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = rl(a, o, n, null), a.flags |= 2) : a = el(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, e_(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = d_(n) : ((o = a.cachePool) === null ? o = ld() : (c = xu._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = f_(e, s, n), t.memoizedState = u_, e_(e.child, r)) : (xf(t), n = e.child, e = n.sibling, n = el(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function m_(e, t) {
		return t = h_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function h_(e, t) {
		return e = Tc(22, e, null, t), e.lanes = 0, e;
	}
	function g_(e, t, n) {
		return Ed(t, e.child, null, n), e = m_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function __(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), uu(e.return, t, n);
	}
	function v_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && np(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function y_(e, t, n, r, i, a) {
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
	function b_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function x_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Ef.current;
		if (t.flags & 128) return ep(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ep(t, o), i === "backwards" && e !== null ? (b_(e), Sg(e, t, r, n), b_(e)) : Sg(e, t, r, n), r = H ? dl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && __(e, n, t);
			else if (e.tag === 19) __(e, n, t);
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
				(n = v_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, b_(t)), y_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && np(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				y_(t, !0, n, null, a, r);
				break;
			case "together":
				y_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = v_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), y_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function S_(e, t, n) {
		var r = t.pendingProps;
		return cu(t, t.type, r.value), Sg(e, t, r.children, n), t.child;
	}
	function C_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), by |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (fu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = el(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = el(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function w_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && pu(e));
	}
	function T_(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) xg = !0;
			else {
				if (!w_(e, n) && !(t.flags & 128)) return xg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							Te(t, t.stateNode.containerInfo), cu(t, xu, e.memoizedState.cache), nu();
							break;
						case 27:
						case 5:
							et(t);
							break;
						case 4:
							Te(t, t.stateNode.containerInfo);
							break;
						case 10:
							cu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, Sf(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return xf(t), t.flags |= 128, null;
								r = fu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? p_(e, t, n) : (xf(t), (e = C_(e, t, n)) === null ? null : e.sibling);
							}
							xf(t);
							break;
						case 19:
							if (t.flags & 128) return x_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (fu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return x_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ep(t, Ef.current), r) break;
							return null;
						case 22: return t.lanes = 0, Eg(e, t, n, t.pendingProps);
						case 24: cu(t, xu, e.memoizedState.cache);
					}
					return C_(e, t, n);
				}(e, t, n);
				xg = !!(e.flags & 131072);
			}
		} else xg = !1, H && t.flags & 1048576 && vl(t, dl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = gd(t.elementType), t.type = e, typeof e == "function") Ec(e) ? (r = ug(e, r), t.tag = 1, t = c_(null, t, e, r, n)) : (t.tag = 0, t = o_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ne) {
								t.tag = 11, t = Cg(null, t, e, r, n);
								break e;
							}
							if (a === ie) {
								t.tag = 14, t = wg(null, t, e, r, n);
								break e;
							}
							if (a === te) {
								t.tag = 10, t.type = e, t = S_(null, t, n);
								break e;
							}
						}
						throw t = pe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return o_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = ug(r, t.pendingProps), c_(e, t, r, a, n);
			case 3:
				e: {
					if (Te(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, rf(e, t), df(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, cu(t, xu, r), r !== o.cache && du(t, [xu], n, !0), uf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = l_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = B(Error(i(424)), t), iu(a), t = l_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, V = f8(e.firstChild), Sl = t, H = !0, U = null, Cl = !0, n = ef(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (nu(), r === a) {
							t = C_(e, t, n);
							break e;
						}
						Sg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return a_(e, t), e === null ? (n = T8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = y6(t.type, t.pendingProps, Ce.current, t)) : t.memoizedState = T8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return et(t), e === null && H && (r = t.stateNode = g8(t.type, t.pendingProps, Ce.current), Sl = t, Cl = !0, a = V, tb(t.type) ? (p8 = a, V = f8(r.firstChild)) : V = a), Sg(e, t, t.pendingProps.children, n), a_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((a = r = V) && ((r = o8(r, t.type, t.pendingProps, Cl)) === null ? a = !1 : (t.stateNode = r, Sl = t, V = f8(r.firstChild), Cl = !1, a = !0)), a || Tl(t)), et(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, b6(a, o) ? r = null : s !== null && b6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = mp(e, t, _p, null, null, n), wx._currentValue = a), a_(e, t), Sg(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = V) && ((n = s8(n, t.pendingProps, Cl)) === null ? e = !1 : (t.stateNode = n, Sl = t, V = null, e = !0)), e || Tl(t)), null;
			case 13: return p_(e, t, n);
			case 4: return Te(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ed(t, null, r, n) : Sg(e, t, r, n), t.child;
			case 11: return Cg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, a_(e, t), Sg(e, t, r, n), t.child;
			case 8:
			case 12: return Sg(e, t, t.pendingProps.children, n), t.child;
			case 10: return S_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, mu(t), a = hu(a), r = r(a), t.flags |= 1, Sg(e, t, r, n), t.child;
			case 14: return wg(e, t, t.type, t.pendingProps, n);
			case 15: return Tg(e, t, t.type, t.pendingProps, n);
			case 19: return x_(e, t, n);
			case 31: return i_(e, t, n);
			case 22: return Eg(e, t, n, t.pendingProps);
			case 24: return mu(t), r = hu(xu), e === null ? ((a = sd()) === null && (a = py, o = Su(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, nf(t), cu(t, xu, a)) : ((e.lanes & n) !== 0 && (rf(e, t), df(t, null, null, n), uf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, cu(t, xu, r), r !== a.cache && du(t, [xu], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), cu(t, xu, r))), Sg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && yl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : a_(e, t), Sg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function E_(e) {
		e.flags |= 4;
	}
	function e1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? fx(t, r) : fx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (r4()) e.flags |= 8192;
				else throw _d = pd, dd;
			}
		} else e.flags &= -16777217;
	}
	function t1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !px(t)) {
			if (r4()) e.flags |= 8192;
			else throw _d = pd, dd;
		}
	}
	function n1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : dn(), e.lanes |= t, wy |= t);
	}
	function r1(e, t) {
		if (!H) switch (e.tailMode) {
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
	function i1(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function a1(e, t, n) {
		var r = t.pendingProps;
		switch (bl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return i1(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), lu(xu), Ee(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (tu(t) ? E_(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ru())), i1(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (E_(t), o === null ? (i1(t), e1(t, a, null, r, n)) : (i1(t), t1(t, o))) : o ? o === e.memoizedState ? (i1(t), t.flags &= -16777217) : (E_(t), i1(t), t1(t, o)) : ((e = e.memoizedProps) !== r && E_(t), i1(t), e1(t, a, e, r, n)), null;
			case 27:
				if (tt(t), n = Ce.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && E_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return i1(t), t.subtreeFlags &= -33554433, null;
					}
					e = xe.current, tu(t) ? El(t, e) : (e = g8(a, r, n), t.stateNode = e, E_(t));
				}
				return i1(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (tt(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && E_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return i1(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = xe.current, tu(t)) El(t, o);
					else {
						var s = g6(Ce.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Sn] = t, o[Cn] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, u6(o, a, r), a) {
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
						r && E_(t);
					}
				}
				return i1(t), t.subtreeFlags &= -33554433, e1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && E_(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Ce.current, tu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = Sl) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Sn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || c6(e.nodeValue, n))) || Tl(t, !0);
					} else e = g6(e).createTextNode(r), e[Sn] = t, t.stateNode = e;
				}
				return i1(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = tu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[Sn] = t;
						} else nu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						i1(t), e = !1;
					} else n = ru(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Tf(t), t) : (Tf(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return i1(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = tu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[Sn] = t;
						} else nu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						i1(t), a = !1;
					} else a = ru(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Tf(t), t) : (Tf(t), null);
				}
				return Tf(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), n1(t, t.updateQueue), i1(t), null);
			case 4: return Ee(), e === null && T3(t.stateNode.containerInfo), t.flags |= 67108864, i1(t), null;
			case 10: return lu(t.type), i1(t), null;
			case 19:
				if (tp(t), (r = t.memoizedState) === null) return i1(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) r1(r, !1);
					else {
						if (yy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = np(e)) !== null) {
								for (t.flags |= 128, r1(r, !1), e = o.updateQueue, t.updateQueue = e, n1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) tl(n, e), n = n.sibling;
								return ep(t, Ef.current & 1 | 2), H && _l(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && mt() > r2 && (t.flags |= 128, a = !0, r1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = np(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, n1(t, e), r1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !H) return i1(t), null;
						} else 2 * mt() - r.renderingStartTime > r2 && n !== 536870912 && (t.flags |= 128, a = !0, r1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = mt(), e.sibling = null, o = Ef.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? ep(t, o) : (n = o, be(yf, t), be(Ef, n), bf === null && (bf = t)), H && _l(t, r.treeForkCount), e;
				}
				return i1(t), null;
			case 22:
			case 23: return Tf(t), vf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (i1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : i1(t), (n = t.updateQueue) !== null && n1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ye(od), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), lu(xu), i1(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, i1(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function o1(e, t) {
		switch (bl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return lu(xu), Ee(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return tt(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Tf(t), t.alternate === null) throw Error(i(340));
					nu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Tf(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					nu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return tp(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Ee(), null;
			case 10: return lu(t.type), null;
			case 22:
			case 23: return Tf(t), vf(), e !== null && ye(od), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return lu(xu), null;
			default: return null;
		}
	}
	function s1(e, t) {
		switch (bl(t), t.tag) {
			case 3:
				lu(xu), Ee();
				break;
			case 26:
			case 27:
			case 5:
				tt(t);
				break;
			case 4:
				Ee();
				break;
			case 31:
				t.memoizedState !== null && Tf(t);
				break;
			case 13:
				Tf(t);
				break;
			case 19:
				tp(t);
				break;
			case 10:
				lu(t.type);
				break;
			case 22:
			case 23:
				Tf(t), vf(), e !== null && ye(od);
				break;
			case 24: lu(xu);
		}
	}
	function c1(e, t) {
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
	function l1(e, t, n) {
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
	function u1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				pf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function d1(e, t, n) {
		n.props = ug(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function f1(e, t) {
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
						var i = e.stateNode, a = uc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = fb(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new pb(e);
							p(e.child, !1, t8, o, void 0, void 0), e.stateNode = o;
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
	function p1(e, t) {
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
	function m1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) r8(e.stateNode, t[n]);
	}
	function h1(e) {
		for (var t = e.return; t !== null && (v1(t) && r8(e.stateNode, t.stateNode), !_1(t));) t = t.return;
	}
	function g1(e) {
		for (var t = e.return; t !== null && (v1(t) && i8(e.stateNode, t.stateNode), !_1(t));) t = t.return;
	}
	function _1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function v1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function y1(e) {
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
	function b1(e, t, n) {
		try {
			var r = e.stateNode;
			f6(r, e.type, n, t), r[Cn] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function x1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && tb(e.type) || e.tag === 4;
	}
	function S1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || x1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && tb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function C1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = mi)), m1(e, r), I = !0;
		else if (i !== 4 && (i === 27 && (m1(e, r), r = null, tb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (C1(e, t, n, r), e = e.sibling; e !== null;) C1(e, t, n, r), e = e.sibling;
	}
	function w1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), m1(e, r), I = !0;
		else if (i !== 4 && (i === 27 && (m1(e, r), r = null, tb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (w1(e, t, n, r), e = e.sibling; e !== null;) w1(e, t, n, r), e = e.sibling;
	}
	function T1(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			u6(t, r, n), t[Sn] = e, t[Cn] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var E1 = !1, e0 = null;
	function t0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (E1 = !0);
	}
	var n0 = null;
	function r0() {
		var e = n0;
		return n0 = null, e;
	}
	var i0 = 0;
	function a0(e, t, n, r, i) {
		return i0 = 0, o0(e.child, t, n, r, i);
	}
	function o0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = sb(o);
					r.push(s), s.view && (a = !0);
				} else a || sb(o).view && (a = !0);
				E1 = !0, ib(o, i0 === 0 ? t : t + "_" + i0, n), i0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || o0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function s0(e, t) {
		for (; e !== null;) e.tag === 5 ? ab(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || s0(e.child, t), e = e.sibling;
	}
	function c0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (c0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = fc(t.default, t.share)) !== "none" && (a0(e, n, t, null, !1) || s0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function l0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = uc(r, n), a = fc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? c0(e) : a0(e, i, a, null, !1) ? (c0(e), n.paired || t || b2(e, r.onEnter)) : s0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) l0(e, t), e = e.sibling;
		else c0(e);
	}
	function u0(e) {
		if (e0 !== null && e0.size !== 0) {
			var t = e0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = fc(n.default, n.share);
								if (a !== "none" && (a0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, b2(e, n.onShare)) : s0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					u0(e);
				}
				e = e.sibling;
			}
		}
	}
	function d0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = uc(t, e.stateNode), r = e0 === null ? void 0 : e0.get(n), i = fc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (a0(e, n, i, null, !1) ? r === void 0 ? b2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, e0.delete(n), b2(e, t.onShare)) : s0(e.child, !1)), e0 !== null && u0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) d0(e), e = e.sibling;
		else e0 !== null && u0(e);
	}
	function f0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = uc(t, e.stateNode);
				t = fc(t.default, t.update), e.flags &= -5, t !== "none" && a0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && f0(e);
			e = e.sibling;
		}
	}
	function p0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, s0(e.child, !1));
				}
				p0(e);
			}
			e = e.sibling;
		}
	}
	function m0(e) {
		if (e.tag === 30) e.stateNode.paired = null, s0(e.child, !1), p0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) m0(e), e = e.sibling;
		else p0(e);
	}
	function h0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? s0(e.child, !1) : e.subtreeFlags & 33554432 && h0(e), e = e.sibling;
	}
	function g0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && i0 < a.length) {
					var l = a[i0], u = sb(c);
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
				e.flags & 4 && ib(c, i0 === 0 ? n : n + "_" + i0, i), s && e.flags & 4 || (n0 === null && (n0 = []), n0.push(c, i0 === 0 ? r : r + "_" + i0, t.memoizedProps)), i0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : g0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function _0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = uc(n, r), a = fc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(cb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				i0 = 0, i = g0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || b2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && _0(e, t);
			e = e.sibling;
		}
	}
	var v0 = !1, K = !1, y0 = !1, b0 = !1, x0 = typeof WeakSet == "function" ? WeakSet : Set, S0 = null, C0 = !1, w0 = !1, T0 = !1, E0 = !1;
	function ev(e, t, n) {
		if (e = e.containerInfo, m6 = i5, e = ms(e), hs(e)) {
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
		}, i5 = !1, n = (n & 335544064) === n, S0 = t, t = n ? 9270 : 1024; S0 !== null;) {
			if (e = S0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && d0(r[a]);
			if (e.alternate === null && e.flags & 2) n && t0(e), tv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && d0(r), tv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && t0(e), tv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, S0 = r) : (n && f0(e), tv(n));
			}
		}
		e0 = null;
	}
	function tv(e) {
		for (; S0 !== null;) {
			var t = S0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = ug(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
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
					n && r !== null && (n = uc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = fc(a.default, a.update)) !== "none" && a0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, S0 = r;
				break;
			}
			S0 = t.return;
		}
	}
	function nv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				xv(e, n), r & 4 && c1(5, n);
				break;
			case 1:
				if (xv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = ug(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && u1(n), r & 512 && f1(n, n.return);
				break;
			case 3:
				if (xv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						pf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && T1(n);
			case 26:
			case 5:
				xv(e, n), t === null && r & 4 && y1(n), r & 512 && f1(n, n.return);
				break;
			case 12:
				xv(e, n);
				break;
			case 31:
				xv(e, n), r & 4 && dv(e, n);
				break;
			case 13:
				xv(e, n), r & 4 && fv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = t3.bind(null, n), d8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || v0)) {
					var a = t !== null && t.memoizedState !== null || K;
					t = v0, i = K, v0 = r, (K = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Cv(e, n, r)) : xv(e, n), v0 = t, K = i;
				}
				break;
			case 30:
				xv(e, n), r & 512 && f1(n, n.return);
				break;
			case 7: r & 512 && f1(n, n.return);
			default: xv(e, n);
		}
	}
	function rv(e, t) {
		for (e = e.child; e !== null;) iv(e, t), e = e.sibling;
	}
	function iv(e, t) {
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
				av(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, I = !0;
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
				e.memoizedState === null && rv(e, t);
				break;
			default: rv(e, t);
		}
	}
	function av(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						iv(n, r);
						break e;
					case 22:
						n.memoizedState === null && av(n, r);
						break e;
					default: av(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function ov(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ov(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && ir(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var sv = null, cv = !1;
	function lv(e, t, n) {
		for (n = n.child; n !== null;) uv(e, t, n), n = n.sibling;
	}
	function uv(e, t, n) {
		if (wt && typeof wt.onCommitFiberUnmount == "function") try {
			wt.onCommitFiberUnmount(Ct, n);
		} catch {}
		switch (n.tag) {
			case 26:
				K || p1(n, t), lv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !K && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				K || p1(n, t), g1(n);
				var r = sv, i = cv;
				tb(n.type) && (sv = n.stateNode, cv = !1), lv(e, t, n), _8(n.stateNode, n.type, n.memoizedProps), sv = r, cv = i;
				break;
			case 5: K || p1(n, t), g1(n);
			case 6:
				if (n.tag === 6 && g1(n), r = sv, i = cv, sv = null, lv(e, t, n), sv = r, cv = i, sv !== null) {
					if (cv) try {
						(sv.nodeType === 9 ? sv.body : sv.nodeName === "HTML" ? sv.ownerDocument.body : sv).removeChild(n.stateNode), I = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						sv.removeChild(n.stateNode), I = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				sv !== null && (cv ? (e = sv, nb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), n7(e)) : nb(sv, n.stateNode));
				break;
			case 4:
				r = sv, i = cv, sv = n.stateNode.containerInfo, cv = !0, lv(e, t, n), sv = r, cv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				l1(2, n, t), K || l1(4, n, t), lv(e, t, n);
				break;
			case 1:
				K || (p1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && d1(n, t, r)), lv(e, t, n);
				break;
			case 21:
				lv(e, t, n);
				break;
			case 22:
				K = (r = K) || n.memoizedState !== null, lv(e, t, n), K = r;
				break;
			case 30:
				p1(n, t), lv(e, t, n);
				break;
			case 7:
				K || p1(n, t), lv(e, t, n);
				break;
			default: lv(e, t, n);
		}
	}
	function dv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				n7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function fv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			n7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function pv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new x0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new x0()), t;
				default: throw Error(i(435, e.tag));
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
	function mv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (tb(l.type)) {
							sv = l.stateNode, cv = !1;
							break e;
						}
						break;
					case 5:
						sv = l.stateNode, cv = !1;
						break e;
					case 3:
					case 4:
						sv = l.stateNode.containerInfo, cv = !0;
						break e;
				}
				l = l.return;
			}
			if (sv === null) throw Error(i(160));
			uv(s, c, o), sv = null, cv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gv(t, e, n), t = t.sibling;
	}
	var hv = null;
	function gv(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				mv(t, e, n), _v(e), a & 4 && (l1(3, e, e.return), c1(3, e), l1(5, e, e.return));
				break;
			case 1:
				mv(t, e, n), _v(e), a & 512 && (K || r === null || p1(r, r.return)), a & 64 && v0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = hv, mv(t, e, n), _v(e), a & 512 && (K || r === null || p1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (v0) e.stateNode = y6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[nr] || r[Sn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), u6(r, t, n), r[Sn] = e, lr(r), t = r;
												break e;
											case "link":
												if (o = ux("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), u6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = ux("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), u6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Sn] = e, lr(r), t = r;
									}
									e.stateNode = t;
								}
							} else v0 || dx(o, e.type, e.stateNode);
						} else e.stateNode = ax(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && b1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || K || t.parentNode.removeChild(t) : a.count--, n === null ? v0 || dx(o, e.type, e.stateNode) : ax(o, n, e.memoizedProps));
				}
				break;
			case 27:
				mv(t, e, n), _v(e), a & 512 && (K || r === null || p1(r, r.return)), r !== null && a & 4 && b1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = y0, y0 = !1, mv(t, e, n), y0 = o, _v(e), a & 512 && (K || r === null || p1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						si(t, ""), I = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, b1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (b0 = !0);
				break;
			case 6:
				if (mv(t, e, n), _v(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, I = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (I = !1, lx = null, o = hv, hv = x8(t.containerInfo), mv(t, e, n), hv = o, _v(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					n7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				b0 && (b0 = !1, vv(e)), I = !1;
				break;
			case 4:
				a = y0, y0 = v0, r = yr(), o = hv, hv = x8(e.stateNode.containerInfo), mv(t, e, n), _v(e), hv = o, I && w0 && (T0 = !0), I = r, y0 = a;
				break;
			case 12:
				mv(t, e, n), _v(e);
				break;
			case 31:
				mv(t, e, n), _v(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 13:
				mv(t, e, n), _v(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (t2 = mt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = v0, l = K, u = y0;
				v0 = c || o, y0 = u || o, K = l || s, mv(t, e, n), K = l, y0 = u, v0 = c, _v(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || v0 || K || (t = s || K, n = v0, r = K, v0 = o || v0, K = t, Sv(e, 2), v0 = n, K = r), !o && y0 || rv(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, pv(e, n));
				break;
			case 19:
				mv(t, e, n), _v(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, pv(e, t));
				break;
			case 30:
				a & 512 && (K || r === null || p1(r, r.return)), a = yr(), o = w0, s = (n & 335544064) === n, c = e.memoizedProps, w0 = s && fc(c.default, c.update) !== "none", mv(t, e, n), _v(e), s && r !== null && I && (e.flags |= 4), w0 = o, I = a;
				break;
			case 21: break;
			case 7: a & 512 && (K || r === null || p1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: mv(t, e, n), _v(e);
		}
	}
	function _v(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (x1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (v1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (_1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						w1(e, S1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (si(l, ""), n.flags &= -33), w1(e, S1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						C1(e, S1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, i5 = !0, t.reset(), i5 = !1), e = e.sibling;
		}
	}
	function yv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) bv(t, e), t = t.sibling;
		else _0(t, !1);
	}
	function bv(e, t) {
		var n = e.alternate;
		if (n === null) l0(e, !1);
		else switch (e.tag) {
			case 3:
				if (E0 = C0 = !1, r0(), yv(t, e), !C0 && !T0) {
					if ((e = n0) !== null) for (var r = 0; r < e.length; r += 3) {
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
					})), E0 = !0;
				}
				n0 = null;
				break;
			case 5:
				yv(t, e);
				break;
			case 4:
				r = C0, C0 = !1, yv(t, e), C0 && (T0 = !0), C0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? yv(t, e) : l0(e, !1));
				break;
			case 30:
				r = C0, i = r0(), C0 = !1, yv(t, e), C0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = uc(a, o), o = uc(n.memoizedProps, o);
				var s = fc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, i0 = 0, t = g0(e, n, t, o, s, a, !0), i0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (b2(e, e.memoizedProps.onUpdate), n0 = i) : i !== null && (i.push.apply(i, n0), n0 = i), C0 = e.flags & 32 ? !0 : r;
				break;
			default: yv(t, e);
		}
	}
	function xv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) nv(e, t.alternate, t), t = t.sibling;
	}
	function Sv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					l1(4, n, n.return), Sv(n, r);
					break;
				case 1:
					p1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && d1(n, n.return, i), Sv(n, r);
					break;
				case 27: r & 2 && _8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					p1(n, n.return), n.tag !== 5 && n.tag !== 27 || g1(n), Sv(n, r);
					break;
				case 6:
					g1(n);
					break;
				case 26:
					p1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || K || i.parentNode.removeChild(i), Sv(n, r);
					break;
				case 22:
					n.memoizedState === null && Sv(n, r);
					break;
				case 30:
					p1(n, n.return), Sv(n, r);
					break;
				case 7: p1(n, n.return);
				default: Sv(n, r);
			}
			e = e.sibling;
		}
	}
	function Cv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Cv(i, a, n), c1(4, a);
					break;
				case 1:
					if (Cv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) ff(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && u1(a), f1(a, a.return);
					break;
				case 27: n & 2 && T1(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || h1(a), Cv(i, a, n), s && r === null && o & 4 && y1(a), f1(a, a.return);
					break;
				case 6:
					h1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || v0 || dx(x8(c.ownerDocument), a.type, c), Cv(i, a, n), s && r === null && o & 4 && y1(a), f1(a, a.return);
					break;
				case 12:
					Cv(i, a, n);
					break;
				case 31:
					Cv(i, a, n), s && o & 4 && dv(i, a);
					break;
				case 13:
					Cv(i, a, n), s && o & 4 && fv(i, a);
					break;
				case 22:
					a.memoizedState === null && Cv(i, a, n), f1(a, a.return);
					break;
				case 30:
					Cv(i, a, n), f1(a, a.return);
					break;
				case 7: f1(a, a.return);
				default: Cv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function wv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Cu(n));
	}
	function Tv(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && Cu(e));
	}
	function Ev(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ey(e, t, n, r), t = t.sibling;
		else i && h0(t);
	}
	function ey(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && m0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Ev(e, t, n, r), a & 2048 && c1(9, t);
				break;
			case 1:
				Ev(e, t, n, r);
				break;
			case 3:
				Ev(e, t, n, r), i && E0 && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && Cu(a)));
				break;
			case 12:
				if (a & 2048) {
					Ev(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Ev(e, t, n, r);
				break;
			case 31:
			case 13:
				Ev(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && m0(t), o._visibility & 2 ? Ev(e, t, n, r) : (o._visibility |= 2, ty(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && m0(s), o._visibility & 2 ? Ev(e, t, n, r) : ny(e, t)), a & 2048 && wv(s, t);
				break;
			case 24:
				Ev(e, t, n, r), a & 2048 && Tv(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (s0(a.child, !0), s0(t.child, !0)), Ev(e, t, n, r);
				break;
			default: Ev(e, t, n, r);
		}
	}
	function ty(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ty(a, o, s, c, i), c1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ty(a, o, s, c, i)) : u._visibility & 2 ? ty(a, o, s, c, i) : ny(a, o), i && l & 2048 && wv(o.alternate, o);
					break;
				case 24:
					ty(a, o, s, c, i), i && l & 2048 && Tv(o.alternate, o);
					break;
				default: ty(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ny(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ny(n, r), i & 2048 && wv(r.alternate, r);
					break;
				case 24:
					ny(n, r), i & 2048 && Tv(r.alternate, r);
					break;
				default: ny(n, r);
			}
			t = t.sibling;
		}
	}
	var ry = 8192;
	function iy(e, t, n) {
		if (e.subtreeFlags & ry) for (e = e.child; e !== null;) ay(e, t, n), e = e.sibling;
	}
	function ay(e, t, n) {
		switch (e.tag) {
			case 26:
				iy(e, t, n), e.flags & ry && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && hx(n, e)) : gx(n, hv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				iy(e, t, n), e.flags & ry && (e = e.stateNode, (t & 335544128) === t && hx(n, e));
				break;
			case 3:
			case 4:
				var r = hv;
				hv = x8(e.stateNode.containerInfo), iy(e, t, n), hv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = ry, ry = 16777216, iy(e, t, n), ry = r) : iy(e, t, n));
				break;
			case 30:
				if ((e.flags & ry) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, e0 === null && (e0 = /* @__PURE__ */ new Map()), e0.set(r, i);
				}
				iy(e, t, n);
				break;
			default: iy(e, t, n);
		}
	}
	function oy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function sy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				S0 = r, uy(r, e);
			}
			oy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) cy(e), e = e.sibling;
	}
	function cy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				sy(e), e.flags & 2048 && l1(9, e, e.return);
				break;
			case 3:
			case 12:
				sy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ly(e)) : sy(e);
				break;
			default: sy(e);
		}
	}
	function ly(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				S0 = r, uy(r, e);
			}
			oy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					l1(8, t, t.return), ly(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, ly(t));
					break;
				default: ly(t);
			}
			e = e.sibling;
		}
	}
	function uy(e, t) {
		for (; S0 !== null;) {
			var n = S0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					l1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Cu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, S0 = r;
			else for (n = e; S0 !== null;) {
				r = S0;
				var i = r.sibling, a = r.return;
				if (ov(r), r === n) {
					S0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, S0 = i;
					break;
				}
				S0 = a;
			}
		}
	}
	var dy = {
		getCacheForType: function(e) {
			var t = hu(xu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return hu(xu).controller.signal;
		}
	}, fy = typeof WeakMap == "function" ? WeakMap : Map, q = 0, py = null, J = null, Y = 0, X = 0, my = null, hy = !1, gy = !1, _y = !1, vy = 0, yy = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = 0, Ty = null, Ey = null, e2 = !1, t2 = 0, n2 = 0, r2 = 1e400, i2 = null, a2 = null, o2 = 0, s2 = null, c2 = null, l2 = 0, u2 = 0, d2 = null, f2 = null, p2 = null, m2 = null, h2 = null, g2 = 0, _2 = null;
	function v2() {
		return q & 2 && Y !== 0 ? Y & -Y : P.T === null ? yn() : g3();
	}
	function y2() {
		if (Cy === 0) {
			if (!(Y & 536870912) || H) {
				var e = rn;
				!((rn <<= 1) & 3932160) && (rn = 262144), Cy = e;
			} else Cy = 536870912;
		}
		return (e = yf.current) !== null && (e.flags |= 32), Cy;
	}
	function b2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = fb(uc(e.memoizedProps, n))), m2 === null && (m2 = []), m2.push(t.bind(null, r));
		}
	}
	function x2(e, t, n) {
		(e === py && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (t4(e, 0), T2(e, Y, Cy, !1)), pn(e, n), q & 2 && e === py || (e === py && (!(q & 2) && (xy |= n), yy === 4 && T2(e, Y, Cy, !1)), l3(e));
	}
	function S2(e, t, n) {
		if (q & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || cn(e, t), a = r ? function(e, t) {
			var n = q;
			q |= 2;
			var r = i4(), a = a4();
			py !== e || Y !== t ? (i2 = null, r2 = mt() + 500, t4(e, t)) : gy = cn(e, t);
			e: do
				try {
					if (X !== 0 && J !== null) {
						t = J;
						var o = my;
						t: switch (X) {
							case 1:
								X = 0, my = null, f4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (md(o)) {
									X = 0, my = null, d4(t);
									break;
								}
								t = function() {
									X !== 2 && X !== 9 || py !== e || (X = 7), l3(e);
								}, o.then(t, t);
								break e;
							case 3:
								X = 7;
								break e;
							case 4:
								X = 5;
								break e;
							case 7:
								md(o) ? (X = 0, my = null, d4(t)) : (X = 0, my = null, f4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (J.tag) {
									case 26: s = J.memoizedState;
									case 5:
									case 27:
										var c = J;
										if (s ? px(s) : c.stateNode.complete) {
											X = 0, my = null;
											var l = c.sibling;
											if (l !== null) J = l;
											else {
												var u = c.return;
												u === null ? J = null : (J = u, p4(u));
											}
											break t;
										}
								}
								X = 0, my = null, f4(e, t, o, 5);
								break;
							case 6:
								X = 0, my = null, f4(e, t, o, 6);
								break;
							case 8:
								e4(), yy = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					l4();
					break;
				} catch (t) {
					n4(e, t);
				}
			while (1);
			return su = ou = null, P.H = r, P.A = a, q = n, J === null ? (py = null, Y = 0, _c(), yy) : 0;
		}(e, t) : s4(e, t, !0), o = r;
		do {
			if (a === 0) {
				gy && !r && T2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !w2(n)) a = s4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = Ty;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (t4(c, s).flags |= 256), (s = s4(c, s, !1)) !== 2 && s !== 6) {
								if (_y && !l) {
									c.errorRecoveryDisabledLanes |= o, xy |= o, a = 4;
									break e;
								}
								o = Ey, Ey = a, o !== null && (Ey === null ? Ey = o : Ey.push.apply(Ey, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					t4(e, 0), T2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							T2(r, t, Cy, !hy);
							break e;
						case 2:
							Ey = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = t2 + 300 - mt(), 10 < a)) {
						if (T2(r, t, Cy, !hy), sn(r, 0, !0) !== 0) break e;
						l2 = t, r.timeoutHandle = S6(C2.bind(null, r, n, Ey, i2, e2, t, Cy, xy, wy, hy, o, "Throttled", -0, 0), a);
						break e;
					}
					C2(r, n, Ey, i2, e2, t, Cy, xy, wy, hy, o, null, -0, 0);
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
			unsuspend: mi
		}, e0 = null, ay(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = yx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? t2 - mt() : (a & 4194048) === a ? n2 - mt() : 0, (m = function(e, t) {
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
					if (!cs(a(), i)) return !1;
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
		t = ln(e, t), t &= ~Sy, t &= ~xy, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Et(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && mn(e, n, t);
	}
	function E2() {
		return q & 6 ? !0 : (u3(0, !1), !1);
	}
	function e4() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, su = ou = null, bp(e), bd = null, xd = 0, e = J;
			for (; e !== null;) s1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function t4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, C6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), l2 = 0, e4(), py = e, J = n = el(e.current, null), Y = t, X = 0, my = null, hy = !1, gy = cn(e, t), _y = !1, wy = Cy = Sy = xy = by = yy = 0, Ey = Ty = null, e2 = !1, vy = ln(e, t), _c(), n;
	}
	function n4(e, t) {
		W = null, P.H = ng, t === ud || t === fd ? (t = vd(), X = 3) : t === dd ? (t = vd(), X = 4) : X = t === bg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, my = t, J === null && (yy = 1, mg(e, B(t, e.current)));
	}
	function r4() {
		var e = yf.current;
		return e === null ? !0 : (Y & 4194048) === Y ? bf === null : (Y & 62914560) === Y || Y & 536870912 ? e === bf : !1;
	}
	function i4() {
		var e = P.H;
		return P.H = ng, e === null ? ng : e;
	}
	function a4() {
		var e = P.A;
		return P.A = dy, e;
	}
	function o4() {
		yy = 4, hy || (Y & 4194048) !== Y && yf.current !== null || (gy = !0), !(by & 0x7ffffff) && !(xy & 0x7ffffff) || py === null || T2(py, Y, Cy, !1);
	}
	function s4(e, t, n) {
		var r = q;
		q |= 2;
		var i = i4(), a = a4();
		(py !== e || Y !== t) && (i2 = null, t4(e, t)), t = !1;
		var o = yy;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = my;
					switch (X) {
						case 8:
							e4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							yf.current === null && (t = !0);
							var l = X;
							if (X = 0, my = null, f4(e, s, c, l), n && gy) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, my = null, f4(e, s, c, l);
					}
				}
				c4(), o = yy;
				break;
			} catch (t) {
				n4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, su = ou = null, q = r, P.H = i, P.A = a, J === null && (py = null, Y = 0, _c()), o;
	}
	function c4() {
		for (; J !== null;) u4(J);
	}
	function l4() {
		for (; J !== null && !ft();) u4(J);
	}
	function u4(e) {
		var t = T_(e.alternate, e, vy);
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : J = t;
	}
	function d4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = s_(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = s_(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				bp(t);
				var r = t;
				r === Sl && (H ? (eu(r), r.tag === 5 && r.stateNode != null && (V = r.stateNode)) : (eu(r), H = !0));
			default: s1(n, t), t = J = tl(t, vy), t = T_(n, t, vy);
		}
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : J = t;
	}
	function f4(e, t, n, r) {
		su = ou = null, bp(t), bd = null, xd = 0;
		var i = t.return;
		try {
			if (yg(e, i, t, n, Y)) {
				yy = 1, mg(e, B(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			yy = 1, mg(e, B(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : gy || Y & 536870912 ? e = !1 : (hy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = yf.current) !== null && r.tag === 13 && (r.flags |= 16384)), m4(t, e)) : p4(t);
	}
	function p4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				m4(t, hy);
				return;
			}
			e = t.return;
			var n = a1(t.alternate, t, vy);
			if (n !== null) {
				J = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		yy === 0 && (yy = 5);
	}
	function m4(e, t) {
		do {
			var n = o1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		yy = 6, J = null;
	}
	function h4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			S4();
		while (o2 !== 0);
		if (q & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === py && (J = py = null, Y = 0), c2 = t, s2 = e, l2 = n, d2 = a, f2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (u2 = s, s |= gc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - Et(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && mn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), m2 = null, (n & 335544064) === n ? (h2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (h2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return ut(e, t);
				}(vt, function() {
					return C4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), E1 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = P.T, P.T = null, i = F.p, F.p = 2, a = q, q |= 4;
					try {
						ev(e, t, n);
					} finally {
						q = a, F.p = i, P.T = r;
					}
				}
				o2 = 1, E1 ? p2 = function(e, t, n, r, i, a, o, s, c) {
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
			}(e, t, n, s, c, l, f);
		}
	}
	function g4(e) {
		o2 !== 0 && (0, s2.onRecoverableError)(e, { componentStack: null });
	}
	function _4() {
		o2 === 3 && (o2 = 0, bv(c2, s2), o2 = 4);
	}
	function v4() {
		if (o2 === 1) {
			o2 = 0;
			var e = s2, t = c2, n = l2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = P.T, P.T = null;
				var i = F.p;
				F.p = 2;
				var a = q;
				q |= 4;
				try {
					w0 = T0 = !1, gv(t, e, n), n = h6;
					var o = ms(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ps(s.ownerDocument.documentElement, s)) {
						if (c !== null && hs(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = fs(s, h), v = fs(s, g);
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
					q = a, F.p = i, P.T = r;
				}
			}
			e.current = t, o2 = 2;
		}
	}
	function y4() {
		if (o2 === 2) {
			o2 = 0;
			var e = s2, t = c2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = P.T, P.T = null;
				var r = F.p;
				F.p = 2;
				var i = q;
				q |= 4;
				try {
					nv(e, t.alternate, t);
				} finally {
					q = i, F.p = r, P.T = n;
				}
			}
			o2 = 3;
		}
	}
	function b4() {
		if (o2 === 4 || o2 === 3) {
			o2 = 0;
			var e = p2;
			p2 = null, pt();
			var t = s2, n = c2, r = l2, i = f2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? o2 = 5 : (o2 = 0, c2 = s2 = null, x4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (a2 = null), vn(r), n = n.stateNode, wt && typeof wt.onCommitFiberRoot == "function") try {
				wt.onCommitFiberRoot(Ct, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = P.T, a = F.p, F.p = 2, P.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					P.T = n, F.p = a;
				}
			}
			if (i = m2, o = h2, h2 = null, i !== null && (m2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			l2 & 3 && S4(), l3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === _2 ? g2++ : (g2 = 0, _2 = t) : (g2 = 0, _2 = null), u3(0, !1);
		}
	}
	function x4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, Cu(t));
	}
	function S4() {
		return p2 !== null && (p2.skipTransition(), p2 = null), v4(), y4(), b4(), C4();
	}
	function C4() {
		if (o2 !== 5) return !1;
		var e = s2, t = u2;
		u2 = 0;
		var n = vn(l2), r = P.T, a = F.p;
		try {
			F.p = 32 > n ? 32 : n, P.T = null, n = d2, d2 = null;
			var o = s2, s = l2;
			if (o2 = 0, c2 = s2 = null, l2 = 0, q & 6) throw Error(i(331));
			var c = q;
			if (q |= 4, cy(o.current), ey(o, o.current, s, n), q = c, u3(0, !1), wt && typeof wt.onPostCommitFiberRoot == "function") try {
				wt.onPostCommitFiberRoot(Ct, o);
			} catch {}
			return !0;
		} finally {
			F.p = a, P.T = r, x4(e, t);
		}
	}
	function w4(e, t, n) {
		t = B(n, t), t = gg(e.stateNode, t, 2), (e = of(e, t, 2)) !== null && (pn(e, 2), l3(e));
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
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (a2 === null || !a2.has(r))) {
					e = B(n, e), n = _g(2), (r = of(t, n, 2)) !== null && (vg(n, r, t, e), pn(r, 2), l3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new fy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (_y = !0, i.add(n), e = E4.bind(null, e, t, n), t.then(e, e));
	}
	function E4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, py === e && (Y & n) === n && (yy === 4 || yy === 3 && (Y & 62914560) === Y && 300 > mt() - t2 ? q & 2 ? Sy |= n : t4(e, 0) : Sy |= n, wy === Y && (wy = 0)), l3(e);
	}
	function e3(e, t) {
		t === 0 && (t = dn()), (e = bc(e, t)) !== null && (pn(e, t), l3(e));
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
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), e3(e, n);
	}
	var r3 = null, i3 = null, a3 = !1, o3 = !1, s3 = !1, c3 = 0;
	function l3(e) {
		e !== i3 && e.next === null && (i3 === null ? r3 = i3 = e : i3 = i3.next = e), o3 = !0, a3 || (a3 = !0, E6(function() {
			q & 6 ? ut(gt, d3) : f3();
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
								a = (1 << 31 - Et(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, h3(r, a));
						} else a = Y, !((a = sn(r, r === py ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || cn(r, a) || (n = !0, h3(r, a));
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
		for (var t = mt(), n = null, r = r3; r !== null;) {
			var i = r.next, a = p3(r, t);
			a === 0 ? (r.next = null, n === null ? r3 = i : n.next = i, i === null && (i3 = n)) : (n = r, (e !== 0 || a & 3) && (o3 = !0)), r = i;
		}
		o2 !== 0 && o2 !== 5 || u3(e, !1), c3 !== 0 && (c3 = 0);
	}
	function p3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Et(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = un(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = py, n = Y, n = sn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && dt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || cn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && dt(r), vn(n)) {
				case 2:
				case 8:
					n = _t;
					break;
				case 32:
					n = vt;
					break;
				case 268435456:
					n = bt;
					break;
				default: n = vt;
			}
			return r = m3.bind(null, e), n = ut(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && dt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function m3(e, t) {
		if (o2 !== 0 && o2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (S4() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = sn(e, e === py ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (S2(e, r, t), p3(e, mt()), e.callbackNode != null && e.callbackNode === n ? m3.bind(null, e) : null);
	}
	function h3(e, t) {
		if (S4()) return null;
		S2(e, t, !0);
	}
	function g3() {
		if (c3 === 0) {
			var e = td;
			e === 0 && (e = nn, !((nn <<= 1) & 261888) && (nn = 256)), c3 = e;
		}
		return c3;
	}
	function _3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : pi(e);
	}
	for (var v3 = 0; v3 < sc.length; v3++) {
		var y3 = sc[v3];
		cc(y3.toLowerCase(), "on" + (y3[0].toUpperCase() + y3.slice(1)));
	}
	cc(Es, "onAnimationEnd"), cc(ec, "onAnimationIteration"), cc(tc, "onAnimationStart"), cc("dblclick", "onDoubleClick"), cc("focusin", "onFocus"), cc("focusout", "onBlur"), cc(nc, "onTransitionRun"), cc(rc, "onTransitionStart"), cc(ic, "onTransitionCancel"), cc(ac, "onTransitionEnd"), hr("onMouseEnter", ["mouseout", "mouseover"]), hr("onMouseLeave", ["mouseout", "mouseover"]), hr("onPointerEnter", ["pointerout", "pointerover"]), hr("onPointerLeave", ["pointerout", "pointerover"]), mr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), mr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), mr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), mr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), mr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), mr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
						pc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						pc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Tn];
		n === void 0 && (n = t[Tn] = /* @__PURE__ */ new Set());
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
			e[w3] = !0, fr.forEach(function(t) {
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
		n = i.bind(null, t, n, e), i = void 0, !wi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function e6(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = ar(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		xi(function() {
			var r = a, i = gi(n), s = [];
			e: {
				var c = oc.get(e);
				if (c !== void 0) {
					var l = ca, u = e;
					switch (e) {
						case "keypress": if (ra(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Ea;
							break;
						case "focusin":
							u = "focus", l = _a;
							break;
						case "focusout":
							u = "blur", l = _a;
							break;
						case "beforeblur":
						case "afterblur":
							l = _a;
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
							l = ha;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ga;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = no;
							break;
						case Es:
						case ec:
						case tc:
							l = va;
							break;
						case ac:
							l = ro;
							break;
						case "scroll":
						case "scrollend":
							l = ua;
							break;
						case "wheel":
							l = io;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = ya;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = eo;
							break;
						case "submit":
							l = to;
							break;
						case "toggle":
						case "beforetoggle": l = ao;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Si(m, p)) != null && d.push(t6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== hi && (u = n.relatedTarget || n.fromElement) && (ar(u) || u[wn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? ar(l) : null) !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = ha, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = eo, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : sr(c), h = l == null ? u : sr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, ar(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? w(c, l, r6) : null, c !== null && i6(s, u, c, d, !1), l !== null && f !== null && i6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? sr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = wo;
					else if (vo(c)) {
						if (To) _ = ss;
						else {
							_ = as;
							var v = is;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && R(r.elementType) && (_ = wo) : _ = os;
					if (_ &&= _(e, r)) {
						yo(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? sr(r) : window, e) {
					case "focusin":
						(vo(v) || v.contentEditable === "true") && (z = v, _s = r, vs = null);
						break;
					case "focusout":
						vs = _s = z = null;
						break;
					case "mousedown":
						ys = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ys = !1, bs(s, n, i);
						break;
					case "selectionchange": if (gs) break;
					case "keydown":
					case "keyup": bs(s, n, i);
				}
				var y;
				if (so) e: {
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
				else go ? mo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (uo && n.locale !== "ko" && (go || b !== "onCompositionStart" ? b === "onCompositionEnd" && go && (y = na()) : (Ei = i, ea = "value" in Ei ? Ei.value : Ei.textContent, go = !0)), v = n6(r, b), 0 < v.length && (b = new ba(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = ho(n)) !== null) && (b.data = y))), (y = lo ? function(e, t) {
					switch (e) {
						case "compositionend": return ho(t);
						case "keypress": return t.which === 32 ? (po = !0, fo) : null;
						case "textInput": return (e = t.data) === fo && po ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (go) return e === "compositionend" || !so && mo(e, t) ? (e = na(), ta = ea = Ei = null, go = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return uo && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = n6(r, "onBeforeInput"), 0 < b.length && (v = new ba("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = _3((i[Cn] || null).action), o = r.submitter;
						o && (t = (t = o[Cn] || null) ? _3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new ca("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (c3 !== 0) {
											var e = new FormData(i, o);
											hh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), hh(n, {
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
				}(s, e, r, n, i);
			}
			S3(s, t);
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
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = Si(e, n)) != null && r.unshift(t6(e, i, a)), (i = Si(e, t)) != null && r.push(t6(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Si(n, a)) != null && o.unshift(t6(n, l, c)) : i || (l = Si(n, a)) != null && o.push(t6(n, l, c))), n = n.return;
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
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || si(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && si(e, "" + r);
				else return;
				break;
			case "className":
				xr(e, "class", r);
				break;
			case "tabIndex":
				xr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				xr(e, n, r);
				break;
			case "style":
				ui(e, r, o);
				return;
			case "data": if (t !== "object") {
				xr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = pi(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = pi(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = mi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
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
				n = pi(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), br(e, "popover", r);
				break;
			case "xlinkActuate":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Sr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Sr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				br(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = di.get(n) || n, br(e, n, r);
			else return;
		}
		I = !0;
	}
	function l6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				ui(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") si(e, r);
				else if (typeof r == "number" || typeof r == "bigint") si(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = mi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!pr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Cn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					I = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : br(e, n, r);
				}
				return;
		}
		I = !0;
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
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				ni(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ii(e, !!r, n, !0) : ii(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				oi(e, r, a, o);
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
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (R(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && l6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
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
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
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
							m !== f && (I = !0), o = m;
							break;
						case "name":
							m !== f && (I = !0), a = m;
							break;
						case "checked":
							m !== f && (I = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (I = !0), d = m;
							break;
						case "value":
							m !== f && (I = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (I = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				ti(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (I = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (I = !0), c = o;
						break;
					case "multiple": o !== l && (I = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ii(e, !!n, n ? [] : "", !1) : ii(e, !!n, t, !0)) : ii(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (I = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (I = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				ai(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (I = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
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
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (R(t)) {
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
		return n = g6(n).createElement(e), n[Sn] = r, n[Cn] = t, u6(n, e, t), lr(n), n;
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
						a[nr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
		return v(e).addEventListener(t, n, r), !1;
	}
	function hb(e, t, n, r) {
		return v(e).removeEventListener(t, n, r), !1;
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
		return e.tag !== 6 && (e = v(e), function(e, t) {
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
		return e.tag === 6 ? !1 : (e = v(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function Sb(e, t) {
		return e.tag === 6 || (e = v(e), t.observe(e)), !1;
	}
	db.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : T({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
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
				}), p(this._fragmentFiber.child, !1, mb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, pb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = vb(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = gb(i.optionsOrUseCapture), p(this._fragmentFiber.child, !1, hb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, pb.prototype.dispatchEvent = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return !0;
		t = v(t);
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
		p(this._fragmentFiber.child, !0, yb, e, void 0, void 0);
	}, pb.prototype.focusLast = function(e) {
		var t = [];
		p(this._fragmentFiber.child, !0, bb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !yb(t[n], e); n--);
	}, pb.prototype.blur = function() {
		var e = m(this._fragmentFiber);
		e !== null && (e = v(e), (e = g6(e).activeElement) !== null && p(this._fragmentFiber.child, !1, xb, e, void 0, void 0));
	}, pb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
	}, pb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), p(this._fragmentFiber.child, !1, Cb, e, void 0, void 0);
			for (var n = t = 0; n < wb.length; n++) {
				var r = wb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : wb[t++] = r;
			}
			wb.length = t;
		}
	};
	function Cb(e, t) {
		return e.tag === 6 || (e = v(e), t.unobserve(e)), !1;
	}
	var wb = [], Tb = !1;
	function Eb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = v(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function e8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	pb.prototype.getClientRects = function() {
		var e = [];
		return p(this._fragmentFiber.child, !1, Eb, e, void 0, void 0), e;
	}, pb.prototype.getRootNode = function(e) {
		var t = m(this._fragmentFiber);
		return t === null ? this : v(t).getRootNode(e);
	}, pb.prototype.compareDocumentPosition = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		p(this._fragmentFiber.child, !1, bb, n, void 0, void 0);
		var r = v(t);
		if (n.length === 0) {
			if (n = r, h(this._fragmentFiber)) {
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
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = g(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = v(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = v(n[0]), i = v(n[n.length - 1]);
		var a = h(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = ar(i);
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
					for (a = t, t = m(t); a !== null;) {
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
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = w(n, a, C)) === null ? t = !1 : (p(t, !0, x, a, n), a = y, y = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = w(r, a, C)) === null ? t = !1 : (p(t, !0, S, a, r), a = y, b = y = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, pb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		p(this._fragmentFiber.child, !1, bb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = g(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || m(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = v(r), e8(e, n);
				return;
			}
			if ((r = v(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = v(a), e8(a, n)) : v(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function t8(e, t) {
		return e = v(e), n8(e, t), !1;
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
					a8(n), ir(n);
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
			} else if (!e[nr]) switch (t) {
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
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function _8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, d6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === mi && (e.onclick = null), ir(e);
	}
	function v8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		ir(e);
	}
	var y8 = /* @__PURE__ */ new Map(), b8 = /* @__PURE__ */ new Set();
	function x8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var S8 = F.d;
	F.d = {
		f: function() {
			var e = S8.f(), t = E2();
			return e || t;
		},
		r: function(e) {
			var t = or(e);
			t !== null && t.tag === 5 && t.type === "form" ? _h(t) : S8.r(e);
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
				var i = "link[rel=\"preload\"][as=\"" + ei(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ei(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ei(n.imageSizes) + "\"]")) : i += "[href=\"" + ei(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = E8(e);
						break;
					case "script": a = rx(e);
				}
				if (!(y8.has(a) || (e = T({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), y8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(ex(a)) || t === "script" && r.querySelector(ix(a))))) {
					var o = r.createElement("link");
					u6(o, "link", e), t === "style" && (o[rr] = !0, o.onload = o.onerror = function() {
						ur(o);
					}), lr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			S8.m(e, t);
			var n = C8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ei(r) + "\"][href=\"" + ei(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = rx(e);
				}
				if (!y8.has(a) && (e = T({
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
					r = n.createElement("link"), u6(r, "link", e), lr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			S8.X(e, t);
			var n = C8;
			if (n && e) {
				var r = cr(n).hoistableScripts, i = rx(e), a = r.get(i);
				a || ((a = n.querySelector(ix(i))) || (e = T({
					src: e,
					async: !0
				}, t), (t = y8.get(i)) && cx(e, t), a = n.createElement("script"), lr(a), u6(a, "link", e), n.head.appendChild(a)), a = {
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
				var i = cr(r).hoistableStyles, a = E8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(ex(a))) s.loading = 5;
					else {
						e = T({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = y8.get(a)) && sx(e, n);
						var c = o = r.createElement("link");
						lr(c), u6(c, "link", e), c._p = new Promise(function(e, t) {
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
				var r = cr(n).hoistableScripts, i = rx(e), a = r.get(i);
				a || ((a = n.querySelector(ix(i))) || (e = T({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = y8.get(i)) && cx(e, t), a = n.createElement("script"), lr(a), u6(a, "link", e), n.head.appendChild(a)), a = {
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
			var i = ei(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), b8.has(i) || (b8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), u6(t, "link", e), lr(t), r.head.appendChild(t)));
		}
	}
	function T8(e, t, n, r) {
		var a = (a = Ce.current) ? x8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = E8(n.href), t = cr(a).hoistableStyles, (r = t.get(n)) || (r = {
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
					var o = cr(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(ex(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = y8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, y8.set(e, o)), nx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = rx(n), t = cr(a).hoistableScripts, (r = t.get(n)) || (r = {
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
			default: throw Error(i(444, e));
		}
	}
	function E8(e) {
		return "href=\"" + ei(e) + "\"";
	}
	function ex(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function tx(e) {
		return T({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function nx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[rr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[rr] = !0, t.onload = t.onerror = ur.bind(null, t), u6(t, "link", n), lr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function rx(e) {
		return "[src=\"" + ei(e) + "\"]";
	}
	function ix(e) {
		return "script[async]" + e;
	}
	function ax(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + ei(n.href) + "\"]");
				if (r) return t.instance = r, lr(r), r;
				var a = T({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), lr(r), u6(r, "style", a), ox(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = E8(n.href);
				var o = e.querySelector(ex(a));
				if (o) return t.state.loading |= 4, t.instance = o, lr(o), o;
				r = tx(n), (a = y8.get(a)) && sx(r, a), o = (e.ownerDocument || e).createElement("link"), lr(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), u6(o, "link", r), t.state.loading |= 4, ox(o, n.precedence, e), t.instance = o;
			case "script": return o = rx(n.src), (a = e.querySelector(ix(o))) ? (t.instance = a, lr(a), a) : (r = n, (a = y8.get(o)) && (r = T({}, n), cx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), lr(a), u6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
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
			if (!(a[nr] || a[Sn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = yx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, lr(a);
					return;
				}
				a = t.ownerDocument || t, r = tx(r), (i = y8.get(i)) && sx(r, i), a = a.createElement("link"), lr(a);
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
		$$typeof: te,
		Provider: null,
		Consumer: null,
		_currentValue: he,
		_currentValue2: he,
		_threadCount: 0
	};
	function Tx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fn(0), this.hiddenUpdates = fn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Ex(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = Cc : Cc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = af(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = of(e, r, t)) !== null && (x2(n, e, t), sf(n, e, t));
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
			var t = bc(e, 67108864);
			t !== null && x2(t, e, 67108864), t5(e, 67108864);
		}
	}
	function r5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = v2();
			t = _n(t);
			var n = bc(e, t);
			n !== null && x2(n, e, t), t5(e, t);
		}
	}
	var i5 = !0;
	function a5(e, t, n, r) {
		var i = P.T;
		P.T = null;
		var a = F.p;
		try {
			F.p = 2, s5(e, t, n, r);
		} finally {
			F.p = a, P.T = i;
		}
	}
	function o5(e, t, n, r) {
		var i = P.T;
		P.T = null;
		var a = F.p;
		try {
			F.p = 8, s5(e, t, n, r);
		} finally {
			F.p = a, P.T = i;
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
					var a = or(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = on(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Et(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									l3(a), !(q & 6) && (r2 = mt() + 500, u3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = bc(a, 2)) !== null && x2(s, a, 2), E2(), t5(a, 2);
					}
					if ((a = c5(r)) === null && e6(e, t, r, l5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else e6(e, t, r, null, n);
		}
	}
	function c5(e) {
		return e = gi(e), u5(e);
	}
	var l5 = null;
	function u5(e) {
		if (l5 = null, (e = ar(e)) !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = c(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = u(t)) !== null) return e;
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
			case "message": switch (ht()) {
				case gt: return 2;
				case _t: return 8;
				case vt:
				case yt: return 32;
				case bt: return 268435456;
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
		}, t !== null && (t = or(t)) !== null && n5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function S5(e) {
		var t = ar(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = c(n)) !== null) {
						e.blockedOn = t, bn(e.priority, function() {
							r5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = u(n)) !== null) {
						e.blockedOn = t, bn(e.priority, function() {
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
				hi = r, n.target.dispatchEvent(r), hi = null;
			} else return (t = or(n)) !== null && n5(t), e.blockedOn = n, !1;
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
	function E5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, f5 || (f5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, T5)));
	}
	var e7 = null;
	function t7(e) {
		e7 !== e && (e7 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			e7 === e && (e7 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (u5(r || n) === null) continue;
					break;
				}
				var a = or(n);
				a !== null && (e.splice(t, 3), t -= 3, hh(a, {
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
			var i = n[r], a = n[r + 1], o = i[Cn] || null;
			if (typeof a == "function") o || t7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Cn] || null) s = o.formAction;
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
		if (t === null) throw Error(i(409));
		Ex(t.current, v2(), e, t, null, null);
	}, a7.prototype.unmount = i7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Ex(e.current, 2, null, e, null, null), E2(), t[wn] = null;
		}
	}, a7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = yn();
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
	if (o7 !== "19.3.1") throw Error(i(527, o7, "19.3.1"));
	F.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = o(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var a = n.return;
				if (a === null) break;
				var s = a.alternate;
				if (s === null) {
					if ((r = a.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (a.child === s.child) {
					for (s = a.child; s;) {
						if (s === n) return d(a), e;
						if (s === r) return d(a), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = a, r = s;
				else {
					for (var c = !1, l = a.child; l;) {
						if (l === n) {
							c = !0, n = a, r = s;
							break;
						}
						if (l === r) {
							c = !0, r = a, n = s;
							break;
						}
						l = l.sibling;
					}
					if (!c) {
						for (l = s.child; l;) {
							if (l === n) {
								c = !0, n = s, r = a;
								break;
							}
							if (l === r) {
								c = !0, r = s, n = a;
								break;
							}
							l = l.sibling;
						}
						if (!c) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode;
	};
	var s7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: P,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var c7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!c7.isDisabled && c7.supportsFiber) try {
			Ct = c7.inject(s7), wt = c7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = dg, o = fg, s = pg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Tx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Tc(3, null, null, t), e.current = a, a.stateNode = e, t = Su(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, nf(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, r7), e[wn] = t.current, T3(e), new i7(t);
	};
})), 
// node_modules/react-dom/client.js
t = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = c();
})), 
// node_modules/gsap/gsap-core.js
u = dr(), d = t();
function f(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function p(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
var m = {
	autoSleep: 120,
	force3D: "auto",
	nullTargetWarn: 1,
	units: { lineHeight: "" }
}, h = {
	duration: .5,
	overwrite: !1,
	delay: 0
}, g, _, v, y = 1e8, b = 1 / y, x = Math.PI * 2, S = x / 4, C = 0, w = Math.sqrt, T = Math.cos, E = Math.sin, D = function(e) {
	return typeof e == "string";
}, O = function(e) {
	return typeof e == "function";
}, k = function(e) {
	return typeof e == "number";
}, ee = function(e) {
	return e === void 0;
}, A = function(e) {
	return typeof e == "object";
}, j = function(e) {
	return e !== !1;
}, te = function() {
	return typeof window < "u";
}, ne = function(e) {
	return O(e) || D(e);
}, re = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {}, M = Array.isArray, ie = /random\([^)]+\)/g, N = /,\s*/g, ae = /(?:-?\.?\d|\.)+/gi, oe = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, se = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, ce = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, le = /[+-]=-?[.\d]+/, ue = /[^,'"\[\]\s]+/gi, de = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, fe, pe, me, P, F = {}, he = {}, ge, _e = function(e) {
	return (he = St(e, F)) && po;
}, ve = function(e, t) {
	return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()");
}, ye = function(e, t) {
	return !t && console.warn(e);
}, be = function(e, t) {
	return e && (F[e] = t) && he && (he[e] = t) || F;
}, xe = function() {
	return 0;
}, Se = {
	suppressEvents: !0,
	isStart: !0,
	kill: !1
}, Ce = {
	suppressEvents: !0,
	kill: !1
}, we = { suppressEvents: !0 }, Te = {}, Ee = [], et = {}, tt, nt = {}, rt = {}, it = 30, at = [], ot = "", st = function(e) {
	var t = e[0], n, r;
	if (A(t) || O(t) || (e = [e]), !(n = (t._gsap || {}).harness)) {
		for (r = at.length; r-- && !at[r].targetTest(t););
		n = at[r];
	}
	for (r = e.length; r--;) e[r] && (e[r]._gsap || (e[r]._gsap = new Si(e[r], n))) || e.splice(r, 1);
	return e;
}, ct = function(e) {
	return e._gsap || st(or(e))[0]._gsap;
}, lt = function(e, t, n) {
	return (n = e[t]) && O(n) ? e[t]() : ee(n) && e.getAttribute && e.getAttribute(t) || n;
}, ut = function(e, t) {
	return (e = e.split(",")).forEach(t) || e;
}, dt = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
}, ft = function(e) {
	return Math.round(e * 1e7) / 1e7 || 0;
}, pt = function(e, t) {
	var n = t.charAt(0), r = parseFloat(t.substr(2));
	return e = parseFloat(e), n === "+" ? e + r : n === "-" ? e - r : n === "*" ? e * r : e / r;
}, mt = function(e, t) {
	for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
	return r < n;
}, ht = function() {
	var e = Ee.length, t = Ee.slice(0), n, r;
	for (et = {}, Ee.length = 0, n = 0; n < e; n++) (r = t[n]) && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, gt = function(e) {
	return !!(e._initted || e._startAt || e.add);
}, _t = function(e, t, n, r) {
	Ee.length && !_ && ht(), e.render(t, n, r || !!(_ && t < 0 && gt(e))), Ee.length && !_ && ht();
}, vt = function(e) {
	var t = parseFloat(e);
	return (t || t === 0) && (e + "").match(ue).length < 2 ? t : D(e) ? e.trim() : e;
}, yt = function(e) {
	return e;
}, bt = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
}, xt = function(e) {
	return function(t, n) {
		for (var r in n) r in t || r === "duration" && e || r === "ease" || (t[r] = n[r]);
	};
}, St = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, Ct = function e(t, n) {
	for (var r in n) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (t[r] = A(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
	return t;
}, wt = function(e, t) {
	var n = {}, r;
	for (r in e) r in t || (n[r] = e[r]);
	return n;
}, Tt = function(e) {
	var t = e.parent || fe, n = e.keyframes ? xt(M(e.keyframes)) : bt;
	if (j(e.inherit)) for (; t;) n(e, t.vars.defaults), t = t.parent || t._dp;
	return e;
}, Et = function(e, t) {
	for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
	return n < 0;
}, en = function(e, t, n, r, i) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var a = e[r], o;
	if (i) for (o = t[i]; a && a[i] > o;) a = a._prev;
	return a ? (t._next = a._next, a._next = t) : (t._next = e[n], e[n] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = a, t.parent = t._dp = e, t;
}, tn = function(e, t, n, r) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var i = t._prev, a = t._next;
	i ? i._next = a : e[n] === t && (e[n] = a), a ? a._prev = i : e[r] === t && (e[r] = i), t._next = t._prev = t.parent = null;
}, nn = function(e, t) {
	e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
}, rn = function(e, t) {
	if (e && (!t || t._end > e._dur || t._start < 0)) for (var n = e; n;) n._dirty = 1, n = n.parent;
	return e;
}, an = function(e) {
	for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
	return e;
}, on = function(e, t, n, r) {
	return e._startAt && (_ ? e._startAt.revert(Ce) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r));
}, sn = function e(t) {
	return !t || t._ts && e(t.parent);
}, cn = function(e) {
	return e._repeat ? ln(e._tTime, e = e.duration() + e._rDelay) * e : 0;
}, ln = function(e, t) {
	var n = Math.floor(e = ft(e / t));
	return e && n === e ? n - 1 : n;
}, un = function(e, t) {
	return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
}, dn = function(e) {
	return e._end = ft(e._start + (e._tDur / Math.abs(e._ts || e._rts || b) || 0));
}, fn = function(e, t) {
	var n = e._dp;
	return n && n.smoothChildTiming && e._ts && (e._start = ft(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), dn(e), n._dirty || rn(n, e)), e;
}, pn = function(e, t) {
	var n;
	if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = un(e.rawTime(), t), !t._dur || er(0, t.totalDuration(), n) - t._tTime > b) && t.render(n, !0), rn(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
		if (e._dur < e.duration()) for (n = e; n._dp;) n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
		e._zTime = -b;
	}
}, mn = function(e, t, n, r) {
	return t.parent && nn(t), t._start = ft((k(n) ? n : !n && vn(t) && (!e._last || e._last._start >= e._time) ? e._last ? e._last._start : e._time : n || e !== fe ? wn(e, n, t) : e._time) + t._delay), t._end = ft(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), en(e, t, "_first", "_last", e._sort ? "_start" : 0), vn(t) || (e._recent = t), r || pn(e, t), e._ts < 0 && fn(e, e._tTime), e;
}, hn = function(e, t) {
	return (F.ScrollTrigger || ve("scrollTrigger", t)) && F.ScrollTrigger.create(t, e);
}, gn = function(e, t, n, r, i) {
	if (ia(e, t, i), !e._initted) return 1;
	if (!n && e._pt && !_ && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && tt !== li.frame) return Ee.push(e), e._lazy = [i, r], 1;
}, _n = function e(t) {
	var n = t.parent;
	return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
}, vn = function(e) {
	var t = e.data;
	return t === "isFromStart" || t === "isStart";
}, yn = function(e, t, n, r) {
	var i = e.ratio, a = t < 0 || !t && (!e._start && _n(e) && (e._initted || !vn(e)) || (e._ts < 0 || e._dp._ts < 0) && !vn(e)) ? 0 : 1, o = e._rDelay, s = 0, c, l, u;
	if (o && e._repeat && (s = er(0, e._tDur, t), l = ln(s, o), e._yoyo && l & 1 && (a = 1 - a), l !== ln(e._tTime, o) && (i = 1 - a, e.vars.repeatRefresh && e._initted && e.invalidate())), a !== i || _ || r || e._zTime === b || !t && e._zTime) {
		if (!e._initted && gn(e, t, r, n, s)) return;
		for (u = e._zTime, e._zTime = t || (n ? b : 0), n ||= t && !u, e.ratio = a, e._from && (a = 1 - a), e._time = 0, e._tTime = s, c = e._pt; c;) c.r(a, c.d), c = c._next;
		t < 0 && on(e, t, n, !0), e._onUpdate && !n && Sr(e, "onUpdate"), s && e._repeat && !n && e.parent && Sr(e, "onRepeat"), (t >= e._tDur || t < 0) && e.ratio === a && (a && nn(e, 1), !n && !_ && (Sr(e, a ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()));
	} else e._zTime ||= t;
}, bn = function(e, t, n) {
	var r;
	if (n > t) for (r = e._first; r && r._start <= n;) {
		if (r.data === "isPause" && r._start > t) return r;
		r = r._next;
	}
	else for (r = e._last; r && r._start >= n;) {
		if (r.data === "isPause" && r._start < t) return r;
		r = r._prev;
	}
}, xn = function(e, t, n, r) {
	var i = e._repeat, a = ft(t) || 0, o = e._tTime / e._tDur;
	return o && !r && (e._time *= a / e._dur), e._dur = a, e._tDur = i ? i < 0 ? 1e10 : ft(a * (i + 1) + e._rDelay * i) : a, o > 0 && !r && fn(e, e._tTime = e._tDur * o), e.parent && dn(e), n || rn(e.parent, e), e;
}, Sn = function(e) {
	return e instanceof wi ? rn(e) : xn(e, e._dur);
}, Cn = {
	_start: 0,
	endTime: xe,
	totalDuration: xe
}, wn = function e(t, n, r) {
	var i = t.labels, a = t._recent || Cn, o = t.duration() >= y ? a.endTime(!1) : t._dur, s, c, l;
	return D(n) && (isNaN(n) || n in i) ? (c = n.charAt(0), l = n.substr(-1) === "%", s = n.indexOf("="), c === "<" || c === ">" ? (s >= 0 && (n = n.replace(/=/, "")), (c === "<" ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o), i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)), l && r && (c = c / 100 * (M(r) ? r[0] : r).totalDuration()), s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n;
}, Tn = function(e, t, n) {
	var r = k(t[1]), i = (r ? 2 : 1) + (e < 2 ? 0 : 1), a = t[i], o, s;
	if (r && (a.duration = t[1]), a.parent = n, e) {
		for (o = a, s = n; s && !("immediateRender" in o);) o = s.vars.defaults || {}, s = j(s.vars.inherit) && s.parent;
		a.immediateRender = j(o.immediateRender), e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1];
	}
	return new da(t[0], a, t[i + 1]);
}, En = function(e, t) {
	return e || e === 0 ? t(e) : t;
}, er = function(e, t, n) {
	return n < e ? e : n > t ? t : n;
}, tr = function(e, t) {
	return !D(e) || !(t = de.exec(e)) ? "" : t[1];
}, n = function(e, t, n) {
	return En(n, function(n) {
		return er(e, t, n);
	});
}, rr = [].slice, ir = function(e, t) {
	return e && A(e) && "length" in e && (!t && !e.length || e.length - 1 in e && A(e[0])) && !e.nodeType && e !== pe;
}, ar = function(e, t, n) {
	return n === void 0 && (n = []), e.forEach(function(e) {
		var r;
		return D(e) && !t || ir(e, 1) ? (r = n).push.apply(r, or(e)) : n.push(e);
	}) || n;
}, or = function(e, t, n) {
	return v && !t && v.selector ? v.selector(e) : D(e) && !n && (me || !ui()) ? rr.call((t || P).querySelectorAll(e), 0) : M(e) ? ar(e, n) : ir(e) ? rr.call(e, 0) : e ? [e] : [];
}, sr = function(e) {
	return e = or(e)[0] || ye("Invalid scope") || {}, function(t) {
		var n = e.current || e.nativeElement || e;
		return or(t, n.querySelectorAll ? n : n === e ? ye("Invalid scope") || P.createElement("div") : e);
	};
}, cr = function(e) {
	return e.sort(function() {
		return .5 - Math.random();
	});
}, lr = function(e) {
	if (O(e)) return e;
	var t = A(e) ? e : { each: e }, n = _i(t.ease), r = t.from || 0, i = parseFloat(t.base) || 0, a = {}, o = r > 0 && r < 1, s = isNaN(r) || o, c = t.axis, l = r, u = r;
	return D(r) ? l = u = {
		center: .5,
		edges: .5,
		end: 1
	}[r] || 0 : !o && s && (l = r[0], u = r[1]), function(e, o, d) {
		var f = (d || t).length, p = a[f], m, h, g, _, v, b, x, S, C;
		if (!p) {
			if (!(C = t.grid === "auto" ? 0 : (t.grid || [1, y])[1])) {
				for (x = -1e8; x < (x = d[C++].getBoundingClientRect().left) && C < f;);
				C < f && C--;
			}
			for (p = a[f] = [], m = s ? Math.min(C, f) * l - .5 : r % C, h = C === y ? 0 : s ? f * u / C - .5 : r / C | 0, x = 0, S = y, b = 0; b < f; b++) g = b % C - m, _ = h - (b / C | 0), p[b] = v = c ? Math.abs(c === "y" ? _ : g) : w(g * g + _ * _), v > x && (x = v), v < S && (S = v);
			r === "random" && cr(p), p.max = x - S, p.min = S, p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (C > f ? f - 1 : c ? c === "y" ? f / C : C : Math.max(C, f / C)) || 0) * (r === "edges" ? -1 : 1), p.b = f < 0 ? i - f : i, p.u = tr(t.amount || t.each) || 0, n = n && f < 0 ? gi(n) : n;
		}
		return f = (p[e] - p.min) / p.max || 0, ft(p.b + (n ? n(f) : f) * p.v) + p.u;
	};
}, ur = function(e) {
	var t = 10 ** ((e + "").split(".")[1] || "").length;
	return function(n) {
		var r = ft(Math.round(parseFloat(n) / e) * e * t);
		return (r - r % 1) / t + (k(n) ? 0 : tr(n));
	};
}, r = function(e, t) {
	var n = M(e), r, i;
	return !n && A(e) && (r = n = e.radius || y, e.values ? (e = or(e.values), (i = !k(e[0])) && (r *= r)) : e = ur(e.increment)), En(t, n ? O(e) ? function(t) {
		return i = e(t), Math.abs(i - t) <= r ? i : t;
	} : function(t) {
		for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = y, s = 0, c = e.length, l, u; c--;) i ? (l = e[c].x - n, u = e[c].y - a, l = l * l + u * u) : l = Math.abs(e[c] - n), l < o && (o = l, s = c);
		return s = !r || o <= r ? e[s] : t, i || s === t || k(t) ? s : s + tr(t);
	} : ur(e));
}, fr = function(e, t, n, r) {
	return En(M(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
		return M(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + "").length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r;
	});
}, pr = function() {
	var e = [...arguments];
	return function(t) {
		return e.reduce(function(e, t) {
			return t(e);
		}, t);
	};
}, mr = function(e, t) {
	return function(n) {
		return e(parseFloat(n)) + (t || tr(n));
	};
}, hr = function(e, t, n) {
	return yr(e, t, 0, 1, n);
}, gr = function(e, t, n) {
	return En(n, function(n) {
		return e[~~t(n)];
	});
}, _r = function e(t, n, r) {
	var i = n - t;
	return M(t) ? gr(t, e(0, t.length), n) : En(r, function(e) {
		return (i + (e - t) % i) % i + t;
	});
}, vr = function e(t, n, r) {
	var i = n - t, a = i * 2;
	return M(t) ? gr(t, e(0, t.length - 1), n) : En(r, function(e) {
		return e = (a + (e - t) % a) % a || 0, t + (e > i ? a - e : e);
	});
}, I = function(e) {
	return e.replace(ie, function(e) {
		var t = e.indexOf("[") + 1, n = e.substring(t || 7, t ? e.indexOf("]") : e.length - 1).split(N);
		return fr(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5);
	});
}, yr = function(e, t, n, r, i) {
	var a = t - e, o = r - n;
	return En(i, function(t) {
		return n + ((t - e) / a * o || 0);
	});
}, br = function e(t, n, r, i) {
	var a = isNaN(t + n) ? 0 : function(e) {
		return (1 - e) * t + e * n;
	};
	if (!a) {
		var o = D(t), s = {}, c, l, u, d, f;
		if (r === !0 && (i = 1) && (r = null), o) t = { p: t }, n = { p: n };
		else if (M(t) && !M(n)) {
			for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
			d--, a = function(e) {
				e *= d;
				var t = Math.min(f, ~~e);
				return u[t](e - t);
			}, r = n;
		} else i || (t = St(M(t) ? [] : {}, t));
		if (!u) {
			for (c in n) Ei.call(s, t, c, "get", n[c]);
			a = function(e) {
				return ba(e, s) || (o ? t.p : t);
			};
		}
	}
	return En(r, a);
}, xr = function(e, t, n) {
	var r = e.labels, i = y, a, o, s;
	for (a in r) (o = r[a] - t) < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a, i = o);
	return s;
}, Sr = function(e, t, n) {
	var r = e.vars, i = r[t], a = v, o = e._ctx, s, c, l;
	if (i) return s = r[t + "Params"], c = r.callbackScope || e, n && Ee.length && ht(), o && (v = o), l = s ? i.apply(c, s) : i.call(c), v = a, l;
}, Cr = function(e) {
	return nn(e), e.scrollTrigger && e.scrollTrigger.kill(!!_), e.progress() < 1 && Sr(e, "onInterrupt"), e;
}, wr, Tr = [], Er = function(e) {
	if (e) {
		if (e = !e.name && e.default || e, te() || e.headless) {
			var t = e.name, n = O(e), r = t && !n && e.init ? function() {
				this._props = [];
			} : e, i = {
				init: xe,
				render: ba,
				add: Ei,
				kill: Sa,
				modifier: xa,
				rawVars: 0
			}, a = {
				targetTest: 0,
				get: 0,
				getSetter: ga,
				aliases: {},
				register: 0
			};
			if (ui(), e !== r) {
				if (nt[t]) return;
				bt(r, bt(wt(e, i), a)), St(r.prototype, St(i, wt(e, a))), nt[r.prop = t] = r, e.targetTest && (at.push(r), Te[t] = 1), t = (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin";
			}
			be(t, r), e.register && e.register(po, r, Ta);
		} else Tr.push(e);
	}
}, L = 255, ei = {
	aqua: [
		0,
		L,
		L
	],
	lime: [
		0,
		L,
		0
	],
	silver: [
		192,
		192,
		192
	],
	black: [
		0,
		0,
		0
	],
	maroon: [
		128,
		0,
		0
	],
	teal: [
		0,
		128,
		128
	],
	blue: [
		0,
		0,
		L
	],
	navy: [
		0,
		0,
		128
	],
	white: [
		L,
		L,
		L
	],
	olive: [
		128,
		128,
		0
	],
	yellow: [
		L,
		L,
		0
	],
	orange: [
		L,
		165,
		0
	],
	gray: [
		128,
		128,
		128
	],
	purple: [
		128,
		0,
		128
	],
	green: [
		0,
		128,
		0
	],
	red: [
		L,
		0,
		0
	],
	pink: [
		L,
		192,
		203
	],
	cyan: [
		0,
		L,
		L
	],
	transparent: [
		L,
		L,
		L,
		0
	]
}, ti = function(e, t, n) {
	return ((e += e < 0 ? 1 : e > 1 ? -1 : 0) * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * L + .5 | 0;
}, ni = function(e, t, n) {
	var r = e ? k(e) ? [
		e >> 16,
		e >> 8 & L,
		e & L
	] : 0 : ei.black, i, a, o, s, c, l, u, d, f, p;
	if (!r) {
		if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), ei[e]) r = ei[e];
		else if (e.charAt(0) === "#") {
			if (e.length < 6 && (i = e.charAt(1), a = e.charAt(2), o = e.charAt(3), e = "#" + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9) return r = parseInt(e.substr(1, 6), 16), [
				r >> 16,
				r >> 8 & L,
				r & L,
				parseInt(e.substr(7), 16) / 255
			];
			e = parseInt(e.substr(1), 16), r = [
				e >> 16,
				e >> 8 & L,
				e & L
			];
		} else if (e.substr(0, 3) === "hsl") {
			if (r = p = e.match(ae), !t) s = r[0] % 360 / 360, c = r[1] / 100, l = r[2] / 100, a = l <= .5 ? l * (c + 1) : l + c - l * c, i = l * 2 - a, r.length > 3 && (r[3] *= 1), r[0] = ti(s + 1 / 3, i, a), r[1] = ti(s, i, a), r[2] = ti(s - 1 / 3, i, a);
			else if (~e.indexOf("=")) return r = e.match(oe), n && r.length < 4 && (r[3] = 1), r;
		} else r = e.match(ae) || ei.transparent;
		r = r.map(Number);
	}
	return t && !p && (i = r[0] / L, a = r[1] / L, o = r[2] / L, u = Math.max(i, a, o), d = Math.min(i, a, o), l = (u + d) / 2, u === d ? s = c = 0 : (f = u - d, c = l > .5 ? f / (2 - u - d) : f / (u + d), s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4, s *= 60), r[0] = ~~(s + .5), r[1] = ~~(c * 100 + .5), r[2] = ~~(l * 100 + .5)), n && r.length < 4 && (r[3] = 1), r;
}, ri = function(e) {
	var t = [], n = [], r = -1;
	return e.split(ai).forEach(function(e) {
		var i = e.match(se) || [];
		t.push.apply(t, i), n.push(r += i.length + 1);
	}), t.c = n, t;
}, ii = function(e, t, n) {
	var r = "", i = (e + r).match(ai), a = t ? "hsla(" : "rgba(", o = 0, s, c, l, u;
	if (!i) return e;
	if (i = i.map(function(e) {
		return (e = ni(e, t, 1)) && a + (t ? e[0] + "," + e[1] + "%," + e[2] + "%," + e[3] : e.join(",")) + ")";
	}), n && (l = ri(e), (s = n.c).join(r) !== l.c.join(r))) for (c = e.replace(ai, "1").split(se), u = c.length - 1; o < u; o++) r += c[o] + (~s.indexOf(o) ? i.shift() || a + "0,0,0,0)" : (l.length ? l : i.length ? i : n).shift());
	if (!c) for (c = e.split(ai), u = c.length - 1; o < u; o++) r += c[o] + i[o];
	return r + c[u];
}, ai = function() {
	var e = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", t;
	for (t in ei) e += "|" + t + "\\b";
	return RegExp(e + ")", "gi");
}(), oi = /hsl[a]?\(/, si = function(e) {
	var t = e.join(" "), n;
	if (ai.lastIndex = 0, ai.test(t)) return n = oi.test(t), e[1] = ii(e[1], n), e[0] = ii(e[0], n, ri(e[1])), !0;
}, ci, li = function() {
	var e = Date.now, t = 500, n = 33, r = e(), i = r, a = 1e3 / 240, o = a, s = [], c, l, u, d, f, p, m = function u(m) {
		var h = e() - i, g = m === !0, _, v, y, b;
		if ((h > t || h < 0) && (r += h - n), i += h, y = i - r, ((_ = y - o) > 0 || g) && (b = ++d.frame, f = y - d.time * 1e3, d.time = y /= 1e3, o += _ + (_ >= a ? 0 : a - _), v = 1), g || (c = l(u)), v) for (p = 0; p < s.length; p++) s[p](y, f, b, m);
	};
	return d = {
		time: 0,
		frame: 0,
		tick: function() {
			m(!0);
		},
		deltaRatio: function(e) {
			return f / (1e3 / (e || 60));
		},
		wake: function() {
			ge && (!me && te() && (pe = me = window, P = pe.document || {}, F.gsap = po, (pe.gsapVersions || (pe.gsapVersions = [])).push(po.version), _e(he || pe.GreenSockGlobals || !pe.gsap && pe || {}), Tr.forEach(Er)), u = typeof requestAnimationFrame < "u" && requestAnimationFrame, c && d.sleep(), l = u || function(e) {
				return setTimeout(e, o - d.time * 1e3 + 1 | 0);
			}, ci = 1, m(2));
		},
		sleep: function() {
			(u ? cancelAnimationFrame : clearTimeout)(c), ci = 0, l = xe;
		},
		lagSmoothing: function(e, r) {
			t = e || 1e400, n = Math.min(r || 33, t);
		},
		fps: function(e) {
			a = 1e3 / (e || 240), o = d.time * 1e3 + a;
		},
		add: function(e, t, n) {
			var r = t ? function(t, n, i, a) {
				e(t, n, i, a), d.remove(r);
			} : e;
			return d.remove(e), s[n ? "unshift" : "push"](r), ui(), r;
		},
		remove: function(e, t) {
			~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--;
		},
		_listeners: s
	};
}(), ui = function() {
	return !ci && li.wake();
}, R = {}, di = /^[\d.\-M][\d.\-,\s]/, fi = /["']/g, pi = function(e) {
	for (var t = {}, n = e.substr(1, e.length - 3).split(":"), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++) s = n[i], o = i === a - 1 ? s.length : s.lastIndexOf(","), c = s.substr(0, o), t[r] = isNaN(c) ? c.replace(fi, "").trim() : +c, r = s.substr(o + 1).trim();
	return t;
}, mi = function(e) {
	var t = e.indexOf("(") + 1, n = e.indexOf(")"), r = e.indexOf("(", t);
	return e.substring(t, ~r && r < n ? e.indexOf(")", n + 1) : n);
}, hi = function(e) {
	var t = (e + "").split("("), n = R[t[0]];
	return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf("{") ? [pi(t[1])] : mi(e).split(",").map(vt)) : R._CE && di.test(e) ? R._CE("", e) : n;
}, gi = function(e) {
	return function(t) {
		return 1 - e(1 - t);
	};
}, _i = function(e, t) {
	return e && (O(e) ? e : R[e] || hi(e)) || t;
}, vi = function(e, t, n, r) {
	n === void 0 && (n = function(e) {
		return 1 - t(1 - e);
	}), r === void 0 && (r = function(e) {
		return e < .5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2;
	});
	var i = {
		easeIn: t,
		easeOut: n,
		easeInOut: r
	}, a;
	return ut(e, function(e) {
		for (var t in R[e] = F[e] = i, R[a = e.toLowerCase()] = n, i) R[a + (t === "easeIn" ? ".in" : t === "easeOut" ? ".out" : ".inOut")] = R[e + "." + t] = i[t];
	}), i;
}, yi = function(e) {
	return function(t) {
		return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2;
	};
}, bi = function e(t, n, r) {
	var i = n >= 1 ? n : 1, a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1), o = a / x * (Math.asin(1 / i) || 0), s = function(e) {
		return e === 1 ? 1 : i * 2 ** (-10 * e) * E((e - o) * a) + 1;
	}, c = t === "out" ? s : t === "in" ? function(e) {
		return 1 - s(1 - e);
	} : yi(s);
	return a = x / a, c.config = function(n, r) {
		return e(t, n, r);
	}, c;
}, xi = function e(t, n) {
	n === void 0 && (n = 1.70158);
	var r = function(e) {
		return e ? --e * e * ((n + 1) * e + n) + 1 : 0;
	}, i = t === "out" ? r : t === "in" ? function(e) {
		return 1 - r(1 - e);
	} : yi(r);
	return i.config = function(n) {
		return e(t, n);
	}, i;
};
ut("Linear,Quad,Cubic,Quart,Quint,Strong", function(e, t) {
	var n = t < 5 ? t + 1 : t;
	vi(e + ",Power" + (n - 1), t ? function(e) {
		return e ** +n;
	} : function(e) {
		return e;
	}, function(e) {
		return 1 - (1 - e) ** n;
	}, function(e) {
		return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2;
	});
}), R.Linear.easeNone = R.none = R.Linear.easeIn, vi("Elastic", bi("in"), bi("out"), bi()), (function(e, t) {
	var n = 1 / t, r = 2 * n, i = 2.5 * n, a = function(a) {
		return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375;
	};
	vi("Bounce", function(e) {
		return 1 - a(1 - e);
	}, a);
})(7.5625, 2.75), vi("Expo", function(e) {
	return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e);
}), vi("Circ", function(e) {
	return -(w(1 - e * e) - 1);
}), vi("Sine", function(e) {
	return e === 1 ? 1 : -T(e * S) + 1;
}), vi("Back", xi("in"), xi("out"), xi()), R.SteppedEase = R.steps = F.SteppedEase = { config: function(e, t) {
	e === void 0 && (e = 1);
	var n = 1 / e, r = e + +!t, i = +!!t, a = 1 - b;
	return function(e) {
		return ((r * er(0, a, e) | 0) + i) * n;
	};
} }, h.ease = R["quad.out"], ut("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(e) {
	return ot += e + "," + e + "Params,";
});
var Si = function(e, t) {
	this.id = C++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : lt, this.set = t ? t.getSetter : ga;
}, Ci = /*#__PURE__*/ function() {
	function e(e) {
		this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === 1e400 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, xn(this, +e.duration, 1, 1), this.data = e.data, v && (this._ctx = v, v.data.push(this)), ci || li.wake();
	}
	var t = e.prototype;
	return t.delay = function(e) {
		return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay;
	}, t.duration = function(e) {
		return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur;
	}, t.totalDuration = function(e) {
		return arguments.length ? (this._dirty = 0, xn(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
	}, t.totalTime = function(e, t) {
		if (ui(), !arguments.length) return this._tTime;
		var n = this._dp;
		if (n && n.smoothChildTiming && this._ts) {
			for (fn(this, e), !n._dp || n.parent || pn(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
			!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && mn(this._dp, this, this._start - this._delay);
		}
		return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === b || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), _t(this, e, t)), this;
	}, t.time = function(e, t) {
		return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + cn(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time;
	}, t.totalProgress = function(e, t) {
		return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
	}, t.progress = function(e, t) {
		return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + cn(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0);
	}, t.iteration = function(e, t) {
		var n = this.duration() + this._rDelay;
		return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? ln(this._tTime, n) + 1 : 1;
	}, t.timeScale = function(e, t) {
		if (!arguments.length) return this._rts === -b ? 0 : this._rts;
		if (this._rts === e) return this;
		var n = this.parent && this._ts ? un(this.parent._time, this) : this._tTime, r = this._rts < 0;
		this._rts = +e || 0, this._ts = this._ps || e === -b ? 0 : this._rts;
		var i = this.totalDuration();
		return (r !== this._rts < 0 || n > 0 && n < i) && this.totalTime(er(-Math.abs(this._delay), i, n), t !== !1), dn(this), an(this);
	}, t.paused = function(e) {
		if (!arguments.length) return this._ps;
		if (this._ps !== e) {
			if (this._ps = e, e) this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
			else {
				ui(), this._ts = this._rts;
				var t = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, n = this.progress() === 1 && Math.abs(this._zTime) !== b, r;
				if (n) for (this._tTime -= b, r = this._first; r;) {
					if (!r._dur && r._zTime < 0 && r._ts && r._start <= t + b) {
						n = !1;
						break;
					}
					r = r._next;
				}
				this.totalTime(t, n);
			}
		}
		return this;
	}, t.startTime = function(e) {
		if (arguments.length) {
			this._start = ft(e);
			var t = this.parent || this._dp;
			return t && (t._sort || !this.parent) && mn(t, this, this._start - this._delay), this;
		}
		return this._start;
	}, t.endTime = function(e) {
		return this._start + (j(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
	}, t.rawTime = function(e) {
		var t = this.parent || this._dp;
		return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? un(t.rawTime(e), this) : this._tTime : this._tTime;
	}, t.revert = function(e) {
		e === void 0 && (e = we);
		var t = _;
		return _ = e, gt(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-.01, e.suppressEvents)), this.data !== "nested" && e.kill !== !1 && this.kill(), _ = t, this;
	}, t.globalTime = function(e) {
		for (var t = this, n = arguments.length ? e : t.rawTime(); t;) n = t._start + n / (Math.abs(t._ts) || 1), t = t._dp;
		return !this.parent && this._sat ? this._sat.globalTime(e) : n;
	}, t.repeat = function(e) {
		return arguments.length ? (this._repeat = e === 1e400 ? -2 : e, Sn(this)) : this._repeat === -2 ? 1e400 : this._repeat;
	}, t.repeatDelay = function(e) {
		if (arguments.length) {
			var t = this._time;
			return this._rDelay = e, Sn(this), t ? this.time(t) : this;
		}
		return this._rDelay;
	}, t.yoyo = function(e) {
		return arguments.length ? (this._yoyo = e, this) : this._yoyo;
	}, t.seek = function(e, t) {
		return this.totalTime(wn(this, e), j(t));
	}, t.restart = function(e, t) {
		return this.play().totalTime(e ? -this._delay : 0, j(t)), this._dur || (this._zTime = -b), this;
	}, t.play = function(e, t) {
		return e != null && this.seek(e, t), this.reversed(!1).paused(!1);
	}, t.reverse = function(e, t) {
		return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1);
	}, t.pause = function(e, t) {
		return e != null && this.seek(e, t), this.paused(!0);
	}, t.resume = function() {
		return this.paused(!1);
	}, t.reversed = function(e) {
		return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -b : 0)), this) : this._rts < 0;
	}, t.invalidate = function() {
		return this._initted = this._act = 0, this._zTime = -b, this;
	}, t.isActive = function() {
		var e = this.parent || this._dp, t = this._start, n;
		return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - b);
	}, t.eventCallback = function(e, t, n) {
		var r = this.vars;
		return arguments.length > 1 ? (t ? (r[e] = t, n && (r[e + "Params"] = n), e === "onUpdate" && (this._onUpdate = t)) : delete r[e], this) : r[e];
	}, t.then = function(e) {
		var t = this, n = t._prom;
		return new Promise(function(r) {
			var i = O(e) ? e : yt, a = function() {
				var e = t.then;
				t.then = null, n && n(), O(i) && (i = i(t)) && (i.then || i === t) && (t.then = e), r(i), t.then = e;
			};
			t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a;
		});
	}, t.kill = function() {
		Cr(this);
	}, e;
}();
bt(Ci.prototype, {
	_time: 0,
	_start: 0,
	_end: 0,
	_tTime: 0,
	_tDur: 0,
	_dirty: 0,
	_repeat: 0,
	_yoyo: !1,
	parent: null,
	_initted: !1,
	_rDelay: 0,
	_ts: 1,
	_dp: 0,
	ratio: 0,
	_zTime: -b,
	_prom: 0,
	_ps: !1,
	_rts: 1
});
var wi = /*#__PURE__*/ function(e) {
	p(t, e);
	function t(t, n) {
		var r;
		return t === void 0 && (t = {}), r = e.call(this, t) || this, r.labels = {}, r.smoothChildTiming = !!t.smoothChildTiming, r.autoRemoveChildren = !!t.autoRemoveChildren, r._sort = j(t.sortChildren), fe && mn(t.parent || fe, f(r), n), t.reversed && r.reverse(), t.paused && r.paused(!0), t.scrollTrigger && hn(f(r), t.scrollTrigger), r;
	}
	var n = t.prototype;
	return n.to = function(e, t, n) {
		return Tn(0, arguments, this), this;
	}, n.from = function(e, t, n) {
		return Tn(1, arguments, this), this;
	}, n.fromTo = function(e, t, n, r) {
		return Tn(2, arguments, this), this;
	}, n.set = function(e, t, n) {
		return t.duration = 0, t.parent = this, Tt(t).repeatDelay || (t.repeat = 0), t.immediateRender = !!t.immediateRender, new da(e, t, wn(this, n), 1), this;
	}, n.call = function(e, t, n) {
		return mn(this, da.delayedCall(0, e, t), n);
	}, n.staggerTo = function(e, t, n, r, i, a, o) {
		return n.duration = t, n.stagger = n.stagger || r, n.onComplete = a, n.onCompleteParams = o, n.parent = this, new da(e, n, wn(this, i)), this;
	}, n.staggerFrom = function(e, t, n, r, i, a, o) {
		return n.runBackwards = 1, Tt(n).immediateRender = j(n.immediateRender), this.staggerTo(e, t, n, r, i, a, o);
	}, n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
		return r.startAt = n, Tt(r).immediateRender = j(r.immediateRender), this.staggerTo(e, t, r, i, a, o, s);
	}, n.render = function(e, t, n) {
		var r = this._time, i = this._dirty ? this.totalDuration() : this._tDur, a = this._dur, o = e <= 0 ? 0 : ft(e), s = this._zTime < 0 != e < 0 && (this._initted || !a), c, l, u, d, f, p, m, h, g, v, y, x;
		if (this !== fe && o > i && e >= 0 && (o = i), o !== this._tTime || n || s) {
			if (r !== this._time && a && (o += this._time - r, e += this._time - r), c = o, g = this._start, h = this._ts, p = !h, s && (a || (r = this._zTime), e || !t) && (this._zTime = e), this._repeat) {
				if (y = this._yoyo, f = a + this._rDelay, this._repeat < -1 && e < 0) return this.totalTime(f * 100 + e, t, n);
				if (c = ft(o % f), o === i ? (d = this._repeat, c = a) : (v = ft(o / f), (d = ~~v) && d === v && (c = a, d--), c > a && (c = a)), v = ln(this._tTime, f), !r && this._tTime && v !== d && this._tTime - v * f - this._dur <= 0 && (v = d), y && d & 1 && (c = a - c, x = 1), d !== v && !this._lock) {
					var S = y && v & 1, C = S === (y && d & 1);
					if (d < v && (S = !S), r = S ? 0 : o % a ? a : o, this._lock = 1, this.render(r || (x ? 0 : ft(d * f)), t, !a)._lock = 0, this._tTime = o, !t && this.parent && Sr(this, "onRepeat"), this.vars.repeatRefresh && !x && (this.invalidate()._lock = 1, v = d), r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur, i = this._tDur, C && (this._lock = 2, r = S ? a : -1e-4, this.render(r, !0), this.vars.repeatRefresh && !x && this.invalidate()), this._lock = 0, !this._ts && !p)) return this;
				}
			}
			if (this._hasPause && !this._forcing && this._lock < 2 && (m = bn(this, ft(r), ft(c))) && (o -= c - (c = m._start)), this._tTime = o, this._time = c, this._act = !!h, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = e, r = 0), !r && o && a && !t && !v && (Sr(this, "onStart"), this._tTime !== o)) return this;
			if (c >= r && e >= 0) for (l = this._first; l;) {
				if (u = l._next, (l._act || c >= l._start) && l._ts && m !== l) {
					if (l.parent !== this) return this.render(e, t, n);
					if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n), c !== this._time || !this._ts && !p) {
						m = 0, u && (o += this._zTime = -b);
						break;
					}
				}
				l = u;
			}
			else {
				l = this._last;
				for (var w = e < 0 ? e : c; l;) {
					if (u = l._prev, (l._act || w <= l._end) && l._ts && m !== l) {
						if (l.parent !== this) return this.render(e, t, n);
						if (l.render(l._ts > 0 ? (w - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (w - l._start) * l._ts, t, n || _ && gt(l)), c !== this._time || !this._ts && !p) {
							m = 0, u && (o += this._zTime = w ? -b : b);
							break;
						}
					}
					l = u;
				}
			}
			if (m && !t && (this.pause(), m.render(c >= r ? 0 : -b)._zTime = c >= r ? 1 : -1, this._ts)) return this._start = g, dn(this), this.render(e, t, n);
			this._onUpdate && !t && Sr(this, "onUpdate", !0), (o === i && this._tTime >= this.totalDuration() || !o && r) && (g !== this._start && Math.abs(h) === Math.abs(this._ts) || this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && nn(this, 1), t || e < 0 && !r || !o && !r && i || (Sr(this, o === i && e >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(o < i && this.timeScale() > 0) && this._prom())));
		}
		return this;
	}, n.add = function(e, t) {
		var n = this;
		if (k(t) || (t = wn(this, t, e)), !(e instanceof Ci)) {
			if (M(e)) return e.forEach(function(e) {
				return n.add(e, t);
			}), this;
			if (D(e)) return this.addLabel(e, t);
			if (O(e)) e = da.delayedCall(0, e);
			else return this;
		}
		return this === e ? this : mn(this, e, t);
	}, n.getChildren = function(e, t, n, r) {
		e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -1e8);
		for (var i = [], a = this._first; a;) a._start >= r && (a instanceof da ? t && i.push(a) : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))), a = a._next;
		return i;
	}, n.getById = function(e) {
		for (var t = this.getChildren(1, 1, 1), n = t.length; n--;) if (t[n].vars.id === e) return t[n];
	}, n.remove = function(e) {
		return D(e) ? this.removeLabel(e) : O(e) ? this.killTweensOf(e) : (e.parent === this && tn(this, e), e === this._recent && (this._recent = this._last), rn(this));
	}, n.totalTime = function(t, n) {
		return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = ft(li.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))), e.prototype.totalTime.call(this, t, n), this._forcing = 0, this) : this._tTime;
	}, n.addLabel = function(e, t) {
		return this.labels[e] = wn(this, t), this;
	}, n.removeLabel = function(e) {
		return delete this.labels[e], this;
	}, n.addPause = function(e, t, n) {
		var r = da.delayedCall(0, t || xe, n);
		return r.data = "isPause", this._hasPause = 1, mn(this, r, wn(this, e));
	}, n.removePause = function(e) {
		var t = this._first;
		for (e = wn(this, e); t;) t._start === e && t.data === "isPause" && nn(t), t = t._next;
	}, n.killTweensOf = function(e, t, n) {
		for (var r = this.getTweensOf(e, n), i = r.length; i--;) na !== r[i] && r[i].kill(e, t);
		return this;
	}, n.getTweensOf = function(e, t) {
		for (var n = [], r = or(e), i = this._first, a = k(t), o; i;) i instanceof da ? mt(i._targets, r) && (a ? (!na || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o), i = i._next;
		return n;
	}, n.tweenTo = function(e, t) {
		t ||= {};
		var n = this, r = wn(n, e), i = t, a = i.startAt, o = i.onStart, s = i.onStartParams, c = i.immediateRender, l, u = da.to(n, bt({
			ease: t.ease || "none",
			lazy: !1,
			immediateRender: !1,
			time: r,
			overwrite: "auto",
			duration: t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale()) || b,
			onStart: function() {
				if (n.pause(), !l) {
					var e = t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale());
					u._dur !== e && xn(u, e, 0, 1).render(u._time, !0, !0), l = 1;
				}
				o && o.apply(u, s || []);
			}
		}, t));
		return c ? u.render(0) : u;
	}, n.tweenFromTo = function(e, t, n) {
		return this.tweenTo(t, bt({ startAt: { time: wn(this, e) } }, n));
	}, n.recent = function() {
		return this._recent;
	}, n.nextLabel = function(e) {
		return e === void 0 && (e = this._time), xr(this, wn(this, e));
	}, n.previousLabel = function(e) {
		return e === void 0 && (e = this._time), xr(this, wn(this, e), 1);
	}, n.currentLabel = function(e) {
		return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + b);
	}, n.shiftChildren = function(e, t, n) {
		n === void 0 && (n = 0);
		var r = this._first, i = this.labels, a;
		for (e = ft(e); r;) r._start >= n && (r._start += e, r._end += e), r = r._next;
		if (t) for (a in i) i[a] >= n && (i[a] += e);
		return rn(this);
	}, n.invalidate = function(t) {
		var n = this._first;
		for (this._lock = 0; n;) n.invalidate(t), n = n._next;
		return e.prototype.invalidate.call(this, t);
	}, n.clear = function(e) {
		e === void 0 && (e = !0);
		for (var t = this._first, n; t;) n = t._next, this.remove(t), t = n;
		return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), rn(this);
	}, n.totalDuration = function(e) {
		var t = 0, n = this, r = n._last, i = y, a, o, s;
		if (arguments.length) return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
		if (n._dirty) {
			for (s = n.parent; r;) a = r._prev, r._dirty && r.totalDuration(), (o = r._start) > i && n._sort && r._ts && !n._lock ? (n._lock = 1, mn(n, r, o - r._delay, 1)._lock = 0) : i = o, o < 0 && r._ts && (t -= o, (!s && !n._dp || s && s.smoothChildTiming) && (n._start += ft(o / n._ts), n._time -= o, n._tTime -= o), n.shiftChildren(-o, !1, -1e400), i = 0), r._end > t && r._ts && (t = r._end), r = a;
			xn(n, n === fe && n._time > t ? n._time : t, 1, 1), n._dirty = 0;
		}
		return n._tDur;
	}, t.updateRoot = function(e) {
		if (fe._ts && (_t(fe, un(e, fe)), tt = li.frame), li.frame >= it) {
			it += m.autoSleep || 120;
			var t = fe._first;
			if ((!t || !t._ts) && m.autoSleep && li._listeners.length < 2) {
				for (; t && !t._ts;) t = t._next;
				t || li.sleep();
			}
		}
	}, t;
}(Ci);
bt(wi.prototype, {
	_lock: 0,
	_hasPause: 0,
	_forcing: 0
});
var Ti = function(e, t, n, r, i, a, o) {
	var s = new Ta(this._pt, e, t, 0, 1, ya, null, i), c = 0, l = 0, u, d, f, p, m, h, g, _;
	for (s.b = n, s.e = r, n += "", r += "", (g = ~r.indexOf("random(")) && (r = I(r)), a && (_ = [n, r], a(_, e, t), n = _[0], r = _[1]), d = n.match(ce) || []; u = ce.exec(r);) p = u[0], m = r.substring(c, u.index), f ? f = (f + 1) % 5 : m.substr(-5) === "rgba(" && (f = 1), p !== d[l++] && (h = parseFloat(d[l - 1]) || 0, s._pt = {
		_next: s._pt,
		p: m || l === 1 ? m : ",",
		s: h,
		c: p.charAt(1) === "=" ? pt(h, p) - h : parseFloat(p) - h,
		m: f && f < 4 ? Math.round : 0
	}, c = ce.lastIndex);
	return s.c = c < r.length ? r.substring(c, r.length) : "", s.fp = o, (le.test(r) || g) && (s.e = 0), this._pt = s, s;
}, Ei = function(e, t, n, r, i, a, o, s, c, l) {
	O(r) && (r = r(i || 0, e, a));
	var u = e[t], d = n === "get" ? O(u) ? c ? e[t.indexOf("set") || !O(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](c) : e[t]() : u : n, f = O(u) ? c ? ma : pa : fa, p;
	if (D(r) && (~r.indexOf("random(") && (r = I(r)), r.charAt(1) === "=" && ((p = pt(d, r) + (tr(d) || 0)) || p === 0) && (r = p)), !l || d !== r || ra) return !isNaN(d * r) && r !== "" ? (p = new Ta(this._pt, e, t, +d || 0, r - (d || 0), typeof u == "boolean" ? va : _a, 0, f), c && (p.fp = c), o && p.modifier(o, this, e), this._pt = p) : (!u && !(t in e) && ve(t, r), Ti.call(this, e, t, d, r, f, s || m.stringFilter, c));
}, ea = function(e, t, n, r, i) {
	if (O(e) && (e = ca(e, i, t, n, r)), !A(e) || e.style && e.nodeType || M(e) || re(e)) return D(e) ? ca(e, i, t, n, r) : e;
	var a = {}, o;
	for (o in e) a[o] = ca(e[o], i, t, n, r);
	return a;
}, ta = function(e, t, n, r, i, a) {
	var o, s, c, l;
	if (nt[e] && (o = new nt[e]()).init(i, o.rawVars ? t[e] : ea(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new Ta(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== wr)) for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--;) c[o._props[l]] = s;
	return o;
}, na, ra, ia = function e(t, n, r) {
	var i = t.vars, a = i.ease, o = i.startAt, s = i.immediateRender, c = i.lazy, l = i.onUpdate, u = i.runBackwards, d = i.yoyoEase, f = i.keyframes, p = i.autoRevert, m = t._dur, v = t._startAt, x = t._targets, S = t.parent, C = S && S.data === "nested" ? S.vars.targets : x, w = t._overwrite === "auto" && !g, T = t.timeline, E = i.easeReverse || d, D, O, k, ee, A, te, ne, re, M, ie, N, ae, oe;
	if (!T || f && a || (a = "none"), t._ease = _i(a, h.ease), t._rEase = E && (_i(E) || t._ease), t._from = !T && !!i.runBackwards, t._from && (t.ratio = 1), !T || f && !i.stagger) {
		if (re = x[0] ? ct(x[0]).harness : 0, ae = re && i[re.prop], D = wt(i, Te), v && (v._zTime < 0 && v.progress(1), n < 0 && u && s && !p ? v.render(-1, !0) : v.revert(u && m ? Ce : Se), v._lazy = 0), o) {
			if (nn(t._startAt = da.set(x, bt({
				data: "isStart",
				overwrite: !1,
				parent: S,
				immediateRender: !0,
				lazy: !v && j(c),
				startAt: null,
				delay: 0,
				onUpdate: l && function() {
					return Sr(t, "onUpdate");
				},
				stagger: 0
			}, o))), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (_ || !s && !p) && t._startAt.revert(Ce), s && m && n <= 0 && r <= 0) {
				n && (t._zTime = n);
				return;
			}
		} else if (u && m && !v) {
			if (n && (s = !1), k = bt({
				overwrite: !1,
				data: "isFromStart",
				lazy: s && !v && j(c),
				immediateRender: s,
				stagger: 0,
				parent: S
			}, D), ae && (k[re.prop] = ae), nn(t._startAt = da.set(x, k)), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (_ ? t._startAt.revert(Ce) : t._startAt.render(-1, !0)), t._zTime = n, !s) e(t._startAt, b, b);
			else if (!n) return;
		}
		for (t._pt = t._ptCache = 0, c = m && j(c) || c && !m, O = 0; O < x.length; O++) {
			if (A = x[O], ne = A._gsap || st(x)[O]._gsap, t._ptLookup[O] = ie = {}, et[ne.id] && Ee.length && ht(), N = C === x ? O : C.indexOf(A), re && (M = new re()).init(A, ae || D, t, N, C) !== !1 && (t._pt = ee = new Ta(t._pt, A, M.name, 0, 1, M.render, M, 0, M.priority), M._props.forEach(function(e) {
				ie[e] = ee;
			}), M.priority && (te = 1)), !re || ae) for (k in D) nt[k] && (M = ta(k, D, t, N, A, C)) ? M.priority && (te = 1) : ie[k] = ee = Ei.call(t, A, k, "get", D[k], N, C, 0, i.stringFilter);
			t._op && t._op[O] && t.kill(A, t._op[O]), w && t._pt && (na = t, fe.killTweensOf(A, ie, t.globalTime(n)), oe = !t.parent, na = 0), t._pt && c && (et[ne.id] = 1);
		}
		te && wa(t), t._onInit && t._onInit(t);
	}
	t._onUpdate = l, t._initted = (!t._op || t._pt) && !oe, f && n <= 0 && T.render(y, !0, !0);
}, aa = function(e, t, n, r, i, a, o, s) {
	var c = (e._pt && e._ptCache || (e._ptCache = {}))[t], l, u, d, f;
	if (!c) for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--;) {
		if ((l = d[f][t]) && l.d && l.d._pt) for (l = l.d._pt; l && l.p !== t && l.fp !== t;) l = l._next;
		if (!l) return ra = 1, e.vars[t] = "+=0", ia(e, o), ra = 0, s ? ye(t + " not eligible for reset. Try splitting into individual properties") : 1;
		c.push(l);
	}
	for (f = c.length; f--;) u = c[f], l = u._pt || u, l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c, l.c = n - l.s, u.e && (u.e = dt(n) + tr(u.e)), u.b && (u.b = l.s + tr(u.b));
}, oa = function(e, t) {
	var n = e[0] ? ct(e[0]).harness : 0, r = n && n.aliases, i, a, o, s;
	if (!r) return t;
	for (a in i = St({}, t), r) if (a in i) for (s = r[a].split(","), o = s.length; o--;) i[s[o]] = i[a];
	return i;
}, sa = function(e, t, n, r) {
	var i = t.ease || r || "power1.inOut", a, o;
	if (M(t)) o = n[e] || (n[e] = []), t.forEach(function(e, n) {
		return o.push({
			t: n / (t.length - 1) * 100,
			v: e,
			e: i
		});
	});
	else for (a in t) o = n[a] || (n[a] = []), a === "ease" || o.push({
		t: parseFloat(e),
		v: t[a],
		e: i
	});
}, ca = function(e, t, n, r, i) {
	return O(e) ? e.call(t, n, r, i) : D(e) && ~e.indexOf("random(") ? I(e) : e;
}, la = ot + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", ua = {};
ut(la + ",id,stagger,delay,duration,paused,scrollTrigger", function(e) {
	return ua[e] = 1;
}), la = la.split(",");
var da = /*#__PURE__*/ function(e) {
	p(t, e);
	function t(t, n, r, i) {
		var a;
		typeof n == "number" && (r.duration = n, n = r, r = null), a = e.call(this, i ? n : Tt(n)) || this;
		var o = a.vars, s = o.duration, c = o.delay, l = o.immediateRender, u = o.stagger, d = o.overwrite, p = o.keyframes, h = o.defaults, _ = o.scrollTrigger, v = n.parent || fe, y = (M(t) || re(t) ? k(t[0]) : "length" in n) ? [t] : or(t), x, S, C, w, T, E, D, O;
		if (a._targets = y.length ? st(y) : ye("GSAP target " + t + " not found. https://gsap.com", !m.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, p || u || ne(s) || ne(c)) {
			n = a.vars;
			var ee = n.easeReverse || n.yoyoEase;
			if ((x = a.timeline = new wi({
				data: "nested",
				defaults: h || {},
				targets: v && v.data === "nested" ? v.vars.targets : y
			})).kill(), x.parent = x._dp = f(a), x._start = 0, u || ne(s) || ne(c)) {
				if (w = y.length, D = u && lr(u), A(u)) for (T in u) ~la.indexOf(T) && (O ||= {}, O[T] = u[T]);
				for (S = 0; S < w; S++) C = wt(n, ua), C.stagger = 0, ee && (C.easeReverse = ee), O && St(C, O), E = y[S], C.duration = +ca(s, f(a), S, E, y), C.delay = (+ca(c, f(a), S, E, y) || 0) - a._delay, !u && w === 1 && C.delay && (a._delay = c = C.delay, a._start += c, C.delay = 0), x.to(E, C, D ? D(S, E, y) : 0), x._ease = R.none;
				x.duration() ? s = c = 0 : a.timeline = 0;
			} else if (p) {
				Tt(bt(x.vars.defaults, { ease: "none" })), x._ease = _i(p.ease || n.ease || "none");
				var te = 0, ie, N, ae;
				if (M(p)) p.forEach(function(e) {
					return x.to(y, e, ">");
				}), x.duration();
				else {
					for (T in C = {}, p) T === "ease" || T === "easeEach" || sa(T, p[T], C, p.easeEach);
					for (T in C) for (ie = C[T].sort(function(e, t) {
						return e.t - t.t;
					}), S = te = 0; S < ie.length; S++) N = ie[S], ae = {
						ease: N.e,
						duration: (N.t - (S ? ie[S - 1].t : 0)) / 100 * s
					}, ae[T] = N.v, x.to(y, ae, te), te += ae.duration;
					x.duration() < s && x.to({}, { duration: s - x.duration() });
				}
			}
			s || a.duration(s = x.duration());
		} else a.timeline = 0;
		return d === !0 && !g && (na = f(a), fe.killTweensOf(y), na = 0), mn(v, f(a), r), n.reversed && a.reverse(), n.paused && a.paused(!0), (l || !s && !p && a._start === ft(v._time) && j(l) && sn(f(a)) && v.data !== "nested") && (a._tTime = -b, a.render(Math.max(0, -c) || 0)), _ && hn(f(a), _), a;
	}
	var n = t.prototype;
	return n.render = function(e, t, n) {
		var r = this._time, i = this._tDur, a = this._dur, o = e < 0, s = e > i - b && !o ? i : e < b ? 0 : e, c, l, u, d, f, p, m, h;
		if (!a) yn(this, e, t, n);
		else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
			if (c = s, h = this.timeline, this._repeat) {
				if (d = a + this._rDelay, this._repeat < -1 && o) return this.totalTime(d * 100 + e, t, n);
				if (c = ft(s % d), s === i ? (u = this._repeat, c = a) : (f = ft(s / d), (u = ~~f) && u === f ? (c = a, u--) : c > a && (c = a)), (p = this._yoyo && u & 1) && (c = a - c), f = ln(this._tTime, d), c === r && !n && this._initted && u === f) return this._tTime = s, this;
				u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1, this.render(ft(d * u), !0).invalidate()._lock = 0);
			}
			if (!this._initted) {
				if (gn(this, o ? e : c, n, t, s)) return this._tTime = 0, this;
				if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f)) return this;
				if (a !== this._dur) return this.render(e, t, n);
			}
			if (this._rEase) {
				var g = c < r;
				if (g !== this._inv) {
					var _ = g ? r : a - r;
					this._inv = g, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = r, this._invRecip = _ ? (g ? -1 : 1) / _ : 0, this._invScale = g ? -this.ratio : 1 - this.ratio, this._invEase = g ? this._rEase : this._ease;
				}
				this.ratio = m = this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip);
			} else this.ratio = m = this._ease(c / a);
			if (this._from && (this.ratio = m = 1 - m), this._tTime = s, this._time = c, !this._act && this._ts && (this._act = 1, this._lazy = 0), !r && s && !t && !f && (Sr(this, "onStart"), this._tTime !== s)) return this;
			for (l = this._pt; l;) l.r(m, l.d), l = l._next;
			h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e), this._onUpdate && !t && (o && on(this, e, t, n), Sr(this, "onUpdate")), this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && Sr(this, "onRepeat"), s !== this._tDur && s || this._tTime !== s || (o && !this._onUpdate && on(this, e, !0, !0), (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && nn(this, 1), !t && (!o || r) && (s || r || p) && (Sr(this, s === i ? "onComplete" : "onReverseComplete", !0), this._prom && !(s < i && this.timeScale() > 0) && this._prom()));
		}
		return this;
	}, n.targets = function() {
		return this._targets;
	}, n.invalidate = function(t) {
		return t && this.vars.runBackwards || (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t), e.prototype.invalidate.call(this, t);
	}, n.resetTo = function(e, t, n, r, i) {
		ci || li.wake(), this._ts || this.play();
		var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts), o;
		return this._initted || ia(this, a), o = this._ease(a / this._dur), aa(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (fn(this, 0), this.parent || en(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
	}, n.kill = function(e, t) {
		if (t === void 0 && (t = "all"), !e && (!t || t === "all")) return this._lazy = this._pt = 0, this.parent ? Cr(this) : this.scrollTrigger && this.scrollTrigger.kill(!!_), this;
		if (this.timeline) {
			var n = this.timeline.totalDuration();
			return this.timeline.killTweensOf(e, t, na && na.vars.overwrite !== !0)._first || Cr(this), this.parent && n !== this.timeline.totalDuration() && xn(this, this._dur * this.timeline._tDur / n, 0, 1), this;
		}
		var r = this._targets, i = e ? or(e) : r, a = this._ptLookup, o = this._pt, s, c, l, u, d, f, p;
		if ((!t || t === "all") && Et(r, i)) return t === "all" && (this._pt = 0), Cr(this);
		for (s = this._op = this._op || [], t !== "all" && (D(t) && (d = {}, ut(t, function(e) {
			return d[e] = 1;
		}), t = d), t = oa(r, t)), p = r.length; p--;) if (~i.indexOf(r[p])) for (d in c = a[p], t === "all" ? (s[p] = t, u = c, l = {}) : (l = s[p] = s[p] || {}, u = t), u) (f = c && c[d]) && ("kill" in f.d && f.d.kill(d) !== !0 || tn(this, f, "_pt"), delete c[d]), l !== "all" && (l[d] = 1);
		return this._initted && !this._pt && o && Cr(this), this;
	}, t.to = function(e, n) {
		return new t(e, n, arguments[2]);
	}, t.from = function(e, t) {
		return Tn(1, arguments);
	}, t.delayedCall = function(e, n, r, i) {
		return new t(n, 0, {
			immediateRender: !1,
			lazy: !1,
			overwrite: !1,
			delay: e,
			onComplete: n,
			onReverseComplete: n,
			onCompleteParams: r,
			onReverseCompleteParams: r,
			callbackScope: i
		});
	}, t.fromTo = function(e, t, n) {
		return Tn(2, arguments);
	}, t.set = function(e, n) {
		return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(e, n);
	}, t.killTweensOf = function(e, t, n) {
		return fe.killTweensOf(e, t, n);
	}, t;
}(Ci);
bt(da.prototype, {
	_targets: [],
	_lazy: 0,
	_startAt: 0,
	_op: 0,
	_onInit: 0
}), ut("staggerTo,staggerFrom,staggerFromTo", function(e) {
	da[e] = function() {
		var t = new wi(), n = rr.call(arguments, 0);
		return n.splice(e === "staggerFromTo" ? 5 : 4, 0, 0), t[e].apply(t, n);
	};
});
var fa = function(e, t, n) {
	return e[t] = n;
}, pa = function(e, t, n) {
	return e[t](n);
}, ma = function(e, t, n, r) {
	return e[t](r.fp, n);
}, ha = function(e, t, n) {
	return e.setAttribute(t, n);
}, ga = function(e, t) {
	return O(e[t]) ? pa : ee(e[t]) && e.setAttribute ? ha : fa;
}, _a = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
}, va = function(e, t) {
	return t.set(t.t, t.p, !!(t.s + t.c * e), t);
}, ya = function(e, t) {
	var n = t._pt, r = "";
	if (!e && t.b) r = t.b;
	else if (e === 1 && t.e) r = t.e;
	else {
		for (; n;) r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r, n = n._next;
		r += t.c;
	}
	t.set(t.t, t.p, r, t);
}, ba = function(e, t) {
	for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
}, xa = function(e, t, n, r) {
	for (var i = this._pt, a; i;) a = i._next, i.p === r && i.modifier(e, t, n), i = a;
}, Sa = function(e) {
	for (var t = this._pt, n, r; t;) r = t._next, t.p === e && !t.op || t.op === e ? tn(this, t, "_pt") : t.dep || (n = 1), t = r;
	return !n;
}, Ca = function(e, t, n, r) {
	r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
}, wa = function(e) {
	for (var t = e._pt, n, r, i, a; t;) {
		for (n = t._next, r = i; r && r.pr > t.pr;) r = r._next;
		(t._prev = r ? r._prev : a) ? t._prev._next = t : i = t, (t._next = r) ? r._prev = t : a = t, t = n;
	}
	e._pt = i;
}, Ta = /*#__PURE__*/ function() {
	function e(e, t, n, r, i, a, o, s, c) {
		this.t = t, this.s = r, this.c = i, this.p = n, this.r = a || _a, this.d = o || this, this.set = s || fa, this.pr = c || 0, this._next = e, e && (e._prev = this);
	}
	var t = e.prototype;
	return t.modifier = function(e, t, n) {
		this.mSet = this.mSet || this.set, this.set = Ca, this.m = e, this.mt = n, this.tween = t;
	}, e;
}();
ut(ot + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(e) {
	return Te[e] = 1;
}), F.TweenMax = F.TweenLite = da, F.TimelineLite = F.TimelineMax = wi, fe = new wi({
	sortChildren: !1,
	defaults: h,
	autoRemoveChildren: !0,
	id: "root",
	smoothChildTiming: !0
}), m.stringFilter = si;
var Ea = [], eo = {}, to = [], no = 0, ro = 0, io = function(e) {
	return (eo[e] || to).map(function(e) {
		return e();
	});
}, ao = function() {
	var e = Date.now(), t = [];
	e - no > 2 && (io("matchMediaInit"), Ea.forEach(function(e) {
		var n = e.queries, r = e.conditions, i, a, o, s;
		for (a in n) (i = pe.matchMedia(n[a]).matches) && (o = 1), i !== r[a] && (r[a] = i, s = 1);
		s && (e.revert(), o && t.push(e));
	}), io("matchMediaRevert"), t.forEach(function(e) {
		return e.onMatch(e, function(t) {
			return e.add(null, t);
		});
	}), no = e, io("matchMedia"));
}, oo = /*#__PURE__*/ function() {
	function e(e, t) {
		this.selector = t && sr(t), this.data = [], this._r = [], this.isReverted = !1, this.id = ro++, e && this.add(e);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		O(e) && (n = t, t = e, e = O);
		var r = this, i = function() {
			var e = v, i = r.selector, a;
			return e && e !== r && e.data.push(r), n && (r.selector = sr(n)), v = r, a = t.apply(r, arguments), O(a) && r._r.push(a), v = e, r.selector = i, r.isReverted = !1, a;
		};
		return r.last = i, e === O ? i(r, function(e) {
			return r.add(null, e);
		}) : e ? r[e] = i : i;
	}, t.ignore = function(e) {
		var t = v;
		v = null, e(this), v = t;
	}, t.getTweens = function() {
		var t = [];
		return this.data.forEach(function(n) {
			return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof da && !(n.parent && n.parent.data === "nested") && t.push(n);
		}), t;
	}, t.clear = function() {
		this._r.length = this.data.length = 0;
	}, t.kill = function(e, t) {
		var n = this;
		if (e ? (function() {
			for (var t = n.getTweens(), r = n.data.length, i; r--;) (i = n.data[r]).data === "isFlip" && (i.revert(), i.getChildren(!0, !0, !1).forEach(function(e) {
				return t.splice(t.indexOf(e), 1);
			}));
			for (t.map(function(e) {
				return {
					g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -1e400,
					t: e
				};
			}).sort(function(e, t) {
				return t.g - e.g || -1e400;
			}).forEach(function(t) {
				return t.t.revert(e);
			}), r = n.data.length; r--;) (i = n.data[r]) instanceof wi ? i.data !== "nested" && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill()) : !(i instanceof da) && i.revert && i.revert(e);
			n._r.forEach(function(t) {
				return t(e, n);
			}), n.isReverted = !0;
		})() : this.data.forEach(function(e) {
			return e.kill && e.kill();
		}), this.clear(), t) {
			for (var r = Ea.length; r--;) Ea[r].id === this.id && Ea.splice(r, 1);
			this._mqs && this._mqs.forEach(function(e) {
				return e.removeListener ? e.removeListener(ao) : e.removeEventListener("change", ao);
			}), this._mqs = null;
		}
	}, t.revert = function(e) {
		this.kill(e || {});
	}, e;
}(), so = /*#__PURE__*/ function() {
	function e(e) {
		this.contexts = [], this.scope = e, v && v.data.push(this);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		A(e) || (e = { matches: e });
		var r = new oo(0, n || this.scope), i = r.conditions = {}, a, o, s;
		for (o in v && !r.selector && (r.selector = v.selector), this.contexts.push(r), t = r.add("onMatch", t), r.queries = e, e) o === "all" ? s = 1 : (a = pe.matchMedia(e[o])) && (Ea.indexOf(r) < 0 && Ea.push(r), (i[o] = a.matches) && (s = 1), a.addListener ? a.addListener(ao) : a.addEventListener("change", ao), (r._mqs ||= []).push(a));
		return s && t(r, function(e) {
			return r.add(null, e);
		}), this;
	}, t.revert = function(e) {
		this.kill(e || {});
	}, t.kill = function(e) {
		this.contexts.forEach(function(t) {
			return t.kill(e, !0);
		});
	}, e;
}(), co = {
	registerPlugin: function() {
		[...arguments].forEach(function(e) {
			return Er(e);
		});
	},
	timeline: function(e) {
		return new wi(e);
	},
	getTweensOf: function(e, t) {
		return fe.getTweensOf(e, t);
	},
	getProperty: function(e, t, n, r) {
		D(e) && (e = or(e)[0]);
		var i = ct(e || {}).get, a = n ? yt : vt;
		return n === "native" && (n = ""), e && (t ? a((nt[t] && nt[t].get || i)(e, t, n, r)) : function(t, n, r) {
			return a((nt[t] && nt[t].get || i)(e, t, n, r));
		});
	},
	quickSetter: function(e, t, n) {
		if ((e = or(e)).length > 1) {
			var r = e.map(function(e) {
				return po.quickSetter(e, t, n);
			}), i = r.length;
			return function(e) {
				for (var t = i; t--;) r[t](e);
			};
		}
		e = e[0] || {};
		var a = nt[t], o = ct(e), s = o.harness && (o.harness.aliases || {})[t] || t, c = a ? function(t) {
			var r = new a();
			wr._pt = 0, r.init(e, n ? t + n : t, wr, 0, [e]), r.render(1, r), wr._pt && ba(1, wr);
		} : o.set(e, s);
		return a ? c : function(t) {
			return c(e, s, n ? t + n : t, o, 1);
		};
	},
	quickTo: function(e, t, n) {
		var r, i = po.to(e, bt((r = {}, r[t] = "+=0.1", r.paused = !0, r.stagger = 0, r), n || {})), a = function(e, n, r) {
			return i.resetTo(t, e, n, r);
		};
		return a.tween = i, a;
	},
	isTweening: function(e) {
		return fe.getTweensOf(e, !0).length > 0;
	},
	defaults: function(e) {
		return e && e.ease && (e.ease = _i(e.ease, h.ease)), Ct(h, e || {});
	},
	config: function(e) {
		return Ct(m, e || {});
	},
	registerEffect: function(e) {
		var t = e.name, n = e.effect, r = e.plugins, i = e.defaults, a = e.extendTimeline;
		(r || "").split(",").forEach(function(e) {
			return e && !nt[e] && !F[e] && ye(t + " effect requires " + e + " plugin.");
		}), rt[t] = function(e, t, r) {
			return n(or(e), bt(t || {}, i), r);
		}, a && (wi.prototype[t] = function(e, n, r) {
			return this.add(rt[t](e, A(n) ? n : (r = n) && {}, this), r);
		});
	},
	registerEase: function(e, t) {
		R[e] = _i(t);
	},
	parseEase: function(e, t) {
		return arguments.length ? _i(e, t) : R;
	},
	getById: function(e) {
		return fe.getById(e);
	},
	exportRoot: function(e, t) {
		e === void 0 && (e = {});
		var n = new wi(e), r, i;
		for (n.smoothChildTiming = j(e.smoothChildTiming), fe.remove(n), n._dp = 0, n._time = n._tTime = fe._time, r = fe._first; r;) i = r._next, (t || !(!r._dur && r instanceof da && r.vars.onComplete === r._targets[0])) && mn(n, r, r._start - r._delay), r = i;
		return mn(fe, n, 0), n;
	},
	context: function(e, t) {
		return e ? new oo(e, t) : v;
	},
	matchMedia: function(e) {
		return new so(e);
	},
	matchMediaRefresh: function() {
		return Ea.forEach(function(e) {
			var t = e.conditions, n, r;
			for (r in t) t[r] && (t[r] = !1, n = 1);
			n && e.revert();
		}) || ao();
	},
	addEventListener: function(e, t) {
		var n = eo[e] || (eo[e] = []);
		~n.indexOf(t) || n.push(t);
	},
	removeEventListener: function(e, t) {
		var n = eo[e], r = n && n.indexOf(t);
		r >= 0 && n.splice(r, 1);
	},
	utils: {
		wrap: _r,
		wrapYoyo: vr,
		distribute: lr,
		random: fr,
		snap: r,
		normalize: hr,
		getUnit: tr,
		clamp: n,
		splitColor: ni,
		toArray: or,
		selector: sr,
		mapRange: yr,
		pipe: pr,
		unitize: mr,
		interpolate: br,
		shuffle: cr
	},
	install: _e,
	effects: rt,
	ticker: li,
	updateRoot: wi.updateRoot,
	plugins: nt,
	globalTimeline: fe,
	core: {
		PropTween: Ta,
		globals: be,
		Tween: da,
		Timeline: wi,
		Animation: Ci,
		getCache: ct,
		_removeLinkedListItem: tn,
		reverting: function() {
			return _;
		},
		context: function(e) {
			return e && v && (v.data.push(e), e._ctx = v), v;
		},
		suppressOverwrites: function(e) {
			return g = e;
		}
	}
};
ut("to,from,fromTo,delayedCall,set,killTweensOf", function(e) {
	return co[e] = da[e];
}), li.add(wi.updateRoot), wr = co.to({}, { duration: 0 });
var lo = function(e, t) {
	for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) n = n._next;
	return n;
}, uo = function(e, t) {
	var n = e._targets, r, i, a;
	for (r in t) for (i = n.length; i--;) a = e._ptLookup[i][r], (a &&= a.d) && (a._pt && (a = lo(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r));
}, fo = function(e, t) {
	return {
		name: e,
		headless: 1,
		rawVars: 1,
		init: function(e, n, r) {
			r._onInit = function(e) {
				var r, i;
				if (D(n) && (r = {}, ut(n, function(e) {
					return r[e] = 1;
				}), n = r), t) {
					for (i in r = {}, n) r[i] = t(n[i]);
					n = r;
				}
				uo(e, n);
			};
		}
	};
}, po = co.registerPlugin({
	name: "attr",
	init: function(e, t, n, r, i) {
		var a, o, s;
		for (a in this.tween = n, t) s = e.getAttribute(a) || "", o = this.add(e, "setAttribute", (s || 0) + "", t[a], r, i, 0, 0, a), o.op = a, o.b = s, this._props.push(a);
	},
	render: function(e, t) {
		for (var n = t._pt; n;) _ ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), n = n._next;
	}
}, {
	name: "endArray",
	headless: 1,
	init: function(e, t) {
		for (var n = t.length; n--;) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
	}
}, fo("roundProps", ur), fo("modifiers"), fo("snap", r)) || co;
da.version = wi.version = po.version = "3.15.1", ge = 1, te() && ui(), R.Power0, R.Power1, R.Power2, R.Power3, R.Power4, R.Linear, R.Quad, R.Cubic, R.Quart, R.Quint, R.Strong, R.Elastic, R.Back, R.SteppedEase, R.Bounce, R.Sine, R.Expo, R.Circ;
// node_modules/gsap/CSSPlugin.js
var mo, ho, go, _o, vo, yo, bo, xo = function() {
	return typeof window < "u";
}, So = {}, Co = 180 / Math.PI, wo = Math.PI / 180, To = Math.atan2, Eo = 1e8, es = /([A-Z])/g, ts = /(left|right|width|margin|padding|x)/i, ns = /[\s,\(]\S/, rs = {
	autoAlpha: "opacity,visibility",
	scale: "scaleX,scaleY",
	alpha: "opacity"
}, is = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, as = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, os = function(e, t) {
	return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, ss = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, cs = function(e, t) {
	var n = t.s + t.c * e;
	t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t);
}, ls = function(e, t) {
	return t.set(t.t, t.p, e ? t.e : t.b, t);
}, us = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
}, ds = function(e, t, n) {
	return e.style[t] = n;
}, fs = function(e, t, n) {
	return e.style.setProperty(t, n);
}, ps = function(e, t, n) {
	return e._gsap[t] = n;
}, ms = function(e, t, n) {
	return e._gsap.scaleX = e._gsap.scaleY = n;
}, hs = function(e, t, n, r, i) {
	var a = e._gsap;
	a.scaleX = a.scaleY = n, a.renderTransform(i, a);
}, gs = function(e, t, n, r, i) {
	var a = e._gsap;
	a[t] = n, a.renderTransform(i, a);
}, z = "transform", _s = z + "Origin", vs = function e(t, n) {
	var r = this, i = this.target, a = i.style, o = i._gsap;
	if (t in So && a) {
		if (this.tfm = this.tfm || {}, t !== "transform") ~(t = rs[t] || t).indexOf(",") ? t.split(",").forEach(function(e) {
			return r.tfm[e] = uc(i, e);
		}) : this.tfm[t] = o.x ? o[t] : uc(i, t), t === _s && (this.tfm.zOrigin = o.zOrigin);
		else return rs.transform.split(",").forEach(function(t) {
			return e.call(r, t, n);
		});
		if (this.props.indexOf(z) >= 0) return;
		o.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(_s, n, "")), t = z;
	}
	(a || n) && this.props.push(t, n, a[t]);
}, ys = function(e) {
	e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"));
}, bs = function() {
	for (var e = this.props, t = this.target, n = t.style, r = t._gsap, i = 0, a; i < e.length; i += 3) e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === "--" ? e[i] : e[i].replace(es, "-$1").toLowerCase());
	if (this.tfm) {
		for (a in this.tfm) r[a] = this.tfm[a];
		r.svg && (r.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), (i = bo()) && i.isStart || n[z] || (ys(n), r.zOrigin && n[_s] && (n[_s] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
	}
}, xs = function(e, t) {
	var n = {
		target: e,
		props: [],
		revert: bs,
		save: vs
	};
	return e._gsap || po.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function(e) {
		return n.save(e);
	}), n;
}, Ss, Cs = function(e, t) {
	var n = ho.createElementNS ? ho.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : ho.createElement(e);
	return n && n.style ? n : ho.createElement(e);
}, ws = function e(t, n, r) {
	var i = getComputedStyle(t);
	return i[n] || i.getPropertyValue(n.replace(es, "-$1").toLowerCase()) || i.getPropertyValue(n) || !r && e(t, Es(n) || n, 1) || "";
}, Ts = "O,Moz,ms,Ms,Webkit".split(","), Es = function(e, t, n) {
	var r = (t || vo).style, i = 5;
	if (e in r && !n) return e;
	for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(Ts[i] + e in r););
	return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? Ts[i] : "") + e;
}, ec = function() {
	xo() && window.document && (mo = window, ho = mo.document, go = ho.documentElement, vo = Cs("div") || { style: {} }, Cs("div"), z = Es(z), _s = z + "Origin", vo.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Ss = !!Es("perspective"), bo = po.core.reverting, _o = 1);
}, tc = function(e) {
	var t = e.ownerSVGElement, n = Cs("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = e.cloneNode(!0), i;
	r.style.display = "block", n.appendChild(r), go.appendChild(n);
	try {
		i = r.getBBox();
	} catch {}
	return n.removeChild(r), go.removeChild(n), i;
}, nc = function(e, t) {
	for (var n = t.length; n--;) if (e.hasAttribute(t[n])) return e.getAttribute(t[n]);
}, rc = function(e) {
	var t, n;
	try {
		t = e.getBBox();
	} catch {
		t = tc(e), n = 1;
	}
	return t && (t.width || t.height) || n || (t = tc(e)), t && !t.width && !t.x && !t.y ? {
		x: +nc(e, [
			"x",
			"cx",
			"x1"
		]) || 0,
		y: +nc(e, [
			"y",
			"cy",
			"y1"
		]) || 0,
		width: 0,
		height: 0
	} : t;
}, ic = function(e) {
	return !(!e.getCTM || e.parentNode && !e.ownerSVGElement || !rc(e));
}, ac = function(e, t) {
	if (t) {
		var n = e.style, r;
		t in So && t !== _s && (t = z), n.removeProperty ? (((r = t.substr(0, 2)) === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), n.removeProperty(r === "--" ? t : t.replace(es, "-$1").toLowerCase())) : n.removeAttribute(t);
	}
}, oc = function(e, t, n, r, i, a) {
	var o = new Ta(e._pt, t, n, 0, 1, a ? us : ls);
	return e._pt = o, o.b = r, o.e = i, e._props.push(n), o;
}, sc = {
	deg: 1,
	rad: 1,
	turn: 1
}, cc = {
	grid: 1,
	flex: 1
}, lc = function e(t, n, r, i) {
	var a = parseFloat(r) || 0, o = (r + "").trim().substr((a + "").length) || "px", s = vo.style, c = ts.test(n), l = t.tagName.toLowerCase() === "svg", u = (l ? "client" : "offset") + (c ? "Width" : "Height"), d = i === "px", f = i === "%", p, m, h, g;
	if (i === o || !a || sc[i] || sc[o]) return a;
	if (o !== "px" && !d && (a = e(t, n, r, "px")), g = t.getCTM && ic(t), (f || o === "%") && (So[n] || ~n.indexOf("adius"))) return p = g ? t.getBBox()[c ? "width" : "height"] : t[u], dt(f ? a / p * 100 : a / 100 * p);
	if (s[c ? "width" : "height"] = 100 + (d ? o : i), m = i !== "rem" && ~n.indexOf("adius") || i === "em" && t.appendChild && !l ? t : t.parentNode, g && (m = (t.ownerSVGElement || {}).parentNode), m && m !== ho && m.appendChild || (m = ho.body), (h = m._gsap) && f && h.width && c && h.time === li.time && !h.uncache) return dt(a / h.width * 100);
	if (f && (n === "height" || n === "width")) {
		var _ = t.style[n];
		t.style[n] = 100 + i, p = t[u], _ ? t.style[n] = _ : ac(t, n);
	} else (f || o === "%") && !cc[ws(m, "display")] && (s.position = ws(t, "position")), m === t && (s.position = "static"), m.appendChild(vo), p = vo[u], m.removeChild(vo), s.position = "absolute";
	return c && f && (h = ct(m), h.time = li.time, h.width = m[u]), dt(d ? p * a / 100 : p && a ? 100 / p * a : 0);
}, uc = function(e, t, n, r) {
	var i;
	return _o || ec(), t in rs && t !== "transform" && ~(t = rs[t]).indexOf(",") && (t = t.split(",")[0]), So[t] && t !== "transform" ? (i = Sc(e, r), i = t === "transformOrigin" ? i.svg ? i.origin : Cc(ws(e, _s)) + " " + i.zOrigin + "px" : i[t]) : (!(i = e.style[t]) || i === "auto" || r || ~(i + "").indexOf("calc(")) && (i = hc[t] && hc[t](e, t, n) || ws(e, t) || lt(e, t) || +(t === "opacity")), n && !~(i + "").trim().indexOf(" ") ? lc(e, t, i, n) + n : i;
}, dc = function(e, t, n, r) {
	if (!n || n === "none") {
		var i = Es(t, e, 1), a = i && ws(e, i, 1);
		a && a !== n ? (t = i, n = a) : t === "borderColor" && (n = ws(e, "borderTopColor"));
	}
	var o = new Ta(this._pt, e.style, t, 0, 1, ya), s = 0, c = 0, l, u, d, f, p, h, g, _, v, y, b;
	if (o.b = n, o.e = r, n += "", (r += "").substring(0, 6) === "var(--" && (r = ws(e, r.substring(4, r.indexOf(")")))), r === "auto" && (h = e.style[t], e.style[t] = r, r = ws(e, t) || r, h ? e.style[t] = h : ac(e, t)), l = [n, r], si(l), n = l[0], r = l[1], d = n.match(se) || [], (r.match(se) || []).length) {
		for (; u = se.exec(r);) g = u[0], v = r.substring(s, u.index), p ? p = (p + 1) % 5 : (v.substr(-5) === "rgba(" || v.substr(-5) === "hsla(") && (p = 1), g !== (h = d[c++] || "") && (f = parseFloat(h) || 0, b = h.substr((f + "").length), g.charAt(1) === "=" && (g = pt(f, g) + b), _ = parseFloat(g), y = g.substr((_ + "").length), s = se.lastIndex - y.length, y || (y = y || m.units[t] || b, s === r.length && (r += y, o.e += y)), b !== y && (f = lc(e, t, h, y) || 0), o._pt = {
			_next: o._pt,
			p: v || c === 1 ? v : ",",
			s: f,
			c: _ - f,
			m: p && p < 4 || t === "zIndex" ? Math.round : 0
		});
		o.c = s < r.length ? r.substring(s, r.length) : "";
	} else o.r = t === "display" && r === "none" ? us : ls;
	return le.test(r) && (o.e = 0), this._pt = o, o;
}, fc = {
	top: "0%",
	bottom: "100%",
	left: "0%",
	right: "100%",
	center: "50%"
}, pc = function(e) {
	var t = e.split(" "), n = t[0], r = t[1] || "50%";
	return (n === "top" || n === "bottom" || r === "left" || r === "right") && (e = n, n = r, r = e), t[0] = fc[n] || n, t[1] = fc[r] || r, t.join(" ");
}, mc = function(e, t) {
	if (t.tween && t.tween._time === t.tween._dur) {
		var n = t.t, r = n.style, i = t.u, a = n._gsap, o, s, c;
		if (i === "all" || i === !0) r.cssText = "", s = 1;
		else for (i = i.split(","), c = i.length; --c > -1;) o = i[c], So[o] && (s = 1, o = o === "transformOrigin" ? _s : z), ac(n, o);
		s && (ac(n, z), a && (a.svg && n.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Sc(n, 1), a.uncache = 1, ys(r)));
	}
}, hc = { clearProps: function(e, t, n, r, i) {
	if (i.data !== "isFromStart") {
		var a = e._pt = new Ta(e._pt, t, n, 0, 0, mc);
		return a.u = r, a.pr = -10, a.tween = i, e._props.push(n), 1;
	}
} }, gc = [
	1,
	0,
	0,
	1,
	0,
	0
], _c = {}, vc = function(e) {
	return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
}, yc = function(e) {
	var t = ws(e, z);
	return vc(t) ? gc : t.substr(7).match(oe).map(dt);
}, bc = function(e, t) {
	var n = e._gsap || ct(e), r = e.style, i = yc(e), a, o, s, c;
	return n.svg && e.getAttribute("transform") ? (s = e.transform.baseVal.consolidate().matrix, (i = [
		s.a,
		s.b,
		s.c,
		s.d,
		s.e,
		s.f
	]).join(",") === "1,0,0,1,0,0" ? gc : i) : (i === gc && !e.offsetParent && e !== go && !n.svg && (s = r.display, r.display = "block", (a = e.parentNode) && (e.offsetParent || e.getBoundingClientRect().width) || (c = 1, o = e.nextElementSibling, go.appendChild(e)), i = yc(e), s ? r.display = s : ac(e, "display"), c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : go.removeChild(e))), t && i.length > 6 ? [
		i[0],
		i[1],
		i[4],
		i[5],
		i[12],
		i[13]
	] : i);
}, xc = function(e, t, n, r, i, a) {
	var o = e._gsap, s = i || bc(e, !0), c = o.xOrigin || 0, l = o.yOrigin || 0, u = o.xOffset || 0, d = o.yOffset || 0, f = s[0], p = s[1], m = s[2], h = s[3], g = s[4], _ = s[5], v = t.split(" "), y = parseFloat(v[0]) || 0, b = parseFloat(v[1]) || 0, x, S, C, w;
	n ? s !== gc && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S, w = y * (-p / S) + f / S * b - (f * _ - p * g) / S, y = C, b = w) : (x = rc(e), y = x.x + (~v[0].indexOf("%") ? y / 100 * x.width : y), b = x.y + (~(v[1] || v[0]).indexOf("%") ? b / 100 * x.height : b)), r || r !== !1 && o.smooth ? (g = y - c, _ = b - l, o.xOffset = u + (g * f + _ * m) - g, o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0, o.xOrigin = y, o.yOrigin = b, o.smooth = !!r, o.origin = t, o.originIsAbsolute = !!n, e.style[_s] = "0px 0px", a && (oc(a, o, "xOrigin", c, y), oc(a, o, "yOrigin", l, b), oc(a, o, "xOffset", u, o.xOffset), oc(a, o, "yOffset", d, o.yOffset)), e.setAttribute("data-svg-origin", y + " " + b);
}, Sc = function(e, t) {
	var n = e._gsap || new Si(e);
	if ("x" in n && !t && !n.uncache) return n;
	var r = e.style, i = n.scaleX < 0, a = getComputedStyle(e), o = ws(e, _s) || "0", s = c = l = f = p = h = g = _ = v = 0, c, l, u = d = 1, d, f, p, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, ee, A, j, te, ne, re, M, ie, N, ae;
	return n.svg = !!(e.getCTM && ic(e)), a.translate && ((a.translate !== "none" || a.scale !== "none" || a.rotate !== "none") && (r[z] = (a.translate === "none" ? "" : "translate3d(" + (a.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") ") + (a.rotate === "none" ? "" : "rotate(" + a.rotate + ") ") + (a.scale === "none" ? "" : "scale(" + a.scale.split(" ").join(",") + ") ") + (a[z] === "none" ? "" : a[z])), r.scale = r.rotate = r.translate = "none"), x = bc(e, n.svg), n.svg && (n.uncache ? (j = e.getBBox(), o = n.xOrigin - j.x + "px " + (n.yOrigin - j.y) + "px", A = "") : A = !t && e.getAttribute("data-svg-origin"), xc(e, A || o, !!A || n.originIsAbsolute, n.smooth !== !1, x)), y = n.xOrigin || 0, b = n.yOrigin || 0, x !== gc && (T = x[0], E = x[1], D = x[2], O = x[3], s = k = x[4], c = ee = x[5], x.length === 6 ? (u = Math.sqrt(T * T + E * E), d = Math.sqrt(O * O + D * D), f = T || E ? To(E, T) * Co : 0, (g = D || O ? To(D, O) * Co + f : 0) && (d *= Math.abs(Math.cos(g * wo))), n.svg && (s -= y - (y * T + b * D), c -= b - (y * E + b * O))) : (ae = x[6], ie = x[7], ne = x[8], re = x[9], M = x[10], N = x[11], s = x[12], c = x[13], l = x[14], S = To(ae, M), p = S * Co, S && (C = Math.cos(-S), w = Math.sin(-S), A = k * C + ne * w, j = ee * C + re * w, te = ae * C + M * w, ne = k * -w + ne * C, re = ee * -w + re * C, M = ae * -w + M * C, N = ie * -w + N * C, k = A, ee = j, ae = te), S = To(-D, M), h = S * Co, S && (C = Math.cos(-S), w = Math.sin(-S), A = T * C - ne * w, j = E * C - re * w, te = D * C - M * w, N = O * w + N * C, T = A, E = j, D = te), S = To(E, T), f = S * Co, S && (C = Math.cos(S), w = Math.sin(S), A = T * C + E * w, j = k * C + ee * w, E = E * C - T * w, ee = ee * C - k * w, T = A, k = j), p && Math.abs(p) + Math.abs(f) > 359.9 && (p = f = 0, h = 180 - h), u = dt(Math.sqrt(T * T + E * E + D * D)), d = dt(Math.sqrt(ee * ee + ae * ae)), S = To(k, ee), g = Math.abs(S) > 2e-4 ? S * Co : 0, v = N ? 1 / (N < 0 ? -N : N) : 0), n.svg && (A = e.getAttribute("transform"), n.forceCSS = e.setAttribute("transform", "") || !vc(ws(e, z)), A && e.setAttribute("transform", A))), Math.abs(g) > 90 && Math.abs(g) < 270 && (i ? (u *= -1, g += f <= 0 ? 180 : -180, f += f <= 0 ? 180 : -180) : (d *= -1, g += g <= 0 ? 180 : -180)), t ||= n.uncache, n.x = s - ((n.xPercent = s && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-s) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + "px", n.y = c - ((n.yPercent = c && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-c) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + "px", n.z = l + "px", n.scaleX = dt(u), n.scaleY = dt(d), n.rotation = dt(f) + "deg", n.rotationX = dt(p) + "deg", n.rotationY = dt(h) + "deg", n.skewX = g + "deg", n.skewY = _ + "deg", n.transformPerspective = v + "px", (n.zOrigin = parseFloat(o.split(" ")[2]) || !t && n.zOrigin || 0) && (r[_s] = Cc(o)), n.xOffset = n.yOffset = 0, n.force3D = m.force3D, n.renderTransform = n.svg ? rl : Ss ? nl : Tc, n.uncache = 0, n;
}, Cc = function(e) {
	return (e = e.split(" "))[0] + " " + e[1];
}, wc = function(e, t, n) {
	var r = tr(t);
	return dt(parseFloat(t) + parseFloat(lc(e, "x", n + "px", r))) + r;
}, Tc = function(e, t) {
	t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, nl(e, t);
}, Ec = "0deg", el = "0px", tl = ") ", nl = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.z, c = n.rotation, l = n.rotationY, u = n.rotationX, d = n.skewX, f = n.skewY, p = n.scaleX, m = n.scaleY, h = n.transformPerspective, g = n.force3D, _ = n.target, v = n.zOrigin, y = "", b = g === "auto" && e && e !== 1 || g === !0;
	if (v && (u !== Ec || l !== Ec)) {
		var x = parseFloat(l) * wo, S = Math.sin(x), C = Math.cos(x), w;
		x = parseFloat(u) * wo, w = Math.cos(x), a = wc(_, a, S * w * -v), o = wc(_, o, -Math.sin(x) * -v), s = wc(_, s, C * w * -v + v);
	}
	h !== el && (y += "perspective(" + h + tl), (r || i) && (y += "translate(" + r + "%, " + i + "%) "), (b || a !== el || o !== el || s !== el) && (y += s !== el || b ? "translate3d(" + a + ", " + o + ", " + s + ") " : "translate(" + a + ", " + o + tl), c !== Ec && (y += "rotate(" + c + tl), l !== Ec && (y += "rotateY(" + l + tl), u !== Ec && (y += "rotateX(" + u + tl), (d !== Ec || f !== Ec) && (y += "skew(" + d + ", " + f + tl), (p !== 1 || m !== 1) && (y += "scale(" + p + ", " + m + tl), _.style[z] = y || "translate(0, 0)";
}, rl = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.rotation, c = n.skewX, l = n.skewY, u = n.scaleX, d = n.scaleY, f = n.target, p = n.xOrigin, m = n.yOrigin, h = n.xOffset, g = n.yOffset, _ = n.forceCSS, v = parseFloat(a), y = parseFloat(o), b, x, S, C, w;
	s = parseFloat(s), c = parseFloat(c), (l = parseFloat(l)) && (l = parseFloat(l), c += l, s += l), s || c ? (s *= wo, c *= wo, b = Math.cos(s) * u, x = Math.sin(s) * u, S = Math.sin(s - c) * -d, C = Math.cos(s - c) * d, c && (l *= wo, w = Math.tan(c - l), w = Math.sqrt(1 + w * w), S *= w, C *= w, l && (w = Math.tan(l), w = Math.sqrt(1 + w * w), b *= w, x *= w)), b = dt(b), x = dt(x), S = dt(S), C = dt(C)) : (b = u, C = d, x = S = 0), (v && !~(a + "").indexOf("px") || y && !~(o + "").indexOf("px")) && (v = lc(f, "x", a, "px"), y = lc(f, "y", o, "px")), (p || m || h || g) && (v = dt(v + p - (p * b + m * S) + h), y = dt(y + m - (p * x + m * C) + g)), (r || i) && (w = f.getBBox(), v = dt(v + r / 100 * w.width), y = dt(y + i / 100 * w.height)), w = "matrix(" + b + "," + x + "," + S + "," + C + "," + v + "," + y + ")", f.setAttribute("transform", w), _ && (f.style[z] = w);
}, il = function(e, t, n, r, i) {
	var a = D(i), o = parseFloat(i) * (a && ~i.indexOf("rad") ? Co : 1) - r, s = r + o + "deg", c, l;
	return a && ((c = i.split("_")[1]) === "short" && (o %= 360) != o % 180 && (o += o < 0 ? 360 : -360), c === "cw" && o < 0 ? o = (o + 360 * Eo) % 360 - ~~(o / 360) * 360 : c === "ccw" && o > 0 && (o = (o - 360 * Eo) % 360 - ~~(o / 360) * 360)), e._pt = l = new Ta(e._pt, t, n, r, o, as), l.e = s, l.u = "deg", e._props.push(n), l;
}, al = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, ol = function(e, t, n) {
	var r = al({}, n._gsap), i = n.style, a, o, s, c, l, u, d, f;
	for (o in r.svg ? (s = n.getAttribute("transform"), n.setAttribute("transform", ""), i[z] = t, a = Sc(n, 1), ac(n, z), n.setAttribute("transform", s)) : (s = getComputedStyle(n)[z], i[z] = t, a = Sc(n, 1), i[z] = s), So) s = r[o], c = a[o], s !== c && "perspective,force3D,transformOrigin,svgOrigin".indexOf(o) < 0 && (d = tr(s), f = tr(c), l = d === f ? parseFloat(s) : lc(n, o, s, f), u = parseFloat(c), e._pt = new Ta(e._pt, a, o, l, u - l, is), e._pt.u = f || 0, e._props.push(o));
	al(a, r);
};
ut("padding,margin,Width,Radius", function(e, t) {
	var n = "Right", r = "Bottom", i = "Left", a = (t < 3 ? [
		"Top",
		n,
		r,
		i
	] : [
		"Top" + i,
		"Top" + n,
		r + n,
		r + i
	]).map(function(n) {
		return t < 2 ? e + n : "border" + n + e;
	});
	hc[t > 1 ? "border" + e : e] = function(e, t, n, r, i) {
		var o, s;
		if (arguments.length < 4) return o = a.map(function(t) {
			return uc(e, t, n);
		}), (s = o.join(" ")).split(o[0]).length === 5 ? o[0] : s;
		o = (r + "").split(" "), s = {}, a.forEach(function(e, t) {
			return s[e] = o[t] = o[t] || o[(t - 1) / 2 | 0];
		}), e.init(t, s, i);
	};
});
var sl = {
	name: "css",
	register: ec,
	targetTest: function(e) {
		return e.style && e.nodeType;
	},
	init: function(e, t, n, r, i) {
		var a = this._props, o = e.style, s = n.vars.startAt, c, l, u, d, f, p, h, g, _, v, y, b, x, S, C, w, T;
		for (h in _o || ec(), this.styles = this.styles || xs(e), w = this.styles.props, this.tween = n, t) if (h !== "autoRound" && (l = t[h], !(nt[h] && ta(h, t, n, r, e, i)))) {
			if (f = typeof l, p = hc[h], f === "function" && (l = l.call(n, r, e, i), f = typeof l), f === "string" && ~l.indexOf("random(") && (l = I(l)), p) p(this, e, h, l, n) && (C = 1);
			else if (h.substr(0, 2) === "--") c = (getComputedStyle(e).getPropertyValue(h) + "").trim(), l += "", ai.lastIndex = 0, ai.test(c) || (g = tr(c), (_ = tr(l)) ? g !== _ && (c = lc(e, h, c, _) + _) : g && (l += g)), this.add(o, "setProperty", c, l, r, i, 0, 0, h), a.push(h), w.push(h, 0, o[h]);
			else if (f !== "undefined") {
				if (s && h in s ? (c = typeof s[h] == "function" ? s[h].call(n, r, e, i) : s[h], D(c) && ~c.indexOf("random(") && (c = I(c)), tr(c + "") || c === "auto" || (c += m.units[h] || tr(uc(e, h)) || ""), (c + "").charAt(1) === "=" && (c = uc(e, h))) : c = uc(e, h), d = parseFloat(c), (v = f === "string" && l.charAt(1) === "=" && l.substr(0, 2)) && (l = l.substr(2)), u = parseFloat(l), h in rs && (h === "autoAlpha" && (d === 1 && uc(e, "visibility") === "hidden" && u && (d = 0), w.push("visibility", 0, o.visibility), oc(this, o, "visibility", d ? "inherit" : "hidden", u ? "inherit" : "hidden", !u)), h !== "scale" && h !== "transform" && ~(h = rs[h]).indexOf(",") && (h = h.split(",")[0])), y = h in So) {
					if (this.styles.save(h), T = l, f === "string" && l.substring(0, 6) === "var(--") {
						if ((l = ws(e, l.substring(4, l.indexOf(")")))).substring(0, 5) === "calc(") {
							var E = e.style.perspective;
							e.style.perspective = l, l = ws(e, "perspective"), E ? e.style.perspective = E : ac(e, "perspective");
						}
						u = parseFloat(l);
					}
					if (b || ((x = e._gsap).renderTransform && !t.parseTransform || Sc(e, t.parseTransform), S = t.smoothOrigin !== !1 && x.smooth, b = this._pt = new Ta(this._pt, o, z, 0, 1, x.renderTransform, x, 0, -1), b.dep = 1), h === "scale") this._pt = new Ta(this._pt, x, "scaleY", x.scaleY, (v ? pt(x.scaleY, v + u) : u) - x.scaleY || 0, is), this._pt.u = 0, a.push("scaleY", h), h += "X";
					else if (h === "transformOrigin") {
						w.push(_s, 0, o[_s]), l = pc(l), x.svg ? xc(e, l, 0, S, 0, this) : ((_ = parseFloat(l.split(" ")[2]) || 0) !== x.zOrigin && oc(this, x, "zOrigin", x.zOrigin, _), oc(this, o, h, Cc(c), Cc(l)));
						continue;
					} else if (h === "svgOrigin") {
						xc(e, l, 1, S, 0, this);
						continue;
					} else if (h in _c) {
						il(this, x, h, d, v ? pt(d, v + l) : l);
						continue;
					} else if (h === "smoothOrigin") {
						oc(this, x, "smooth", x.smooth, l);
						continue;
					} else if (h === "force3D") {
						x[h] = l;
						continue;
					} else if (h === "transform") {
						ol(this, l, e);
						continue;
					}
				} else h in o || (h = Es(h) || h);
				if (y || (u || u === 0) && (d || d === 0) && !ns.test(l) && h in o) g = (c + "").substr((d + "").length), u ||= 0, _ = tr(l) || (h in m.units ? m.units[h] : g), g !== _ && (d = lc(e, h, c, _)), this._pt = new Ta(this._pt, y ? x : o, h, d, (v ? pt(d, v + u) : u) - d, !y && (_ === "px" || h === "zIndex") && t.autoRound !== !1 ? cs : is), this._pt.u = _ || 0, y && T !== l ? (this._pt.b = c, this._pt.e = T, this._pt.r = ss) : g !== _ && _ !== "%" && (this._pt.b = c, this._pt.r = os);
				else if (h in o) dc.call(this, e, h, c, v ? v + l : l);
				else if (h in e) this.add(e, h, c || e[h], v ? v + l : l, r, i);
				else if (h !== "parseTransform") {
					ve(h, l);
					continue;
				}
				y || (h in o ? w.push(h, 0, o[h]) : typeof e[h] == "function" ? w.push(h, 2, e[h]()) : w.push(h, 1, c || e[h])), a.push(h);
			}
		}
		C && wa(this);
	},
	render: function(e, t) {
		if (t.tween._time || !bo()) for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
		else t.styles.revert();
	},
	get: uc,
	aliases: rs,
	getSetter: function(e, t, n) {
		var r = rs[t];
		return r && r.indexOf(",") < 0 && (t = r), t in So && t !== _s && (e._gsap.x || uc(e, "x")) ? n && yo === n ? t === "scale" ? ms : ps : (yo = n || {}) && (t === "scale" ? hs : gs) : e.style && !ee(e.style[t]) ? ds : ~t.indexOf("-") ? fs : ga(e, t);
	},
	core: {
		_removeProperty: ac,
		_getMatrix: bc
	}
};
po.utils.checkPrefix = Es, po.core.getStyleSaver = xs, (function(e, t, n, r) {
	var i = ut(e + "," + t + "," + n, function(e) {
		So[e] = 1;
	});
	ut(t, function(e) {
		m.units[e] = "deg", _c[e] = 1;
	}), rs[i[13]] = e + "," + t, ut(r, function(e) {
		var t = e.split(":");
		rs[t[1]] = i[t[0]];
	});
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"), ut("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(e) {
	m.units[e] = "px";
}), po.registerPlugin(sl);
// node_modules/gsap/index.js
var B = po.registerPlugin(sl) || po;
B.core.Tween;
function cl() {
	return typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ll(e = 380) {
	return !cl() || e <= 0 ? Promise.resolve() : new Promise((t) => {
		window.setTimeout(t, e);
	});
}
function ul(e) {
	let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
	t.length && B.killTweensOf(t);
}
var dl = .42;
function fl(e) {
	return !e || !cl() ? (e && B.set(e, { fillOpacity: dl }), Promise.resolve()) : (ul(e), B.set(e, { fillOpacity: 0 }), B.to(e, {
		fillOpacity: dl,
		duration: .35,
		ease: "power2.out"
	}).then());
}
function pl(e, t) {
	if (!e || t <= 0) return Promise.resolve();
	let n = () => {
		B.set(e, {
			strokeDasharray: "none",
			strokeDashoffset: 0,
			opacity: 1
		}), e.removeAttribute?.("stroke-dasharray"), e.removeAttribute?.("stroke-dashoffset");
	};
	return cl() ? (ul(e), B.set(e, {
		strokeDasharray: t,
		strokeDashoffset: t,
		opacity: .85
	}), B.to(e, {
		strokeDashoffset: 0,
		opacity: 1,
		duration: .4,
		ease: "power2.out"
	}).then(n)) : (n(), Promise.resolve());
}
function ml(e) {
	return !e || !cl() ? (e && B.set(e, { opacity: 1 }), Promise.resolve()) : (ul(e), B.set(e, { opacity: 0 }), B.to(e, {
		opacity: 1,
		duration: .15,
		ease: "power2.out"
	}).then());
}
function hl(e, t, n, r) {
	return [
		[e, t],
		[e + n, t],
		[e + n, t + r],
		[e, t + r]
	];
}
function gl(e) {
	let t = e * 2 * Math.PI;
	return [60 + 60 * Math.sin(t), 60 - 60 * Math.cos(t)];
}
function _l(e) {
	return Math.abs(e.reduce((t, [n, r], i) => {
		let [a, o] = e[(i + 1) % e.length];
		return t + n * o - a * r;
	}, 0)) / 2;
}
function vl(e) {
	return Array.isArray(e) ? e.map((e) => Number(e)).filter((e) => Number.isInteger(e) && e >= 0) : [];
}
function yl(e) {
	if (Array.isArray(e) && e.length >= 2) {
		let t = Number(e[0]), n = Number(e[1]);
		if (Number.isFinite(t) && Number.isFinite(n)) return [t, n];
	}
	if (e && typeof e == "object") {
		let t = Number(e.x ?? e[0]), n = Number(e.y ?? e[1]);
		if (Number.isFinite(t) && Number.isFinite(n)) return [t, n];
	}
	return null;
}
function bl(e, t) {
	let n = Number(e);
	return !Number.isInteger(n) || n < 0 || n >= t.length ? null : function(e) {
		if (!e?.length) return [60, 60];
		let t = 0, n = 0;
		for (let [r, i] of e) t += r, n += i;
		let r = e.length;
		return [t / r, n / r];
	}(t[n]);
}
function xl(e, t) {
	let n = Array.isArray(t) ? t : [], r = yl(e.from) ?? bl(e.from_index, n), i = yl(e.to) ?? bl(e.to_index, n);
	return !r || !i ? null : {
		from: r,
		to: i
	};
}
// src/lineGeometry.js
function Sl(e, t) {
	return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function V(e, t, n) {
	let r = Sl(e, t);
	if (r < 1) return {
		from: e,
		to: t,
		head: null
	};
	let i = (t[0] - e[0]) / r, a = (t[1] - e[1]) / r;
	if (!n) return {
		from: e,
		to: t,
		head: null
	};
	let o = [t[0] - i * 5.5, t[1] - a * 5.5], s = -a;
	return {
		from: e,
		to: o,
		head: [
			t,
			[o[0] + s * 5.5 * .5, o[1] + i * 5.5 * .5],
			[o[0] - s * 5.5 * .5, o[1] - i * 5.5 * .5]
		]
	};
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var H = /* @__PURE__ */ e(((e) => {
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
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// src/ShapeBoard.jsx
U = (/* @__PURE__ */ e(((e, t) => {
	t.exports = H();
})))();
function Cl(e) {
	return e.map(([e, t]) => `${e},${t}`).join(" ");
}
function wl({ pieces: e, selected: t, highlights: n = {}, lines: r = [], onToggle: i, disabled: a, feedbackClass: o, boardResult: s, resultPulse: c = 0 }) {
	let l = u.useRef(null), d = u.useRef([]), f = u.useRef([]), p = u.useRef([]), m = u.useRef([]), h = u.useRef({}), g = u.useRef(0), _ = u.useRef(""), v = u.useCallback((e, t) => {
		(t.key === "Enter" || t.key === " ") && (t.preventDefault(), a || i(e));
	}, [a, i]), y = u.useCallback((e, t) => {
		var n;
		a || (i(e), t.currentTarget.blur(), !(n = d.current[e]) || !cl() ? Promise.resolve() : (ul(n), B.set(n, {
			transformBox: "fill-box",
			transformOrigin: "50% 50%"
		}), B.fromTo(n, { scale: .94 }, {
			scale: 1,
			duration: .22,
			ease: "back.out(2)"
		}).then()));
	}, [a, i]);
	return u.useLayoutEffect(() => {
		let e = h.current;
		for (let t of Object.keys(n)) {
			let r = Number(t);
			if (e[t] === n[t]) continue;
			let i = f.current[r];
			i && fl(i);
		}
		h.current = { ...n };
	}, [n]), u.useLayoutEffect(() => {
		if (r.length > g.current) for (let e = g.current; e < r.length; e += 1) {
			let t = r[e], n = p.current[e], i = m.current[e];
			if (n && t) {
				let e = V(t.from, t.to, t.arrow);
				pl(n, Sl(e.from, e.to)).then(() => {
					i && ml(i);
				});
			}
		}
		g.current = r.length;
	}, [r]), u.useLayoutEffect(() => {
		let e = [...t].sort((e, t) => e - t).join(",");
		e !== _.current && (_.current = e, function(e) {
			let t = e.filter(Boolean);
			if (!t.length || !cl()) return Promise.resolve();
			ul(t);
			for (let e of t) B.set(e, {
				transformBox: "fill-box",
				transformOrigin: "50% 50%"
			});
			return B.fromTo(t, { scale: .96 }, {
				scale: 1,
				duration: .28,
				ease: "power2.out",
				stagger: .05
			}).then();
		}([...t].map((e) => d.current[e])));
	}, [t]), u.useEffect(() => {
		!s || !l.current || c < 1 || function(e, t) {
			return !e || !cl() ? Promise.resolve() : (ul(e), t === "win" ? B.fromTo(e, { scale: 1 }, {
				scale: 1.04,
				duration: .25,
				yoyo: !0,
				repeat: 1,
				ease: "power2.out"
			}).then() : t === "lose" ? B.to(e, {
				x: -5,
				duration: .07,
				repeat: 5,
				yoyo: !0,
				ease: "power1.inOut"
			}).then(() => {
				B.set(e, { x: 0 });
			}) : Promise.resolve());
		}(l.current, s);
	}, [s, c]), u.useEffect(() => () => {
		ul([
			l.current,
			...d.current,
			...f.current,
			...p.current,
			...m.current
		]);
	}, []), /* @__PURE__ */ U.jsxs("svg", {
		ref: l,
		className: ["ssf-widget__board", o].filter(Boolean).join(" "),
		viewBox: "0 0 120 120",
		"aria-label": "Shape pieces",
		children: [
			e.map((e, n) => {
				let r = t.has(n);
				return /* @__PURE__ */ U.jsx("polygon", {
					ref: (e) => {
						d.current[n] = e;
					},
					className: r ? "ssf-widget__piece ssf-widget__piece--on" : "ssf-widget__piece",
					points: Cl(e),
					tabIndex: a ? -1 : 0,
					role: "button",
					"aria-pressed": r,
					"aria-label": `Piece ${n + 1}`,
					onClick: (e) => y(n, e),
					onKeyDown: (e) => v(n, e)
				}, n);
			}),
			/* @__PURE__ */ U.jsx("g", {
				className: "ssf-widget__overlays ssf-widget__overlays--hints",
				"aria-hidden": !0,
				children: e.map((e, t) => {
					let r = n[t];
					return r ? /* @__PURE__ */ U.jsx("polygon", {
						ref: (e) => {
							f.current[t] = e;
						},
						className: "ssf-widget__piece-hint",
						points: Cl(e),
						fill: r
					}, `hint-${t}`) : null;
				})
			}),
			/* @__PURE__ */ U.jsx("g", {
				className: "ssf-widget__overlays ssf-widget__overlays--guides",
				"aria-hidden": !0,
				children: r.map((e, t) => {
					let n = V(e.from, e.to, e.arrow);
					return /* @__PURE__ */ U.jsxs("g", { children: [/* @__PURE__ */ U.jsx("line", {
						ref: (e) => {
							p.current[t] = e;
						},
						className: ["ssf-widget__guide-line", e.arrow ? "ssf-widget__guide-line--arrow" : ""].filter(Boolean).join(" "),
						x1: n.from[0],
						y1: n.from[1],
						x2: n.to[0],
						y2: n.to[1],
						stroke: e.color
					}), n.head ? /* @__PURE__ */ U.jsx("polygon", {
						ref: (e) => {
							m.current[t] = e;
						},
						className: "ssf-widget__guide-head",
						points: n.head.map(([e, t]) => `${e},${t}`).join(" "),
						fill: e.color
					}) : null] }, `guide-${t}`);
				})
			})
		]
	});
}
// src/widget.jsx
var Tl = "#d9482b", El = "#e08a00";
function eu({ n: e, d: t }) {
	return /* @__PURE__ */ U.jsxs("span", {
		className: "ssf-widget__frac",
		"aria-label": `${e} over ${t}`,
		children: [
			/* @__PURE__ */ U.jsx("span", {
				className: "ssf-widget__frac-top",
				children: e
			}),
			/* @__PURE__ */ U.jsx("span", {
				className: "ssf-widget__frac-bar",
				"aria-hidden": !0
			}),
			/* @__PURE__ */ U.jsx("span", {
				className: "ssf-widget__frac-bottom",
				children: t
			})
		]
	});
}
function tu({ config: e, onEvent: t, hasNextStep: n = !1, registerDispatch: r, registerHelpUi: i }) {
	let a = u.useMemo(() => {
		var t = e;
		return {
			getHelp: (
			// src/normalizeConfig.js
			function(e) {
				let t = e?.get_help ?? e?.getHelp;
				if (t && typeof t == "object" && t.type) return t;
				let n = String(e?.hint_speak ?? "").trim();
				return n ? {
					type: "speak",
					lines: [n]
				} : null;
			})(t),
			continueLabel: String(t?.continue_label ?? "").trim() || "Continue",
			lastStep: t?.last_step === !0
		};
	}, [e]), o = u.useMemo(() => (
	// src/parseLevel.js
	function(e) {
		let t = String(e?.title ?? "Color the fraction").trim(), n = Number(e?.target_numerator), r = Number(e?.target_denominator);
		if (!Number.isInteger(n) || !Number.isInteger(r) || r < 1 || n < 0 || n > r) return { error: "Invalid target_numerator or target_denominator." };
		let { pieces: i, error: a } = function(e) {
			if (!e || typeof e != "object") return {
				pieces: null,
				error: "Missing piece_layout in config."
			};
			let t = e.type;
			if (t === "polygons") {
				let t = e.polygons;
				return !Array.isArray(t) || t.length === 0 ? {
					pieces: null,
					error: "Invalid polygons in piece_layout."
				} : {
					pieces: t,
					error: null
				};
			}
			if (t === "rects") {
				let t = e.rects;
				return !Array.isArray(t) || t.length === 0 ? {
					pieces: null,
					error: "Invalid rects in piece_layout."
				} : {
					pieces: t.map(([e, t, n, r]) => hl(e, t, n, r)),
					error: null
				};
			}
			if (t === "grid") {
				let t = Number(e.cols), n = Number(e.rows);
				return !Number.isFinite(t) || !Number.isFinite(n) || t < 1 || n < 1 ? {
					pieces: null,
					error: "Invalid grid cols/rows."
				} : {
					pieces: function(e, t) {
						return Array.from({ length: e * t }, (n, r) => hl(r % e * (120 / e), Math.floor(r / e) * (120 / t), 120 / e, 120 / t));
					}(t, n),
					error: null
				};
			}
			if (t === "circle") {
				let t = e.sizes;
				return !Array.isArray(t) || t.length === 0 ? {
					pieces: null,
					error: "Invalid circle sizes."
				} : {
					pieces: function(e) {
						let t = e.reduce((e, t) => e + t, 0), n = 0;
						return e.map((e) => {
							let r = [[60, 60]];
							for (let i = 0; i <= 40; i++) r.push(gl((n + e * i / 40) / t));
							return n += e, r;
						});
					}(t.map(Number)),
					error: null
				};
			}
			return t === "hexagon" ? {
				pieces: Array.from({ length: 6 }, (e, t) => [
					[60, 60],
					gl(t / 6),
					gl((t + 1) / 6)
				]),
				error: null
			} : {
				pieces: null,
				error: `Unknown piece_layout type: ${t}`
			};
		}(e?.piece_layout);
		return a ? { error: a } : {
			error: null,
			title: t,
			n,
			d: r,
			pieces: i
		};
	})(e), [e]), s = a.lastStep || !n, [c, l] = u.useState(() => /* @__PURE__ */ new Set()), [d, f] = u.useState({}), [p, m] = u.useState([]), [h, g] = u.useState(0), [_, v] = u.useState(!1), [y, b] = u.useState(!1), [x, S] = u.useState(""), [C, w] = u.useState(""), [T, E] = u.useState(""), [D, O] = u.useState(!1);
	u.useEffect(() => {
		l(/* @__PURE__ */ new Set()), f({}), m([]), v(!1), g(0), b(!1), S(""), w(""), E(""), O(!1);
	}, [e]);
	function k() {
		S(""), w(""), E("");
	}
	let ee = u.useCallback(() => {
		l(/* @__PURE__ */ new Set()), f({}), m([]), v(!1), g(0), b(!1), k(), O(!1);
	}, []);
	function A() {
		ee();
	}
	function j() {
		t?.("next_step", { text: "" });
	}
	let te = u.useCallback(() => {
		a.getHelp && !D && (O(!0), t?.("help", { get_help: a.getHelp }));
	}, [
		a.getHelp,
		D,
		t
	]), ne = u.useCallback(async (e) => {
		if (!(e && typeof e == "object" && typeof e.type == "string")) throw Error("Expected a fraction tutor event object with a type field");
		let n = e.id, r = { ...e };
		delete r.id, t?.("run", e);
		try {
			switch (r.type) {
				case "speak":
					r.text && t?.("speak", { text: r.text });
					break;
				case "clear":
					f({}), m([]), l(/* @__PURE__ */ new Set());
					break;
				case "highlight": {
					let e = vl(r.indices), t = r.color || Tl;
					f((n) => {
						let r = { ...n };
						for (let n of e) r[n] = t;
						return r;
					}), await ll();
					break;
				}
				case "select": {
					let e = vl(r.indices);
					l(new Set(e)), await ll();
					break;
				}
				case "line": {
					let e = xl(r, o.pieces);
					e && (m((t) => [...t, {
						...e,
						color: r.color || El,
						arrow: !1
					}]), await ll(450));
					break;
				}
				case "arrow": {
					let e = xl(r, o.pieces);
					e && (m((t) => [...t, {
						...e,
						color: r.color || El,
						arrow: !0
					}]), await ll(450));
					break;
				}
				default: throw Error(`Unknown fraction tutor event type: ${r.type}`);
			}
		} finally {
			n && t?.("effect_done", { id: n });
		}
	}, [o.pieces, t]);
	u.useEffect(() => (r?.(ne), () => r?.(null)), [ne, r]), u.useEffect(() => (i?.(O), () => i?.(null)), [i]);
	let re = _, M = _ && !y, ie = _ && y && n && !s, N = _ && y && s, ae = !_, oe = c.size > 0, se = _ && y && !s, ce = ae || M || ie || N;
	if (o.error) return /* @__PURE__ */ U.jsx("div", {
		className: "ssf-widget",
		children: /* @__PURE__ */ U.jsx("p", {
			className: "ssf-widget__error",
			children: o.error
		})
	});
	let le = e?.task?.trim();
	return /* @__PURE__ */ U.jsxs("div", {
		className: "ssf-widget",
		children: [/* @__PURE__ */ U.jsxs("div", {
			className: "ssf-widget__main",
			children: [
				/* @__PURE__ */ U.jsx("h3", {
					className: "ssf-widget__title",
					children: o.title
				}),
				/* @__PURE__ */ U.jsx("p", {
					className: "ssf-widget__task",
					children: le || /* @__PURE__ */ U.jsxs(U.Fragment, { children: [
						"Tap pieces to color ",
						/* @__PURE__ */ U.jsx(eu, {
							n: o.n,
							d: o.d
						}),
						" of the shape."
					] })
				}),
				/* @__PURE__ */ U.jsx(wl, {
					pieces: o.pieces,
					selected: c,
					highlights: d,
					lines: p,
					onToggle: function(e) {
						_ || (l((t) => {
							let n = new Set(t);
							return n.has(e) ? n.delete(e) : n.add(e), n;
						}), k());
					},
					disabled: re || D,
					feedbackClass: D ? "" : T,
					boardResult: D || !_ ? null : y ? "win" : "lose",
					resultPulse: h
				}),
				/* @__PURE__ */ U.jsx("p", {
					className: `ssf-widget__msg ${D ? "" : C}`,
					"aria-live": "polite",
					children: D ? "\xA0" : x || "\xA0"
				})
			]
		}), /* @__PURE__ */ U.jsxs("footer", {
			className: ["ssf-widget__footer", ce ? "ssf-widget__footer--check-only" : ""].filter(Boolean).join(" "),
			children: [
				ae ? /* @__PURE__ */ U.jsx("button", {
					type: "button",
					className: "ssf-widget__help",
					onClick: function() {
						ee();
					},
					children: "Start over"
				}) : null,
				M && a.getHelp ? /* @__PURE__ */ U.jsx("button", {
					type: "button",
					className: "ssf-widget__help",
					disabled: D,
					"aria-busy": D,
					onClick: te,
					children: "Get help"
				}) : null,
				se ? /* @__PURE__ */ U.jsx("button", {
					type: "button",
					className: "ssf-widget__help",
					onClick: A,
					children: "Try again"
				}) : null,
				/* @__PURE__ */ U.jsxs("div", {
					className: "ssf-widget__primary-slot",
					children: [
						ae ? /* @__PURE__ */ U.jsx("button", {
							type: "button",
							className: "ssf-widget__check ssf-widget__primary-action",
							disabled: !oe,
							onClick: function() {
								if (o.error) return;
								let n = o.pieces.reduce((e, t) => e + _l(t), 0), r = o.pieces.reduce((e, t, n) => e + (c.has(n) ? _l(t) : 0), 0) / n - o.n / o.d;
								if (Math.abs(r) < .001) {
									let n = e?.correct_answer_speak?.trim() || `Yes! You colored ${o.n}/${o.d} of the shape.`;
									v(!0), b(!0), S(n), w("ssf-widget__msg--ok"), E("ssf-widget__board--win"), g((e) => e + 1), t?.("speak", { text: n }), t?.("correct_answer", { text: n });
									let r = Number(e?.increase_xp_on_correct_answer);
									Number.isFinite(r) && r > 0 && t?.("increase_xp", { amount: r });
									return;
								}
								let i = r < 0 ? e?.wrong_answer_speak_too_little?.trim() || e?.wrong_answer_speak?.trim() || "Not quite. Color a bit more." : e?.wrong_answer_speak_too_much?.trim() || e?.wrong_answer_speak?.trim() || "Not quite. That is too much.";
								v(!0), b(!1), S(i), w("ssf-widget__msg--no"), E("ssf-widget__board--lose"), g((e) => e + 1), t?.("speak", { text: i }), t?.("wrong_answer", { text: i });
							},
							children: "Check"
						}) : null,
						M ? /* @__PURE__ */ U.jsx("button", {
							type: "button",
							className: "ssf-widget__try-again ssf-widget__primary-action",
							onClick: A,
							children: "Try again"
						}) : null,
						ie ? /* @__PURE__ */ U.jsx("button", {
							type: "button",
							className: "ssf-widget__try-again ssf-widget__primary-action",
							onClick: j,
							children: a.continueLabel
						}) : null,
						N ? /* @__PURE__ */ U.jsx("button", {
							type: "button",
							className: "ssf-widget__try-again ssf-widget__primary-action",
							onClick: j,
							children: a.continueLabel
						}) : null
					]
				})
			]
		})]
	});
}
function nu(e, t) {
	let n = { current: null }, r = { current: null }, i = d.createRoot(e);
	function a() {
		i.unmount(), n.current = null, r.current = null;
	}
	return i.render(/* @__PURE__ */ U.jsx(tu, {
		...t,
		registerDispatch: (e) => {
			n.current = e;
		},
		registerHelpUi: (e) => {
			r.current = e;
		}
	})), a.dispatch = async (e) => {
		if (!n.current) throw Error("SimpleShapeFractionV1 is not ready to receive events yet");
		return n.current(e);
	}, a.setHelpBusy = (e) => {
		r.current?.(e);
	}, a;
}
export { tu as default, nu as mount };
