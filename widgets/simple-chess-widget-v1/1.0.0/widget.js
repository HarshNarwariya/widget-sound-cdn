var s = { env: { NODE_ENV: "production" } }, 
// \0rolldown/runtime.js
ee = Object.create, M = Object.defineProperty, pt = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, a = Object.getPrototypeOf, o = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let a of i(t)) !o.call(e, a) && a !== n && (r = pt(t, a), M(e, a, {
		get: r && r.get && !r.configurable ? r.get : () => t[a],
		enumerable: !r || r.enumerable
	}));
	return e;
};
function l(...e) {
	let [t, ...n] = e, r = t;
	for (let e of n) e !== null && (r.variations = [e, ...e.variations], e.variations = [], r = e);
	return t;
}
function u(e, t, n, r) {
	var i = Error.call(this, e);
	return Object.setPrototypeOf && Object.setPrototypeOf(i, u.prototype), i.expected = t, i.found = n, i.location = r, i.name = "SyntaxError", i;
}
function d(e, t, n) {
	return n ||= " ", e.length > t ? e : (t -= e.length, n += n.repeat(t), e + n.slice(0, t));
}
(function(e, t) {
	function n() {
		this.constructor = e;
	}
	n.prototype = t.prototype, e.prototype = new n();
})(u, Error), u.prototype.format = function(e) {
	var t = "Error: " + this.message;
	if (this.location) {
		for (var n = null, r = 0; r < e.length; r++) if (e[r].source === this.location.source) {
			n = e[r].text.split(/\r\n|\n|\r/g);
			break;
		}
		var i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
		if (n) {
			var s = this.location.end, c = d("", a.line.toString().length, " "), l = n[i.line - 1], u = (i.line === s.line ? s.column : l.length + 1) - i.column || 1;
			t += "\n --> " + o + "\n" + c + " |\n" + a.line + " | " + l + "\n" + c + " | " + d("", i.column - 1, " ") + d("", u, "^");
		} else t += "\n at " + o;
	}
	return t;
}, u.buildMessage = function(e, t) {
	var n = {
		literal: function(e) {
			return "\"" + i(e.text) + "\"";
		},
		class: function(e) {
			var t = e.parts.map(function(e) {
				return Array.isArray(e) ? a(e[0]) + "-" + a(e[1]) : a(e);
			});
			return "[" + (e.inverted ? "^" : "") + t.join("") + "]";
		},
		any: function() {
			return "any character";
		},
		end: function() {
			return "end of input";
		},
		other: function(e) {
			return e.description;
		}
	};
	function r(e) {
		return e.charCodeAt(0).toString(16).toUpperCase();
	}
	function i(e) {
		return e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(e) {
			return "\\x0" + r(e);
		}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(e) {
			return "\\x" + r(e);
		});
	}
	function a(e) {
		return e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(e) {
			return "\\x0" + r(e);
		}).replace(/[\x10-\x1F\x7F-\x9F]/g, function(e) {
			return "\\x" + r(e);
		});
	}
	function o(e) {
		return n[e.type](e);
	}
	return "Expected " + function(e) {
		var t = e.map(o), n, r;
		if (t.sort(), t.length > 0) {
			for (r = n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[r] = t[n], r++);
			t.length = r;
		}
		switch (t.length) {
			case 1: return t[0];
			case 2: return t[0] + " or " + t[1];
			default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
		}
	}(e) + " but " + (t ? "\"" + i(t) + "\"" : "end of input") + " found.";
};
var f = 18446744073709551615n;
function p(e, t) {
	return (e << t | e >> 64n - t) & 18446744073709551615n;
}
function m(e, t) {
	return e * t & f;
}
var h = function(e) {
	return function() {
		let t = BigInt(e & f), n = BigInt(e >> 64n & f), r = m(p(m(t, 5n), 7n), 9n);
		return n ^= t, t = (p(t, 24n) ^ n ^ n << 16n) & f, n = p(n, 37n), e = n << 64n | t, r;
	};
}(214711438343225530594246349426526445598n), g = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => h()))), _ = Array.from({ length: 8 }, () => h()), v = Array.from({ length: 16 }, () => h()), y = h(), b = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", x = class {
	color;
	from;
	to;
	piece;
	captured;
	promotion;
	flags;
	san;
	lan;
	before;
	after;
	constructor(e, t) {
		let { color: n, piece: r, from: i, to: a, flags: o, captured: s, promotion: c } = t, l = k(i), u = k(a);
		this.color = n, this.piece = r, this.from = l, this.to = u, this.san = e._moveToSan(t, e._moves({ legal: !0 })), this.lan = l + u, this.before = e.fen(), e._makeMove(t), this.after = e.fen(), e._undoMove(), this.flags = "";
		for (let e in w) w[e] & o && (this.flags += C[e]);
		s && (this.captured = s), c && (this.promotion = c, this.lan += c);
	}
	isCapture() {
		return this.flags.indexOf(C.CAPTURE) > -1;
	}
	isPromotion() {
		return this.flags.indexOf(C.PROMOTION) > -1;
	}
	isEnPassant() {
		return this.flags.indexOf(C.EP_CAPTURE) > -1;
	}
	isKingsideCastle() {
		return this.flags.indexOf(C.KSIDE_CASTLE) > -1;
	}
	isQueensideCastle() {
		return this.flags.indexOf(C.QSIDE_CASTLE) > -1;
	}
	isBigPawn() {
		return this.flags.indexOf(C.BIG_PAWN) > -1;
	}
}, S = -1, C = {
	NORMAL: "n",
	CAPTURE: "c",
	BIG_PAWN: "b",
	EP_CAPTURE: "e",
	PROMOTION: "p",
	KSIDE_CASTLE: "k",
	QSIDE_CASTLE: "q",
	NULL_MOVE: "-"
}, w = {
	NORMAL: 1,
	CAPTURE: 2,
	BIG_PAWN: 4,
	EP_CAPTURE: 8,
	PROMOTION: 16,
	KSIDE_CASTLE: 32,
	QSIDE_CASTLE: 64,
	NULL_MOVE: 128
}, T = {
	Event: "?",
	Site: "?",
	Date: "????.??.??",
	Round: "?",
	White: "?",
	Black: "?",
	Result: "*"
}, t = {
	WhiteTitle: null,
	BlackTitle: null,
	WhiteElo: null,
	BlackElo: null,
	WhiteUSCF: null,
	BlackUSCF: null,
	WhiteNA: null,
	BlackNA: null,
	WhiteType: null,
	BlackType: null,
	EventDate: null,
	EventSponsor: null,
	Section: null,
	Stage: null,
	Board: null,
	Opening: null,
	Variation: null,
	SubVariation: null,
	ECO: null,
	NIC: null,
	Time: null,
	UTCTime: null,
	UTCDate: null,
	TimeControl: null,
	SetUp: null,
	FEN: null,
	Termination: null,
	Annotator: null,
	Mode: null,
	PlyCount: null
}, te = {
	...T,
	...t
}, E = {
	a8: 0,
	b8: 1,
	c8: 2,
	d8: 3,
	e8: 4,
	f8: 5,
	g8: 6,
	h8: 7,
	a7: 16,
	b7: 17,
	c7: 18,
	d7: 19,
	e7: 20,
	f7: 21,
	g7: 22,
	h7: 23,
	a6: 32,
	b6: 33,
	c6: 34,
	d6: 35,
	e6: 36,
	f6: 37,
	g6: 38,
	h6: 39,
	a5: 48,
	b5: 49,
	c5: 50,
	d5: 51,
	e5: 52,
	f5: 53,
	g5: 54,
	h5: 55,
	a4: 64,
	b4: 65,
	c4: 66,
	d4: 67,
	e4: 68,
	f4: 69,
	g4: 70,
	h4: 71,
	a3: 80,
	b3: 81,
	c3: 82,
	d3: 83,
	e3: 84,
	f3: 85,
	g3: 86,
	h3: 87,
	a2: 96,
	b2: 97,
	c2: 98,
	d2: 99,
	e2: 100,
	f2: 101,
	g2: 102,
	h2: 103,
	a1: 112,
	b1: 113,
	c1: 114,
	d1: 115,
	e1: 116,
	f1: 117,
	g1: 118,
	h1: 119
}, D = {
	b: [
		16,
		32,
		17,
		15
	],
	w: [
		-16,
		-32,
		-17,
		-15
	]
}, ne = {
	n: [
		-18,
		-33,
		-31,
		-14,
		18,
		33,
		31,
		14
	],
	b: [
		-17,
		-15,
		17,
		15
	],
	r: [
		-16,
		1,
		16,
		-1
	],
	q: [
		-17,
		-16,
		-15,
		1,
		17,
		16,
		15,
		-1
	],
	k: [
		-17,
		-16,
		-15,
		1,
		17,
		16,
		15,
		-1
	]
}, O = [
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	24,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	2,
	24,
	2,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	2,
	53,
	56,
	53,
	2,
	0,
	0,
	0,
	0,
	0,
	0,
	24,
	24,
	24,
	24,
	24,
	24,
	56,
	0,
	56,
	24,
	24,
	24,
	24,
	24,
	24,
	0,
	0,
	0,
	0,
	0,
	0,
	2,
	53,
	56,
	53,
	2,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	2,
	24,
	2,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	24,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	20,
	0,
	0,
	20,
	0,
	0,
	0,
	0,
	0,
	0,
	24,
	0,
	0,
	0,
	0,
	0,
	0,
	20
], re = [
	17,
	0,
	0,
	0,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	0,
	0,
	0,
	15,
	0,
	0,
	17,
	0,
	0,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	17,
	0,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	17,
	0,
	0,
	0,
	16,
	0,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	17,
	0,
	0,
	16,
	0,
	0,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	17,
	0,
	16,
	0,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	17,
	16,
	15,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	-1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	-16,
	-17,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	0,
	-16,
	0,
	-17,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	-16,
	0,
	0,
	-17,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	-17,
	0,
	0,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	0,
	-17,
	0,
	0,
	0,
	0,
	-15,
	0,
	0,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	0,
	0,
	-17,
	0,
	0,
	-15,
	0,
	0,
	0,
	0,
	0,
	0,
	-16,
	0,
	0,
	0,
	0,
	0,
	0,
	-17
], ie = {
	p: 1,
	n: 2,
	b: 4,
	r: 8,
	q: 16,
	k: 32
}, ae = "pnbrqkPNBRQK", oe = [
	"n",
	"b",
	"r",
	"q"
], se = 7, ce = 0, le = {
	k: w.KSIDE_CASTLE,
	q: w.QSIDE_CASTLE
}, ue = {
	w: [{
		square: E.a1,
		flag: w.QSIDE_CASTLE
	}, {
		square: E.h1,
		flag: w.KSIDE_CASTLE
	}],
	b: [{
		square: E.a8,
		flag: w.QSIDE_CASTLE
	}, {
		square: E.h8,
		flag: w.KSIDE_CASTLE
	}]
}, de = {
	b: 1,
	w: 6
}, fe = "--";
function pe(e) {
	return e >> 4;
}
function me(e) {
	return e & 15;
}
function he(e) {
	return "0123456789".indexOf(e) != -1;
}
function k(e) {
	let t = me(e), n = pe(e);
	return "abcdefgh".substring(t, t + 1) + "87654321".substring(n, n + 1);
}
function ge(e) {
	return e === "w" ? "b" : "w";
}
function A(e, t, n, r, i, a = void 0, o = w.NORMAL) {
	let s = pe(r);
	if (i === "p" && (s === se || s === ce)) for (let s = 0; s < oe.length; s++) {
		let c = oe[s];
		e.push({
			color: t,
			from: n,
			to: r,
			piece: i,
			captured: a,
			promotion: c,
			flags: o | w.PROMOTION
		});
	}
	else e.push({
		color: t,
		from: n,
		to: r,
		piece: i,
		captured: a,
		flags: o
	});
}
function j(e) {
	let t = e.charAt(0);
	return t >= "a" && t <= "h" ? e.match(/[a-h]\d.*[a-h]\d/) ? void 0 : "p" : (t = t.toLowerCase()) === "o" ? "k" : t;
}
function _e(e) {
	return e.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
}
var ve = class {
	_board = Array(128);
	_turn = "w";
	_header = {};
	_kings = {
		w: S,
		b: S
	};
	_epSquare = -1;
	_halfMoves = 0;
	_moveNumber = 0;
	_history = [];
	_comments = {};
	_castling = {
		w: 0,
		b: 0
	};
	_hash = 0n;
	_positionCount = /* @__PURE__ */ new Map();
	constructor(e = b, { skipValidation: t = !1 } = {}) {
		this.load(e, { skipValidation: t });
	}
	clear({ preserveHeaders: e = !1 } = {}) {
		this._board = Array(128), this._kings = {
			w: S,
			b: S
		}, this._turn = "w", this._castling = {
			w: 0,
			b: 0
		}, this._epSquare = S, this._halfMoves = 0, this._moveNumber = 1, this._history = [], this._comments = {}, this._header = e ? this._header : { ...te }, this._hash = this._computeHash(), this._positionCount = /* @__PURE__ */ new Map(), this._header.SetUp = null, this._header.FEN = null;
	}
	load(e, { skipValidation: t = !1, preserveHeaders: n = !1 } = {}) {
		let r = e.split(/\s+/);
		if (r.length >= 2 && r.length < 6 && (e = r.concat([
			"-",
			"-",
			"0",
			"1"
		].slice(-(6 - r.length))).join(" ")), r = e.split(/\s+/), !t) {
			let { ok: t, error: n } = function(e) {
				let t = e.split(/\s+/);
				if (t.length !== 6) return {
					ok: !1,
					error: "Invalid FEN: must contain six space-delimited fields"
				};
				let n = parseInt(t[5], 10);
				if (isNaN(n) || n <= 0) return {
					ok: !1,
					error: "Invalid FEN: move number must be a positive integer"
				};
				let r = parseInt(t[4], 10);
				if (isNaN(r) || r < 0) return {
					ok: !1,
					error: "Invalid FEN: half move counter number must be a non-negative integer"
				};
				if (!/^(-|[abcdefgh][36])$/.test(t[3])) return {
					ok: !1,
					error: "Invalid FEN: en-passant square is invalid"
				};
				if (/[^kKqQ-]/.test(t[2])) return {
					ok: !1,
					error: "Invalid FEN: castling availability is invalid"
				};
				if (!/^(w|b)$/.test(t[1])) return {
					ok: !1,
					error: "Invalid FEN: side-to-move is invalid"
				};
				let i = t[0].split("/");
				if (i.length !== 8) return {
					ok: !1,
					error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
				};
				for (let e = 0; e < i.length; e++) {
					let t = 0, n = !1;
					for (let r = 0; r < i[e].length; r++) if (he(i[e][r])) {
						if (n) return {
							ok: !1,
							error: "Invalid FEN: piece data is invalid (consecutive number)"
						};
						t += parseInt(i[e][r], 10), n = !0;
					} else {
						if (!/^[prnbqkPRNBQK]$/.test(i[e][r])) return {
							ok: !1,
							error: "Invalid FEN: piece data is invalid (invalid piece)"
						};
						t += 1, n = !1;
					}
					if (t !== 8) return {
						ok: !1,
						error: "Invalid FEN: piece data is invalid (too many squares in rank)"
					};
				}
				if (t[3][1] == "3" && t[1] == "w" || t[3][1] == "6" && t[1] == "b") return {
					ok: !1,
					error: "Invalid FEN: illegal en-passant square"
				};
				for (let { color: e, regex: n } of [{
					color: "white",
					regex: /K/g
				}, {
					color: "black",
					regex: /k/g
				}]) {
					if (!n.test(t[0])) return {
						ok: !1,
						error: `Invalid FEN: missing ${e} king`
					};
					if ((t[0].match(n) || []).length > 1) return {
						ok: !1,
						error: `Invalid FEN: too many ${e} kings`
					};
				}
				return Array.from(i[0] + i[7]).some((e) => e.toUpperCase() === "P") ? {
					ok: !1,
					error: "Invalid FEN: some pawns are on the edge rows"
				} : { ok: !0 };
			}(e);
			if (!t) throw Error(n);
		}
		let i = r[0], a = 0;
		this.clear({ preserveHeaders: n });
		for (let e = 0; e < i.length; e++) {
			let t = i.charAt(e);
			if (t === "/") a += 8;
			else if (he(t)) a += parseInt(t, 10);
			else {
				let e = t < "a" ? "w" : "b";
				this._put({
					type: t.toLowerCase(),
					color: e
				}, k(a)), a++;
			}
		}
		this._turn = r[1], r[2].indexOf("K") > -1 && (this._castling.w |= w.KSIDE_CASTLE), r[2].indexOf("Q") > -1 && (this._castling.w |= w.QSIDE_CASTLE), r[2].indexOf("k") > -1 && (this._castling.b |= w.KSIDE_CASTLE), r[2].indexOf("q") > -1 && (this._castling.b |= w.QSIDE_CASTLE), this._epSquare = r[3] === "-" ? S : E[r[3]], this._halfMoves = parseInt(r[4], 10), this._moveNumber = parseInt(r[5], 10), this._hash = this._computeHash(), this._updateSetup(e), this._incPositionCount();
	}
	fen({ forceEnpassantSquare: e = !1 } = {}) {
		let t = 0, n = "";
		for (let e = E.a8; e <= E.h1; e++) {
			if (this._board[e]) {
				t > 0 && (n += t, t = 0);
				let { color: r, type: i } = this._board[e];
				n += r === "w" ? i.toUpperCase() : i.toLowerCase();
			} else t++;
			e + 1 & 136 && (t > 0 && (n += t), e !== E.h1 && (n += "/"), t = 0, e += 8);
		}
		let r = "";
		this._castling.w & w.KSIDE_CASTLE && (r += "K"), this._castling.w & w.QSIDE_CASTLE && (r += "Q"), this._castling.b & w.KSIDE_CASTLE && (r += "k"), this._castling.b & w.QSIDE_CASTLE && (r += "q"), r ||= "-";
		let i = "-";
		if (this._epSquare !== S) {
			if (e) i = k(this._epSquare);
			else {
				let e = this._epSquare + (this._turn === "w" ? 16 : -16), t = [e + 1, e - 1];
				for (let e of t) {
					if (e & 136) continue;
					let t = this._turn;
					if (this._board[e]?.color === t && this._board[e]?.type === "p") {
						this._makeMove({
							color: t,
							from: e,
							to: this._epSquare,
							piece: "p",
							captured: "p",
							flags: w.EP_CAPTURE
						});
						let n = !this._isKingAttacked(t);
						if (this._undoMove(), n) {
							i = k(this._epSquare);
							break;
						}
					}
				}
			}
		}
		return [
			n,
			this._turn,
			r,
			i,
			this._halfMoves,
			this._moveNumber
		].join(" ");
	}
	_pieceKey(e) {
		if (!this._board[e]) return 0n;
		let { color: t, type: n } = this._board[e], r = {
			w: 0,
			b: 1
		}[t], i = {
			p: 0,
			n: 1,
			b: 2,
			r: 3,
			q: 4,
			k: 5
		}[n];
		return g[r][i][e];
	}
	_epKey() {
		return this._epSquare === S ? 0n : _[this._epSquare & 7];
	}
	_castlingKey() {
		return v[this._castling.w >> 5 | this._castling.b >> 3];
	}
	_computeHash() {
		let e = 0n;
		for (let t = E.a8; t <= E.h1; t++) t & 136 ? t += 7 : this._board[t] && (e ^= this._pieceKey(t));
		return e ^= this._epKey(), e ^= this._castlingKey(), this._turn === "b" && (e ^= y), e;
	}
	_updateSetup(e) {
		this._history.length > 0 || (e === "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" ? (this._header.SetUp = null, this._header.FEN = null) : (this._header.SetUp = "1", this._header.FEN = e));
	}
	reset() {
		this.load(b);
	}
	get(e) {
		return this._board[E[e]];
	}
	findPiece(e) {
		let t = [];
		for (let n = E.a8; n <= E.h1; n++) n & 136 ? n += 7 : this._board[n] && this._board[n]?.color === e.color && this._board[n].color === e.color && this._board[n].type === e.type && t.push(k(n));
		return t;
	}
	put({ type: e, color: t }, n) {
		return this._put({
			type: e,
			color: t
		}, n) ? (this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), !0) : !1;
	}
	_set(e, t) {
		this._hash ^= this._pieceKey(e), this._board[e] = t, this._hash ^= this._pieceKey(e);
	}
	_put({ type: e, color: t }, n) {
		if (ae.indexOf(e.toLowerCase()) === -1 || !(n in E)) return !1;
		let r = E[n];
		if (e == "k" && this._kings[t] != S && this._kings[t] != r) return !1;
		let i = this._board[r];
		return i && i.type === "k" && (this._kings[i.color] = S), this._set(r, {
			type: e,
			color: t
		}), e === "k" && (this._kings[t] = r), !0;
	}
	_clear(e) {
		this._hash ^= this._pieceKey(e), delete this._board[e];
	}
	remove(e) {
		let t = this.get(e);
		return this._clear(E[e]), t && t.type === "k" && (this._kings[t.color] = S), this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), t;
	}
	_updateCastlingRights() {
		this._hash ^= this._castlingKey();
		let e = this._board[E.e1]?.type === "k" && this._board[E.e1]?.color === "w", t = this._board[E.e8]?.type === "k" && this._board[E.e8]?.color === "b";
		e && this._board[E.a1]?.type === "r" && this._board[E.a1]?.color === "w" || (this._castling.w &= -65), e && this._board[E.h1]?.type === "r" && this._board[E.h1]?.color === "w" || (this._castling.w &= -33), t && this._board[E.a8]?.type === "r" && this._board[E.a8]?.color === "b" || (this._castling.b &= -65), t && this._board[E.h8]?.type === "r" && this._board[E.h8]?.color === "b" || (this._castling.b &= -33), this._hash ^= this._castlingKey();
	}
	_updateEnPassantSquare() {
		if (this._epSquare === S) return;
		let e = this._epSquare + (this._turn === "w" ? -16 : 16), t = this._epSquare + (this._turn === "w" ? 16 : -16), n = [t + 1, t - 1];
		this._board[e] !== null || this._board[this._epSquare] !== null || this._board[t]?.color !== ge(this._turn) || this._board[t]?.type !== "p" ? (this._hash ^= this._epKey(), this._epSquare = S) : n.some((e) => !(e & 136) && this._board[e]?.color === this._turn && this._board[e]?.type === "p") || (this._hash ^= this._epKey(), this._epSquare = S);
	}
	_attacked(e, t, n) {
		let r = [];
		for (let i = E.a8; i <= E.h1; i++) {
			if (i & 136) {
				i += 7;
				continue;
			}
			if (this._board[i] === void 0 || this._board[i].color !== e) continue;
			let a = this._board[i], o = i - t;
			if (o === 0) continue;
			let s = o + 119;
			if (O[s] & ie[a.type]) {
				if (a.type === "p") {
					if (o > 0 && a.color === "w" || o <= 0 && a.color === "b") {
						if (n) r.push(k(i));
						else return !0;
					}
					continue;
				}
				if (a.type === "n" || a.type === "k") {
					if (n) {
						r.push(k(i));
						continue;
					}
					return !0;
				}
				let e = re[s], c = i + e, l = !1;
				for (; c !== t;) {
					if (this._board[c] != null) {
						l = !0;
						break;
					}
					c += e;
				}
				if (!l) {
					if (n) {
						r.push(k(i));
						continue;
					}
					return !0;
				}
			}
		}
		return n ? r : !1;
	}
	attackers(e, t) {
		return t ? this._attacked(t, E[e], !0) : this._attacked(this._turn, E[e], !0);
	}
	_isKingAttacked(e) {
		let t = this._kings[e];
		return t !== -1 && this._attacked(ge(e), t);
	}
	hash() {
		return this._hash.toString(16);
	}
	isAttacked(e, t) {
		return this._attacked(t, E[e]);
	}
	isCheck() {
		return this._isKingAttacked(this._turn);
	}
	inCheck() {
		return this.isCheck();
	}
	isCheckmate() {
		return this.isCheck() && this._moves().length === 0;
	}
	isStalemate() {
		return !this.isCheck() && this._moves().length === 0;
	}
	isInsufficientMaterial() {
		let e = {
			b: 0,
			n: 0,
			r: 0,
			q: 0,
			k: 0,
			p: 0
		}, t = [], n = 0, r = 0;
		for (let i = E.a8; i <= E.h1; i++) {
			if (r = (r + 1) % 2, i & 136) {
				i += 7;
				continue;
			}
			let a = this._board[i];
			a && (e[a.type] = a.type in e ? e[a.type] + 1 : 1, a.type === "b" && t.push(r), n++);
		}
		if (n === 2 || n === 3 && (e.b === 1 || e.n === 1)) return !0;
		if (n === e.b + 2) {
			let e = 0, n = t.length;
			for (let r = 0; r < n; r++) e += t[r];
			if (e === 0 || e === n) return !0;
		}
		return !1;
	}
	isThreefoldRepetition() {
		return this._getPositionCount(this._hash) >= 3;
	}
	isDrawByFiftyMoves() {
		return this._halfMoves >= 100;
	}
	isDraw() {
		return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
	}
	isGameOver() {
		return this.isCheckmate() || this.isDraw();
	}
	moves({ verbose: e = !1, square: t = void 0, piece: n = void 0 } = {}) {
		let r = this._moves({
			square: t,
			piece: n
		});
		return e ? r.map((e) => new x(this, e)) : r.map((e) => this._moveToSan(e, r));
	}
	_moves({ legal: e = !0, piece: t = void 0, square: n = void 0 } = {}) {
		let r = n ? n.toLowerCase() : void 0, i = t?.toLowerCase(), a = [], o = this._turn, s = ge(o), c = E.a8, l = E.h1, u = !1;
		if (r) {
			if (r in E) c = l = E[r], u = !0;
			else return [];
		}
		for (let e = c; e <= l; e++) {
			if (e & 136) {
				e += 7;
				continue;
			}
			if (!this._board[e] || this._board[e].color === s) continue;
			let { type: t } = this._board[e], n;
			if (t === "p") {
				if (i && i !== t) continue;
				n = e + D[o][0], this._board[n] || (A(a, o, e, n, "p"), n = e + D[o][1], de[o] === pe(e) && !this._board[n] && A(a, o, e, n, "p", void 0, w.BIG_PAWN));
				for (let t = 2; t < 4; t++) (n = e + D[o][t]) & 136 || (this._board[n]?.color === s ? A(a, o, e, n, "p", this._board[n].type, w.CAPTURE) : n === this._epSquare && A(a, o, e, n, "p", "p", w.EP_CAPTURE));
			} else {
				if (i && i !== t) continue;
				for (let r = 0, i = ne[t].length; r < i; r++) {
					let i = ne[t][r];
					for (n = e; !((n += i) & 136);) {
						if (!this._board[n]) A(a, o, e, n, t);
						else {
							if (this._board[n].color === o) break;
							A(a, o, e, n, t, this._board[n].type, w.CAPTURE);
							break;
						}
						if (t === "n" || t === "k") break;
					}
				}
			}
		}
		if ((i === void 0 || i === "k") && (!u || l === this._kings[o])) {
			if (this._castling[o] & w.KSIDE_CASTLE) {
				let e = this._kings[o], t = e + 2;
				this._board[e + 1] || this._board[t] || this._attacked(s, this._kings[o]) || this._attacked(s, e + 1) || this._attacked(s, t) || A(a, o, this._kings[o], t, "k", void 0, w.KSIDE_CASTLE);
			}
			if (this._castling[o] & w.QSIDE_CASTLE) {
				let e = this._kings[o], t = e - 2;
				this._board[e - 1] || this._board[e - 2] || this._board[e - 3] || this._attacked(s, this._kings[o]) || this._attacked(s, e - 1) || this._attacked(s, t) || A(a, o, this._kings[o], t, "k", void 0, w.QSIDE_CASTLE);
			}
		}
		if (!e || this._kings[o] === -1) return a;
		let d = [];
		for (let e = 0, t = a.length; e < t; e++) this._makeMove(a[e]), this._isKingAttacked(o) || d.push(a[e]), this._undoMove();
		return d;
	}
	move(e, { strict: t = !1 } = {}) {
		let n = null;
		if (typeof e == "string") n = this._moveFromSan(e, t);
		else if (e === null) n = this._moveFromSan(fe, t);
		else if (typeof e == "object") {
			let t = this._moves();
			for (let r = 0, i = t.length; r < i; r++) if (e.from === k(t[r].from) && e.to === k(t[r].to) && (!("promotion" in t[r]) || e.promotion === t[r].promotion)) {
				n = t[r];
				break;
			}
		}
		if (!n) throw Error(typeof e == "string" ? `Invalid move: ${e}` : `Invalid move: ${JSON.stringify(e)}`);
		if (this.isCheck() && n.flags & w.NULL_MOVE) throw Error("Null move not allowed when in check");
		let r = new x(this, n);
		return this._makeMove(n), this._incPositionCount(), r;
	}
	_push(e) {
		this._history.push({
			move: e,
			kings: {
				b: this._kings.b,
				w: this._kings.w
			},
			turn: this._turn,
			castling: {
				b: this._castling.b,
				w: this._castling.w
			},
			epSquare: this._epSquare,
			halfMoves: this._halfMoves,
			moveNumber: this._moveNumber
		});
	}
	_movePiece(e, t) {
		this._hash ^= this._pieceKey(e), this._board[t] = this._board[e], delete this._board[e], this._hash ^= this._pieceKey(t);
	}
	_makeMove(e) {
		let t = this._turn, n = ge(t);
		if (this._push(e), e.flags & w.NULL_MOVE) t === "b" && this._moveNumber++, this._halfMoves++, this._turn = n, this._epSquare = S;
		else {
			if (this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), e.captured && (this._hash ^= this._pieceKey(e.to)), this._movePiece(e.from, e.to), e.flags & w.EP_CAPTURE && (this._turn === "b" ? this._clear(e.to - 16) : this._clear(e.to + 16)), e.promotion && (this._clear(e.to), this._set(e.to, {
				type: e.promotion,
				color: t
			})), this._board[e.to].type === "k") {
				if (this._kings[t] = e.to, e.flags & w.KSIDE_CASTLE) {
					let t = e.to - 1, n = e.to + 1;
					this._movePiece(n, t);
				} else if (e.flags & w.QSIDE_CASTLE) {
					let t = e.to + 1, n = e.to - 2;
					this._movePiece(n, t);
				}
				this._castling[t] = 0;
			}
			if (this._castling[t]) {
				for (let n = 0, r = ue[t].length; n < r; n++) if (e.from === ue[t][n].square && this._castling[t] & ue[t][n].flag) {
					this._castling[t] ^= ue[t][n].flag;
					break;
				}
			}
			if (this._castling[n]) {
				for (let t = 0, r = ue[n].length; t < r; t++) if (e.to === ue[n][t].square && this._castling[n] & ue[n][t].flag) {
					this._castling[n] ^= ue[n][t].flag;
					break;
				}
			}
			if (this._hash ^= this._castlingKey(), e.flags & w.BIG_PAWN) {
				let r;
				r = t === "b" ? e.to - 16 : e.to + 16, !(e.to - 1 & 136) && this._board[e.to - 1]?.type === "p" && this._board[e.to - 1]?.color === n || !(e.to + 1 & 136) && this._board[e.to + 1]?.type === "p" && this._board[e.to + 1]?.color === n ? (this._epSquare = r, this._hash ^= this._epKey()) : this._epSquare = S;
			} else this._epSquare = S;
			e.piece === "p" || e.flags & (w.CAPTURE | w.EP_CAPTURE) ? this._halfMoves = 0 : this._halfMoves++, t === "b" && this._moveNumber++, this._turn = n, this._hash ^= y;
		}
	}
	undo() {
		let e = this._hash, t = this._undoMove();
		if (t) {
			let n = new x(this, t);
			return this._decPositionCount(e), n;
		}
		return null;
	}
	_undoMove() {
		let e = this._history.pop();
		if (e === void 0) return null;
		this._hash ^= this._epKey(), this._hash ^= this._castlingKey();
		let t = e.move;
		this._kings = e.kings, this._turn = e.turn, this._castling = e.castling, this._epSquare = e.epSquare, this._halfMoves = e.halfMoves, this._moveNumber = e.moveNumber, this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), this._hash ^= y;
		let n = this._turn, r = ge(n);
		if (t.flags & w.NULL_MOVE) return t;
		if (this._movePiece(t.to, t.from), t.piece && (this._clear(t.from), this._set(t.from, {
			type: t.piece,
			color: n
		})), t.captured) {
			if (t.flags & w.EP_CAPTURE) {
				let e;
				e = n === "b" ? t.to - 16 : t.to + 16, this._set(e, {
					type: "p",
					color: r
				});
			} else this._set(t.to, {
				type: t.captured,
				color: r
			});
		}
		if (t.flags & (w.KSIDE_CASTLE | w.QSIDE_CASTLE)) {
			let e, n;
			t.flags & w.KSIDE_CASTLE ? (e = t.to + 1, n = t.to - 1) : (e = t.to - 2, n = t.to + 1), this._movePiece(n, e);
		}
		return t;
	}
	pgn({ newline: e = "\n", maxWidth: t = 0 } = {}) {
		let n = [], r = !1;
		for (let t in this._header) this._header[t] && n.push(`[${t} "${this._header[t]}"]` + e), r = !0;
		r && this._history.length && n.push(e);
		let i = (e) => {
			let t = this._comments[this.fen()];
			if (t !== void 0) {
				let n = e.length > 0 ? " " : "";
				e = `${e}${n}{${t}}`;
			}
			return e;
		}, a = [];
		for (; this._history.length > 0;) a.push(this._undoMove());
		let o = [], s = "";
		for (a.length === 0 && o.push(i("")); a.length > 0;) {
			s = i(s);
			let e = a.pop();
			if (!e) break;
			if (!this._history.length && e.color === "b") {
				let e = `${this._moveNumber}. ...`;
				s = s ? `${s} ${e}` : e;
			} else e.color === "w" && (s.length && o.push(s), s = this._moveNumber + ".");
			s = s + " " + this._moveToSan(e, this._moves({ legal: !0 })), this._makeMove(e);
		}
		if (s.length && o.push(i(s)), o.push(this._header.Result || "*"), t === 0) return n.join("") + o.join(" ");
		let c = function() {
			return n.length > 0 && n[n.length - 1] === " " && (n.pop(), !0);
		}, l = function(r, i) {
			for (let a of i.split(" ")) if (a) {
				if (r + a.length > t) {
					for (; c();) r--;
					n.push(e), r = 0;
				}
				n.push(a), r += a.length, n.push(" "), r++;
			}
			return c() && r--, r;
		}, u = 0;
		for (let r = 0; r < o.length; r++) u + o[r].length > t && o[r].includes("{") ? u = l(u, o[r]) : (u + o[r].length > t && r !== 0 ? (n[n.length - 1] === " " && n.pop(), n.push(e), u = 0) : r !== 0 && (n.push(" "), u++), n.push(o[r]), u += o[r].length);
		return n.join("");
	}
	header(...e) {
		for (let t = 0; t < e.length; t += 2) typeof e[t] == "string" && typeof e[t + 1] == "string" && (this._header[e[t]] = e[t + 1]);
		return this._header;
	}
	setHeader(e, t) {
		return this._header[e] = t ?? T[e] ?? null, this.getHeaders();
	}
	removeHeader(e) {
		return e in this._header && (this._header[e] = T[e] || null, !0);
	}
	getHeaders() {
		let e = {};
		for (let [t, n] of Object.entries(this._header)) n !== null && (e[t] = n);
		return e;
	}
	loadPgn(e, { strict: t = !1, newlineChar: n = "\r?\n" } = {}) {
		n !== "\r?\n" && (e = e.replace(new RegExp(n, "g"), "\n"));
		let r = function(e, t) {
			t = t === void 0 ? {} : t;
			var n = {}, r = t.grammarSource, i = { pgn: sn }, a = sn, o = "[", s = "\"", c = "]", d = ".", f = "O-O-O", p = "O-O", m = "0-0-0", h = "0-0", g = "$", _ = "{", v = "}", y = ";", b = "(", x = ")", S = "1-0", C = "0-1", w = "1/2-1/2", T = "*", ee = /^[a-zA-Z]/, te = /^[^"]/, E = /^[0-9]/, D = /^[.]/, ne = /^[a-zA-Z1-8\-=]/, O = /^[+#]/, re = /^[!?]/, ie = /^[^}]/, ae = /^[^\r\n]/, oe = /^[ \t\r\n]/, se = rn("tag pair"), ce = tn("[", !1), le = tn("\"", !1), ue = tn("]", !1), de = rn("tag name"), fe = nn([["a", "z"], ["A", "Z"]], !1, !1), pe = rn("tag value"), me = nn(["\""], !0, !1), he = rn("move number"), k = nn([["0", "9"]], !1, !1), ge = tn(".", !1), A = nn(["."], !1, !1), j = rn("standard algebraic notation"), _e = tn("O-O-O", !1), ve = tn("O-O", !1), ye = tn("0-0-0", !1), be = tn("0-0", !1), xe = nn([
				["a", "z"],
				["A", "Z"],
				["1", "8"],
				"-",
				"="
			], !1, !1), M = nn(["+", "#"], !1, !1), N = rn("suffix annotation"), Se = nn(["!", "?"], !1, !1), P = rn("NAG"), F = tn("$", !1), Ce = rn("brace comment"), we = tn("{", !1), Te = nn(["}"], !0, !1), Ee = tn("}", !1), et = rn("rest of line comment"), tt = tn(";", !1), nt = nn(["\r", "\n"], !0, !1), rt = rn("variation"), it = tn("(", !1), at = tn(")", !1), ot = rn("game termination marker"), st = tn("1-0", !1), ct = tn("0-1", !1), lt = tn("1/2-1/2", !1), ut = tn("*", !1), dt = rn("whitespace"), ft = nn([
				" ",
				"	",
				"\r",
				"\n"
			], !1, !1), pt = function(e, t) {
				return function(e, t) {
					if (t.marker && t.marker.comment) {
						let e = t.root;
						for (;;) {
							let n = e.variations[0];
							if (!n) {
								e.comment = t.marker.comment;
								break;
							}
							e = n;
						}
					}
					return {
						headers: e,
						root: t.root,
						result: (t.marker && t.marker.result) ?? void 0
					};
				}(e, t);
			}, mt = function(e) {
				return Object.fromEntries(e);
			}, ht = function(e, t) {
				return [e, t];
			}, gt = function(e, t) {
				return {
					root: e,
					marker: t
				};
			}, _t = function(e, t) {
				return l(e === null ? { variations: [] } : {
					comment: e,
					variations: []
				}, ...t.flat());
			}, vt = function(e, t, n, r, i) {
				return function(e, t, n, r, i) {
					let a = {
						move: e,
						variations: i
					};
					return t && (a.suffix = t), n && (a.nag = n), r !== null && (a.comment = r), a;
				}(e, t, n, r, i);
			}, yt = function(e) {
				return e;
			}, bt = function(e) {
				return e.replace(/[\r\n]+/g, " ");
			}, xt = function(e) {
				return e.trim();
			}, St = function(e) {
				return e;
			}, Ct = function(e, t) {
				return {
					result: e,
					comment: t
				};
			}, I = t.peg$currPos | 0, wt = [{
				line: 1,
				column: 1
			}], Tt = I, Et = t.peg$maxFailExpected || [], L = t.peg$silentFails | 0, en;
			if (t.startRule) {
				if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
				a = i[t.startRule];
			}
			function tn(e, t) {
				return {
					type: "literal",
					text: e,
					ignoreCase: t
				};
			}
			function nn(e, t, n) {
				return {
					type: "class",
					parts: e,
					inverted: t,
					ignoreCase: n
				};
			}
			function rn(e) {
				return {
					type: "other",
					description: e
				};
			}
			function an(t) {
				var n = wt[t], r;
				if (n) return n;
				if (t >= wt.length) r = wt.length - 1;
				else for (r = t; !wt[--r];);
				for (n = wt[r], n = {
					line: n.line,
					column: n.column
				}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
				return wt[t] = n, n;
			}
			function on(e, t, n) {
				var i = an(e), a = an(t);
				return {
					source: r,
					start: {
						offset: e,
						line: i.line,
						column: i.column
					},
					end: {
						offset: t,
						line: a.line,
						column: a.column
					}
				};
			}
			function R(e) {
				I < Tt || (I > Tt && (Tt = I, Et = []), Et.push(e));
			}
			function sn() {
				return pt(function() {
					for (var e = [], t = cn(); t !== n;) e.push(t), t = cn();
					return t = hn(), mt(e);
				}(), function() {
					var t = ln(), r;
					return hn(), (r = function() {
						var t, r, i;
						return L++, t = I, e.substr(I, 3) === S ? (r = S, I += 3) : (r = n, L === 0 && R(st)), r === n && (e.substr(I, 3) === C ? (r = C, I += 3) : (r = n, L === 0 && R(ct)), r === n && (e.substr(I, 7) === w ? (r = w, I += 7) : (r = n, L === 0 && R(lt)), r === n && (e.charCodeAt(I) === 42 ? (r = T, I++) : (r = n, L === 0 && R(ut))))), r === n ? (I = t, t = n) : (hn(), (i = pn()) === n && (i = null), t = Ct(r, i)), L--, t === n && (r = n, L === 0 && R(ot)), t;
					}()) === n && (r = null), hn(), gt(t, r);
				}());
			}
			function cn() {
				var t, r, i, a, l, u, d;
				return L++, t = I, hn(), e.charCodeAt(I) === 91 ? (r = o, I++) : (r = n, L === 0 && R(ce)), r === n ? (I = t, t = n) : (hn(), (i = function() {
					var t, r, i;
					if (L++, t = I, r = [], i = e.charAt(I), ee.test(i) ? I++ : (i = n, L === 0 && R(fe)), i !== n) for (; i !== n;) r.push(i), i = e.charAt(I), ee.test(i) ? I++ : (i = n, L === 0 && R(fe));
					else r = n;
					return t = r === n ? r : e.substring(t, I), L--, t === n && (r = n, L === 0 && R(de)), t;
				}()) === n ? (I = t, t = n) : (hn(), e.charCodeAt(I) === 34 ? (a = s, I++) : (a = n, L === 0 && R(le)), a === n ? (I = t, t = n) : (l = function() {
					var t, r, i;
					for (L++, t = I, r = [], i = e.charAt(I), te.test(i) ? I++ : (i = n, L === 0 && R(me)); i !== n;) r.push(i), i = e.charAt(I), te.test(i) ? I++ : (i = n, L === 0 && R(me));
					return t = e.substring(t, I), L--, r = n, L === 0 && R(pe), t;
				}(), e.charCodeAt(I) === 34 ? (u = s, I++) : (u = n, L === 0 && R(le)), u === n ? (I = t, t = n) : (hn(), e.charCodeAt(I) === 93 ? (d = c, I++) : (d = n, L === 0 && R(ue)), d === n ? (I = t, t = n) : t = ht(i, l))))), L--, t === n && L === 0 && R(se), t;
			}
			function ln() {
				var e = pn(), t, r;
				for (e === n && (e = null), t = [], r = un(); r !== n;) t.push(r), r = un();
				return _t(e, t);
			}
			function un() {
				var t = I, r, i, a, o, s, c, l;
				if (hn(), function() {
					var t, r, i, a, o, s;
					for (L++, t = I, r = [], i = e.charAt(I), E.test(i) ? I++ : (i = n, L === 0 && R(k)); i !== n;) r.push(i), i = e.charAt(I), E.test(i) ? I++ : (i = n, L === 0 && R(k));
					if (e.charCodeAt(I) === 46 ? (i = d, I++) : (i = n, L === 0 && R(ge)), i !== n) {
						for (a = hn(), o = [], s = e.charAt(I), D.test(s) ? I++ : (s = n, L === 0 && R(A)); s !== n;) o.push(s), s = e.charAt(I), D.test(s) ? I++ : (s = n, L === 0 && R(A));
						t = r = [
							r,
							i,
							a,
							o
						];
					} else I = t, t = n;
					return L--, t === n && (r = n, L === 0 && R(he)), t;
				}(), hn(), (r = function() {
					var t, r, i, a, o, s;
					if (L++, r = t = I, e.substr(I, 5) === f ? (i = f, I += 5) : (i = n, L === 0 && R(_e)), i === n && (e.substr(I, 3) === p ? (i = p, I += 3) : (i = n, L === 0 && R(ve)), i === n && (e.substr(I, 5) === m ? (i = m, I += 5) : (i = n, L === 0 && R(ye)), i === n && (e.substr(I, 3) === h ? (i = h, I += 3) : (i = n, L === 0 && R(be)), i === n)))) {
						if (i = I, a = e.charAt(I), ee.test(a) ? I++ : (a = n, L === 0 && R(fe)), a !== n) {
							if (o = [], s = e.charAt(I), ne.test(s) ? I++ : (s = n, L === 0 && R(xe)), s !== n) for (; s !== n;) o.push(s), s = e.charAt(I), ne.test(s) ? I++ : (s = n, L === 0 && R(xe));
							else o = n;
							o === n ? (I = i, i = n) : i = a = [a, o];
						} else I = i, i = n;
					}
					return i === n ? (I = r, r = n) : (a = e.charAt(I), O.test(a) ? I++ : (a = n, L === 0 && R(M)), a === n && (a = null), r = i = [i, a]), t = r === n ? r : e.substring(t, I), L--, t === n && (r = n, L === 0 && R(j)), t;
				}()) !== n) {
					for ((i = dn()) === n && (i = null), a = [], o = fn(); o !== n;) a.push(o), o = fn();
					for (o = hn(), (s = pn()) === n && (s = null), c = [], l = mn(); l !== n;) c.push(l), l = mn();
					t = vt(r, i, a, s, c);
				} else I = t, t = n;
				return t;
			}
			function dn() {
				var t, r, i;
				for (L++, t = I, r = [], i = e.charAt(I), re.test(i) ? I++ : (i = n, L === 0 && R(Se)); i !== n;) r.push(i), r.length >= 2 ? i = n : (i = e.charAt(I), re.test(i) ? I++ : (i = n, L === 0 && R(Se)));
				return r.length < 1 ? (I = t, t = n) : t = r, L--, t === n && (r = n, L === 0 && R(N)), t;
			}
			function fn() {
				var t, r, i, a, o;
				if (L++, t = I, hn(), e.charCodeAt(I) === 36 ? (r = g, I++) : (r = n, L === 0 && R(F)), r !== n) {
					if (i = I, a = [], o = e.charAt(I), E.test(o) ? I++ : (o = n, L === 0 && R(k)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(I), E.test(o) ? I++ : (o = n, L === 0 && R(k));
					else a = n;
					(i = a === n ? a : e.substring(i, I)) === n ? (I = t, t = n) : t = yt(i);
				} else I = t, t = n;
				return L--, t === n && L === 0 && R(P), t;
			}
			function pn() {
				var t = function() {
					var t, r, i, a, o;
					if (L++, t = I, e.charCodeAt(I) === 123 ? (r = _, I++) : (r = n, L === 0 && R(we)), r !== n) {
						for (i = I, a = [], o = e.charAt(I), ie.test(o) ? I++ : (o = n, L === 0 && R(Te)); o !== n;) a.push(o), o = e.charAt(I), ie.test(o) ? I++ : (o = n, L === 0 && R(Te));
						i = e.substring(i, I), e.charCodeAt(I) === 125 ? (a = v, I++) : (a = n, L === 0 && R(Ee)), a === n ? (I = t, t = n) : t = bt(i);
					} else I = t, t = n;
					return L--, t === n && (r = n, L === 0 && R(Ce)), t;
				}();
				return t === n && (t = function() {
					var t, r, i, a, o;
					if (L++, t = I, e.charCodeAt(I) === 59 ? (r = y, I++) : (r = n, L === 0 && R(tt)), r !== n) {
						for (i = I, a = [], o = e.charAt(I), ae.test(o) ? I++ : (o = n, L === 0 && R(nt)); o !== n;) a.push(o), o = e.charAt(I), ae.test(o) ? I++ : (o = n, L === 0 && R(nt));
						i = e.substring(i, I), t = xt(i);
					} else I = t, t = n;
					return L--, t === n && (r = n, L === 0 && R(et)), t;
				}()), t;
			}
			function mn() {
				var t, r, i, a;
				return L++, t = I, hn(), e.charCodeAt(I) === 40 ? (r = b, I++) : (r = n, L === 0 && R(it)), r === n || (i = ln()) === n ? (I = t, t = n) : (hn(), e.charCodeAt(I) === 41 ? (a = x, I++) : (a = n, L === 0 && R(at)), a === n ? (I = t, t = n) : t = St(i)), L--, t === n && L === 0 && R(rt), t;
			}
			function hn() {
				var t, r;
				for (L++, t = [], r = e.charAt(I), oe.test(r) ? I++ : (r = n, L === 0 && R(ft)); r !== n;) t.push(r), r = e.charAt(I), oe.test(r) ? I++ : (r = n, L === 0 && R(ft));
				return L--, r = n, L === 0 && R(dt), t;
			}
			if (en = a(), t.peg$library) return {
				peg$result: en,
				peg$currPos: I,
				peg$FAILED: n,
				peg$maxFailExpected: Et,
				peg$maxFailPos: Tt
			};
			if (en !== n && I === e.length) return en;
			throw en !== n && I < e.length && R({ type: "end" }), function(e, t, n) {
				return new u(u.buildMessage(e, t), e, t, n);
			}(Et, Tt < e.length ? e.charAt(Tt) : null, Tt < e.length ? on(Tt, Tt + 1) : on(Tt, Tt));
		}(e);
		this.reset();
		let i = r.headers, a = "";
		for (let e in i) e.toLowerCase() === "fen" && (a = i[e]), this.header(e, i[e]);
		if (!t) a && this.load(a, { preserveHeaders: !0 });
		else if (i.SetUp === "1") {
			if (!("FEN" in i)) throw Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
			this.load(i.FEN, { preserveHeaders: !0 });
		}
		let o = r.root;
		for (; o;) {
			if (o.move) {
				let e = this._moveFromSan(o.move, t);
				if (e == null) throw Error(`Invalid move in PGN: ${o.move}`);
				this._makeMove(e), this._incPositionCount();
			}
			o.comment !== void 0 && (this._comments[this.fen()] = o.comment), o = o.variations[0];
		}
		let s = r.result;
		s && Object.keys(this._header).length && this._header.Result !== s && this.setHeader("Result", s);
	}
	_moveToSan(e, t) {
		let n = "";
		if (e.flags & w.KSIDE_CASTLE) n = "O-O";
		else if (e.flags & w.QSIDE_CASTLE) n = "O-O-O";
		else if (e.flags & w.NULL_MOVE) return fe;
		else {
			if (e.piece !== "p") {
				let r = function(e, t) {
					let n = e.from, r = e.to, i = e.piece, a = 0, o = 0, s = 0;
					for (let e = 0, c = t.length; e < c; e++) {
						let c = t[e].from, l = t[e].to;
						i === t[e].piece && n !== c && r === l && (a++, pe(n) === pe(c) && o++, me(n) === me(c) && s++);
					}
					return a > 0 ? o > 0 && s > 0 ? k(n) : s > 0 ? k(n).charAt(1) : k(n).charAt(0) : "";
				}(e, t);
				n += e.piece.toUpperCase() + r;
			}
			e.flags & (w.CAPTURE | w.EP_CAPTURE) && (e.piece === "p" && (n += k(e.from)[0]), n += "x"), n += k(e.to), e.promotion && (n += "=" + e.promotion.toUpperCase());
		}
		return this._makeMove(e), this.isCheck() && (this.isCheckmate() ? n += "#" : n += "+"), this._undoMove(), n;
	}
	_moveFromSan(e, t = !1) {
		let n = _e(e);
		if (t || (n === "0-0" ? n = "O-O" : n === "0-0-0" && (n = "O-O-O")), n == fe) return {
			color: this._turn,
			from: 0,
			to: 0,
			piece: "k",
			flags: w.NULL_MOVE
		};
		let r = j(n), i = this._moves({
			legal: !0,
			piece: r
		});
		for (let e = 0, t = i.length; e < t; e++) if (n === _e(this._moveToSan(i[e], i))) return i[e];
		if (t) return null;
		let a, o, s, c, l, u = !1;
		if (o = n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/), (o ||= n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/)) && (a = o[1], s = o[2], c = o[3], l = o[4], s.length == 1 && (u = !0)), r = j(n), i = this._moves({
			legal: !0,
			piece: a || r
		}), !c) return null;
		for (let e = 0, t = i.length; e < t; e++) if (!s) {
			if (n === _e(this._moveToSan(i[e], i)).replace("x", "")) return i[e];
		} else if ((!a || a.toLowerCase() == i[e].piece) && E[s] == i[e].from && E[c] == i[e].to && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		else if (u) {
			let t = k(i[e].from);
			if ((!a || a.toLowerCase() == i[e].piece) && E[c] == i[e].to && (s == t[0] || s == t[1]) && (!l || l.toLowerCase() == i[e].promotion)) return i[e];
		}
		return null;
	}
	ascii() {
		let e = "   +------------------------+\n";
		for (let t = E.a8; t <= E.h1; t++) {
			if (me(t) === 0 && (e += " " + "87654321"[pe(t)] + " |"), this._board[t]) {
				let n = this._board[t].type, r = this._board[t].color === "w" ? n.toUpperCase() : n.toLowerCase();
				e += " " + r + " ";
			} else e += " . ";
			t + 1 & 136 && (e += "|\n", t += 8);
		}
		return e += "   +------------------------+\n", e += "     a  b  c  d  e  f  g  h";
	}
	perft(e) {
		let t = this._moves({ legal: !1 }), n = 0, r = this._turn;
		for (let i = 0, a = t.length; i < a; i++) this._makeMove(t[i]), this._isKingAttacked(r) || (e - 1 > 0 ? n += this.perft(e - 1) : n++), this._undoMove();
		return n;
	}
	setTurn(e) {
		return this._turn != e && (this.move("--"), !0);
	}
	turn() {
		return this._turn;
	}
	board() {
		let e = [], t = [];
		for (let n = E.a8; n <= E.h1; n++) this._board[n] == null ? t.push(null) : t.push({
			square: k(n),
			type: this._board[n].type,
			color: this._board[n].color
		}), n + 1 & 136 && (e.push(t), t = [], n += 8);
		return e;
	}
	squareColor(e) {
		if (e in E) {
			let t = E[e];
			return (pe(t) + me(t)) % 2 == 0 ? "light" : "dark";
		}
		return null;
	}
	history({ verbose: e = !1 } = {}) {
		let t = [], n = [];
		for (; this._history.length > 0;) t.push(this._undoMove());
		for (;;) {
			let r = t.pop();
			if (!r) break;
			e ? n.push(new x(this, r)) : n.push(this._moveToSan(r, this._moves())), this._makeMove(r);
		}
		return n;
	}
	_getPositionCount(e) {
		return this._positionCount.get(e) ?? 0;
	}
	_incPositionCount() {
		this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
	}
	_decPositionCount(e) {
		let t = this._positionCount.get(e) ?? 0;
		t === 1 ? this._positionCount.delete(e) : this._positionCount.set(e, t - 1);
	}
	_pruneComments() {
		let e = [], t = {}, n = (e) => {
			e in this._comments && (t[e] = this._comments[e]);
		};
		for (; this._history.length > 0;) e.push(this._undoMove());
		for (n(this.fen());;) {
			let t = e.pop();
			if (!t) break;
			this._makeMove(t), n(this.fen());
		}
		this._comments = t;
	}
	getComment() {
		return this._comments[this.fen()];
	}
	setComment(e) {
		this._comments[this.fen()] = e.replace("{", "[").replace("}", "]");
	}
	deleteComment() {
		return this.removeComment();
	}
	removeComment() {
		let e = this._comments[this.fen()];
		return delete this._comments[this.fen()], e;
	}
	getComments() {
		return this._pruneComments(), Object.keys(this._comments).map((e) => ({
			fen: e,
			comment: this._comments[e]
		}));
	}
	deleteComments() {
		return this.removeComments();
	}
	removeComments() {
		return this._pruneComments(), Object.keys(this._comments).map((e) => {
			let t = this._comments[e];
			return delete this._comments[e], {
				fen: e,
				comment: t
			};
		});
	}
	setCastlingRights(e, t) {
		for (let n of ["k", "q"]) t[n] !== void 0 && (t[n] ? this._castling[e] |= le[n] : this._castling[e] &= ~le[n]);
		this._updateCastlingRights();
		let n = this.getCastlingRights(e);
		return (t.k === void 0 || t.k === n.k) && (t.q === void 0 || t.q === n.q);
	}
	getCastlingRights(e) {
		return {
			k: (this._castling[e] & le.k) !== 0,
			q: (this._castling[e] & le.q) !== 0
		};
	}
	moveNumber() {
		return this._moveNumber;
	}
}, 
// node_modules/react/cjs/react.production.js
ye = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), c = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), m = Symbol.for("react.view_transition"), h = Symbol.iterator, g = {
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
	}, ee = Object.prototype.hasOwnProperty;
	function te(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function E(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var D = /\/+/g;
	function ne(e, t) {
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
	function O(e, r, i, a, o) {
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
				case f: return c = e._init, O(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ne(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(D, "$&/") + "/"), O(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = function(e, t) {
			return te(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(D, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ne(a, u), c += O(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = h && e[h] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ne(a, u++), c += O(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return O(function(e) {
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
	function re(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return O(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ie(e) {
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
	var ae = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof s == "object" && typeof s.emit == "function") {
			s.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function oe(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, ae);
		} catch (e) {
			ae(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function se(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else oe(se.bind(null, e));
	}
	var ce = {
		map: re,
		forEach: function(e, t, n) {
			re(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return re(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return re(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = p, e.Children = ce, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = u, e.ViewTransition = m, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = se, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ee.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return te(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: c,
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ee.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return te(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: l,
			render: e
		};
	}, e.isValidElement = E, e.lazy = function(e) {
		return {
			$$typeof: f,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ie
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: d,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = oe, e.unstable_useCacheRefresh = function() {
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
be = /* @__PURE__ */ e(((e, t) => {
	t.exports = ye();
})), 
// node_modules/react/cjs/react-jsx-runtime.production.js
xe = /* @__PURE__ */ e(((e) => {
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
// node_modules/react/jsx-runtime.js
n = /* @__PURE__ */ e(((e, t) => {
	t.exports = xe();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
N = /* @__PURE__ */ e(((e) => {
	var t = be();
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
Se = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = N();
})), 
// node_modules/react-chessboard/dist/index.esm.js
P = n(), F = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : ee(a(e)), c(M(n, "default", {
	value: e,
	enumerable: !0
}), e)))(be(), 1), Ce = Se(), we = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function Te(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function Ee(e) {
	return "nodeType" in e;
}
function et(e) {
	return e ? Te(e) ? e : Ee(e) ? e.ownerDocument?.defaultView ?? window : window : window;
}
function tt(e) {
	let { Document: t } = et(e);
	return e instanceof t;
}
function nt(e) {
	return !Te(e) && e instanceof et(e).HTMLElement;
}
function rt(e) {
	return e instanceof et(e).SVGElement;
}
function it(e) {
	return e ? Te(e) ? e.document : Ee(e) ? tt(e) ? e : nt(e) || rt(e) ? e.ownerDocument : document : document : document;
}
var at = we ? F.useLayoutEffect : F.useEffect;
function ot(e) {
	let t = F.useRef(e);
	return at(() => {
		t.current = e;
	}), F.useCallback(function() {
		var e = [...arguments];
		return t.current == null ? void 0 : t.current(...e);
	}, []);
}
function st(e, t) {
	t === void 0 && (t = [e]);
	let n = F.useRef(e);
	return at(() => {
		n.current !== e && (n.current = e);
	}, t), n;
}
function ct(e, t) {
	let n = F.useRef();
	return F.useMemo(() => {
		let t = e(n.current);
		return n.current = t, t;
	}, [...t]);
}
function lt(e) {
	let t = ot(e), n = F.useRef(null);
	return [n, F.useCallback((e) => {
		e !== n.current && t?.(e, n.current), n.current = e;
	}, [])];
}
function ut(e) {
	let t = F.useRef();
	return F.useEffect(() => {
		t.current = e;
	}, [e]), t.current;
}
var dt = {};
function ft(e, t) {
	return F.useMemo(() => {
		if (t) return t;
		let n = dt[e] == null ? 0 : dt[e] + 1;
		return dt[e] = n, e + "-" + n;
	}, [e, t]);
}
function r(e) {
	return function(t) {
		return [...arguments].slice(1).reduce((t, n) => {
			let r = Object.entries(n);
			for (let [n, i] of r) {
				let r = t[n];
				r != null && (t[n] = r + e * i);
			}
			return t;
		}, { ...t });
	};
}
var mt = /*#__PURE__*/ r(1), ht = /*#__PURE__*/ r(-1);
function gt(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = et(e.target);
	return t && e instanceof t;
}
function _t(e) {
	if (function(e) {
		if (!e) return !1;
		let { TouchEvent: t } = et(e.target);
		return t && e instanceof t;
	}(e)) {
		if (e.touches && e.touches.length) {
			let { clientX: t, clientY: n } = e.touches[0];
			return {
				x: t,
				y: n
			};
		}
		if (e.changedTouches && e.changedTouches.length) {
			let { clientX: t, clientY: n } = e.changedTouches[0];
			return {
				x: t,
				y: n
			};
		}
	}
	return "clientX" in e && "clientY" in e ? {
		x: e.clientX,
		y: e.clientY
	} : null;
}
var vt = /*#__PURE__*/ Object.freeze({
	Translate: { toString(e) {
		if (!e) return;
		let { x: t, y: n } = e;
		return "translate3d(" + (t ? Math.round(t) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
	} },
	Scale: { toString(e) {
		if (!e) return;
		let { scaleX: t, scaleY: n } = e;
		return "scaleX(" + t + ") scaleY(" + n + ")";
	} },
	Transform: { toString(e) {
		if (e) return [vt.Translate.toString(e), vt.Scale.toString(e)].join(" ");
	} },
	Transition: { toString(e) {
		let { property: t, duration: n, easing: r } = e;
		return t + " " + n + "ms " + r;
	} }
}), yt = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function bt(e) {
	return e.matches(yt) ? e : e.querySelector(yt);
}
var xt = { display: "none" };
function St(e) {
	let { id: t, value: n } = e;
	return F.createElement("div", {
		id: t,
		style: xt
	}, n);
}
function Ct(e) {
	let { id: t, announcement: n, ariaLiveType: r = "assertive" } = e;
	return F.createElement("div", {
		id: t,
		style: {
			position: "fixed",
			top: 0,
			left: 0,
			width: 1,
			height: 1,
			margin: -1,
			border: 0,
			padding: 0,
			overflow: "hidden",
			clip: "rect(0 0 0 0)",
			clipPath: "inset(100%)",
			whiteSpace: "nowrap"
		},
		role: "status",
		"aria-live": r,
		"aria-atomic": !0
	}, n);
}
var I = /*#__PURE__*/ F.createContext(null), wt = { draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  " }, Tt = {
	onDragStart(e) {
		let { active: t } = e;
		return "Picked up draggable item " + t.id + ".";
	},
	onDragOver(e) {
		let { active: t, over: n } = e;
		return n ? "Draggable item " + t.id + " was moved over droppable area " + n.id + "." : "Draggable item " + t.id + " is no longer over a droppable area.";
	},
	onDragEnd(e) {
		let { active: t, over: n } = e;
		return n ? "Draggable item " + t.id + " was dropped over droppable area " + n.id : "Draggable item " + t.id + " was dropped.";
	},
	onDragCancel(e) {
		let { active: t } = e;
		return "Dragging was cancelled. Draggable item " + t.id + " was dropped.";
	}
};
function Et(e) {
	let { announcements: t = Tt, container: n, hiddenTextDescribedById: r, screenReaderInstructions: i = wt } = e, { announce: a, announcement: o } = function() {
		let [e, t] = F.useState("");
		return {
			announce: F.useCallback((e) => {
				e != null && t(e);
			}, []),
			announcement: e
		};
	}(), s = ft("DndLiveRegion"), [c, l] = F.useState(!1);
	if (F.useEffect(() => {
		l(!0);
	}, []), function(e) {
		let t = F.useContext(I);
		F.useEffect(() => {
			if (!t) throw Error("useDndMonitor must be used within a children of <DndContext>");
			return t(e);
		}, [e, t]);
	}(F.useMemo(() => ({
		onDragStart(e) {
			let { active: n } = e;
			a(t.onDragStart({ active: n }));
		},
		onDragMove(e) {
			let { active: n, over: r } = e;
			t.onDragMove && a(t.onDragMove({
				active: n,
				over: r
			}));
		},
		onDragOver(e) {
			let { active: n, over: r } = e;
			a(t.onDragOver({
				active: n,
				over: r
			}));
		},
		onDragEnd(e) {
			let { active: n, over: r } = e;
			a(t.onDragEnd({
				active: n,
				over: r
			}));
		},
		onDragCancel(e) {
			let { active: n, over: r } = e;
			a(t.onDragCancel({
				active: n,
				over: r
			}));
		}
	}), [a, t])), !c) return null;
	let u = F.createElement(F.Fragment, null, F.createElement(St, {
		id: r,
		value: i.draggable
	}), F.createElement(Ct, {
		id: s,
		announcement: o
	}));
	return n ? Ce.createPortal(u, n) : u;
}
var L;
{
	let e = L ||= {};
	e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
}
function en() {}
function tn(e, t) {
	return F.useMemo(() => ({
		sensor: e,
		options: t ?? {}
	}), [e, t]);
}
var nn = /*#__PURE__*/ Object.freeze({
	x: 0,
	y: 0
});
function rn(e, t) {
	return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function an(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return n - r;
}
function on(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return r - n;
}
function R(e) {
	let { left: t, top: n, height: r, width: i } = e;
	return [
		{
			x: t,
			y: n
		},
		{
			x: t + i,
			y: n
		},
		{
			x: t,
			y: n + r
		},
		{
			x: t + i,
			y: n + r
		}
	];
}
function sn(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	if (r < i && n < a) {
		let n = t.width * t.height, r = e.width * e.height, i = o * s, a = i / (n + r - i);
		return Number(a.toFixed(4));
	}
	return 0;
}
var cn = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = [];
	for (let e of r) {
		let { id: r } = e, a = n.get(r);
		if (a) {
			let n = sn(a, t);
			n > 0 && i.push({
				id: r,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return i.sort(on);
};
function ln(e, t) {
	let { top: n, left: r, bottom: i, right: a } = t;
	return n <= e.y && e.y <= i && r <= e.x && e.x <= a;
}
var un = (e) => {
	let { droppableContainers: t, droppableRects: n, pointerCoordinates: r } = e;
	if (!r) return [];
	let i = [];
	for (let e of t) {
		let { id: t } = e, a = n.get(t);
		if (a && ln(r, a)) {
			let n = R(a).reduce((e, t) => e + rn(r, t), 0), o = Number((n / 4).toFixed(4));
			i.push({
				id: t,
				data: {
					droppableContainer: e,
					value: o
				}
			});
		}
	}
	return i.sort(an);
};
function dn(e, t) {
	return e && t ? {
		x: e.left - t.left,
		y: e.top - t.top
	} : nn;
}
var fn = /*#__PURE__*/ function(e) {
	return function(t) {
		return [...arguments].slice(1).reduce((t, n) => ({
			...t,
			top: t.top + e * n.y,
			bottom: t.bottom + e * n.y,
			left: t.left + e * n.x,
			right: t.right + e * n.x
		}), { ...t });
	};
}(1);
function pn(e) {
	if (e.startsWith("matrix3d(")) {
		let t = e.slice(9, -1).split(/, /);
		return {
			x: +t[12],
			y: +t[13],
			scaleX: +t[0],
			scaleY: +t[5]
		};
	}
	if (e.startsWith("matrix(")) {
		let t = e.slice(7, -1).split(/, /);
		return {
			x: +t[4],
			y: +t[5],
			scaleX: +t[0],
			scaleY: +t[3]
		};
	}
	return null;
}
var mn = { ignoreTransform: !1 };
function hn(e, t) {
	t === void 0 && (t = mn);
	let n = e.getBoundingClientRect();
	if (t.ignoreTransform) {
		let { transform: t, transformOrigin: r } = et(e).getComputedStyle(e);
		t && (n = function(e, t, n) {
			let r = pn(t);
			if (!r) return e;
			let { scaleX: i, scaleY: a, x: o, y: s } = r, c = e.left - o - (1 - i) * parseFloat(n), l = e.top - s - (1 - a) * parseFloat(n.slice(n.indexOf(" ") + 1)), u = i ? e.width / i : e.width, d = a ? e.height / a : e.height;
			return {
				width: u,
				height: d,
				top: l,
				right: c + u,
				bottom: l + d,
				left: c
			};
		}(n, t, r));
	}
	let { top: r, left: i, width: a, height: o, bottom: s, right: c } = n;
	return {
		top: r,
		left: i,
		width: a,
		height: o,
		bottom: s,
		right: c
	};
}
function gn(e) {
	return hn(e, { ignoreTransform: !0 });
}
function _n(e, t) {
	let n = [];
	function r(i) {
		if (t != null && n.length >= t || !i) return n;
		if (tt(i) && i.scrollingElement != null && !n.includes(i.scrollingElement)) return n.push(i.scrollingElement), n;
		if (!nt(i) || rt(i) || n.includes(i)) return n;
		let a = et(e).getComputedStyle(i);
		return i !== e && function(e, t) {
			t === void 0 && (t = et(e).getComputedStyle(e));
			let n = /(auto|scroll|overlay)/;
			return [
				"overflow",
				"overflowX",
				"overflowY"
			].some((e) => {
				let r = t[e];
				return typeof r == "string" && n.test(r);
			});
		}(i, a) && n.push(i), function(e, t) {
			return t === void 0 && (t = et(e).getComputedStyle(e)), t.position === "fixed";
		}(i, a) ? n : r(i.parentNode);
	}
	return e ? r(e) : n;
}
function vn(e) {
	let [t] = _n(e, 1);
	return t ?? null;
}
function yn(e) {
	return !we || !e ? null : Te(e) ? e : Ee(e) ? tt(e) || e === it(e).scrollingElement ? window : nt(e) ? e : null : null;
}
function bn(e) {
	return Te(e) ? e.scrollX : e.scrollLeft;
}
function xn(e) {
	return Te(e) ? e.scrollY : e.scrollTop;
}
function Sn(e) {
	return {
		x: bn(e),
		y: xn(e)
	};
}
var Cn;
{
	let e = Cn ||= {};
	e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
}
function wn(e) {
	return !we || !e ? !1 : e === document.scrollingElement;
}
function Tn(e) {
	let t = {
		x: 0,
		y: 0
	}, n = wn(e) ? {
		height: window.innerHeight,
		width: window.innerWidth
	} : {
		height: e.clientHeight,
		width: e.clientWidth
	}, r = {
		x: e.scrollWidth - n.width,
		y: e.scrollHeight - n.height
	};
	return {
		isTop: e.scrollTop <= t.y,
		isLeft: e.scrollLeft <= t.x,
		isBottom: e.scrollTop >= r.y,
		isRight: e.scrollLeft >= r.x,
		maxScroll: r,
		minScroll: t
	};
}
var En = {
	x: .2,
	y: .2
};
function er(e, t, n, r, i) {
	let { top: a, left: o, right: s, bottom: c } = n;
	r === void 0 && (r = 10), i === void 0 && (i = En);
	let { isTop: l, isBottom: u, isLeft: d, isRight: f } = Tn(e), p = {
		x: 0,
		y: 0
	}, m = {
		x: 0,
		y: 0
	}, h = {
		height: t.height * i.y,
		width: t.width * i.x
	};
	return !l && a <= t.top + h.height ? (p.y = Cn.Backward, m.y = r * Math.abs((t.top + h.height - a) / h.height)) : !u && c >= t.bottom - h.height && (p.y = Cn.Forward, m.y = r * Math.abs((t.bottom - h.height - c) / h.height)), !f && s >= t.right - h.width ? (p.x = Cn.Forward, m.x = r * Math.abs((t.right - h.width - s) / h.width)) : !d && o <= t.left + h.width && (p.x = Cn.Backward, m.x = r * Math.abs((t.left + h.width - o) / h.width)), {
		direction: p,
		speed: m
	};
}
function tr(e) {
	if (e === document.scrollingElement) {
		let { innerWidth: e, innerHeight: t } = window;
		return {
			top: 0,
			left: 0,
			right: e,
			bottom: t,
			width: e,
			height: t
		};
	}
	let { top: t, left: n, right: r, bottom: i } = e.getBoundingClientRect();
	return {
		top: t,
		left: n,
		right: r,
		bottom: i,
		width: e.clientWidth,
		height: e.clientHeight
	};
}
function nr(e) {
	return e.reduce((e, t) => mt(e, Sn(t)), nn);
}
function rr(e, t) {
	if (t === void 0 && (t = hn), !e) return;
	let { top: n, left: r, bottom: i, right: a } = t(e);
	vn(e) && (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
		block: "center",
		inline: "center"
	});
}
var ir = [[
	"x",
	["left", "right"],
	function(e) {
		return e.reduce((e, t) => e + bn(t), 0);
	}
], [
	"y",
	["top", "bottom"],
	function(e) {
		return e.reduce((e, t) => e + xn(t), 0);
	}
]], ar = class {
	constructor(e, t) {
		this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
		let n = _n(t), r = nr(n);
		this.rect = { ...e }, this.width = e.width, this.height = e.height;
		for (let [e, t, i] of ir) for (let a of t) Object.defineProperty(this, a, {
			get: () => {
				let t = i(n), o = r[e] - t;
				return this.rect[a] + o;
			},
			enumerable: !0
		});
		Object.defineProperty(this, "rect", { enumerable: !1 });
	}
}, or = class {
	constructor(e) {
		this.target = void 0, this.listeners = [], this.removeAll = () => {
			this.listeners.forEach((e) => this.target?.removeEventListener(...e));
		}, this.target = e;
	}
	add(e, t, n) {
		var r;
		(r = this.target) == null || r.addEventListener(e, t, n), this.listeners.push([
			e,
			t,
			n
		]);
	}
};
function sr(e, t) {
	let n = Math.abs(e.x), r = Math.abs(e.y);
	return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t && r > t.y;
}
var cr;
{
	let e = cr ||= {};
	e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
}
function lr(e) {
	e.preventDefault();
}
function ur(e) {
	e.stopPropagation();
}
var z;
{
	let e = z ||= {};
	e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
}
var dr = {
	start: [z.Space, z.Enter],
	cancel: [z.Esc],
	end: [
		z.Space,
		z.Enter,
		z.Tab
	]
}, fr = (e, t) => {
	let { currentCoordinates: n } = t;
	switch (e.code) {
		case z.Right: return {
			...n,
			x: n.x + 25
		};
		case z.Left: return {
			...n,
			x: n.x - 25
		};
		case z.Down: return {
			...n,
			y: n.y + 25
		};
		case z.Up: return {
			...n,
			y: n.y - 25
		};
	}
}, pr = class {
	constructor(e) {
		this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = e;
		let { event: { target: t } } = e;
		this.props = e, this.listeners = new or(it(t)), this.windowListeners = new or(et(t)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
	}
	attach() {
		this.handleStart(), this.windowListeners.add(cr.Resize, this.handleCancel), this.windowListeners.add(cr.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(cr.Keydown, this.handleKeyDown));
	}
	handleStart() {
		let { activeNode: e, onStart: t } = this.props, n = e.node.current;
		n && rr(n), t(nn);
	}
	handleKeyDown(e) {
		if (gt(e)) {
			let { active: t, context: n, options: r } = this.props, { keyboardCodes: i = dr, coordinateGetter: a = fr, scrollBehavior: o = "smooth" } = r, { code: s } = e;
			if (i.end.includes(s)) {
				this.handleEnd(e);
				return;
			}
			if (i.cancel.includes(s)) {
				this.handleCancel(e);
				return;
			}
			let { collisionRect: c } = n.current, l = c ? {
				x: c.left,
				y: c.top
			} : nn;
			this.referenceCoordinates ||= l;
			let u = a(e, {
				active: t,
				context: n.current,
				currentCoordinates: l
			});
			if (u) {
				let t = ht(u, l), r = {
					x: 0,
					y: 0
				}, { scrollableAncestors: i } = n.current;
				for (let n of i) {
					let i = e.code, { isTop: a, isRight: s, isLeft: c, isBottom: l, maxScroll: d, minScroll: f } = Tn(n), p = tr(n), m = {
						x: Math.min(i === z.Right ? p.right - p.width / 2 : p.right, Math.max(i === z.Right ? p.left : p.left + p.width / 2, u.x)),
						y: Math.min(i === z.Down ? p.bottom - p.height / 2 : p.bottom, Math.max(i === z.Down ? p.top : p.top + p.height / 2, u.y))
					}, h = i === z.Right && !s || i === z.Left && !c, g = i === z.Down && !l || i === z.Up && !a;
					if (h && m.x !== u.x) {
						let e = n.scrollLeft + t.x, a = i === z.Right && e <= d.x || i === z.Left && e >= f.x;
						if (a && !t.y) {
							n.scrollTo({
								left: e,
								behavior: o
							});
							return;
						}
						r.x = a ? n.scrollLeft - e : i === z.Right ? n.scrollLeft - d.x : n.scrollLeft - f.x, r.x && n.scrollBy({
							left: -r.x,
							behavior: o
						});
						break;
					}
					if (g && m.y !== u.y) {
						let e = n.scrollTop + t.y, a = i === z.Down && e <= d.y || i === z.Up && e >= f.y;
						if (a && !t.x) {
							n.scrollTo({
								top: e,
								behavior: o
							});
							return;
						}
						r.y = a ? n.scrollTop - e : i === z.Down ? n.scrollTop - d.y : n.scrollTop - f.y, r.y && n.scrollBy({
							top: -r.y,
							behavior: o
						});
						break;
					}
				}
				this.handleMove(e, mt(ht(u, this.referenceCoordinates), r));
			}
		}
	}
	handleMove(e, t) {
		let { onMove: n } = this.props;
		e.preventDefault(), n(t);
	}
	handleEnd(e) {
		let { onEnd: t } = this.props;
		e.preventDefault(), this.detach(), t();
	}
	handleCancel(e) {
		let { onCancel: t } = this.props;
		e.preventDefault(), this.detach(), t();
	}
	detach() {
		this.listeners.removeAll(), this.windowListeners.removeAll();
	}
};
pr.activators = [{
	eventName: "onKeyDown",
	handler: (e, t, n) => {
		let { keyboardCodes: r = dr, onActivation: i } = t, { active: a } = n, { code: o } = e.nativeEvent;
		if (r.start.includes(o)) {
			let t = a.activatorNode.current;
			return t && e.target !== t ? !1 : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
		}
		return !1;
	}
}];
function B(e) {
	return !!(e && "distance" in e);
}
function mr(e) {
	return !!(e && "delay" in e);
}
var hr = class {
	constructor(e, t, n) {
		n === void 0 && (n = function(e) {
			let { EventTarget: t } = et(e);
			return e instanceof t ? e : it(e);
		}(e.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = e, this.events = t;
		let { event: r } = e, { target: i } = r;
		this.props = e, this.events = t, this.document = it(i), this.documentListeners = new or(this.document), this.listeners = new or(n), this.windowListeners = new or(et(i)), this.initialCoordinates = _t(r) ?? nn, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
	}
	attach() {
		let { events: e, props: { options: { activationConstraint: t, bypassActivationConstraint: n } } } = this;
		if (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }), this.listeners.add(e.end.name, this.handleEnd), e.cancel && this.listeners.add(e.cancel.name, this.handleCancel), this.windowListeners.add(cr.Resize, this.handleCancel), this.windowListeners.add(cr.DragStart, lr), this.windowListeners.add(cr.VisibilityChange, this.handleCancel), this.windowListeners.add(cr.ContextMenu, lr), this.documentListeners.add(cr.Keydown, this.handleKeydown), t) {
			if (n != null && n({
				event: this.props.event,
				activeNode: this.props.activeNode,
				options: this.props.options
			})) return this.handleStart();
			if (mr(t)) {
				this.timeoutId = setTimeout(this.handleStart, t.delay), this.handlePending(t);
				return;
			}
			if (B(t)) {
				this.handlePending(t);
				return;
			}
		}
		this.handleStart();
	}
	detach() {
		this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
	}
	handlePending(e, t) {
		let { active: n, onPending: r } = this.props;
		r(n, e, this.initialCoordinates, t);
	}
	handleStart() {
		let { initialCoordinates: e } = this, { onStart: t } = this.props;
		e && (this.activated = !0, this.documentListeners.add(cr.Click, ur, { capture: !0 }), this.removeTextSelection(), this.documentListeners.add(cr.SelectionChange, this.removeTextSelection), t(e));
	}
	handleMove(e) {
		let { activated: t, initialCoordinates: n, props: r } = this, { onMove: i, options: { activationConstraint: a } } = r;
		if (!n) return;
		let o = _t(e) ?? nn, s = ht(n, o);
		if (!t && a) {
			if (B(a)) {
				if (a.tolerance != null && sr(s, a.tolerance)) return this.handleCancel();
				if (sr(s, a.distance)) return this.handleStart();
			}
			if (mr(a) && sr(s, a.tolerance)) return this.handleCancel();
			this.handlePending(a, s);
		} else e.cancelable && e.preventDefault(), i(o);
	}
	handleEnd() {
		let { onAbort: e, onEnd: t } = this.props;
		this.detach(), this.activated || e(this.props.active), t();
	}
	handleCancel() {
		let { onAbort: e, onCancel: t } = this.props;
		this.detach(), this.activated || e(this.props.active), t();
	}
	handleKeydown(e) {
		e.code === z.Esc && this.handleCancel();
	}
	removeTextSelection() {
		var e;
		(e = this.document.getSelection()) == null || e.removeAllRanges();
	}
}, gr = {
	cancel: { name: "pointercancel" },
	move: { name: "pointermove" },
	end: { name: "pointerup" }
}, _r = class extends hr {
	constructor(e) {
		let { event: t } = e, n = it(t.target);
		super(e, gr, n);
	}
};
_r.activators = [{
	eventName: "onPointerDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
	}
}];
var vr = {
	move: { name: "mousemove" },
	end: { name: "mouseup" }
}, yr;
{
	let e = yr ||= {};
	e[e.RightClick = 2] = "RightClick";
}
var br = class extends hr {
	constructor(e) {
		super(e, vr, it(e.event.target));
	}
};
br.activators = [{
	eventName: "onMouseDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return n.button !== yr.RightClick && (r?.({ event: n }), !0);
	}
}];
var xr = {
	cancel: { name: "touchcancel" },
	move: { name: "touchmove" },
	end: { name: "touchend" }
}, Sr = class extends hr {
	constructor(e) {
		super(e, xr);
	}
	static setup() {
		return window.addEventListener(xr.move.name, e, {
			capture: !1,
			passive: !1
		}), function() {
			window.removeEventListener(xr.move.name, e);
		};
		function e() {}
	}
};
Sr.activators = [{
	eventName: "onTouchStart",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t, { touches: i } = n;
		return i.length > 1 ? !1 : (r?.({ event: n }), !0);
	}
}];
var Cr;
{
	let e = Cr ||= {};
	e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
}
var wr;
{
	let e = wr ||= {};
	e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
}
var Tr = {
	x: {
		[Cn.Backward]: !1,
		[Cn.Forward]: !1
	},
	y: {
		[Cn.Backward]: !1,
		[Cn.Forward]: !1
	}
}, Er;
{
	let e = Er ||= {};
	e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
}
var ei;
{
	let e = ei ||= {};
	e.Optimized = "optimized";
}
var ti = /*#__PURE__*/ new Map();
function ni(e, t) {
	return ct((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function ri(e) {
	let { callback: t, disabled: n } = e, r = ot(t), i = F.useMemo(() => {
		if (n || typeof window > "u" || window.ResizeObserver === void 0) return;
		let { ResizeObserver: e } = window;
		return new e(r);
	}, [n]);
	return F.useEffect(() => () => i?.disconnect(), [i]), i;
}
function ii(e) {
	return new ar(hn(e), e);
}
function ai(e, t, n) {
	t === void 0 && (t = ii);
	let [r, i] = F.useState(null);
	function a() {
		i((r) => {
			if (!e) return null;
			if (e.isConnected === !1) return r ?? n ?? null;
			let i = t(e);
			return JSON.stringify(r) === JSON.stringify(i) ? r : i;
		});
	}
	let o = function(e) {
		let { callback: t, disabled: n } = e, r = ot(t), i = F.useMemo(() => {
			if (n || typeof window > "u" || window.MutationObserver === void 0) return;
			let { MutationObserver: e } = window;
			return new e(r);
		}, [r, n]);
		return F.useEffect(() => () => i?.disconnect(), [i]), i;
	}({ callback(t) {
		if (e) for (let n of t) {
			let { type: t, target: r } = n;
			if (t === "childList" && r instanceof HTMLElement && r.contains(e)) {
				a();
				break;
			}
		}
	} }), s = ri({ callback: a });
	return at(() => {
		a(), e ? (s?.observe(e), o?.observe(document.body, {
			childList: !0,
			subtree: !0
		})) : (s?.disconnect(), o?.disconnect());
	}, [e]), r;
}
var oi = [];
function si(e, t) {
	t === void 0 && (t = []);
	let n = F.useRef(null);
	return F.useEffect(() => {
		n.current = null;
	}, t), F.useEffect(() => {
		let t = e !== nn;
		t && !n.current && (n.current = e), !t && n.current && (n.current = null);
	}, [e]), n.current ? ht(e, n.current) : nn;
}
function ci(e) {
	return F.useMemo(() => {
		var t, n, r;
		return e ? (t = e, n = t.innerWidth, r = t.innerHeight, {
			top: 0,
			left: 0,
			right: n,
			bottom: r,
			width: n,
			height: r
		}) : null;
	}, [e]);
}
var li = [];
function ui(e) {
	if (!e) return null;
	if (e.children.length > 1) return e;
	let t = e.children[0];
	return nt(t) ? t : e;
}
var di = [{
	sensor: _r,
	options: {}
}, {
	sensor: pr,
	options: {}
}], fi = { current: {} }, pi = {
	draggable: { measure: gn },
	droppable: {
		measure: gn,
		strategy: Er.WhileDragging,
		frequency: ei.Optimized
	},
	dragOverlay: { measure: hn }
}, mi = class extends Map {
	get(e) {
		return e == null ? void 0 : super.get(e) ?? void 0;
	}
	toArray() {
		return Array.from(this.values());
	}
	getEnabled() {
		return this.toArray().filter((e) => {
			let { disabled: t } = e;
			return !t;
		});
	}
	getNodeFor(e) {
		return this.get(e)?.node.current ?? void 0;
	}
}, hi = {
	activatorEvent: null,
	active: null,
	activeNode: null,
	activeNodeRect: null,
	collisions: null,
	containerNodeRect: null,
	draggableNodes: /*#__PURE__*/ new Map(),
	droppableRects: /*#__PURE__*/ new Map(),
	droppableContainers: /*#__PURE__*/ new mi(),
	over: null,
	dragOverlay: {
		nodeRef: { current: null },
		rect: null,
		setRef: en
	},
	scrollableAncestors: [],
	scrollableAncestorRects: [],
	measuringConfiguration: pi,
	measureDroppableContainers: en,
	windowRect: null,
	measuringScheduled: !1
}, gi = {
	activatorEvent: null,
	activators: [],
	active: null,
	activeNodeRect: null,
	ariaDescribedById: { draggable: "" },
	dispatch: en,
	draggableNodes: /*#__PURE__*/ new Map(),
	over: null,
	measureDroppableContainers: en
}, _i = /*#__PURE__*/ F.createContext(gi), vi = /*#__PURE__*/ F.createContext(hi);
function yi() {
	return {
		draggable: {
			active: null,
			initialCoordinates: {
				x: 0,
				y: 0
			},
			nodes: /* @__PURE__ */ new Map(),
			translate: {
				x: 0,
				y: 0
			}
		},
		droppable: { containers: new mi() }
	};
}
function bi(e, t) {
	switch (t.type) {
		case L.DragStart: return {
			...e,
			draggable: {
				...e.draggable,
				initialCoordinates: t.initialCoordinates,
				active: t.active
			}
		};
		case L.DragMove: return e.draggable.active == null ? e : {
			...e,
			draggable: {
				...e.draggable,
				translate: {
					x: t.coordinates.x - e.draggable.initialCoordinates.x,
					y: t.coordinates.y - e.draggable.initialCoordinates.y
				}
			}
		};
		case L.DragEnd:
		case L.DragCancel: return {
			...e,
			draggable: {
				...e.draggable,
				active: null,
				initialCoordinates: {
					x: 0,
					y: 0
				},
				translate: {
					x: 0,
					y: 0
				}
			}
		};
		case L.RegisterDroppable: {
			let { element: n } = t, { id: r } = n, i = new mi(e.droppable.containers);
			return i.set(r, n), {
				...e,
				droppable: {
					...e.droppable,
					containers: i
				}
			};
		}
		case L.SetDroppableDisabled: {
			let { id: n, key: r, disabled: i } = t, a = e.droppable.containers.get(n);
			if (!a || r !== a.key) return e;
			let o = new mi(e.droppable.containers);
			return o.set(n, {
				...a,
				disabled: i
			}), {
				...e,
				droppable: {
					...e.droppable,
					containers: o
				}
			};
		}
		case L.UnregisterDroppable: {
			let { id: n, key: r } = t, i = e.droppable.containers.get(n);
			if (!i || r !== i.key) return e;
			let a = new mi(e.droppable.containers);
			return a.delete(n), {
				...e,
				droppable: {
					...e.droppable,
					containers: a
				}
			};
		}
		default: return e;
	}
}
function xi(e) {
	let { disabled: t } = e, { active: n, activatorEvent: r, draggableNodes: i } = F.useContext(_i), a = ut(r), o = ut(n?.id);
	return F.useEffect(() => {
		if (!t && !r && a && o != null) {
			if (!gt(a) || document.activeElement === a.target) return;
			let e = i.get(o);
			if (!e) return;
			let { activatorNode: t, node: n } = e;
			if (!t.current && !n.current) return;
			requestAnimationFrame(() => {
				for (let e of [t.current, n.current]) {
					if (!e) continue;
					let t = bt(e);
					if (t) {
						t.focus();
						break;
					}
				}
			});
		}
	}, [
		r,
		t,
		i,
		o,
		a
	]), null;
}
function Si(e, t) {
	let { transform: n, ...r } = t;
	return e != null && e.length ? e.reduce((e, t) => t({
		transform: e,
		...r
	}), n) : n;
}
var Ci = /*#__PURE__*/ F.createContext({
	...nn,
	scaleX: 1,
	scaleY: 1
}), wi;
{
	let e = wi ||= {};
	e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
}
var Ti = /*#__PURE__*/ F.memo(function(e) {
	var t;
	let { id: n, accessibility: r, autoScroll: i = !0, children: a, sensors: o = di, collisionDetection: s = cn, measuring: c, modifiers: l, ...u } = e, [d, f] = F.useReducer(bi, void 0, yi), [p, m] = function() {
		let [e] = F.useState(() => /* @__PURE__ */ new Set()), t = F.useCallback((t) => (e.add(t), () => e.delete(t)), [e]);
		return [F.useCallback((t) => {
			let { type: n, event: r } = t;
			e.forEach((e) => e[n]?.call(e, r));
		}, [e]), t];
	}(), [h, g] = F.useState(wi.Uninitialized), _ = h === wi.Initialized, { draggable: { active: v, nodes: y, translate: b }, droppable: { containers: x } } = d, S = v == null ? null : y.get(v), C = F.useRef({
		initial: null,
		translated: null
	}), w = F.useMemo(() => v == null ? null : {
		id: v,
		data: S?.data ?? fi,
		rect: C
	}, [v, S]), T = F.useRef(null), [ee, te] = F.useState(null), [E, D] = F.useState(null), ne = st(u, Object.values(u)), O = ft("DndDescribedBy", n), re = F.useMemo(() => x.getEnabled(), [x]), ie = function(e) {
		return F.useMemo(() => ({
			draggable: {
				...pi.draggable,
				...e?.draggable
			},
			droppable: {
				...pi.droppable,
				...e?.droppable
			},
			dragOverlay: {
				...pi.dragOverlay,
				...e?.dragOverlay
			}
		}), [
			e?.draggable,
			e?.droppable,
			e?.dragOverlay
		]);
	}(c), { droppableRects: ae, measureDroppableContainers: oe, measuringScheduled: se } = function(e, t) {
		let { dragging: n, dependencies: r, config: i } = t, [a, o] = F.useState(null), { frequency: s, measure: c, strategy: l } = i, u = F.useRef(e), d = function() {
			switch (l) {
				case Er.Always: return !1;
				case Er.BeforeDragging: return n;
				default: return !n;
			}
		}(), f = st(d), p = F.useCallback(function(e) {
			e === void 0 && (e = []), f.current || o((t) => t === null ? e : t.concat(e.filter((e) => !t.includes(e))));
		}, [f]), m = F.useRef(null), h = ct((t) => {
			if (d && !n) return ti;
			if (!t || t === ti || u.current !== e || a != null) {
				let t = /* @__PURE__ */ new Map();
				for (let n of e) {
					if (!n) continue;
					if (a && a.length > 0 && !a.includes(n.id) && n.rect.current) {
						t.set(n.id, n.rect.current);
						continue;
					}
					let e = n.node.current, r = e ? new ar(c(e), e) : null;
					n.rect.current = r, r && t.set(n.id, r);
				}
				return t;
			}
			return t;
		}, [
			e,
			a,
			n,
			d,
			c
		]);
		return F.useEffect(() => {
			u.current = e;
		}, [e]), F.useEffect(() => {
			d || p();
		}, [n, d]), F.useEffect(() => {
			a && a.length > 0 && o(null);
		}, [JSON.stringify(a)]), F.useEffect(() => {
			d || typeof s != "number" || m.current !== null || (m.current = setTimeout(() => {
				p(), m.current = null;
			}, s));
		}, [
			s,
			d,
			p,
			...r
		]), {
			droppableRects: h,
			measureDroppableContainers: p,
			measuringScheduled: a != null
		};
	}(re, {
		dragging: _,
		dependencies: [b.x, b.y],
		config: ie.droppable
	}), ce = function(e, t) {
		let n = t == null ? void 0 : e.get(t), r = n ? n.node.current : null;
		return ct((e) => t == null ? null : r ?? e ?? null, [r, t]);
	}(y, v), le = F.useMemo(() => E ? _t(E) : null, [E]), ue = function() {
		let e = ee?.autoScrollEnabled === !1, t = typeof i == "object" ? i.enabled === !1 : i === !1, n = _ && !e && !t;
		return typeof i == "object" ? {
			...i,
			enabled: n
		} : { enabled: n };
	}(), de = function(e, t) {
		return ni(e, t);
	}(ce, ie.draggable.measure);
	{
		let { activeNode: e, measure: t, initialRect: n, config: r = !0 } = {
			activeNode: v == null ? null : y.get(v),
			config: ue.layoutShiftCompensation,
			initialRect: de,
			measure: ie.draggable.measure
		}, i = F.useRef(!1), { x: a, y: o } = typeof r == "boolean" ? {
			x: r,
			y: r
		} : r;
		at(() => {
			if (!a && !o || !e) {
				i.current = !1;
				return;
			}
			if (i.current || !n) return;
			let r = e?.node.current;
			if (!r || r.isConnected === !1) return;
			let s = dn(t(r), n);
			if (a || (s.x = 0), o || (s.y = 0), i.current = !0, Math.abs(s.x) > 0 || Math.abs(s.y) > 0) {
				let e = vn(r);
				e && e.scrollBy({
					top: s.y,
					left: s.x
				});
			}
		}, [
			e,
			a,
			o,
			n,
			t
		]);
	}
	let fe = ai(ce, ie.draggable.measure, de), pe = ai(ce ? ce.parentElement : null), me = F.useRef({
		activatorEvent: null,
		active: null,
		activeNode: ce,
		collisionRect: null,
		collisions: null,
		droppableRects: ae,
		draggableNodes: y,
		draggingNode: null,
		draggingNodeRect: null,
		droppableContainers: x,
		over: null,
		scrollableAncestors: [],
		scrollAdjustedTranslate: null
	}), he = x.getNodeFor(me.current.over?.id), k = function(e) {
		let { measure: t } = e, [n, r] = F.useState(null), i = ri({ callback: F.useCallback((e) => {
			for (let { target: n } of e) if (nt(n)) {
				r((e) => {
					let r = t(n);
					return e ? {
						...e,
						width: r.width,
						height: r.height
					} : r;
				});
				break;
			}
		}, [t]) }), [a, o] = lt(F.useCallback((e) => {
			let n = ui(e);
			i?.disconnect(), n && i?.observe(n), r(n ? t(n) : null);
		}, [t, i]));
		return F.useMemo(() => ({
			nodeRef: a,
			rect: n,
			setRef: o
		}), [
			n,
			a,
			o
		]);
	}({ measure: ie.dragOverlay.measure }), ge = k.nodeRef.current ?? ce, A = _ ? k.rect ?? fe : null, j = !!(k.nodeRef.current && k.rect), _e = (t = j ? null : fe, dn(t, ni(t))), ve = ci(ge ? et(ge) : null), ye = function(e) {
		let t = F.useRef(e), n = ct((n) => e ? n && n !== oi && e && t.current && e.parentNode === t.current.parentNode ? n : _n(e) : oi, [e]);
		return F.useEffect(() => {
			t.current = e;
		}, [e]), n;
	}(_ ? he ?? ce : null), be = function(e, t) {
		t === void 0 && (t = hn);
		let [n] = e, r = ci(n ? et(n) : null), [i, a] = F.useState(li);
		function o() {
			a(() => e.length ? e.map((e) => wn(e) ? r : new ar(t(e), e)) : li);
		}
		let s = ri({ callback: o });
		return at(() => {
			s?.disconnect(), o(), e.forEach((e) => s?.observe(e));
		}, [e]), i;
	}(ye), xe = Si(l, {
		transform: {
			x: b.x - _e.x,
			y: b.y - _e.y,
			scaleX: 1,
			scaleY: 1
		},
		activatorEvent: E,
		active: w,
		activeNodeRect: fe,
		containerNodeRect: pe,
		draggingNodeRect: A,
		over: me.current.over,
		overlayNodeRect: k.rect,
		scrollableAncestors: ye,
		scrollableAncestorRects: be,
		windowRect: ve
	}), M = le ? mt(le, b) : null, N = function(e) {
		let [t, n] = F.useState(null), r = F.useRef(e), i = F.useCallback((e) => {
			let t = yn(e.target);
			t && n((e) => e ? (e.set(t, Sn(t)), new Map(e)) : null);
		}, []);
		return F.useEffect(() => {
			let t = r.current;
			if (e !== t) {
				a(t);
				let o = e.map((e) => {
					let t = yn(e);
					return t ? (t.addEventListener("scroll", i, { passive: !0 }), [t, Sn(t)]) : null;
				}).filter((e) => e != null);
				n(o.length ? new Map(o) : null), r.current = e;
			}
			return () => {
				a(e), a(t);
			};
			function a(e) {
				e.forEach((e) => {
					yn(e)?.removeEventListener("scroll", i);
				});
			}
		}, [i, e]), F.useMemo(() => e.length ? t ? Array.from(t.values()).reduce((e, t) => mt(e, t), nn) : nr(e) : nn, [e, t]);
	}(ye), Se = si(N), P = si(N, [fe]), Te = mt(xe, Se), Ee = A ? fn(A, xe) : null, tt = w && Ee ? s({
		active: w,
		collisionRect: Ee,
		droppableRects: ae,
		droppableContainers: re,
		pointerCoordinates: M
	}) : null, rt = function(e, t) {
		if (!e || e.length === 0) return null;
		let [n] = e;
		return n[t];
	}(tt, "id"), [it, ot] = F.useState(null), dt = function(e, t, n) {
		return {
			...e,
			scaleX: t && n ? t.width / n.width : 1,
			scaleY: t && n ? t.height / n.height : 1
		};
	}(j ? xe : mt(xe, P), it?.rect ?? null, fe), pt = F.useRef(null), ht = F.useCallback((e, t) => {
		let { sensor: n, options: r } = t;
		if (T.current == null) return;
		let i = y.get(T.current);
		if (!i) return;
		let a = e.nativeEvent, o = new n({
			active: T.current,
			activeNode: i,
			event: a,
			options: r,
			context: me,
			onAbort(e) {
				if (!y.get(e)) return;
				let { onDragAbort: t } = ne.current, n = { id: e };
				t?.(n), p({
					type: "onDragAbort",
					event: n
				});
			},
			onPending(e, t, n, r) {
				if (!y.get(e)) return;
				let { onDragPending: i } = ne.current, a = {
					id: e,
					constraint: t,
					initialCoordinates: n,
					offset: r
				};
				i?.(a), p({
					type: "onDragPending",
					event: a
				});
			},
			onStart(e) {
				let t = T.current;
				if (t == null) return;
				let n = y.get(t);
				if (!n) return;
				let { onDragStart: r } = ne.current, i = {
					activatorEvent: a,
					active: {
						id: t,
						data: n.data,
						rect: C
					}
				};
				Ce.unstable_batchedUpdates(() => {
					r?.(i), g(wi.Initializing), f({
						type: L.DragStart,
						initialCoordinates: e,
						active: t
					}), p({
						type: "onDragStart",
						event: i
					}), te(pt.current), D(a);
				});
			},
			onMove(e) {
				f({
					type: L.DragMove,
					coordinates: e
				});
			},
			onEnd: s(L.DragEnd),
			onCancel: s(L.DragCancel)
		});
		pt.current = o;
		function s(e) {
			return async function() {
				let { active: t, collisions: n, over: r, scrollAdjustedTranslate: i } = me.current, o = null;
				if (t && i) {
					let { cancelDrop: s } = ne.current;
					o = {
						activatorEvent: a,
						active: t,
						collisions: n,
						delta: i,
						over: r
					}, e === L.DragEnd && typeof s == "function" && await Promise.resolve(s(o)) && (e = L.DragCancel);
				}
				T.current = null, Ce.unstable_batchedUpdates(() => {
					f({ type: e }), g(wi.Uninitialized), ot(null), te(null), D(null), pt.current = null;
					let t = e === L.DragEnd ? "onDragEnd" : "onDragCancel";
					o && ((0, ne.current[t])?.(o), p({
						type: t,
						event: o
					}));
				});
			};
		}
	}, [y]), gt = function(e, t) {
		return F.useMemo(() => e.reduce((e, n) => {
			let { sensor: r } = n, i = r.activators.map((e) => ({
				eventName: e.eventName,
				handler: t(e.handler, n)
			}));
			return [...e, ...i];
		}, []), [e, t]);
	}(o, F.useCallback((e, t) => (n, r) => {
		let i = n.nativeEvent, a = y.get(r);
		if (T.current !== null || !a || i.dndKit || i.defaultPrevented) return;
		let o = { active: a };
		e(n, t.options, o) === !0 && (i.dndKit = { capturedBy: t.sensor }, T.current = r, ht(n, t));
	}, [y, ht]));
	(function(e) {
		F.useEffect(() => {
			if (!we) return;
			let t = e.map((e) => {
				let { sensor: t } = e;
				return t.setup == null ? void 0 : t.setup();
			});
			return () => {
				for (let e of t) e?.();
			};
		}, e.map((e) => {
			let { sensor: t } = e;
			return t;
		}));
	})(o), at(() => {
		fe && h === wi.Initializing && g(wi.Initialized);
	}, [fe, h]), F.useEffect(() => {
		let { onDragMove: e } = ne.current, { active: t, activatorEvent: n, collisions: r, over: i } = me.current;
		if (!t || !n) return;
		let a = {
			active: t,
			activatorEvent: n,
			collisions: r,
			delta: {
				x: Te.x,
				y: Te.y
			},
			over: i
		};
		Ce.unstable_batchedUpdates(() => {
			e?.(a), p({
				type: "onDragMove",
				event: a
			});
		});
	}, [Te.x, Te.y]), F.useEffect(() => {
		let { active: e, activatorEvent: t, collisions: n, droppableContainers: r, scrollAdjustedTranslate: i } = me.current;
		if (!e || T.current == null || !t || !i) return;
		let { onDragOver: a } = ne.current, o = r.get(rt), s = o && o.rect.current ? {
			id: o.id,
			rect: o.rect.current,
			data: o.data,
			disabled: o.disabled
		} : null, c = {
			active: e,
			activatorEvent: t,
			collisions: n,
			delta: {
				x: i.x,
				y: i.y
			},
			over: s
		};
		Ce.unstable_batchedUpdates(() => {
			ot(s), a?.(c), p({
				type: "onDragOver",
				event: c
			});
		});
	}, [rt]), at(() => {
		me.current = {
			activatorEvent: E,
			active: w,
			activeNode: ce,
			collisionRect: Ee,
			collisions: tt,
			droppableRects: ae,
			draggableNodes: y,
			draggingNode: ge,
			draggingNodeRect: A,
			droppableContainers: x,
			over: it,
			scrollableAncestors: ye,
			scrollAdjustedTranslate: Te
		}, C.current = {
			initial: A,
			translated: Ee
		};
	}, [
		w,
		ce,
		tt,
		Ee,
		y,
		ge,
		A,
		ae,
		x,
		it,
		ye,
		Te
	]), function(e) {
		let { acceleration: t, activator: n = Cr.Pointer, canScroll: r, draggingRect: i, enabled: a, interval: o = 5, order: s = wr.TreeOrder, pointerCoordinates: c, scrollableAncestors: l, scrollableAncestorRects: u, delta: d, threshold: f } = e, p = function(e) {
			let { delta: t, disabled: n } = e, r = ut(t);
			return ct((e) => {
				if (n || !r || !e) return Tr;
				let i = {
					x: Math.sign(t.x - r.x),
					y: Math.sign(t.y - r.y)
				};
				return {
					x: {
						[Cn.Backward]: e.x[Cn.Backward] || i.x === -1,
						[Cn.Forward]: e.x[Cn.Forward] || i.x === 1
					},
					y: {
						[Cn.Backward]: e.y[Cn.Backward] || i.y === -1,
						[Cn.Forward]: e.y[Cn.Forward] || i.y === 1
					}
				};
			}, [
				n,
				t,
				r
			]);
		}({
			delta: d,
			disabled: !a
		}), [m, h] = function() {
			let e = F.useRef(null);
			return [F.useCallback((t, n) => {
				e.current = setInterval(t, n);
			}, []), F.useCallback(() => {
				e.current !== null && (clearInterval(e.current), e.current = null);
			}, [])];
		}(), g = F.useRef({
			x: 0,
			y: 0
		}), _ = F.useRef({
			x: 0,
			y: 0
		}), v = F.useMemo(() => {
			switch (n) {
				case Cr.Pointer: return c ? {
					top: c.y,
					bottom: c.y,
					left: c.x,
					right: c.x
				} : null;
				case Cr.DraggableRect: return i;
			}
		}, [
			n,
			i,
			c
		]), y = F.useRef(null), b = F.useCallback(() => {
			let e = y.current;
			if (!e) return;
			let t = g.current.x * _.current.x, n = g.current.y * _.current.y;
			e.scrollBy(t, n);
		}, []), x = F.useMemo(() => s === wr.TreeOrder ? [...l].reverse() : l, [s, l]);
		F.useEffect(() => {
			if (!a || !l.length || !v) h();
			else {
				for (let e of x) {
					if (r?.(e) === !1) continue;
					let n = l.indexOf(e), i = u[n];
					if (!i) continue;
					let { direction: a, speed: s } = er(e, i, v, t, f);
					for (let e of ["x", "y"]) p[e][a[e]] || (s[e] = 0, a[e] = 0);
					if (s.x > 0 || s.y > 0) {
						h(), y.current = e, m(b, o), g.current = s, _.current = a;
						return;
					}
				}
				g.current = {
					x: 0,
					y: 0
				}, _.current = {
					x: 0,
					y: 0
				}, h();
			}
		}, [
			t,
			b,
			r,
			h,
			a,
			o,
			JSON.stringify(v),
			JSON.stringify(p),
			m,
			l,
			x,
			u,
			JSON.stringify(f)
		]);
	}({
		...ue,
		delta: b,
		draggingRect: Ee,
		pointerCoordinates: M,
		scrollableAncestors: ye,
		scrollableAncestorRects: be
	});
	let vt = F.useMemo(() => ({
		active: w,
		activeNode: ce,
		activeNodeRect: fe,
		activatorEvent: E,
		collisions: tt,
		containerNodeRect: pe,
		dragOverlay: k,
		draggableNodes: y,
		droppableContainers: x,
		droppableRects: ae,
		over: it,
		measureDroppableContainers: oe,
		scrollableAncestors: ye,
		scrollableAncestorRects: be,
		measuringConfiguration: ie,
		measuringScheduled: se,
		windowRect: ve
	}), [
		w,
		ce,
		fe,
		E,
		tt,
		pe,
		k,
		y,
		x,
		ae,
		it,
		oe,
		ye,
		be,
		ie,
		se,
		ve
	]), yt = F.useMemo(() => ({
		activatorEvent: E,
		activators: gt,
		active: w,
		activeNodeRect: fe,
		ariaDescribedById: { draggable: O },
		dispatch: f,
		draggableNodes: y,
		over: it,
		measureDroppableContainers: oe
	}), [
		E,
		gt,
		w,
		fe,
		f,
		O,
		y,
		it,
		oe
	]);
	return F.createElement(I.Provider, { value: m }, F.createElement(_i.Provider, { value: yt }, F.createElement(vi.Provider, { value: vt }, F.createElement(Ci.Provider, { value: dt }, a)), F.createElement(xi, { disabled: r?.restoreFocus === !1 })), F.createElement(Et, {
		...r,
		hiddenTextDescribedById: O
	}));
}), Ei = /*#__PURE__*/ F.createContext(null), ea = "button", ta = "Draggable", na = "Droppable", ra = { timeout: 25 };
function ia(e) {
	let { animation: t, children: n } = e, [r, i] = F.useState(null), [a, o] = F.useState(null), s = ut(n);
	return !n && !r && s && i(s), at(() => {
		if (!a) return;
		let e = r?.key, n = r?.props.id;
		e == null || n == null ? i(null) : Promise.resolve(t(n, a)).then(() => {
			i(null);
		});
	}, [
		t,
		r,
		a
	]), F.createElement(F.Fragment, null, n, r ? F.cloneElement(r, { ref: o }) : null);
}
var aa = {
	x: 0,
	y: 0,
	scaleX: 1,
	scaleY: 1
};
function oa(e) {
	let { children: t } = e;
	return F.createElement(_i.Provider, { value: gi }, F.createElement(Ci.Provider, { value: aa }, t));
}
var sa = {
	position: "fixed",
	touchAction: "none"
}, ca = (e) => gt(e) ? "transform 250ms ease" : void 0, la = /*#__PURE__*/ F.forwardRef((e, t) => {
	let { as: n, activatorEvent: r, adjustScale: i, children: a, className: o, rect: s, style: c, transform: l, transition: u = ca } = e;
	if (!s) return null;
	let d = i ? l : {
		...l,
		scaleX: 1,
		scaleY: 1
	}, f = {
		...sa,
		width: s.width,
		height: s.height,
		top: s.top,
		left: s.left,
		transform: vt.Transform.toString(d),
		transformOrigin: i && r ? function(e, t) {
			let n = _t(e);
			if (!n) return "0 0";
			let r = {
				x: (n.x - t.left) / t.width * 100,
				y: (n.y - t.top) / t.height * 100
			};
			return r.x + "% " + r.y + "%";
		}(r, s) : void 0,
		transition: typeof u == "function" ? u(r) : u,
		...c
	};
	return F.createElement(n, {
		className: o,
		style: f,
		ref: t
	}, a);
}), ua = {
	duration: 250,
	easing: "ease",
	keyframes: (e) => {
		let { transform: { initial: t, final: n } } = e;
		return [{ transform: vt.Transform.toString(t) }, { transform: vt.Transform.toString(n) }];
	},
	sideEffects: /*#__PURE__*/ ((e) => (t) => {
		let { active: n, dragOverlay: r } = t, i = {}, { styles: a, className: o } = e;
		if (a != null && a.active) for (let [e, t] of Object.entries(a.active)) t !== void 0 && (i[e] = n.node.style.getPropertyValue(e), n.node.style.setProperty(e, t));
		if (a != null && a.dragOverlay) for (let [e, t] of Object.entries(a.dragOverlay)) t !== void 0 && r.node.style.setProperty(e, t);
		return o != null && o.active && n.node.classList.add(o.active), o != null && o.dragOverlay && r.node.classList.add(o.dragOverlay), function() {
			for (let [e, t] of Object.entries(i)) n.node.style.setProperty(e, t);
			o != null && o.active && n.node.classList.remove(o.active);
		};
	})({ styles: { active: { opacity: "0" } } })
}, da = 0, fa = /*#__PURE__*/ F.memo((e) => {
	let { adjustScale: t = !1, children: n, dropAnimation: r, style: i, transition: a, modifiers: o, wrapperElement: s = "div", className: c, zIndex: l = 999 } = e, { activatorEvent: u, active: d, activeNodeRect: f, containerNodeRect: p, draggableNodes: m, droppableContainers: h, dragOverlay: g, over: _, measuringConfiguration: v, scrollableAncestors: y, scrollableAncestorRects: b, windowRect: x } = F.useContext(vi), S = F.useContext(Ci), C = function(e) {
		return F.useMemo(() => {
			if (e != null) return ++da;
		}, [e]);
	}(d?.id), w = Si(o, {
		activatorEvent: u,
		active: d,
		activeNodeRect: f,
		containerNodeRect: p,
		draggingNodeRect: g.rect,
		over: _,
		overlayNodeRect: g.rect,
		scrollableAncestors: y,
		scrollableAncestorRects: b,
		transform: S,
		windowRect: x
	}), T = ni(f), ee = function(e) {
		let { config: t, draggableNodes: n, droppableContainers: r, measuringConfiguration: i } = e;
		return ot((e, a) => {
			if (t === null) return;
			let o = n.get(e);
			if (!o) return;
			let s = o.node.current;
			if (!s) return;
			let c = ui(a);
			if (!c) return;
			let { transform: l } = et(a).getComputedStyle(a), u = pn(l);
			if (!u) return;
			let d = typeof t == "function" ? t : function(e) {
				let { duration: t, easing: n, sideEffects: r, keyframes: i } = {
					...ua,
					...e
				};
				return (e) => {
					let { active: a, dragOverlay: o, transform: s, ...c } = e;
					if (!t) return;
					let l = {
						x: o.rect.left - a.rect.left,
						y: o.rect.top - a.rect.top
					}, u = {
						scaleX: s.scaleX === 1 ? 1 : a.rect.width * s.scaleX / o.rect.width,
						scaleY: s.scaleY === 1 ? 1 : a.rect.height * s.scaleY / o.rect.height
					}, d = {
						x: s.x - l.x,
						y: s.y - l.y,
						...u
					}, f = i({
						...c,
						active: a,
						dragOverlay: o,
						transform: {
							initial: s,
							final: d
						}
					}), [p] = f, m = f[f.length - 1];
					if (JSON.stringify(p) === JSON.stringify(m)) return;
					let h = r?.({
						active: a,
						dragOverlay: o,
						...c
					}), g = o.node.animate(f, {
						duration: t,
						easing: n,
						fill: "forwards"
					});
					return new Promise((e) => {
						g.onfinish = () => {
							h?.(), e();
						};
					});
				};
			}(t);
			return rr(s, i.draggable.measure), d({
				active: {
					id: e,
					data: o.data,
					node: s,
					rect: i.draggable.measure(s)
				},
				draggableNodes: n,
				dragOverlay: {
					node: a,
					rect: i.dragOverlay.measure(c)
				},
				droppableContainers: r,
				measuringConfiguration: i,
				transform: u
			});
		});
	}({
		config: r,
		draggableNodes: m,
		droppableContainers: h,
		measuringConfiguration: v
	}), te = T ? g.setRef : void 0;
	return F.createElement(oa, null, F.createElement(ia, { animation: ee }, d && C ? F.createElement(la, {
		key: C,
		id: d.id,
		ref: te,
		as: s,
		activatorEvent: u,
		adjustScale: t,
		className: c,
		transition: a,
		rect: T,
		style: {
			zIndex: l,
			...i
		},
		transform: w
	}, n) : null));
}), pa = (e) => {
	let { activatorEvent: t, draggingNodeRect: n, transform: r } = e;
	if (n && t) {
		let e = _t(t);
		if (!e) return r;
		let i = e.x - n.left, a = e.y - n.top;
		return {
			...r,
			x: r.x + i - n.width / 2,
			y: r.y + a - n.height / 2
		};
	}
	return r;
};
function ma(e, t, n) {
	return n === "white" ? (t - e).toString() : (e + 1).toString();
}
function ha(e, t, n) {
	return String.fromCharCode(n === "white" ? 97 + e : 97 + t - e - 1);
}
function ga(e, t, n) {
	return n === "white" ? e.charCodeAt(0) - 97 : t - (e.charCodeAt(0) - 97) - 1;
}
function _a(e, t, n) {
	return n === "white" ? t - Number(e) : Number(e) - 1;
}
function va(e, t, n) {
	let r = {}, i = e.split(" ")[0].split("/");
	for (let e = 0; e < i.length; e++) {
		let a = 0;
		for (let o of i[e]) if (isNaN(Number(o))) {
			let i = `${ha(a, n, "white")}${ma(e, t, "white")}`;
			r[i] = { pieceType: ya(o) }, a++;
		} else a += Number(o);
	}
	return r;
}
function ya(e) {
	return e.toLowerCase() === e ? "b" + e.toUpperCase() : "w" + e.toUpperCase();
}
function ba(e, t, n, r, i, a) {
	let o = e[n].pieceType, s = t[r].pieceType, c = /* @__PURE__ */ new Set([
		"Q",
		"R",
		"B",
		"N"
	]), l, u;
	if (o[1] === "P" && c.has(s[1])) l = n, u = r;
	else if (s[1] === "P" && c.has(o[1])) l = r, u = n;
	else return !1;
	if (Math.abs(ga(l[0], a, "black") - ga(u[0], a, "black")) > 1 || o[0] !== s[0]) return !1;
	let d = _a(l[1], i, "black"), f = _a(u[1], i, "black");
	return o[0] === "b" && d === 1 && f === 0 || o[0] === "w" && d === i - 2 && f === i - 1;
}
function xa(e, t, n, r, i) {
	let a = t / n;
	return {
		x: ga(i.match(/^[a-z]+/)?.[0] ?? "", n, e) * a + a / 2,
		y: _a(i.match(/\d+$/)?.[0] ?? "", r, e) * a + a / 2
	};
}
var Sa = {
	wP: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsx("path", {
			d: "m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z",
			style: {
				opacity: "1",
				fill: e?.fill ?? "#ffffff",
				fillOpacity: "1",
				fillRule: "nonzero",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "miter",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			}
		})
	}),
	wR: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				opacity: "1",
				fill: e?.fill ?? "#ffffff",
				fillOpacity: "1",
				fillRule: "evenodd",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [
				P.jsx("path", {
					d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", { d: "M 34,14 L 31,17 L 14,17 L 11,14" }),
				P.jsx("path", {
					d: "M 31,17 L 31,29.5 L 14,29.5 L 14,17",
					style: {
						strokeLinecap: "butt",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", { d: "M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5" }),
				P.jsx("path", {
					d: "M 11,14 L 34,14",
					style: {
						fill: "none",
						stroke: "#000000",
						strokeLinejoin: "miter"
					}
				})
			]
		})
	}),
	wN: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				opacity: "1",
				fill: "none",
				fillOpacity: "1",
				fillRule: "evenodd",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [
				P.jsx("path", {
					d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18",
					style: {
						fill: e?.fill ?? "#ffffff",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10",
					style: {
						fill: e?.fill ?? "#ffffff",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z",
					style: {
						fill: "#000000",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z",
					transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)",
					style: {
						fill: "#000000",
						stroke: "#000000"
					}
				})
			]
		})
	}),
	wB: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				opacity: "1",
				fill: "none",
				fillRule: "evenodd",
				fillOpacity: "1",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [P.jsxs("g", {
				style: {
					fill: e?.fill ?? "#ffffff",
					stroke: "#000000",
					strokeLinecap: "butt"
				},
				children: [
					P.jsx("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }),
					P.jsx("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }),
					P.jsx("path", { d: "M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z" })
				]
			}), P.jsx("path", {
				d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18",
				style: {
					fill: "none",
					stroke: "#000000",
					strokeLinejoin: "miter"
				}
			})]
		})
	}),
	wQ: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				fill: e?.fill ?? "#ffffff",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinejoin: "round"
			},
			children: [
				P.jsx("path", { d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z" }),
				P.jsx("path", { d: "M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 11,36 11,36 C 9.5,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z" }),
				P.jsx("path", {
					d: "M 11.5,30 C 15,29 30,29 33.5,30",
					style: { fill: "none" }
				}),
				P.jsx("path", {
					d: "M 12,33.5 C 18,32.5 27,32.5 33,33.5",
					style: { fill: "none" }
				}),
				P.jsx("circle", {
					cx: "6",
					cy: "12",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "14",
					cy: "9",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "22.5",
					cy: "8",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "31",
					cy: "9",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "39",
					cy: "12",
					r: "2"
				})
			]
		})
	}),
	wK: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				fill: "none",
				fillOpacity: "1",
				fillRule: "evenodd",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [
				P.jsx("path", {
					d: "M 22.5,11.63 L 22.5,6",
					style: {
						fill: "none",
						stroke: "#000000",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 20,8 L 25,8",
					style: {
						fill: "none",
						stroke: "#000000",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25",
					style: {
						fill: e?.fill ?? "#ffffff",
						stroke: "#000000",
						strokeLinecap: "butt",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37",
					style: {
						fill: e?.fill ?? "#ffffff",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 12.5,30 C 18,27 27,27 32.5,30",
					style: {
						fill: "none",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5",
					style: {
						fill: "none",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 12.5,37 C 18,34 27,34 32.5,37",
					style: {
						fill: "none",
						stroke: "#000000"
					}
				})
			]
		})
	}),
	bP: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsx("path", {
			d: "m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z",
			style: {
				opacity: "1",
				fill: e?.fill ?? "#000000",
				fillOpacity: "1",
				fillRule: "nonzero",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "miter",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			}
		})
	}),
	bR: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				opacity: "1",
				fill: e?.fill ?? "#000000",
				fillOpacity: "1",
				fillRule: "evenodd",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [
				P.jsx("path", {
					d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 12.5,32 L 14,29.5 L 31,29.5 L 32.5,32 L 12.5,32 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 14,29.5 L 14,16.5 L 31,16.5 L 31,29.5 L 14,29.5 z ",
					style: {
						strokeLinecap: "butt",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 14,16.5 L 11,14 L 34,14 L 31,16.5 L 14,16.5 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14 L 11,14 z ",
					style: { strokeLinecap: "butt" }
				}),
				P.jsx("path", {
					d: "M 12,35.5 L 33,35.5 L 33,35.5",
					style: {
						fill: "none",
						stroke: "#ffffff",
						strokeWidth: "1",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 13,31.5 L 32,31.5",
					style: {
						fill: "none",
						stroke: "#ffffff",
						strokeWidth: "1",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 14,29.5 L 31,29.5",
					style: {
						fill: "none",
						stroke: "#ffffff",
						strokeWidth: "1",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 14,16.5 L 31,16.5",
					style: {
						fill: "none",
						stroke: "#ffffff",
						strokeWidth: "1",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 11,14 L 34,14",
					style: {
						fill: "none",
						stroke: "#ffffff",
						strokeWidth: "1",
						strokeLinejoin: "miter"
					}
				})
			]
		})
	}),
	bN: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				opacity: "1",
				fill: "none",
				fillOpacity: "1",
				fillRule: "evenodd",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [
				P.jsx("path", {
					d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18",
					style: {
						fill: e?.fill ?? "#000000",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10",
					style: {
						fill: e?.fill ?? "#000000",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z",
					style: {
						fill: "#ffffff",
						stroke: "#ffffff"
					}
				}),
				P.jsx("path", {
					d: "M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z",
					transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)",
					style: {
						fill: "#ffffff",
						stroke: "#ffffff"
					}
				}),
				P.jsx("path", {
					d: "M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 z ",
					style: {
						fill: "#ffffff",
						stroke: "none"
					}
				})
			]
		})
	}),
	bB: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				opacity: "1",
				fill: "none",
				fillRule: "evenodd",
				fillOpacity: "1",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [P.jsxs("g", {
				style: {
					fill: e?.fill ?? "#000000",
					stroke: "#000000",
					strokeLinecap: "butt"
				},
				children: [
					P.jsx("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }),
					P.jsx("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }),
					P.jsx("path", { d: "M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z" })
				]
			}), P.jsx("path", {
				d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18",
				style: {
					fill: "none",
					stroke: "#ffffff",
					strokeLinejoin: "miter"
				}
			})]
		})
	}),
	bQ: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				fill: e?.fill ?? "#000000",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			},
			children: [
				P.jsx("path", {
					d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z",
					style: {
						strokeLinecap: "butt",
						fill: e?.fill ?? "#000000"
					}
				}),
				P.jsx("path", { d: "m 9,26 c 0,2 1.5,2 2.5,4 1,1.5 1,1 0.5,3.5 -1.5,1 -1,2.5 -1,2.5 -1.5,1.5 0,2.5 0,2.5 6.5,1 16.5,1 23,0 0,0 1.5,-1 0,-2.5 0,0 0.5,-1.5 -1,-2.5 -0.5,-2.5 -0.5,-2 0.5,-3.5 1,-2 2.5,-2 2.5,-4 -8.5,-1.5 -18.5,-1.5 -27,0 z" }),
				P.jsx("path", { d: "M 11.5,30 C 15,29 30,29 33.5,30" }),
				P.jsx("path", { d: "m 12,33.5 c 6,-1 15,-1 21,0" }),
				P.jsx("circle", {
					cx: "6",
					cy: "12",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "14",
					cy: "9",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "22.5",
					cy: "8",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "31",
					cy: "9",
					r: "2"
				}),
				P.jsx("circle", {
					cx: "39",
					cy: "12",
					r: "2"
				}),
				P.jsx("path", {
					d: "M 11,38.5 A 35,35 1 0 0 34,38.5",
					style: {
						fill: "none",
						stroke: "#000000",
						strokeLinecap: "butt"
					}
				}),
				P.jsxs("g", {
					style: {
						fill: "none",
						stroke: "#ffffff"
					},
					children: [
						P.jsx("path", { d: "M 11,29 A 35,35 1 0 1 34,29" }),
						P.jsx("path", { d: "M 12.5,31.5 L 32.5,31.5" }),
						P.jsx("path", { d: "M 11.5,34.5 A 35,35 1 0 0 33.5,34.5" }),
						P.jsx("path", { d: "M 10.5,37.5 A 35,35 1 0 0 34.5,37.5" })
					]
				})
			]
		})
	}),
	bK: (e) => P.jsx("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		version: "1.1",
		viewBox: "0 0 45 45",
		width: "100%",
		height: "100%",
		style: e?.svgStyle,
		children: P.jsxs("g", {
			style: {
				fill: "none",
				fillOpacity: "1",
				fillRule: "evenodd",
				stroke: "#000000",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeMiterlimit: "4",
				strokeDasharray: "none",
				strokeOpacity: "1"
			},
			children: [
				P.jsx("path", {
					d: "M 22.5,11.63 L 22.5,6",
					style: {
						fill: "none",
						stroke: "#000000",
						strokeLinejoin: "miter"
					},
					id: "path6570"
				}),
				P.jsx("path", {
					d: "M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25",
					style: {
						fill: e?.fill ?? "#000000",
						fillOpacity: "1",
						strokeLinecap: "butt",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37",
					style: {
						fill: e?.fill ?? "#000000",
						stroke: "#000000"
					}
				}),
				P.jsx("path", {
					d: "M 20,8 L 25,8",
					style: {
						fill: "none",
						stroke: "#000000",
						strokeLinejoin: "miter"
					}
				}),
				P.jsx("path", {
					d: "M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,24.5 L 22.5,26.6 L 22.5,24.5 C 20,18 10.85,14 6.97,19.85 C 4.5,25.5 13,29.5 13,29.5",
					style: {
						fill: "none",
						stroke: "#ffffff"
					}
				}),
				P.jsx("path", {
					d: "M 12.5,30 C 18,27 27,27 32.5,30 M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5 M 12.5,37 C 18,34 27,34 32.5,37",
					style: {
						fill: "none",
						stroke: "#ffffff"
					}
				})
			]
		})
	})
};
function Ca(e) {
	return {
		display: "grid",
		gridTemplateColumns: `repeat(${e}, 1fr)`,
		overflow: "hidden",
		width: "100%",
		height: "100%",
		position: "relative"
	};
}
var wa = {
	aspectRatio: "1/1",
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	position: "relative"
}, Ta = { backgroundColor: "#B58863" }, Ea = { backgroundColor: "#F0D9B5" }, eo = { boxShadow: "inset 0px 0px 0px 1px black" }, to = { color: "#F0D9B5" }, no = { color: "#B58863" }, ro = {
	fontSize: "13px",
	position: "absolute",
	bottom: 1,
	right: 4,
	userSelect: "none"
}, io = {
	fontSize: "13px",
	position: "absolute",
	top: 2,
	left: 2,
	userSelect: "none"
}, ao = { transform: "scale(1.2)" }, oo = { opacity: .5 }, so = {
	colors: {
		default: "#ffaa00",
		shift: "#4caf50",
		ctrl: "#f44336",
		alt: "#9c27b0",
		meta: "#fbbf24"
	},
	color: "#ffaa00",
	secondaryColor: "#4caf50",
	tertiaryColor: "#f44336",
	arrowLengthReducerDenominator: 8,
	sameTargetArrowLengthReducerDenominator: 4,
	arrowWidthDenominator: 5,
	activeArrowWidthMultiplier: .9,
	opacity: .65,
	activeOpacity: .5,
	arrowStartOffset: 0
}, co = class extends _r {
	handleContextMenu = () => {
		this.teardown(), this.handleCancel();
	};
	constructor(e) {
		let t = {};
		super({
			...e,
			onCancel: () => {
				t.current?.teardown(), e.onCancel();
			},
			onEnd: () => {
				t.current?.teardown(), e.onEnd();
			}
		}), t.current = this, typeof window < "u" && window.addEventListener("contextmenu", this.handleContextMenu, { passive: !1 });
	}
	teardown() {
		typeof window < "u" && window.removeEventListener("contextmenu", this.handleContextMenu);
	}
}, lo = F.createContext(null), uo = () => F.use(lo);
function fo({ children: e, options: t }) {
	let { id: n = "chessboard", pieces: r = Sa, position: i = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR", boardOrientation: a = "white", chessboardRows: o = 8, chessboardColumns: s = 8, boardStyle: c = Ca(s), squareStyle: l = wa, squareStyles: u = {}, darkSquareStyle: d = Ta, lightSquareStyle: f = Ea, dropSquareStyle: p = eo, draggingPieceStyle: m = ao, draggingPieceGhostStyle: h = oo, darkSquareNotationStyle: g = to, lightSquareNotationStyle: _ = no, alphaNotationStyle: v = ro, numericNotationStyle: y = io, showNotation: b = !0, animationDurationInMs: x = 300, showAnimations: S = !0, allowDragging: C = !0, allowDragOffBoard: w = !0, allowAutoScroll: T = !1, dragActivationDistance: ee = 1, allowDrawingArrows: te = !0, arrows: E = [], arrowOptions: D = so, clearArrowsOnClick: ne = !0, clearArrowsOnPositionChange: O = !0, canDragPiece: re, onArrowsChange: ie, onMouseOutSquare: ae, onMouseOverSquare: oe, onPieceClick: se, onPieceDrag: ce, onPieceDragCancel: le, onPieceDrop: ue, onSquareClick: de, onSquareMouseDown: fe, onSquareMouseUp: pe, onSquareRightClick: me, squareRenderer: he } = t || {}, [k, ge] = F.useState(null), [A, j] = F.useState(typeof i == "string" ? va(i, o, s) : i), [_e, ve] = F.useState({}), [ye, be] = F.useState(null), [xe, M] = F.useState(null), [N, Se] = F.useState(null), [Ce, we] = F.useState([]), [Te, Ee] = F.useState(null), et = F.useRef(null), tt = `dnd-${n}`;
	F.useEffect(() => {
		let e = typeof i == "string" ? va(i, o, s) : i;
		if (O && (we((e) => e.length > 0 ? [] : e), M(null), Se(null)), !S) {
			j(e);
			return;
		}
		let t = Te;
		t && (j(t), Ee(null));
		let n = function(e, t, n, r) {
			let i = {};
			for (let a in t) {
				let o = [];
				if (e[a]?.pieceType !== t[a].pieceType) {
					for (let n in e) e[n].pieceType === t[a].pieceType && n !== a && e[n].pieceType !== t[n]?.pieceType && o.push(n);
					if (o.length === 1) i[o[0]] = a;
					else {
						for (let t of o) {
							let o = e[t].pieceType[1], s = Math.abs(ga(t.match(/^[a-z]+/)?.[0] ?? "", n, r) - ga(a.match(/^[a-z]+/)?.[0] ?? "", n, r)), c = Math.abs(Number(t.match(/\d+$/)?.[0] ?? "") - Number(a.match(/\d+$/)?.[0] ?? "")), l = (ga(t.match(/^[a-z]+/)?.[0] ?? "", n, r) + Number(t.match(/\d+$/)?.[0] ?? "")) % 2 == 0, u = (ga(a.match(/^[a-z]+/)?.[0] ?? "", n, r) + Number(a.match(/\d+$/)?.[0] ?? "")) % 2 == 0;
							if (o === "P" && t.match(/^[a-z]+/)?.[0] === a.match(/^[a-z]+/)?.[0] || o === "N" && (s === 2 && c === 1 || s === 1 && c === 2) || o === "B" && s === c && l === u || o === "R" && (s === 0 || c === 0) || o === "Q" && (s === 0 || c === 0 || s === c) || o === "K" && s <= 1 && c <= 1) {
								i[t] = a;
								break;
							}
						}
						if (!Object.values(i).includes(a) && o.length > 0) {
							for (let e of o) if (!Object.keys(i).includes(e)) {
								i[e] = a;
								break;
							}
						}
					}
				}
			}
			return i;
		}(t ?? A, e, s, a), r = Object.keys(n).length > 1;
		if (ye && r) {
			let t = { ...A };
			delete t[ye.sourceSquare], t[ye.targetSquare] = { pieceType: ye.piece }, j(t);
			let r = { ...n };
			delete r[ye.sourceSquare], ve(r);
			let i = setTimeout(() => {
				j(e), ve({}), be(null);
			}, x);
			et.current = i;
			return;
		}
		if (ye) {
			j(e), be(null);
			return;
		}
		if (Object.keys(n).length === 0) {
			let n = function(e, t, n, r) {
				let i = {};
				for (let a in t) if (e[a]?.pieceType !== t[a].pieceType) for (let o in e) t[o]?.pieceType !== e[o].pieceType && ba(e, t, o, a, n, r) && (i[o] = a);
				return i;
			}(t ?? A, e, o, s);
			if (Object.keys(n).length === 1) {
				ve(n), Ee(e);
				let t = setTimeout(() => {
					j(e), ve({}), Ee(null);
				}, x);
				et.current = t;
				return;
			}
		}
		ve(n), Ee(e);
		let c = setTimeout(() => {
			j(e), ve({}), Ee(null);
		}, x);
		return et.current = c, () => {
			et.current && clearTimeout(et.current);
		};
	}, [i]), F.useEffect(() => {
		j(typeof i == "string" ? va(i, o, s) : i);
	}, [
		o,
		s,
		a
	]), F.useEffect(() => {
		ie?.({ arrows: Ce });
	}, [Ce]);
	let nt = F.useMemo(() => function(e, t, n) {
		let r = Array.from(Array(e), () => Array(t));
		for (let i = 0; i < e; i++) for (let a = 0; a < t; a++) r[i][a] = {
			squareId: `${ha(a, t, n)}${ma(i, e, n)}`,
			isLightSquare: (i + a) % 2 == 0
		};
		return r;
	}(o, s, a), [
		o,
		s,
		a
	]), rt = F.useCallback((e, t) => {
		if (!te) return;
		let n = Ce.findIndex((t) => t.startSquare === xe && t.endSquare === e);
		if (E.some((t) => t.startSquare === xe && t.endSquare === e)) M(null), Se(null);
		else if (xe && xe !== e) {
			let r = D.color;
			r = D.colors ? t?.altKey && D.colors.alt ? D.colors.alt : t?.shiftKey && D.colors.shift ? D.colors.shift : t?.ctrlKey && D.colors.ctrl ? D.colors.ctrl : t?.metaKey && D.colors.meta ? D.colors.meta : D.colors.default || D.color : t?.shiftKey ? D.secondaryColor : t?.ctrlKey ? D.tertiaryColor : D.color, we((t) => n === -1 ? [...t, {
				startSquare: xe,
				endSquare: e,
				color: r
			}] : t.filter((e, t) => t !== n)), M(null), Se(null);
		}
	}, [
		te,
		E,
		D.color,
		D.secondaryColor,
		D.tertiaryColor,
		Ce,
		xe,
		N
	]), it = F.useCallback(() => {
		ne && (we([]), M(null), Se(null));
	}, [ne]), at = F.useCallback((e, t) => {
		let n = D.color;
		n = D.colors ? t?.altKey && D.colors.alt ? D.colors.alt : t?.shiftKey && D.colors.shift ? D.colors.shift : t?.ctrlKey && D.colors.ctrl ? D.colors.ctrl : t?.metaKey && D.colors.meta ? D.colors.meta : D.colors.default || D.color : t?.shiftKey ? D.secondaryColor : t?.ctrlKey ? D.tertiaryColor : D.color, Se(e ? {
			square: e,
			color: n
		} : null);
	}, [D]), ot = F.useCallback(() => {
		ge(null), le?.();
	}, [le]), st = F.useCallback(function(e) {
		if (!k) return;
		let t = e.over?.id.toString();
		t ? e.over && (ue?.({
			piece: k,
			sourceSquare: k.position,
			targetSquare: t
		}) && be({
			piece: k.pieceType,
			sourceSquare: k.position,
			targetSquare: t
		}), ge(null)) : (ue?.({
			piece: k,
			sourceSquare: k.position,
			targetSquare: null
		}) && be({
			piece: k.pieceType,
			sourceSquare: k.position,
			targetSquare: ""
		}), ge(null));
	}, [k]), ct = F.useCallback(function({ active: e }) {
		let t = e.data.current?.isSparePiece;
		ce?.({
			isSparePiece: t,
			piece: t ? { pieceType: e.id } : A[e.id],
			square: t ? null : e.id
		}), ge({
			isSparePiece: t,
			position: e.id,
			pieceType: t ? e.id : A[e.id].pieceType
		});
	}, [A]), lt = ee > 0 ? { distance: ee } : void 0, ut = function() {
		var e = [...arguments];
		return F.useMemo(() => [...e].filter((e) => e != null), [...e]);
	}(tn(co, { activationConstraint: lt }), tn(pr), tn(Sr, { activationConstraint: lt }), tn(br));
	return P.jsx(lo.Provider, {
		value: {
			id: n,
			pieces: r,
			boardOrientation: a,
			chessboardRows: o,
			chessboardColumns: s,
			boardStyle: c,
			squareStyle: l,
			squareStyles: u,
			darkSquareStyle: d,
			lightSquareStyle: f,
			dropSquareStyle: p,
			draggingPieceStyle: m,
			draggingPieceGhostStyle: h,
			darkSquareNotationStyle: g,
			lightSquareNotationStyle: _,
			alphaNotationStyle: v,
			numericNotationStyle: y,
			showNotation: b,
			animationDurationInMs: x,
			showAnimations: S,
			allowDragging: C,
			allowDragOffBoard: w,
			allowDrawingArrows: te,
			arrows: E,
			arrowOptions: D,
			canDragPiece: re,
			onMouseOutSquare: ae,
			onMouseOverSquare: oe,
			onPieceClick: se,
			onSquareClick: de,
			onSquareMouseDown: fe,
			onSquareMouseUp: pe,
			onSquareRightClick: me,
			squareRenderer: he,
			board: nt,
			isWrapped: !0,
			draggingPiece: k,
			currentPosition: A,
			positionDifferences: _e,
			newArrowStartSquare: xe,
			newArrowOverSquare: N,
			setNewArrowStartSquare: M,
			setNewArrowOverSquare: at,
			internalArrows: Ce,
			drawArrow: rt,
			clearArrows: it
		},
		children: P.jsx(Ti, {
			autoScroll: T,
			collisionDetection: function(e) {
				return e.pointerCoordinates ? un(e) : cn(e);
			},
			onDragStart: ct,
			onDragEnd: st,
			onDragCancel: ot,
			sensors: ut,
			id: tt,
			children: e
		})
	});
}
function po() {
	let { id: e, arrows: t, arrowOptions: n, boardOrientation: r, chessboardColumns: i, chessboardRows: a, internalArrows: o, newArrowStartSquare: s, newArrowOverSquare: c } = uo(), l = 2048, u = a / i * l, d = s && c && s !== c.square ? {
		startSquare: s,
		endSquare: c.square,
		color: c.color
	} : null, f = d ? [
		...t,
		...o,
		d
	] : [...t, ...o];
	return P.jsx("svg", {
		viewBox: `0 0 ${l} ${u}`,
		style: {
			position: "absolute",
			top: "0",
			right: "0",
			bottom: "0",
			left: "0",
			pointerEvents: "none",
			zIndex: "20"
		},
		children: f.map((t, o) => {
			let s = xa(r, l, i, a, t.startSquare), c = xa(r, l, i, a, t.endSquare), u = l / i, p = u / n.arrowLengthReducerDenominator, m = d && o === f.length - 1;
			f.some((e) => e.startSquare !== t.startSquare && e.endSquare === t.endSquare) && !m && (p = u / n.sameTargetArrowLengthReducerDenominator);
			let h = c.x - s.x, g = c.y - s.y, _ = Math.hypot(g, h), v = u * n.arrowStartOffset, y;
			if (_ === Math.hypot(1, 2) * u) {
				let e = Math.abs(h) < Math.abs(g), t = e ? {
					x: s.x,
					y: s.y + Math.sign(g) * v
				} : {
					x: s.x + Math.sign(h) * v,
					y: s.y
				}, n = e ? {
					x: s.x,
					y: c.y
				} : {
					x: c.x,
					y: s.y
				}, r = c.x - n.x, i = c.y - n.y, a = {
					x: n.x + r * (u - p) / u,
					y: n.y + i * (u - p) / u
				};
				y = `M${t.x},${t.y} L${n.x},${n.y} L${a.x},${a.y}`;
			} else {
				let e = {
					x: s.x + h * v / _,
					y: s.y + g * v / _
				}, t = {
					x: s.x + h * (_ - p) / _,
					y: s.y + g * (_ - p) / _
				};
				y = `M${e.x},${e.y} L${t.x},${t.y}`;
			}
			return P.jsxs(F.Fragment, { children: [P.jsx("marker", {
				id: `${e}-arrowhead-${o}-${t.startSquare}-${t.endSquare}`,
				markerWidth: "2",
				markerHeight: "2.5",
				refX: "1.25",
				refY: "1.25",
				orient: "auto",
				children: P.jsx("polygon", {
					points: "0.3 0, 2 1.25, 0.3 2.5",
					fill: t.color
				})
			}), P.jsx("path", {
				d: y,
				fill: "none",
				opacity: m ? n.activeOpacity : n.opacity,
				stroke: t.color,
				strokeWidth: m ? n.activeArrowWidthMultiplier * (u / n.arrowWidthDenominator) : u / n.arrowWidthDenominator,
				markerEnd: `url(#${e}-arrowhead-${o}-${t.startSquare}-${t.endSquare})`
			})] }, `${e}-arrow-${t.startSquare}-${t.endSquare}${m ? "-active" : ""}`);
		})
	});
}
function mo({ children: e, isSparePiece: t = !1, pieceType: n, position: r }) {
	let { allowDragging: i, canDragPiece: a } = uo(), { setNodeRef: o, attributes: s, listeners: c } = function(e) {
		let { id: t, data: n, disabled: r = !1, attributes: i } = e, a = ft(ta), { activators: o, activatorEvent: s, active: c, activeNodeRect: l, ariaDescribedById: u, draggableNodes: d, over: f } = F.useContext(_i), { role: p = ea, roleDescription: m = "draggable", tabIndex: h = 0 } = i ?? {}, g = c?.id === t, _ = F.useContext(g ? Ci : Ei), [v, y] = lt(), [b, x] = lt(), S = function(e, t) {
			return F.useMemo(() => e.reduce((e, n) => {
				let { eventName: r, handler: i } = n;
				return e[r] = (e) => {
					i(e, t);
				}, e;
			}, {}), [e, t]);
		}(o, t), C = st(n);
		return at(() => (d.set(t, {
			id: t,
			key: a,
			node: v,
			activatorNode: b,
			data: C
		}), () => {
			let e = d.get(t);
			e && e.key === a && d.delete(t);
		}), [d, t]), {
			active: c,
			activatorEvent: s,
			activeNodeRect: l,
			attributes: F.useMemo(() => ({
				role: p,
				tabIndex: h,
				"aria-disabled": r,
				"aria-pressed": g && p === ea ? !0 : void 0,
				"aria-roledescription": m,
				"aria-describedby": u.draggable
			}), [
				r,
				p,
				h,
				g,
				m,
				u.draggable
			]),
			isDragging: g,
			listeners: r ? void 0 : S,
			node: v,
			over: f,
			setNodeRef: y,
			setActivatorNodeRef: x,
			transform: _
		};
	}({
		id: r,
		data: {
			isSparePiece: t,
			pieceType: n
		},
		disabled: !i || a && !a({
			piece: { pieceType: n },
			isSparePiece: t,
			square: r
		})
	});
	return P.jsx("div", {
		ref: o,
		...s,
		...c,
		children: e
	});
}
function ho({ children: e, squareId: t }) {
	let { isOver: n, setNodeRef: r } = function(e) {
		let { data: t, disabled: n = !1, id: r, resizeObserverConfig: i } = e, a = ft(na), { active: o, dispatch: s, over: c, measureDroppableContainers: l } = F.useContext(_i), u = F.useRef({ disabled: n }), d = F.useRef(!1), f = F.useRef(null), p = F.useRef(null), { disabled: m, updateMeasurementsFor: h, timeout: g } = {
			...ra,
			...i
		}, _ = st(h ?? r), v = ri({
			callback: F.useCallback(() => {
				d.current ? (p.current != null && clearTimeout(p.current), p.current = setTimeout(() => {
					l(Array.isArray(_.current) ? _.current : [_.current]), p.current = null;
				}, g)) : d.current = !0;
			}, [g]),
			disabled: m || !o
		}), [y, b] = lt(F.useCallback((e, t) => {
			v && (t && (v.unobserve(t), d.current = !1), e && v.observe(e));
		}, [v])), x = st(t);
		return F.useEffect(() => {
			v && y.current && (v.disconnect(), d.current = !1, v.observe(y.current));
		}, [y, v]), F.useEffect(() => (s({
			type: L.RegisterDroppable,
			element: {
				id: r,
				key: a,
				disabled: n,
				node: y,
				rect: f,
				data: x
			}
		}), () => s({
			type: L.UnregisterDroppable,
			key: a,
			id: r
		})), [r]), F.useEffect(() => {
			n !== u.current.disabled && (s({
				type: L.SetDroppableDisabled,
				id: r,
				key: a,
				disabled: n
			}), u.current.disabled = n);
		}, [
			r,
			a,
			n,
			s
		]), {
			active: o,
			rect: f,
			isOver: c?.id === r,
			node: y,
			over: c,
			setNodeRef: b
		};
	}({ id: t });
	return P.jsx("div", {
		ref: r,
		children: e({ isOver: n })
	});
}
var go = F.memo(function({ clone: e, isSparePiece: t = !1, position: n, pieceType: r }) {
	let { id: i, allowDragging: a, animationDurationInMs: o, boardOrientation: s, canDragPiece: c, draggingPiece: l, draggingPieceStyle: u, draggingPieceGhostStyle: d, pieces: f, positionDifferences: p, onPieceClick: m } = uo(), [h, g] = F.useState({}), _ = e ? "grabbing" : "grab";
	(!a || c && !c({
		piece: { pieceType: r },
		isSparePiece: t,
		square: n
	})) && (_ = "pointer"), F.useEffect(() => {
		if (p[n]) {
			let e = n, t = p[n], r = document.querySelector(`#${i}-square-${e}`)?.getBoundingClientRect().width;
			if (!r) return;
			g({
				transform: `translate(${(s === "black" ? -1 : 1) * (t.charCodeAt(0) - e.charCodeAt(0)) * r}px, ${(s === "black" ? -1 : 1) * (Number(e[1]) - Number(t[1])) * r}px)`,
				transition: `transform ${o}ms`,
				position: "relative",
				zIndex: 10
			});
		} else g({});
	}, [p]);
	let v = f[r];
	return P.jsx("div", {
		id: `${i}-piece-${r}-${n}`,
		"data-piece": r,
		style: {
			...h,
			...e ? {
				...ao,
				...u
			} : {},
			...!e && l?.position === n ? {
				...oo,
				...d
			} : {},
			width: "100%",
			height: "100%",
			cursor: _,
			touchAction: "none"
		},
		onClick: () => m?.({
			isSparePiece: t,
			piece: { pieceType: r },
			square: n
		}),
		children: P.jsx(v, { square: n })
	});
}), _o = F.memo(function({ children: e, squareId: t, isLightSquare: n, isOver: r }) {
	let [i, a] = F.useState(!1), [o, s] = F.useState(!1), { id: c, allowDrawingArrows: l, boardOrientation: u, chessboardColumns: d, chessboardRows: f, currentPosition: p, draggingPiece: m, squareStyle: h, squareStyles: g, darkSquareStyle: _, lightSquareStyle: v, dropSquareStyle: y, darkSquareNotationStyle: b, lightSquareNotationStyle: x, alphaNotationStyle: S, numericNotationStyle: C, showNotation: w, onMouseOutSquare: T, onMouseOverSquare: ee, onSquareClick: te, onSquareMouseDown: E, onSquareMouseUp: D, onSquareRightClick: ne, squareRenderer: O, newArrowStartSquare: re, setNewArrowStartSquare: ie, setNewArrowOverSquare: ae, drawArrow: oe, clearArrows: se } = uo(), ce = F.useRef(r);
	F.useEffect(() => {
		r && m ? ee?.({
			piece: p[t] ?? null,
			square: t
		}) : !r && m && ce.current && T?.({
			piece: p[t] ?? null,
			square: t
		}), ce.current = r;
	}, [
		p,
		m,
		r,
		t
	]), F.useEffect(() => {
		m && o && s(!1);
	}, [m, o]);
	let le = t.match(/^[a-z]+/)?.[0], ue = t.match(/\d+$/)?.[0];
	return P.jsxs("div", {
		id: `${c}-square-${t}`,
		style: {
			...wa,
			...h,
			...n ? {
				...Ea,
				...v
			} : {
				...Ta,
				..._
			},
			...r ? {
				...eo,
				...y
			} : {}
		},
		"data-column": le,
		"data-row": ue,
		"data-square": t,
		onClick: (e) => {
			e.button === 0 && te?.({
				piece: p[t] ?? null,
				square: t
			});
		},
		onTouchStart: () => {
			s(!0);
		},
		onTouchEnd: (e) => {
			e.preventDefault(), function(e, t, n) {
				let r = document.getElementById(`${e}-square-${t}`).getBoundingClientRect(), i = n.changedTouches, a = !1;
				for (let e = 0; e < i.length; e++) {
					let t = i[e].clientX, n = i[e].clientY;
					if (t >= r.left && t <= r.right && n >= r.top && n <= r.bottom) {
						a = !0;
						break;
					}
				}
				return a;
			}(c, t, e) && o && te?.({
				piece: p[t] ?? null,
				square: t
			}), s(!1);
		},
		onContextMenu: (e) => {
			e.preventDefault(), i || ne?.({
				piece: p[t] ?? null,
				square: t
			}), a(!1);
		},
		onMouseDown: (e) => {
			e.button === 0 && se(), e.button === 2 && l && ie(t), E?.({
				piece: p[t] ?? null,
				square: t
			}, e);
		},
		onMouseUp: (e) => {
			e.button === 2 && (l && re && re !== t ? (a(!0), oe(t, {
				shiftKey: e.shiftKey,
				ctrlKey: e.ctrlKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			})) : re === t && (ie(null), ae(null))), D?.({
				piece: p[t] ?? null,
				square: t
			}, e);
		},
		onMouseOver: (e) => {
			e.buttons === 2 && l && re && re !== t ? ae(t, {
				shiftKey: e.shiftKey,
				ctrlKey: e.ctrlKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			}) : re === t && ae(null), m || ee?.({
				piece: p[t] ?? null,
				square: t
			});
		},
		onMouseLeave: () => {
			m || T?.({
				piece: p[t] ?? null,
				square: t
			});
		},
		children: [w ? P.jsxs("span", {
			style: n ? {
				...no,
				...x
			} : {
				...to,
				...b
			},
			children: [ue === (u === "white" ? "1" : f.toString()) && P.jsx("span", {
				style: {
					...ro,
					...S
				},
				children: le
			}), le === (u === "white" ? "a" : ha(0, d, u)) && P.jsx("span", {
				style: {
					...io,
					...C
				},
				children: ue
			})]
		}) : null, O?.({
			piece: p[t] ?? null,
			square: t,
			children: e
		}) || P.jsx("div", {
			style: {
				width: "100%",
				height: "100%",
				...g[t]
			},
			children: e
		})]
	});
}), vo = (e, t) => ({ transform: n }) => {
	let r = typeof document < "u" ? document.getElementById(`${e}-board`) : null;
	if (!r) return n;
	let i = r.getBoundingClientRect(), a = r.querySelector("[data-column=\"a\"][data-row=\"1\"]");
	if (!a) return n;
	let o = a.getBoundingClientRect().width / 2, s = t.match(/^([a-zA-Z]+)(\d+)$/);
	if (!s) return n;
	let [, c, l] = s, u = r.querySelector(`[data-column="${c}"][data-row="${l}"]`);
	if (!u) return n;
	let d = u.getBoundingClientRect(), f = d.left + o - i.left, p = d.top + o - i.top, m = -f, h = i.width - f, g = -p, _ = i.height - p, v = Math.min(Math.max(n.x, m), h), y = Math.min(Math.max(n.y, g), _);
	return {
		...n,
		x: v,
		y
	};
};
function yo() {
	let { allowDragOffBoard: e, board: t, boardStyle: n, chessboardColumns: r, currentPosition: i, draggingPiece: a, id: o } = uo();
	return P.jsxs(P.Fragment, { children: [P.jsxs("div", {
		id: `${o}-board`,
		style: {
			...Ca(r),
			...n
		},
		children: [t.map((e) => e.map((e) => {
			let t = i[e.squareId];
			return P.jsx(ho, {
				squareId: e.squareId,
				children: ({ isOver: n }) => P.jsx(_o, {
					isOver: n,
					...e,
					children: t ? P.jsx(mo, {
						isSparePiece: !1,
						position: e.squareId,
						pieceType: t.pieceType,
						children: P.jsx(go, {
							...t,
							position: e.squareId
						})
					}) : null
				})
			}, e.squareId);
		})), P.jsx(po, {})]
	}), P.jsx(fa, {
		dropAnimation: null,
		modifiers: [pa, ...e ? [] : [vo(o, a?.position || "")]],
		children: a ? P.jsx(go, {
			clone: !0,
			position: a.position,
			pieceType: a.pieceType
		}) : null
	})] });
}
function bo({ options: e }) {
	let { isWrapped: t } = uo() ?? { isWrapped: !1 };
	return t ? P.jsx(yo, {}) : P.jsx(fo, {
		options: e,
		children: P.jsx(yo, {})
	});
}
// node_modules/scheduler/cjs/scheduler.production.js
var xo = /* @__PURE__ */ e(((e) => {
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
			if (n(c) !== null) m = !0, S || (S = !0, E());
			else {
				var t = n(l);
				t !== null && O(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function ee() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function te() {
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
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ee());) {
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
								u !== null && O(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? E() : S = !1;
			}
		}
	}
	var E;
	if (typeof y == "function") E = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var D = new MessageChannel(), ne = D.port2;
		D.port1.onmessage = te, E = function() {
			ne.postMessage(null);
		};
	} else E = function() {
		_(te, 0);
	};
	function O(t, n) {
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, O(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, E()))), r;
	}, e.unstable_shouldYield = ee, e.unstable_wrapCallback = function(e) {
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
So = /* @__PURE__ */ e(((e, t) => {
	t.exports = xo();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
Co = /* @__PURE__ */ e(((e) => {
	var t = So(), n = be(), r = Se();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = u(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function d(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && d(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function f(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function p(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function m(e) {
		var t = [null, null], n = f(e);
		return n === null || h(t, e, n.child, { foundSelf: !1 }), t;
	}
	function h(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && h(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function g(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var _ = null, v = null;
	function y(e, t, n) {
		return e === n || e === t && (_ = e, !0);
	}
	function b(e, t, n) {
		return e === n ? (v = e, !1) : e === t && (v !== null && (_ = e), !0);
	}
	function x(e) {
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
	var C = Object.assign, w = Symbol.for("react.element"), T = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), te = Symbol.for("react.fragment"), E = Symbol.for("react.strict_mode"), D = Symbol.for("react.profiler"), ne = Symbol.for("react.consumer"), O = Symbol.for("react.context"), re = Symbol.for("react.forward_ref"), ie = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), se = Symbol.for("react.lazy"), ce = Symbol.for("react.activity"), le = Symbol.for("react.legacy_hidden"), ue = Symbol.for("react.memo_cache_sentinel"), de = Symbol.for("react.view_transition"), fe = Symbol.for("react.recoverable"), pe = Symbol.iterator;
	function me(e) {
		return typeof e != "object" || !e ? null : typeof (e = pe && e[pe] || e["@@iterator"]) == "function" ? e : null;
	}
	var he = Symbol.for("react.client.reference");
	function k(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === he ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case te: return "Fragment";
			case D: return "Profiler";
			case E: return "StrictMode";
			case ie: return "Suspense";
			case ae: return "SuspenseList";
			case ce: return "Activity";
			case de: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ee: return "Portal";
			case O: return e.displayName || "Context";
			case ne: return (e._context.displayName || "Context") + ".Consumer";
			case re:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case oe: return (t = e.displayName || null) === null ? k(e.type) || "Memo" : t;
			case se:
				t = e._payload, e = e._init;
				try {
					return k(e(t));
				} catch {}
		}
		return null;
	}
	var ge = Array.isArray, A = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _e = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ve = [], ye = -1;
	function xe(e) {
		return { current: e };
	}
	function M(e) {
		0 > ye || (e.current = ve[ye], ve[ye] = null, ye--);
	}
	function N(e, t) {
		ye++, ve[ye] = e.current, e.current = t;
	}
	var P = xe(null), F = xe(null), Ce = xe(null), we = xe(null);
	function Te(e, t) {
		switch (N(Ce, t), N(F, e), N(P, null), t.nodeType) {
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
		M(P), N(P, e);
	}
	function Ee() {
		M(P), M(F), M(Ce);
	}
	function et(e) {
		var t = e.memoizedState;
		t !== null && (wx._currentValue = t.memoizedState, N(we, e)), t = P.current;
		var n = v6(t, e.type);
		t !== n && (N(F, e), N(P, n));
	}
	function tt(e) {
		F.current === e && (M(P), M(F)), we.current === e && (M(we), wx._currentValue = _e);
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
	var lt = Object.prototype.hasOwnProperty, ut = t.unstable_scheduleCallback, dt = t.unstable_cancelCallback, ft = t.unstable_shouldYield, pt = t.unstable_requestPaint, mt = t.unstable_now, ht = t.unstable_getCurrentPriorityLevel, gt = t.unstable_ImmediatePriority, _t = t.unstable_UserBlockingPriority, vt = t.unstable_NormalPriority, yt = t.unstable_LowPriority, bt = t.unstable_IdlePriority, xt = t.log, St = t.unstable_setDisableYieldValue, Ct = null, I = null;
	function wt(e) {
		if (typeof xt == "function" && St(e), I && typeof I.setStrictMode == "function") try {
			I.setStrictMode(Ct, e);
		} catch {}
	}
	var Tt = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (Et(e) / L | 0) | 0;
	}, Et = Math.log, L = Math.LN2, en = 256, tn = 262144, nn = 4194304;
	function rn(e) {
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
	function an(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = rn(n)) : i = rn(o) : i = rn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = rn(n)) : i = rn(o) : i = rn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function on(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function R(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Tt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function sn(e, t) {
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
	function cn() {
		var e = nn;
		return !((nn <<= 1) & 62914560) && (nn = 4194304), e;
	}
	function ln(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function un(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function dn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Tt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function fn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Tt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function pn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : mn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function mn(e) {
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
	function hn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function gn() {
		var e = j.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : d5(e.type) : e;
	}
	function _n(e, t) {
		var n = j.p;
		try {
			return j.p = e, t();
		} finally {
			j.p = n;
		}
	}
	var vn = Math.random().toString(36).slice(2), yn = "__reactFiber$" + vn, bn = "__reactProps$" + vn, xn = "__reactContainer$" + vn, Sn = "__reactEvents$" + vn, Cn = "__reactListeners$" + vn, wn = "__reactHandles$" + vn, Tn = "__reactResources$" + vn, En = "__reactMarker$" + vn, er = "__reactLoad$" + vn;
	function tr(e) {
		delete e[yn], delete e[bn], delete e[Cn], delete e[wn];
	}
	function nr(e) {
		var t;
		if (t = e[yn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[xn] || n[yn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = h8(e); e !== null;) {
					if (n = e[yn]) return n;
					e = h8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function rr(e) {
		if (e = e[yn] || e[xn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ir(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function ar(e) {
		var t = e[Tn];
		return t ||= e[Tn] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function or(e) {
		e[En] = !0;
	}
	function sr(e) {
		e[er] = void 0;
	}
	var cr = /* @__PURE__ */ new Set(), lr = {};
	function ur(e, t) {
		z(e, t), z(e + "Capture", t);
	}
	function z(e, t) {
		for (lr[e] = t, e = 0; e < t.length; e++) cr.add(t[e]);
	}
	var dr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), fr = {}, pr = {}, B = !1;
	function mr() {
		var e = B;
		return B = !1, e;
	}
	function hr(e, t, n) {
		if (lt.call(pr, t) || !lt.call(fr, t) && (dr.test(t) ? pr[t] = !0 : (fr[t] = !0, 0))) {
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
	function gr(e, t, n) {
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
	function _r(e, t, n, r) {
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
	function vr(e) {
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
	function yr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function br(e) {
		if (!e._valueTracker) {
			var t = yr(e) ? "checked" : "value";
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
	function xr(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = yr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var Sr = /[\n"\\]/g;
	function Cr(e) {
		return e.replace(Sr, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function wr(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + vr(t)) : e.value !== "" + vr(t) && (e.value = "" + vr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Er(e, vr(n)) : o === "number" && e.value == t ? Er(e, vr(e.value)) : Er(e, vr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + vr(s) : e.removeAttribute("name");
	}
	function Tr(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				br(e);
				return;
			}
			n = n == null ? "" : "" + vr(n), t = t == null ? n : "" + vr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), br(e);
	}
	function Er(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ei(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + vr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function ti(e, t, n) {
		t != null && ((t = "" + vr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + vr(n);
	}
	function ni(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ge(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = vr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), br(e);
	}
	function ri(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var ii = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function ai(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || ii.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function oi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", B = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (ai(e, a, r), B = !0);
		} else for (var o in t) t.hasOwnProperty(o) && ai(e, o, t[o]);
	}
	function si(e) {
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
	var ci = /* @__PURE__ */ new Map([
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
	]), li = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ui(e) {
		return li.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function di() {}
	var fi = null;
	function pi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var mi = null, hi = null;
	function gi(e) {
		var t = rr(e);
		if (t && (e = t.stateNode)) {
			var n = e[bn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (wr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Cr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[bn] || null;
								if (!a) throw Error(i(90));
								wr(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && xr(r);
					}
					break;
				case "textarea":
					ti(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ei(e, !!n.multiple, t, !1);
			}
		}
	}
	var _i = !1;
	function vi(e, t, n) {
		if (_i) return e(t, n);
		_i = !0;
		try {
			return e(t);
		} finally {
			if (_i = !1, (mi !== null || hi !== null) && (E2(), mi && (t = mi, e = hi, hi = mi = null, gi(t), e))) for (t = 0; t < e.length; t++) gi(e[t]);
		}
	}
	function yi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[bn] || null;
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
	var bi = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, xi = !1;
	if (bi) try {
		var Si = {};
		Object.defineProperty(Si, "passive", { get: function() {
			xi = !0;
		} }), window.addEventListener("test", Si, Si), window.removeEventListener("test", Si, Si);
	} catch {
		xi = !1;
	}
	var Ci = null, wi = null, Ti = null;
	function Ei() {
		if (Ti) return Ti;
		var e, t = wi, n = t.length, r, i = "value" in Ci ? Ci.value : Ci.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Ti = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ea(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ta() {
		return !0;
	}
	function na() {
		return !1;
	}
	function ra(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ta : na, this.isPropagationStopped = na, this;
		}
		return C(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ta);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ta);
			},
			persist: function() {},
			isPersistent: ta
		}), t;
	}
	var ia = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, aa = ra(ia), oa = C({}, ia, {
		view: 0,
		detail: 0
	}), sa = ra(oa), ca, la, ua, da = C({}, oa, {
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
		getModifierState: Sa,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ua && (ua && e.type === "mousemove" ? (ca = e.screenX - ua.screenX, la = e.screenY - ua.screenY) : la = ca = 0, ua = e), ca);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : la;
		}
	}), fa = ra(da), pa = ra(C({}, da, { dataTransfer: 0 })), ma = ra(C({}, oa, { relatedTarget: 0 })), ha = ra(C({}, ia, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ga = ra(C({}, ia, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), _a = ra(C({}, ia, { data: 0 })), va = {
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
	}, ya = {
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
	}, ba = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function xa(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ba[e]) ? !!t[e] : !1;
	}
	function Sa() {
		return xa;
	}
	var Ca = ra(C({}, oa, {
		key: function(e) {
			if (e.key) {
				var t = va[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ea(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? ya[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Sa,
		charCode: function(e) {
			return e.type === "keypress" ? ea(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ea(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), wa = ra(C({}, da, {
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
	})), Ta = ra(C({}, ia, { submitter: 0 })), Ea = ra(C({}, oa, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Sa
	})), eo = ra(C({}, ia, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), to = ra(C({}, da, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), no = ra(C({}, ia, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ro = [
		9,
		13,
		27,
		32
	], io = bi && "CompositionEvent" in window, ao = null;
	bi && "documentMode" in document && (ao = document.documentMode);
	var oo = bi && "TextEvent" in window && !ao, so = bi && (!io || ao && 8 < ao && 11 >= ao), co = " ", lo = !1;
	function uo(e, t) {
		switch (e) {
			case "keyup": return ro.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function fo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var po = !1, mo = {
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
	function ho(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!mo[e.type] : t === "textarea";
	}
	function go(e, t, n, r) {
		mi ? hi ? hi.push(r) : hi = [r] : mi = r, t = n6(t, "onChange"), 0 < t.length && (n = new aa("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var _o = null, vo = null;
	function yo(e) {
		S3(e, 0);
	}
	function bo(e) {
		if (xr(ir(e))) return e;
	}
	function xo(e, t) {
		if (e === "change") return t;
	}
	var Co = !1;
	if (bi) {
		var wo;
		if (bi) {
			var To = "oninput" in document;
			if (!To) {
				var Eo = document.createElement("div");
				Eo.setAttribute("oninput", "return;"), To = typeof Eo.oninput == "function";
			}
			wo = To;
		} else wo = !1;
		Co = wo && (!document.documentMode || 9 < document.documentMode);
	}
	function es() {
		_o && (_o.detachEvent("onpropertychange", ts), vo = _o = null);
	}
	function ts(e) {
		if (e.propertyName === "value" && bo(vo)) {
			var t = [];
			go(t, vo, e, pi(e)), vi(yo, t);
		}
	}
	function ns(e, t, n) {
		e === "focusin" ? (es(), _o = t, vo = n, _o.attachEvent("onpropertychange", ts)) : e === "focusout" && es();
	}
	function rs(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return bo(vo);
	}
	function is(e, t) {
		if (e === "click") return bo(t);
	}
	function as(e, t) {
		if (e === "input" || e === "change") return bo(t);
	}
	var os = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ss(e, t) {
		if (os(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!lt.call(t, i) || !os(e[i], t[i])) return !1;
		}
		return !0;
	}
	function cs(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ls(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function us(e, t) {
		var n = ls(e);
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
			n = ls(n);
		}
	}
	function ds(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ds(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function fs(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = cs(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = cs(e.document);
		}
		return t;
	}
	function ps(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var ms = bi && "documentMode" in document && 11 >= document.documentMode, hs = null, gs = null, _s = null, vs = !1;
	function ys(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		vs || hs == null || hs !== cs(r) || (r = hs, "selectionStart" in r && ps(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), _s && ss(_s, r) || (_s = r, r = n6(gs, "onSelect"), 0 < r.length && (t = new aa("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = hs)));
	}
	function bs(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var xs = {
		animationend: bs("Animation", "AnimationEnd"),
		animationiteration: bs("Animation", "AnimationIteration"),
		animationstart: bs("Animation", "AnimationStart"),
		transitionrun: bs("Transition", "TransitionRun"),
		transitionstart: bs("Transition", "TransitionStart"),
		transitioncancel: bs("Transition", "TransitionCancel"),
		transitionend: bs("Transition", "TransitionEnd")
	}, Ss = {}, Cs = {};
	bi && (Cs = document.createElement("div").style, "AnimationEvent" in window || (delete xs.animationend.animation, delete xs.animationiteration.animation, delete xs.animationstart.animation), "TransitionEvent" in window || delete xs.transitionend.transition);
	function ws(e) {
		if (Ss[e]) return Ss[e];
		if (!xs[e]) return e;
		var t = xs[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Cs) return Ss[e] = t[n];
		return e;
	}
	var Ts = ws("animationend"), Es = ws("animationiteration"), ec = ws("animationstart"), tc = ws("transitionrun"), nc = ws("transitionstart"), rc = ws("transitioncancel"), ic = ws("transitionend"), ac = /* @__PURE__ */ new Map(), oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	oc.push("scrollEnd");
	function sc(e, t) {
		ac.set(e, t), ur(t, [e]);
	}
	var cc = 0;
	function lc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = s2.identifierPrefix;
		var n = cc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function uc(e) {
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
	function dc(e, t) {
		return e = uc(e), (t = uc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var fc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof s == "object" && typeof s.emit == "function") {
			s.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, pc = [], mc = 0, hc = 0;
	function gc() {
		for (var e = mc, t = hc = mc = 0; t < e;) {
			var n = pc[t];
			pc[t++] = null;
			var r = pc[t];
			pc[t++] = null;
			var i = pc[t];
			pc[t++] = null;
			var a = pc[t];
			if (pc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && bc(n, i, a);
		}
	}
	function _c(e, t, n, r) {
		pc[mc++] = e, pc[mc++] = t, pc[mc++] = n, pc[mc++] = r, hc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function vc(e, t, n, r) {
		return _c(e, t, n, r), xc(e);
	}
	function yc(e, t) {
		return _c(e, null, null, t), xc(e);
	}
	function bc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Tt(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function xc(e) {
		if (50 < g2) throw g2 = 0, _2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Sc = {};
	function Cc(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function wc(e, t, n, r) {
		return new Cc(e, t, n, r);
	}
	function Tc(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function Ec(e, t) {
		var n = e.alternate;
		return n === null ? (n = wc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function el(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function tl(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") Tc(r) && (s = 1);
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
		}(e, n, P.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ce: return e = wc(31, n, t, a), e.elementType = ce, e.lanes = o, e;
			case te: return nl(n.children, a, o, t);
			case E:
				s = 8, a |= 24;
				break;
			case D: return e = wc(12, n, t, a | 2), e.elementType = D, e.lanes = o, e;
			case ie: return e = wc(13, n, t, a), e.elementType = ie, e.lanes = o, e;
			case ae: return e = wc(19, n, t, a), e.elementType = ae, e.lanes = o, e;
			case le:
			case de: return e = a | 32, e = wc(30, n, t, e), e.elementType = de, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case O:
						s = 10;
						break e;
					case ne:
						s = 9;
						break e;
					case re:
						s = 11;
						break e;
					case oe:
						s = 14;
						break e;
					case se:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = wc(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function nl(e, t, n, r) {
		return e = wc(7, e, r, t), e.lanes = n, e;
	}
	function rl(e, t, n) {
		return e = wc(6, e, null, t), e.lanes = n, e;
	}
	function il(e) {
		var t = wc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function al(e, t, n) {
		return t = wc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var ol = /* @__PURE__ */ new WeakMap();
	function sl(e, t) {
		if (typeof e == "object" && e) {
			var n = ol.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ct(t)
			}, ol.set(e, t), t) : n;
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
		var i = 32 - Tt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Tt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, hl = 1 << 32 - Tt(t) + i | n << i | r, gl = a + e;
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
	var Sl = null, V = null, H = !1, Cl = null, wl = !1, Tl = Error(i(519));
	function El(e) {
		throw au(sl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Tl;
	}
	function eu(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[yn] = e, t[bn] = r, n) {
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
				Q("invalid", t), Tr(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ni(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || c6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = di), t = !0) : t = !1, t || El(e, !0);
	}
	function tu(e) {
		for (Sl = e.return; Sl;) switch (Sl.tag) {
			case 5:
			case 31:
			case 13:
				wl = !1;
				return;
			case 27:
			case 3:
				wl = !0;
				return;
			default: Sl = Sl.return;
		}
	}
	function nu(e) {
		if (e !== Sl) return !1;
		if (!H) return tu(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || b6(e.type, e.memoizedProps)), n = !n), n && V && El(e), tu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = m8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = m8(e);
		} else t === 27 ? (t = V, tb(e.type) ? (e = p8, p8 = null, V = e) : V = t) : V = Sl ? f8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ru() {
		V = Sl = null, H = !1;
	}
	function iu() {
		var e = Cl;
		return e !== null && (Ey === null ? Ey = e : Ey.push.apply(Ey, e), Cl = null), e;
	}
	function au(e) {
		Cl === null ? Cl = [e] : Cl.push(e);
	}
	var ou = xe(null), su = null, cu = null;
	function lu(e, t, n) {
		N(ou, t._currentValue), t._currentValue = n;
	}
	function uu(e) {
		e._currentValue = ou.current, M(ou);
	}
	function du(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function fu(e, t, n, r) {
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
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), du(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), du(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), du(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function pu(e, t, n, r) {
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
					os(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === we.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [wx] : e.push(wx));
			}
			a = a.return;
		}
		return e !== null && fu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function mu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!os(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function hu(e) {
		su = e, cu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function gu(e) {
		return vu(su, e);
	}
	function _u(e, t) {
		return su === null && hu(e), vu(e, t);
	}
	function vu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, cu === null) {
			if (e === null) throw Error(i(308));
			cu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else cu = cu.next = t;
		return n;
	}
	var yu = typeof AbortController < "u" ? AbortController : function() {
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
	}, bu = t.unstable_scheduleCallback, xu = t.unstable_NormalPriority, Su = {
		$$typeof: O,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Cu() {
		return {
			controller: new yu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function wu(e) {
		e.refCount--, e.refCount === 0 && bu(xu, function() {
			e.controller.abort();
		});
	}
	function Tu(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Eu = null, ed = null, td = 0, nd = 0, rd = null;
	function id() {
		if (--td === 0 && (Eu = null, ed !== null)) {
			rd !== null && (rd.status = "fulfilled");
			var e = ed;
			ed = null, nd = 0, rd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function ad(e, t) {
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
	var od = A.S;
	A.S = function(e, t) {
		if (n2 = mt(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (ed === null) {
				var n = ed = [];
				td = 0, nd = g3(), rd = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return td++, t.then(id, id), t;
		}(e, t), Eu !== null) for (var n = r3; n !== null;) Tu(n, Eu), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = r3; r !== null;) Tu(r, n), r = r.next;
			if (nd !== 0) {
				(r = Eu) === null && (r = Eu = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		od !== null && od(e, t);
	};
	var sd = xe(null);
	function cd() {
		var e = sd.current;
		return e === null ? q.pooledCache : e;
	}
	function ld(e, t) {
		t === null ? N(sd, sd.current) : N(sd, t.pool);
	}
	function ud() {
		var e = cd();
		return e === null ? null : {
			parent: Su._currentValue,
			pool: e
		};
	}
	var dd = Error(i(460)), fd = Error(i(474)), pd = Error(i(542)), md = { then: function() {} };
	function hd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function gd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(di, di), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, bd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(di, di);
				else {
					if ((e = q) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, bd(e), e;
				}
				throw vd = t, dd;
		}
	}
	function _d(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (vd = e, dd) : e;
		}
	}
	var vd = null;
	function yd() {
		if (vd === null) throw Error(i(459));
		var e = vd;
		return vd = null, e;
	}
	function bd(e) {
		if (e === dd || e === pd) throw Error(i(483));
	}
	var xd = null, Sd = 0;
	function Cd(e) {
		var t = Sd;
		return Sd += 1, xd === null && (xd = []), gd(xd, e, t);
	}
	function wd(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Td(e, t) {
		throw t.$$typeof === w ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ed(e) {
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
			return e = Ec(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? rl(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === te ? (e = d(e, t, n.props.children, r, n.key), wd(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === se && _d(i) === t.type) ? a(t, n.props) : tl(n.type, n.key, n.props, null, e.mode, r), wd(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? al(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? nl(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = rl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case T: return n = tl(t.type, t.key, t.props, null, e.mode, n), wd(n, t), n.return = e, n;
					case ee: return t = al(t, e.mode, n), t.return = e, t;
					case se: return t = _d(t), f(e, t, n);
				}
				if (ge(t) || me(t)) return t = nl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Cd(t), n);
				if (t.$$typeof === O) return f(e, _u(e, t), n);
				Td(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case T: return n.key === i ? l(e, t, n, r) : null;
					case ee: return n.key === i ? u(e, t, n, r) : null;
					case se: return n = _d(n), p(e, t, n, r);
				}
				if (ge(n) || me(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Cd(n), r);
				if (n.$$typeof === O) return p(e, t, _u(e, n), r);
				Td(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case T: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ee: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case se: return r = _d(r), m(e, t, n, r, i);
				}
				if (ge(r) || me(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Cd(r), i);
				if (r.$$typeof === O) return m(e, t, n, _u(t, r), i);
				Td(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === te && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case T:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === te) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), wd(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === se && _d(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), wd(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === te ? nl(u.props.children, c.mode, d, u.key) : tl(u.type, u.key, u.props, null, c.mode, d), wd(d, u), d.return = c, c = d;
						}
						return s(c);
					case ee:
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
							d = al(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case se: return u = _d(u), h(c, l, u, d);
				}
				if (ge(u)) return function(i, a, s, c) {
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
				if (me(u)) {
					if (typeof (g = me(u)) != "function") throw Error(i(150));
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
				if (typeof u.then == "function") return h(c, l, Cd(u), d);
				if (u.$$typeof === O) return h(c, l, _u(c, u), d);
				Td(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = rl(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				Sd = 0;
				var i = h(e, t, n, r);
				return xd = null, i;
			} catch (t) {
				if (t === dd || t === pd) throw t;
				var a = wc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var ef = Ed(!0), tf = Ed(!1), nf = !1;
	function rf(e) {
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
	function af(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function of(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function sf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = xc(e), bc(e, null, n), t;
		}
		return _c(e, r, t, n), xc(e);
	}
	function cf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, fn(e, n);
		}
	}
	function lf(e, t) {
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
	var uf = !1;
	function df() {
		if (uf) {
			var e = rd;
			if (e !== null) throw e;
		}
	}
	function ff(e, t, n, r) {
		uf = !1;
		var i = e.updateQueue;
		nf = !1;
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
					f !== 0 && f === nd && (uf = !0), u !== null && (u = u.next = {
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
							case 2: nf = !0;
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
	function pf(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function mf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) pf(n[e], t);
	}
	var hf = xe(null), gf = xe(0);
	function _f(e, t) {
		e = vy, N(gf, e), N(hf, t), vy = e | t.baseLanes;
	}
	function vf() {
		N(gf, vy), N(hf, hf.current);
	}
	function yf() {
		vy = gf.current, M(hf), M(gf);
	}
	var bf = xe(null), xf = null;
	function Sf(e) {
		var t = e.alternate;
		N(ep, ep.current & 1), N(bf, e), xf === null && (t === null || hf.current !== null || t.memoizedState !== null) && (xf = e);
	}
	function Cf(e) {
		N(ep, ep.current), N(bf, e), xf === null && (xf = e);
	}
	function wf(e) {
		e.tag === 22 ? (N(ep, ep.current), N(bf, e), xf === null && (xf = e)) : Tf();
	}
	function Tf() {
		N(ep, ep.current), N(bf, bf.current);
	}
	function Ef(e) {
		M(bf), xf === e && (xf = null), M(ep);
	}
	var ep = xe(0);
	function tp(e, t) {
		N(bf, bf.current), N(ep, t);
	}
	function np(e) {
		M(ep), M(bf), xf === e && (xf = null);
	}
	function rp(e) {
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
	var ip = 0, U = null, W = null, ap = null, op = !1, sp = !1, cp = !1, lp = 0, up = 0, dp = null, fp = 0;
	function pp() {
		throw Error(i(321));
	}
	function mp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!os(e[n], t[n])) return !1;
		return !0;
	}
	function hp(e, t, n, r, i, a) {
		return ip = a, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, A.H = e === null || e.memoizedState === null ? ig : ag, cp = !1, a = n(r, i), cp = !1, sp && (a = _p(t, n, r, i)), gp(e), a;
	}
	function gp(e) {
		A.H = rg;
		var t = W !== null && W.next !== null;
		if (ip = 0, ap = W = U = null, op = !1, up = 0, dp = null, t) throw Error(i(300));
		e === null || Sg || (e = e.dependencies) !== null && mu(e) && (Sg = !0);
	}
	function _p(e, t, n, r) {
		U = e;
		var a = 0;
		do {
			if (sp && (dp = null), up = 0, sp = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ap = W = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			A.H = og, o = t(n, r);
		} while (sp);
		return o;
	}
	function vp() {
		var e = A.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Tp(t) : t, e = e.useState()[0], (W === null ? null : W.memoizedState) !== e && (U.flags |= 1024), t;
	}
	function yp() {
		var e = lp !== 0;
		return lp = 0, e;
	}
	function bp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function xp(e) {
		if (op) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			op = !1;
		}
		ip = 0, ap = W = U = null, sp = !1, up = lp = 0, dp = null;
	}
	function Sp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ap === null ? U.memoizedState = ap = e : ap = ap.next = e, ap;
	}
	function Cp() {
		if (W === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = W.next;
		var t = ap === null ? U.memoizedState : ap.next;
		if (t !== null) ap = t, W = e;
		else {
			if (e === null) throw U.alternate === null ? Error(i(467)) : Error(i(310));
			W = e, e = {
				memoizedState: W.memoizedState,
				baseState: W.baseState,
				baseQueue: W.baseQueue,
				queue: W.queue,
				next: null
			}, ap === null ? U.memoizedState = ap = e : ap = ap.next = e;
		}
		return ap;
	}
	function wp() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Tp(e) {
		var t = up;
		return up += 1, dp === null && (dp = []), e = gd(dp, e, t), t = U, (ap === null ? t.memoizedState : ap.next) === null && (t = t.alternate, A.H = t === null || t.memoizedState === null ? ig : ag), e;
	}
	function Ep(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Tp(e);
			if (e.$$typeof === fe) return;
			if (e.$$typeof === O) return gu(e);
		}
		throw Error(i(438, String(e)));
	}
	function em(e) {
		var t = null, n = U.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = U.alternate;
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
		}, n === null && (n = wp(), U.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ue;
		return t.index++, n;
	}
	function tm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function nm(e) {
		return rm(Cp(), W, e);
	}
	function rm(e, t, n) {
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
				if (f === u.lane ? (ip & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === nd && (d = !0);
					else if ((ip & p) === p) {
						u = u.next, p === nd && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, U.lanes |= p, by |= p;
					f = u.action, cp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, U.lanes |= f, by |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !os(o, e.memoizedState) && (Sg = !0, d && (n = rd) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function im(e) {
		var t = Cp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			os(o, t.memoizedState) || (Sg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function am(e, t, n) {
		var r = U, a = Cp(), o = H;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !os((W || a).memoizedState, n);
		if (s && (a.memoizedState = n, Sg = !0), a = a.queue, rh(cm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || ap !== null && !!(ap.memoizedState.tag & 1), Tm(e ? 9 : 8, { destroy: void 0 }, sm.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(i(349));
			o || ip & 127 || om(r, t, n);
		}
		return n;
	}
	function om(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = U.updateQueue) === null ? (t = wp(), U.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function sm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, lm(t) && um(e);
	}
	function cm(e, t, n) {
		return n(function() {
			lm(t) && um(e);
		});
	}
	function lm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !os(e, n);
		} catch {
			return !0;
		}
	}
	function um(e) {
		var t = yc(e, 2);
		t !== null && x2(t, e, 2);
	}
	function dm(e) {
		var t = Sp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), cp) {
				wt(!0);
				try {
					n();
				} finally {
					wt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: tm,
			lastRenderedState: e
		}, t;
	}
	function fm(e, t, n, r) {
		return e.baseState = n, rm(e, W, typeof r == "function" ? r : tm);
	}
	function pm(e, t, n, r, a) {
		if (eg(e)) throw Error(i(485));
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
			A.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, mm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function mm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = A.T, o = {};
			o.types = a === null ? null : a.types, A.T = o;
			try {
				var s = n(i, r), c = A.S;
				c !== null && c(o, s), hm(e, t, s);
			} catch (n) {
				_m(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), A.T = a;
			}
		} else try {
			a = n(i, r), hm(e, t, a);
		} catch (n) {
			_m(e, t, n);
		}
	}
	function hm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			gm(e, t, n);
		}, function(n) {
			return _m(e, t, n);
		}) : gm(e, t, n);
	}
	function gm(e, t, n) {
		t.status = "fulfilled", t.value = n, vm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, mm(e, n)));
	}
	function _m(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, vm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function vm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ym(e, t) {
		return t;
	}
	function bm(e, t) {
		if (H) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = U;
					if (H) {
						if (V) {
							t: {
								for (var i = V, a = wl; i.nodeType !== 8;) if (!a || (i = f8(i.nextSibling)) === null) {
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
						El(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Sp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ym,
			lastRenderedState: t
		}, n.queue = r, n = wh.bind(null, U, r), r.dispatch = n, r = dm(!1), a = Eh.bind(null, U, !1, r.queue), r = Sp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = pm.bind(null, U, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function xm(e) {
		return Sm(Cp(), W, e);
	}
	function Sm(e, t, n) {
		if (t = rm(e, t, ym)[0], e = nm(tm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Tp(t);
		} catch (e) {
			throw e === dd ? pd : e;
		}
		else r = t;
		t = Cp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (U.flags |= 2048, Tm(9, { destroy: void 0 }, Cm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Cm(e, t) {
		e.action = t;
	}
	function wm(e) {
		var t = Cp(), n = W;
		if (n !== null) return Sm(t, n, e);
		Cp(), t = t.memoizedState, n = Cp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Tm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = U.updateQueue) === null && (t = wp(), U.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Em() {
		return Cp().memoizedState;
	}
	function eh(e, t, n, r) {
		var i = Sp();
		U.flags |= e, i.memoizedState = Tm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function th(e, t, n, r) {
		var i = Cp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		W !== null && r !== null && mp(r, W.memoizedState.deps) ? i.memoizedState = Tm(t, a, n, r) : (U.flags |= e, i.memoizedState = Tm(1 | t, a, n, r));
	}
	function nh(e, t) {
		eh(8390656, 8, e, t);
	}
	function rh(e, t) {
		th(2048, 8, e, t);
	}
	function ih(e) {
		var t = Cp().memoizedState;
		return function(e) {
			U.flags |= 4;
			var t = U.updateQueue;
			if (t === null) t = wp(), U.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ah(e, t) {
		return th(4, 2, e, t);
	}
	function oh(e, t) {
		return th(4, 4, e, t);
	}
	function sh(e, t) {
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
	function ch(e, t, n) {
		n = n == null ? null : n.concat([e]), th(4, 4, sh.bind(null, t, e), n);
	}
	function lh() {}
	function uh(e, t) {
		var n = Cp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && mp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function dh(e, t) {
		var n = Cp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && mp(t, r[1])) return r[0];
		if (r = e(), cp) {
			wt(!0);
			try {
				e();
			} finally {
				wt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function fh(e, t, n) {
		return n === void 0 || ip & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = y2(), U.lanes |= e, by |= e, n);
	}
	function ph(e, t, n, r) {
		return os(n, t) ? n : hf.current === null ? !(ip & 106) || ip & 0x40000000 && !(Y & 261930) ? (Sg = !0, e.memoizedState = n) : (e = y2(), U.lanes |= e, by |= e, t) : (e = fh(e, n, r), os(e, t) || (Sg = !0), e);
	}
	function mh(e, t, n, r, i) {
		var a = j.p;
		j.p = a !== 0 && 8 > a ? a : 8;
		var o = A.T, s = {};
		s.types = o === null ? null : o.types, A.T = s, Eh(e, !1, t, n);
		try {
			var c = i(), l = A.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Th(e, t, ad(c, r), v2(e)) : Th(e, t, r, v2(e));
		} catch (n) {
			Th(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, v2());
		} finally {
			j.p = a, o !== null && s.types !== null && (o.types = s.types), A.T = o;
		}
	}
	function hh() {}
	function gh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		mh(e, _h(e).queue, t, _e, n === null ? hh : function() {
			return vh(e), n(r);
		});
	}
	function _h(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: _e,
			baseState: _e,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: tm,
				lastRenderedState: _e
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
				lastRenderedReducer: tm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function vh(e) {
		var t = _h(e);
		t.next === null && (t = e.alternate.memoizedState), Th(e, t.next.queue, {}, v2());
	}
	function yh() {
		return gu(wx);
	}
	function bh() {
		return Cp().memoizedState;
	}
	function xh() {
		return Cp().memoizedState;
	}
	function Sh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = v2();
					e = of(n);
					var r = sf(t, e, n);
					r !== null && (x2(r, t, n), cf(r, t, n)), t = { cache: Cu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ch(e, t, n) {
		var r = v2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, eg(e) ? tg(t, n) : (n = vc(e, t, n, r)) !== null && (x2(n, e, r), ng(n, t, r));
	}
	function wh(e, t, n) {
		Th(e, t, n, v2());
	}
	function Th(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (eg(e)) tg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, os(s, o)) return _c(e, t, i, 0), q === null && gc(), !1;
			} catch {}
			if ((n = vc(e, t, i, r)) !== null) return x2(n, e, r), ng(n, t, r), !0;
		}
		return !1;
	}
	function Eh(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: g3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, eg(e)) {
			if (t) throw Error(i(479));
		} else (t = vc(e, n, r, 2)) !== null && x2(t, e, 2);
	}
	function eg(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function tg(e, t) {
		sp = op = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ng(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, fn(e, n);
		}
	}
	var rg = {
		readContext: gu,
		use: Ep,
		useCallback: pp,
		useContext: pp,
		useEffect: pp,
		useImperativeHandle: pp,
		useLayoutEffect: pp,
		useInsertionEffect: pp,
		useMemo: pp,
		useReducer: pp,
		useRef: pp,
		useState: pp,
		useDebugValue: pp,
		useDeferredValue: pp,
		useTransition: pp,
		useSyncExternalStore: pp,
		useId: pp,
		useHostTransitionStatus: pp,
		useFormState: pp,
		useActionState: pp,
		useOptimistic: pp,
		useMemoCache: pp,
		useCacheRefresh: pp,
		useEffectEvent: pp
	}, ig = {
		readContext: gu,
		use: Ep,
		useCallback: function(e, t) {
			return Sp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: gu,
		useEffect: nh,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), eh(4194308, 4, sh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return eh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			eh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Sp();
			t = t === void 0 ? null : t;
			var r = e();
			if (cp) {
				wt(!0);
				try {
					e();
				} finally {
					wt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Sp();
			if (n !== void 0) {
				var i = n(t);
				if (cp) {
					wt(!0);
					try {
						n(t);
					} finally {
						wt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ch.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Sp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = dm(e);
			var t = e.queue, n = wh.bind(null, U, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: lh,
		useDeferredValue: function(e, t) {
			return fh(Sp(), e, t);
		},
		useTransition: function() {
			var e = dm(!1);
			return e = mh.bind(null, U, e.queue, !0, !1), Sp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = U, a = Sp();
			if (H) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(i(349));
				Y & 127 || om(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, nh(cm.bind(null, r, o, e), [e]), r.flags |= 2048, Tm(9, { destroy: void 0 }, sm.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Sp(), t = q.identifierPrefix;
			if (H) {
				var n = gl, r = hl;
				n = (r & ~(1 << 32 - Tt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = lp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = fp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: yh,
		useFormState: bm,
		useActionState: bm,
		useOptimistic: function(e) {
			var t = Sp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Eh.bind(null, U, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: em,
		useCacheRefresh: function() {
			return Sp().memoizedState = Sh.bind(null, U);
		},
		useEffectEvent: function(e) {
			var t = Sp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, ag = {
		readContext: gu,
		use: Ep,
		useCallback: uh,
		useContext: gu,
		useEffect: rh,
		useImperativeHandle: ch,
		useInsertionEffect: ah,
		useLayoutEffect: oh,
		useMemo: dh,
		useReducer: nm,
		useRef: Em,
		useState: function() {
			return nm(tm);
		},
		useDebugValue: lh,
		useDeferredValue: function(e, t) {
			return ph(Cp(), W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = nm(tm)[0], t = Cp().memoizedState;
			return [typeof e == "boolean" ? e : Tp(e), t];
		},
		useSyncExternalStore: am,
		useId: bh,
		useHostTransitionStatus: yh,
		useFormState: xm,
		useActionState: xm,
		useOptimistic: function(e, t) {
			return fm(Cp(), W, e, t);
		},
		useMemoCache: em,
		useCacheRefresh: xh,
		useEffectEvent: ih
	}, og = {
		readContext: gu,
		use: Ep,
		useCallback: uh,
		useContext: gu,
		useEffect: rh,
		useImperativeHandle: ch,
		useInsertionEffect: ah,
		useLayoutEffect: oh,
		useMemo: dh,
		useReducer: im,
		useRef: Em,
		useState: function() {
			return im(tm);
		},
		useDebugValue: lh,
		useDeferredValue: function(e, t) {
			var n = Cp();
			return W === null ? fh(n, e, t) : ph(n, W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = im(tm)[0], t = Cp().memoizedState;
			return [typeof e == "boolean" ? e : Tp(e), t];
		},
		useSyncExternalStore: am,
		useId: bh,
		useHostTransitionStatus: yh,
		useFormState: wm,
		useActionState: wm,
		useOptimistic: function(e, t) {
			var n = Cp();
			return W === null ? (n.baseState = e, [e, n.queue.dispatch]) : fm(n, W, e, t);
		},
		useMemoCache: em,
		useCacheRefresh: xh,
		useEffectEvent: ih
	};
	function sg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : C({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var cg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = v2(), i = of(r);
			i.payload = t, n != null && (i.callback = n), (t = sf(e, i, r)) !== null && (x2(t, e, r), cf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = v2(), i = of(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = sf(e, i, r)) !== null && (x2(t, e, r), cf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = v2(), r = of(n);
			r.tag = 2, t != null && (r.callback = t), (t = sf(e, r, n)) !== null && (x2(t, e, n), cf(t, e, n));
		}
	};
	function lg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ss(n, r) || !ss(i, a) : !0;
	}
	function ug(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && cg.enqueueReplaceState(t, t.state, null);
	}
	function dg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = C({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function fg(e) {
		fc(e);
	}
	function pg(e) {
		console.error(e);
	}
	function mg(e) {
		fc(e);
	}
	function hg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function gg(e, t, n) {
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
	function _g(e, t, n) {
		return n = of(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			hg(e, t);
		}, n;
	}
	function vg(e) {
		return e = of(e), e.tag = 3, e;
	}
	function yg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				gg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			gg(t, n, r), typeof i != "function" && (a2 === null ? a2 = /* @__PURE__ */ new Set([this]) : a2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function bg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && pu(t, n, a, !0), (n = bf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return xf === null ? o4() : n.alternate === null && yy === 0 && (yy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === md ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), T4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === md ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), T4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return T4(e, r, a), o4(), !1;
		}
		if (H) return (t = bf.current) === null ? (r !== Tl && (t = Error(i(423), { cause: r }), au(sl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = sl(r, n), a = _g(e.stateNode, r, a), lf(e, a), yy !== 4 && (yy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Tl && (e = Error(i(422), { cause: r }), au(sl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = sl(o, n), Ty === null ? Ty = [o] : Ty.push(o), yy !== 4 && (yy = 2), t === null) return !0;
		r = sl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = _g(n.stateNode, r, e), lf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (a2 === null || !a2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = vg(a), yg(a, e, n, r), lf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var xg = Error(i(461)), Sg = !1;
	function Cg(e, t, n, r) {
		t.child = e === null ? tf(t, null, n, r) : ef(t, e.child, n, r);
	}
	function wg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return hu(t), r = hp(e, t, n, o, a, i), s = yp(), e !== null && !Sg ? (bp(e, t, i), w_(e, t, i)) : (H && s && yl(t), t.flags |= 1, Cg(e, t, r, i), t.child);
	}
	function Tg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Tc(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Eg(e, t, a, r, i)) : (e = tl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !T_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ss : n, n(o, r) && e.ref === t.ref) return w_(e, t, i);
		}
		return t.flags |= 1, e = Ec(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Eg(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ss(a, r) && e.ref === t.ref) {
				if (Sg = !1, t.pendingProps = r = a, T_(e, i)) e.flags & 131072 && (Sg = !0);
				else return t.lanes = e.lanes, w_(e, t, i);
			}
		}
		return s_(e, t, n, r, i);
	}
	function e_(e, t, n, r) {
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
				return n_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ld(t, a === null ? null : a.cachePool), a === null ? vf() : _f(t, a), wf(t);
			else return r = t.lanes = 536870912, n_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ld(t, null), vf(), Tf()) : (ld(t, a.cachePool), _f(t, a), Tf(), t.memoizedState = null);
		return Cg(e, t, i, n), t.child;
	}
	function t_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function n_(e, t, n, r, i) {
		var a = cd();
		return a = a === null ? null : {
			parent: Su._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ld(t, null), vf(), wf(t), e !== null && pu(e, t, r, !0), t.childLanes = i, null;
	}
	function r_(e, t) {
		return t = g_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function i_(e, t, n) {
		return ef(t, e.child, null, n), e = r_(t, t.pendingProps), e.flags |= 2, Ef(t), t.memoizedState = null, e;
	}
	function a_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = r_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, t_(null, e);
				if (Cf(t), (e = V) ? (e = c8(e, wl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ml === null ? null : {
						id: hl,
						overflow: gl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = il(e), n.return = t, t.child = n, Sl = t, V = null)) : e = null, e === null) throw El(t);
				return t.lanes = 536870912, null;
			}
			return r_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Cf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = i_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Sg || pu(e, t, n, !1), a = (n & e.childLanes) !== 0, Sg || a) {
				if (hf.current === null) {
					if ((r = q) !== null && (s = pn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, yc(e, s), x2(r, e, s), xg;
					o4();
				}
				t = i_(e, t, n);
			} else e = o.treeContext, V = f8(s.nextSibling), Sl = t, H = !0, Cl = null, wl = !1, e !== null && xl(t, e), t = r_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Ec(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function o_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function s_(e, t, n, r, i) {
		return hu(t), n = hp(e, t, n, r, void 0, i), r = yp(), e !== null && !Sg ? (bp(e, t, i), w_(e, t, i)) : (H && r && yl(t), t.flags |= 1, Cg(e, t, n, i), t.child);
	}
	function c_(e, t, n, r, i, a) {
		return hu(t), t.updateQueue = null, n = _p(t, r, n, i), gp(e), r = yp(), e !== null && !Sg ? (bp(e, t, a), w_(e, t, a)) : (H && r && yl(t), t.flags |= 1, Cg(e, t, n, a), t.child);
	}
	function l_(e, t, n, r, i) {
		if (hu(t), t.stateNode === null) {
			var a = Sc, o = n.contextType;
			typeof o == "object" && o && (a = gu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = cg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, rf(t), o = n.contextType, a.context = typeof o == "object" && o ? gu(o) : Sc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (sg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && cg.enqueueReplaceState(a, a.state, null), ff(t, r, a, i), df(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = dg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Sc, typeof u == "object" && u && (o = gu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && ug(t, a, r, o), nf = !1;
			var f = t.memoizedState;
			a.state = f, ff(t, r, a, i), df(), l = t.memoizedState, s || f !== l || nf ? (typeof d == "function" && (sg(t, n, d, r), l = t.memoizedState), (c = nf || lg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, af(e, t), o = t.memoizedProps, u = dg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Sc, typeof l == "object" && l && (c = gu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && ug(t, a, r, c), nf = !1, f = t.memoizedState, a.state = f, ff(t, r, a, i), df();
			var p = t.memoizedState;
			o !== d || f !== p || nf || e !== null && e.dependencies !== null && mu(e.dependencies) ? (typeof s == "function" && (sg(t, n, s, r), p = t.memoizedState), (u = nf || lg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && mu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, o_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = ef(t, e.child, null, i), t.child = ef(t, null, n, i)) : Cg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = w_(e, t, i), e;
	}
	function u_(e, t, n, r) {
		return ru(), t.flags |= 256, Cg(e, t, n, r), t.child;
	}
	var d_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function f_(e) {
		return {
			baseLanes: e,
			cachePool: ud()
		};
	}
	function p_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Cy), e;
	}
	function m_(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(ep.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (a ? Sf(t) : Tf(), (e = V) ? (e = c8(e, wl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ml === null ? null : {
						id: hl,
						overflow: gl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = il(e), n.return = t, t.child = n, Sl = t, V = null)) : e = null, e === null) throw El(t);
				return t.lanes = u8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (Tf(), a = t.mode, o = g_({
				mode: "hidden",
				children: o
			}, a), r = nl(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = f_(n), r.childLanes = p_(e, s, n), t.memoizedState = d_, t_(null, r)) : (Sf(t), h_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (Sf(t), t.flags &= -257, __(e, t, c)) : t.memoizedState === null ? (Tf(), o = a.fallback, s = t.mode, a = g_({
					mode: "visible",
					children: a.children
				}, s), o = nl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, ef(t, e.child, null, c), a = t.child, a.memoizedState = f_(c), a.childLanes = p_(e, r, c), t.memoizedState = d_, t_(null, a)) : (Tf(), t.child = e.child, t.flags |= 128, null);
				if (Sf(t), u8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, au({
						value: a,
						source: null,
						stack: null
					})), __(e, t, c);
				}
				if (Sg || pu(e, t, c, !1), r = (c & e.childLanes) !== 0, Sg || r) {
					if (hf.current !== null) return __(e, t, c);
					if ((r = q) !== null && (a = pn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, yc(e, a), x2(r, e, a), xg;
					return l8(o) || o4(), __(e, t, c);
				}
				return l8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, V = f8(o.nextSibling), Sl = t, H = !0, Cl = null, wl = !1, e !== null && xl(t, e), t = h_(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (Tf(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = Ec(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = nl(a, o, n, null), a.flags |= 2) : a = Ec(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, t_(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = f_(n) : ((o = a.cachePool) === null ? o = ud() : (c = Su._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = p_(e, s, n), t.memoizedState = d_, t_(e.child, r)) : (Sf(t), n = e.child, e = n.sibling, n = Ec(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function h_(e, t) {
		return t = g_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function g_(e, t) {
		return e = wc(22, e, null, t), e.lanes = 0, e;
	}
	function __(e, t, n) {
		return ef(t, e.child, null, n), e = h_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function v_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), du(e.return, t, n);
	}
	function y_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && rp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function b_(e, t, n, r, i, a) {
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
	function x_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function S_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ep.current;
		if (t.flags & 128) return tp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, tp(t, o), i === "backwards" && e !== null ? (x_(e), Cg(e, t, r, n), x_(e)) : Cg(e, t, r, n), r = H ? dl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && v_(e, n, t);
			else if (e.tag === 19) v_(e, n, t);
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
				(n = y_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, x_(t)), b_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && rp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				b_(t, !0, n, null, a, r);
				break;
			case "together":
				b_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = y_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), b_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function C_(e, t, n) {
		var r = t.pendingProps;
		return lu(t, t.type, r.value), Cg(e, t, r.children, n), t.child;
	}
	function w_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), by |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (pu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Ec(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ec(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function T_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && mu(e));
	}
	function E_(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Sg = !0;
			else {
				if (!T_(e, n) && !(t.flags & 128)) return Sg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							Te(t, t.stateNode.containerInfo), lu(t, Su, e.memoizedState.cache), ru();
							break;
						case 27:
						case 5:
							et(t);
							break;
						case 4:
							Te(t, t.stateNode.containerInfo);
							break;
						case 10:
							lu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, Cf(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return Sf(t), t.flags |= 128, null;
								r = pu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? m_(e, t, n) : (Sf(t), (e = w_(e, t, n)) === null ? null : e.sibling);
							}
							Sf(t);
							break;
						case 19:
							if (t.flags & 128) return S_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (pu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return S_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), tp(t, ep.current), r) break;
							return null;
						case 22: return t.lanes = 0, e_(e, t, n, t.pendingProps);
						case 24: lu(t, Su, e.memoizedState.cache);
					}
					return w_(e, t, n);
				}(e, t, n);
				Sg = !!(e.flags & 131072);
			}
		} else Sg = !1, H && t.flags & 1048576 && vl(t, dl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = _d(t.elementType), t.type = e, typeof e == "function") Tc(e) ? (r = dg(e, r), t.tag = 1, t = l_(null, t, e, r, n)) : (t.tag = 0, t = s_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === re) {
								t.tag = 11, t = wg(null, t, e, r, n);
								break e;
							}
							if (a === oe) {
								t.tag = 14, t = Tg(null, t, e, r, n);
								break e;
							}
							if (a === O) {
								t.tag = 10, t.type = e, t = C_(null, t, n);
								break e;
							}
						}
						throw t = k(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return s_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = dg(r, t.pendingProps), l_(e, t, r, a, n);
			case 3:
				e: {
					if (Te(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, af(e, t), ff(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, lu(t, Su, r), r !== o.cache && fu(t, [Su], n, !0), df(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = u_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = sl(Error(i(424)), t), au(a), t = u_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, V = f8(e.firstChild), Sl = t, H = !0, Cl = null, wl = !0, n = tf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ru(), r === a) {
							t = w_(e, t, n);
							break e;
						}
						Cg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return o_(e, t), e === null ? (n = T8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = y6(t.type, t.pendingProps, Ce.current, t)) : t.memoizedState = T8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return et(t), e === null && H && (r = t.stateNode = g8(t.type, t.pendingProps, Ce.current), Sl = t, wl = !0, a = V, tb(t.type) ? (p8 = a, V = f8(r.firstChild)) : V = a), Cg(e, t, t.pendingProps.children, n), o_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((a = r = V) && ((r = o8(r, t.type, t.pendingProps, wl)) === null ? a = !1 : (t.stateNode = r, Sl = t, V = f8(r.firstChild), wl = !1, a = !0)), a || El(t)), et(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, b6(a, o) ? r = null : s !== null && b6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = hp(e, t, vp, null, null, n), wx._currentValue = a), o_(e, t), Cg(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = V) && ((n = s8(n, t.pendingProps, wl)) === null ? e = !1 : (t.stateNode = n, Sl = t, V = null, e = !0)), e || El(t)), null;
			case 13: return m_(e, t, n);
			case 4: return Te(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ef(t, null, r, n) : Cg(e, t, r, n), t.child;
			case 11: return wg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, o_(e, t), Cg(e, t, r, n), t.child;
			case 8:
			case 12: return Cg(e, t, t.pendingProps.children, n), t.child;
			case 10: return C_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, hu(t), a = gu(a), r = r(a), t.flags |= 1, Cg(e, t, r, n), t.child;
			case 14: return Tg(e, t, t.type, t.pendingProps, n);
			case 15: return Eg(e, t, t.type, t.pendingProps, n);
			case 19: return S_(e, t, n);
			case 31: return a_(e, t, n);
			case 22: return e_(e, t, n, t.pendingProps);
			case 24: return hu(t), r = gu(Su), e === null ? ((a = cd()) === null && (a = q, o = Cu(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, rf(t), lu(t, Su, a)) : ((e.lanes & n) !== 0 && (af(e, t), ff(t, null, null, n), df()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, lu(t, Su, r), r !== a.cache && fu(t, [Su], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), lu(t, Su, r))), Cg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && yl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : o_(e, t), Cg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function e1(e) {
		e.flags |= 4;
	}
	function t1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? fx(t, r) : fx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (r4()) e.flags |= 8192;
				else throw vd = md, fd;
			}
		} else e.flags &= -16777217;
	}
	function n1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !px(t)) {
			if (r4()) e.flags |= 8192;
			else throw vd = md, fd;
		}
	}
	function r1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : cn(), e.lanes |= t, wy |= t);
	}
	function i1(e, t) {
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
	function a1(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function o1(e, t, n) {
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
			case 1: return a1(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), uu(Su), Ee(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (nu(t) ? e1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, iu())), a1(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (e1(t), o === null ? (a1(t), t1(t, a, null, r, n)) : (a1(t), n1(t, o))) : o ? o === e.memoizedState ? (a1(t), t.flags &= -16777217) : (e1(t), a1(t), n1(t, o)) : ((e = e.memoizedProps) !== r && e1(t), a1(t), t1(t, a, e, r, n)), null;
			case 27:
				if (tt(t), n = Ce.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && e1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return a1(t), t.subtreeFlags &= -33554433, null;
					}
					e = P.current, nu(t) ? eu(t, e) : (e = g8(a, r, n), t.stateNode = e, e1(t));
				}
				return a1(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (tt(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && e1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return a1(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = P.current, nu(t)) eu(t, o);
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
						o[yn] = t, o[bn] = r;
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
						r && e1(t);
					}
				}
				return a1(t), t.subtreeFlags &= -33554433, t1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && e1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Ce.current, nu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = Sl) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[yn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || c6(e.nodeValue, n))) || El(t, !0);
					} else e = g6(e).createTextNode(r), e[yn] = t, t.stateNode = e;
				}
				return a1(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = nu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[yn] = t;
						} else ru(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						a1(t), e = !1;
					} else n = iu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Ef(t), t) : (Ef(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return a1(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = nu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[yn] = t;
						} else ru(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						a1(t), a = !1;
					} else a = iu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Ef(t), t) : (Ef(t), null);
				}
				return Ef(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), r1(t, t.updateQueue), a1(t), null);
			case 4: return Ee(), e === null && T3(t.stateNode.containerInfo), t.flags |= 67108864, a1(t), null;
			case 10: return uu(t.type), a1(t), null;
			case 19:
				if (np(t), (r = t.memoizedState) === null) return a1(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) i1(r, !1);
					else {
						if (yy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = rp(e)) !== null) {
								for (t.flags |= 128, i1(r, !1), e = o.updateQueue, t.updateQueue = e, r1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) el(n, e), n = n.sibling;
								return tp(t, ep.current & 1 | 2), H && _l(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && mt() > r2 && (t.flags |= 128, a = !0, i1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = rp(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, r1(t, e), i1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !H) return a1(t), null;
						} else 2 * mt() - r.renderingStartTime > r2 && n !== 536870912 && (t.flags |= 128, a = !0, i1(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = mt(), e.sibling = null, o = ep.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? tp(t, o) : (n = o, N(bf, t), N(ep, n), xf === null && (xf = t)), H && _l(t, r.treeForkCount), e;
				}
				return a1(t), null;
			case 22:
			case 23: return Ef(t), yf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (a1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : a1(t), (n = t.updateQueue) !== null && r1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && M(sd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), uu(Su), a1(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, a1(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function s1(e, t) {
		switch (bl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return uu(Su), Ee(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return tt(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Ef(t), t.alternate === null) throw Error(i(340));
					ru();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Ef(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ru();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return np(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Ee(), null;
			case 10: return uu(t.type), null;
			case 22:
			case 23: return Ef(t), yf(), e !== null && M(sd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return uu(Su), null;
			default: return null;
		}
	}
	function c1(e, t) {
		switch (bl(t), t.tag) {
			case 3:
				uu(Su), Ee();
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
				t.memoizedState !== null && Ef(t);
				break;
			case 13:
				Ef(t);
				break;
			case 19:
				np(t);
				break;
			case 10:
				uu(t.type);
				break;
			case 22:
			case 23:
				Ef(t), yf(), e !== null && M(sd);
				break;
			case 24: uu(Su);
		}
	}
	function l1(e, t) {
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
	function u1(e, t, n) {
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
	function d1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				mf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function f1(e, t, n) {
		n.props = dg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function p1(e, t) {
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
						var i = e.stateNode, a = lc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = fb(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new pb(e);
							d(e.child, !1, t8, o, void 0, void 0), e.stateNode = o;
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
	function m1(e, t) {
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
	function h1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) r8(e.stateNode, t[n]);
	}
	function g1(e) {
		for (var t = e.return; t !== null && (y1(t) && r8(e.stateNode, t.stateNode), !v1(t));) t = t.return;
	}
	function _1(e) {
		for (var t = e.return; t !== null && (y1(t) && i8(e.stateNode, t.stateNode), !v1(t));) t = t.return;
	}
	function v1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function y1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function b1(e) {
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
	function x1(e, t, n) {
		try {
			var r = e.stateNode;
			f6(r, e.type, n, t), r[bn] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function S1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && tb(e.type) || e.tag === 4;
	}
	function C1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || S1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && tb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function w1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = di)), h1(e, r), B = !0;
		else if (i !== 4 && (i === 27 && (h1(e, r), r = null, tb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (w1(e, t, n, r), e = e.sibling; e !== null;) w1(e, t, n, r), e = e.sibling;
	}
	function T1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), h1(e, r), B = !0;
		else if (i !== 4 && (i === 27 && (h1(e, r), r = null, tb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (T1(e, t, n, r), e = e.sibling; e !== null;) T1(e, t, n, r), e = e.sibling;
	}
	function E1(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			u6(t, r, n), t[yn] = e, t[bn] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var e0 = !1, t0 = null;
	function n0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (e0 = !0);
	}
	var r0 = null;
	function i0() {
		var e = r0;
		return r0 = null, e;
	}
	var a0 = 0;
	function o0(e, t, n, r, i) {
		return a0 = 0, s0(e.child, t, n, r, i);
	}
	function s0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = sb(o);
					r.push(s), s.view && (a = !0);
				} else a || sb(o).view && (a = !0);
				e0 = !0, ib(o, a0 === 0 ? t : t + "_" + a0, n), a0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || s0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function c0(e, t) {
		for (; e !== null;) e.tag === 5 ? ab(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || c0(e.child, t), e = e.sibling;
	}
	function l0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (l0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = dc(t.default, t.share)) !== "none" && (o0(e, n, t, null, !1) || c0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function u0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = lc(r, n), a = dc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? l0(e) : o0(e, i, a, null, !1) ? (l0(e), n.paired || t || b2(e, r.onEnter)) : c0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) u0(e, t), e = e.sibling;
		else l0(e);
	}
	function d0(e) {
		if (t0 !== null && t0.size !== 0) {
			var t = t0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = dc(n.default, n.share);
								if (a !== "none" && (o0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, b2(e, n.onShare)) : c0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					d0(e);
				}
				e = e.sibling;
			}
		}
	}
	function f0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = lc(t, e.stateNode), r = t0 === null ? void 0 : t0.get(n), i = dc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (o0(e, n, i, null, !1) ? r === void 0 ? b2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, t0.delete(n), b2(e, t.onShare)) : c0(e.child, !1)), t0 !== null && d0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) f0(e), e = e.sibling;
		else t0 !== null && d0(e);
	}
	function p0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = lc(t, e.stateNode);
				t = dc(t.default, t.update), e.flags &= -5, t !== "none" && o0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && p0(e);
			e = e.sibling;
		}
	}
	function m0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, c0(e.child, !1));
				}
				m0(e);
			}
			e = e.sibling;
		}
	}
	function h0(e) {
		if (e.tag === 30) e.stateNode.paired = null, c0(e.child, !1), m0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) h0(e), e = e.sibling;
		else m0(e);
	}
	function g0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? c0(e.child, !1) : e.subtreeFlags & 33554432 && g0(e), e = e.sibling;
	}
	function _0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && a0 < a.length) {
					var l = a[a0], u = sb(c);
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
				e.flags & 4 && ib(c, a0 === 0 ? n : n + "_" + a0, i), s && e.flags & 4 || (r0 === null && (r0 = []), r0.push(c, a0 === 0 ? r : r + "_" + a0, t.memoizedProps)), a0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : _0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function v0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = lc(n, r), a = dc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(cb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				a0 = 0, i = _0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || b2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && v0(e, t);
			e = e.sibling;
		}
	}
	var y0 = !1, G = !1, b0 = !1, x0 = !1, S0 = typeof WeakSet == "function" ? WeakSet : Set, C0 = null, w0 = !1, T0 = !1, E0 = !1, ev = !1;
	function tv(e, t, n) {
		if (e = e.containerInfo, m6 = i5, e = fs(e), ps(e)) {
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
		}, i5 = !1, n = (n & 335544064) === n, C0 = t, t = n ? 9270 : 1024; C0 !== null;) {
			if (e = C0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && f0(r[a]);
			if (e.alternate === null && e.flags & 2) n && n0(e), nv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && f0(r), nv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && n0(e), nv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, C0 = r) : (n && p0(e), nv(n));
			}
		}
		t0 = null;
	}
	function nv(e) {
		for (; C0 !== null;) {
			var t = C0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = dg(t.type, a);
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
					n && r !== null && (n = lc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = dc(a.default, a.update)) !== "none" && o0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, C0 = r;
				break;
			}
			C0 = t.return;
		}
	}
	function rv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Sv(e, n), r & 4 && l1(5, n);
				break;
			case 1:
				if (Sv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = dg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && d1(n), r & 512 && p1(n, n.return);
				break;
			case 3:
				if (Sv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						mf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && E1(n);
			case 26:
			case 5:
				Sv(e, n), t === null && r & 4 && b1(n), r & 512 && p1(n, n.return);
				break;
			case 12:
				Sv(e, n);
				break;
			case 31:
				Sv(e, n), r & 4 && fv(e, n);
				break;
			case 13:
				Sv(e, n), r & 4 && pv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = t3.bind(null, n), d8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || y0)) {
					var a = t !== null && t.memoizedState !== null || G;
					t = y0, i = G, y0 = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), wv(e, n, r)) : Sv(e, n), y0 = t, G = i;
				}
				break;
			case 30:
				Sv(e, n), r & 512 && p1(n, n.return);
				break;
			case 7: r & 512 && p1(n, n.return);
			default: Sv(e, n);
		}
	}
	function iv(e, t) {
		for (e = e.child; e !== null;) av(e, t), e = e.sibling;
	}
	function av(e, t) {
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
				ov(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, B = !0;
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
				e.memoizedState === null && iv(e, t);
				break;
			default: iv(e, t);
		}
	}
	function ov(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						av(n, r);
						break e;
					case 22:
						n.memoizedState === null && ov(n, r);
						break e;
					default: ov(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function sv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, sv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && tr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var cv = null, lv = !1;
	function uv(e, t, n) {
		for (n = n.child; n !== null;) dv(e, t, n), n = n.sibling;
	}
	function dv(e, t, n) {
		if (I && typeof I.onCommitFiberUnmount == "function") try {
			I.onCommitFiberUnmount(Ct, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || m1(n, t), uv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				G || m1(n, t), _1(n);
				var r = cv, i = lv;
				tb(n.type) && (cv = n.stateNode, lv = !1), uv(e, t, n), _8(n.stateNode, n.type, n.memoizedProps), cv = r, lv = i;
				break;
			case 5: G || m1(n, t), _1(n);
			case 6:
				if (n.tag === 6 && _1(n), r = cv, i = lv, cv = null, uv(e, t, n), cv = r, lv = i, cv !== null) {
					if (lv) try {
						(cv.nodeType === 9 ? cv.body : cv.nodeName === "HTML" ? cv.ownerDocument.body : cv).removeChild(n.stateNode), B = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						cv.removeChild(n.stateNode), B = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				cv !== null && (lv ? (e = cv, nb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), n7(e)) : nb(cv, n.stateNode));
				break;
			case 4:
				r = cv, i = lv, cv = n.stateNode.containerInfo, lv = !0, uv(e, t, n), cv = r, lv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				u1(2, n, t), G || u1(4, n, t), uv(e, t, n);
				break;
			case 1:
				G || (m1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && f1(n, t, r)), uv(e, t, n);
				break;
			case 21:
				uv(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, uv(e, t, n), G = r;
				break;
			case 30:
				m1(n, t), uv(e, t, n);
				break;
			case 7:
				G || m1(n, t), uv(e, t, n);
				break;
			default: uv(e, t, n);
		}
	}
	function fv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				n7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function pv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			n7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function mv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new S0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new S0()), t;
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
	function hv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (tb(l.type)) {
							cv = l.stateNode, lv = !1;
							break e;
						}
						break;
					case 5:
						cv = l.stateNode, lv = !1;
						break e;
					case 3:
					case 4:
						cv = l.stateNode.containerInfo, lv = !0;
						break e;
				}
				l = l.return;
			}
			if (cv === null) throw Error(i(160));
			dv(s, c, o), cv = null, lv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) _v(t, e, n), t = t.sibling;
	}
	var gv = null;
	function _v(e, t, n) {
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
				hv(t, e, n), vv(e), a & 4 && (u1(3, e, e.return), l1(3, e), u1(5, e, e.return));
				break;
			case 1:
				hv(t, e, n), vv(e), a & 512 && (G || r === null || m1(r, r.return)), a & 64 && y0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = gv, hv(t, e, n), vv(e), a & 512 && (G || r === null || m1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (y0) e.stateNode = y6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[En] || r[yn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), u6(r, t, n), r[yn] = e, or(r), t = r;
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
										r[yn] = e, or(r), t = r;
									}
									e.stateNode = t;
								}
							} else y0 || dx(o, e.type, e.stateNode);
						} else e.stateNode = ax(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && x1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || G || t.parentNode.removeChild(t) : a.count--, n === null ? y0 || dx(o, e.type, e.stateNode) : ax(o, n, e.memoizedProps));
				}
				break;
			case 27:
				hv(t, e, n), vv(e), a & 512 && (G || r === null || m1(r, r.return)), r !== null && a & 4 && x1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = b0, b0 = !1, hv(t, e, n), b0 = o, vv(e), a & 512 && (G || r === null || m1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						ri(t, ""), B = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, x1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (x0 = !0);
				break;
			case 6:
				if (hv(t, e, n), vv(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, B = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (B = !1, lx = null, o = gv, gv = x8(t.containerInfo), hv(t, e, n), gv = o, vv(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					n7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				x0 && (x0 = !1, yv(e)), B = !1;
				break;
			case 4:
				a = b0, b0 = y0, r = mr(), o = gv, gv = x8(e.stateNode.containerInfo), hv(t, e, n), vv(e), gv = o, B && T0 && (E0 = !0), B = r, b0 = a;
				break;
			case 12:
				hv(t, e, n), vv(e);
				break;
			case 31:
				hv(t, e, n), vv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, mv(e, t));
				break;
			case 13:
				hv(t, e, n), vv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (t2 = mt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, mv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = y0, l = G, u = b0;
				y0 = c || o, b0 = u || o, G = l || s, hv(t, e, n), G = l, b0 = u, y0 = c, vv(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || y0 || G || (t = s || G, n = y0, r = G, y0 = o || y0, G = t, Cv(e, 2), y0 = n, G = r), !o && b0 || iv(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, mv(e, n));
				break;
			case 19:
				hv(t, e, n), vv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, mv(e, t));
				break;
			case 30:
				a & 512 && (G || r === null || m1(r, r.return)), a = mr(), o = T0, s = (n & 335544064) === n, c = e.memoizedProps, T0 = s && dc(c.default, c.update) !== "none", hv(t, e, n), vv(e), s && r !== null && B && (e.flags |= 4), T0 = o, B = a;
				break;
			case 21: break;
			case 7: a & 512 && (G || r === null || m1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: hv(t, e, n), vv(e);
		}
	}
	function vv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (S1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (y1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (v1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						T1(e, C1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (ri(l, ""), n.flags &= -33), T1(e, C1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						w1(e, C1(e), u, s);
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
	function yv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			yv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, i5 = !0, t.reset(), i5 = !1), e = e.sibling;
		}
	}
	function bv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) xv(t, e), t = t.sibling;
		else v0(t, !1);
	}
	function xv(e, t) {
		var n = e.alternate;
		if (n === null) u0(e, !1);
		else switch (e.tag) {
			case 3:
				if (ev = w0 = !1, i0(), bv(t, e), !w0 && !E0) {
					if ((e = r0) !== null) for (var r = 0; r < e.length; r += 3) {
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
					})), ev = !0;
				}
				r0 = null;
				break;
			case 5:
				bv(t, e);
				break;
			case 4:
				r = w0, w0 = !1, bv(t, e), w0 && (E0 = !0), w0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? bv(t, e) : u0(e, !1));
				break;
			case 30:
				r = w0, i = i0(), w0 = !1, bv(t, e), w0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = lc(a, o), o = lc(n.memoizedProps, o);
				var s = dc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, a0 = 0, t = _0(e, n, t, o, s, a, !0), a0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (b2(e, e.memoizedProps.onUpdate), r0 = i) : i !== null && (i.push.apply(i, r0), r0 = i), w0 = e.flags & 32 ? !0 : r;
				break;
			default: bv(t, e);
		}
	}
	function Sv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) rv(e, t.alternate, t), t = t.sibling;
	}
	function Cv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					u1(4, n, n.return), Cv(n, r);
					break;
				case 1:
					m1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && f1(n, n.return, i), Cv(n, r);
					break;
				case 27: r & 2 && _8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					m1(n, n.return), n.tag !== 5 && n.tag !== 27 || _1(n), Cv(n, r);
					break;
				case 6:
					_1(n);
					break;
				case 26:
					m1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Cv(n, r);
					break;
				case 22:
					n.memoizedState === null && Cv(n, r);
					break;
				case 30:
					m1(n, n.return), Cv(n, r);
					break;
				case 7: m1(n, n.return);
				default: Cv(n, r);
			}
			e = e.sibling;
		}
	}
	function wv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					wv(i, a, n), l1(4, a);
					break;
				case 1:
					if (wv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) pf(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && d1(a), p1(a, a.return);
					break;
				case 27: n & 2 && E1(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || g1(a), wv(i, a, n), s && r === null && o & 4 && b1(a), p1(a, a.return);
					break;
				case 6:
					g1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || y0 || dx(x8(c.ownerDocument), a.type, c), wv(i, a, n), s && r === null && o & 4 && b1(a), p1(a, a.return);
					break;
				case 12:
					wv(i, a, n);
					break;
				case 31:
					wv(i, a, n), s && o & 4 && fv(i, a);
					break;
				case 13:
					wv(i, a, n), s && o & 4 && pv(i, a);
					break;
				case 22:
					a.memoizedState === null && wv(i, a, n), p1(a, a.return);
					break;
				case 30:
					wv(i, a, n), p1(a, a.return);
					break;
				case 7: p1(a, a.return);
				default: wv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Tv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && wu(n));
	}
	function Ev(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && wu(e));
	}
	function ey(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ty(e, t, n, r), t = t.sibling;
		else i && g0(t);
	}
	function ty(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && h0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				ey(e, t, n, r), a & 2048 && l1(9, t);
				break;
			case 1:
				ey(e, t, n, r);
				break;
			case 3:
				ey(e, t, n, r), i && ev && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && wu(a)));
				break;
			case 12:
				if (a & 2048) {
					ey(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else ey(e, t, n, r);
				break;
			case 31:
			case 13:
				ey(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && h0(t), o._visibility & 2 ? ey(e, t, n, r) : (o._visibility |= 2, ny(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && h0(s), o._visibility & 2 ? ey(e, t, n, r) : ry(e, t)), a & 2048 && Tv(s, t);
				break;
			case 24:
				ey(e, t, n, r), a & 2048 && Ev(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (c0(a.child, !0), c0(t.child, !0)), ey(e, t, n, r);
				break;
			default: ey(e, t, n, r);
		}
	}
	function ny(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ny(a, o, s, c, i), l1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ny(a, o, s, c, i)) : u._visibility & 2 ? ny(a, o, s, c, i) : ry(a, o), i && l & 2048 && Tv(o.alternate, o);
					break;
				case 24:
					ny(a, o, s, c, i), i && l & 2048 && Ev(o.alternate, o);
					break;
				default: ny(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ry(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ry(n, r), i & 2048 && Tv(r.alternate, r);
					break;
				case 24:
					ry(n, r), i & 2048 && Ev(r.alternate, r);
					break;
				default: ry(n, r);
			}
			t = t.sibling;
		}
	}
	var iy = 8192;
	function ay(e, t, n) {
		if (e.subtreeFlags & iy) for (e = e.child; e !== null;) oy(e, t, n), e = e.sibling;
	}
	function oy(e, t, n) {
		switch (e.tag) {
			case 26:
				ay(e, t, n), e.flags & iy && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && hx(n, e)) : gx(n, gv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				ay(e, t, n), e.flags & iy && (e = e.stateNode, (t & 335544128) === t && hx(n, e));
				break;
			case 3:
			case 4:
				var r = gv;
				gv = x8(e.stateNode.containerInfo), ay(e, t, n), gv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = iy, iy = 16777216, ay(e, t, n), iy = r) : ay(e, t, n));
				break;
			case 30:
				if ((e.flags & iy) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, t0 === null && (t0 = /* @__PURE__ */ new Map()), t0.set(r, i);
				}
				ay(e, t, n);
				break;
			default: ay(e, t, n);
		}
	}
	function sy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function cy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				C0 = r, dy(r, e);
			}
			sy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ly(e), e = e.sibling;
	}
	function ly(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				cy(e), e.flags & 2048 && u1(9, e, e.return);
				break;
			case 3:
			case 12:
				cy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, uy(e)) : cy(e);
				break;
			default: cy(e);
		}
	}
	function uy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				C0 = r, dy(r, e);
			}
			sy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					u1(8, t, t.return), uy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, uy(t));
					break;
				default: uy(t);
			}
			e = e.sibling;
		}
	}
	function dy(e, t) {
		for (; C0 !== null;) {
			var n = C0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					u1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: wu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, C0 = r;
			else for (n = e; C0 !== null;) {
				r = C0;
				var i = r.sibling, a = r.return;
				if (sv(r), r === n) {
					C0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, C0 = i;
					break;
				}
				C0 = a;
			}
		}
	}
	var fy = {
		getCacheForType: function(e) {
			var t = gu(Su), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return gu(Su).controller.signal;
		}
	}, py = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, my = null, hy = !1, gy = !1, _y = !1, vy = 0, yy = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = 0, Ty = null, Ey = null, e2 = !1, t2 = 0, n2 = 0, r2 = 1e400, i2 = null, a2 = null, o2 = 0, s2 = null, c2 = null, l2 = 0, u2 = 0, d2 = null, f2 = null, p2 = null, m2 = null, h2 = null, g2 = 0, _2 = null;
	function v2() {
		return K & 2 && Y !== 0 ? Y & -Y : A.T === null ? gn() : g3();
	}
	function y2() {
		if (Cy === 0) {
			if (!(Y & 536870912) || H) {
				var e = tn;
				!((tn <<= 1) & 3932160) && (tn = 262144), Cy = e;
			} else Cy = 536870912;
		}
		return (e = bf.current) !== null && (e.flags |= 32), Cy;
	}
	function b2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = fb(lc(e.memoizedProps, n))), m2 === null && (m2 = []), m2.push(t.bind(null, r));
		}
	}
	function x2(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (t4(e, 0), T2(e, Y, Cy, !1)), un(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (xy |= n), yy === 4 && T2(e, Y, Cy, !1)), l3(e));
	}
	function S2(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || on(e, t), a = r ? function(e, t) {
			var n = K;
			K |= 2;
			var r = i4(), a = a4();
			q !== e || Y !== t ? (i2 = null, r2 = mt() + 500, t4(e, t)) : gy = on(e, t);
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
								if (hd(o)) {
									X = 0, my = null, d4(t);
									break;
								}
								t = function() {
									X !== 2 && X !== 9 || q !== e || (X = 7), l3(e);
								}, o.then(t, t);
								break e;
							case 3:
								X = 7;
								break e;
							case 4:
								X = 5;
								break e;
							case 7:
								hd(o) ? (X = 0, my = null, d4(t)) : (X = 0, my = null, f4(e, t, o, 7));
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
			return cu = su = null, A.H = r, A.A = a, K = n, J === null ? (q = null, Y = 0, gc(), yy) : 0;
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
						if (T2(r, t, Cy, !hy), an(r, 0, !0) !== 0) break e;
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
			unsuspend: di
		}, t0 = null, oy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = yx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? t2 - mt() : (a & 4194048) === a ? n2 - mt() : 0, (m = function(e, t) {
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
					if (!os(a(), i)) return !1;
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
		t = R(e, t), t &= ~Sy, t &= ~xy, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Tt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && dn(e, n, t);
	}
	function E2() {
		return K & 6 ? !0 : (u3(0, !1), !1);
	}
	function e4() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, cu = su = null, xp(e), xd = null, Sd = 0, e = J;
			for (; e !== null;) c1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function t4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, C6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), l2 = 0, e4(), q = e, J = n = Ec(e.current, null), Y = t, X = 0, my = null, hy = !1, gy = on(e, t), _y = !1, wy = Cy = Sy = xy = by = yy = 0, Ey = Ty = null, e2 = !1, vy = R(e, t), gc(), n;
	}
	function n4(e, t) {
		U = null, A.H = rg, t === dd || t === pd ? (t = yd(), X = 3) : t === fd ? (t = yd(), X = 4) : X = t === xg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, my = t, J === null && (yy = 1, hg(e, sl(t, e.current)));
	}
	function r4() {
		var e = bf.current;
		return e === null ? !0 : (Y & 4194048) === Y ? xf === null : (Y & 62914560) === Y || Y & 536870912 ? e === xf : !1;
	}
	function i4() {
		var e = A.H;
		return A.H = rg, e === null ? rg : e;
	}
	function a4() {
		var e = A.A;
		return A.A = fy, e;
	}
	function o4() {
		yy = 4, hy || (Y & 4194048) !== Y && bf.current !== null || (gy = !0), !(by & 0x7ffffff) && !(xy & 0x7ffffff) || q === null || T2(q, Y, Cy, !1);
	}
	function s4(e, t, n) {
		var r = K;
		K |= 2;
		var i = i4(), a = a4();
		(q !== e || Y !== t) && (i2 = null, t4(e, t)), t = !1;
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
							bf.current === null && (t = !0);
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
		return t && e.shellSuspendCounter++, cu = su = null, K = r, A.H = i, A.A = a, J === null && (q = null, Y = 0, gc()), o;
	}
	function c4() {
		for (; J !== null;) u4(J);
	}
	function l4() {
		for (; J !== null && !ft();) u4(J);
	}
	function u4(e) {
		var t = E_(e.alternate, e, vy);
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : J = t;
	}
	function d4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = c_(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = c_(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				xp(t);
				var r = t;
				r === Sl && (H ? (tu(r), r.tag === 5 && r.stateNode != null && (V = r.stateNode)) : (tu(r), H = !0));
			default: c1(n, t), t = J = el(t, vy), t = E_(n, t, vy);
		}
		e.memoizedProps = e.pendingProps, t === null ? p4(e) : J = t;
	}
	function f4(e, t, n, r) {
		cu = su = null, xp(t), xd = null, Sd = 0;
		var i = t.return;
		try {
			if (bg(e, i, t, n, Y)) {
				yy = 1, hg(e, sl(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			yy = 1, hg(e, sl(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : gy || Y & 536870912 ? e = !1 : (hy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = bf.current) !== null && r.tag === 13 && (r.flags |= 16384)), m4(t, e)) : p4(t);
	}
	function p4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				m4(t, hy);
				return;
			}
			e = t.return;
			var n = o1(t.alternate, t, vy);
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
			var n = s1(e.alternate, e);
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
		if (K & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === q && (J = q = null, Y = 0), c2 = t, s2 = e, l2 = n, d2 = a, f2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (u2 = s, s |= hc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - Tt(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && dn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), m2 = null, (n & 335544064) === n ? (h2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (h2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return ut(e, t);
				}(vt, function() {
					return C4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), e0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = A.T, A.T = null, i = j.p, j.p = 2, a = K, K |= 4;
					try {
						tv(e, t, n);
					} finally {
						K = a, j.p = i, A.T = r;
					}
				}
				o2 = 1, e0 ? p2 = function(e, t, n, r, i, a, o, s, c) {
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
		o2 === 3 && (o2 = 0, xv(c2, s2), o2 = 4);
	}
	function v4() {
		if (o2 === 1) {
			o2 = 0;
			var e = s2, t = c2, n = l2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = A.T, A.T = null;
				var i = j.p;
				j.p = 2;
				var a = K;
				K |= 4;
				try {
					T0 = E0 = !1, _v(t, e, n), n = h6;
					var o = fs(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ds(s.ownerDocument.documentElement, s)) {
						if (c !== null && ps(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = us(s, h), v = us(s, g);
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
					K = a, j.p = i, A.T = r;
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
				n = A.T, A.T = null;
				var r = j.p;
				j.p = 2;
				var i = K;
				K |= 4;
				try {
					rv(e, t.alternate, t);
				} finally {
					K = i, j.p = r, A.T = n;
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
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? o2 = 5 : (o2 = 0, c2 = s2 = null, x4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (a2 = null), hn(r), n = n.stateNode, I && typeof I.onCommitFiberRoot == "function") try {
				I.onCommitFiberRoot(Ct, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = A.T, a = j.p, j.p = 2, A.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					A.T = n, j.p = a;
				}
			}
			if (i = m2, o = h2, h2 = null, i !== null && (m2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			l2 & 3 && S4(), l3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === _2 ? g2++ : (g2 = 0, _2 = t) : (g2 = 0, _2 = null), u3(0, !1);
		}
	}
	function x4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, wu(t));
	}
	function S4() {
		return p2 !== null && (p2.skipTransition(), p2 = null), v4(), y4(), b4(), C4();
	}
	function C4() {
		if (o2 !== 5) return !1;
		var e = s2, t = u2;
		u2 = 0;
		var n = hn(l2), r = A.T, a = j.p;
		try {
			j.p = 32 > n ? 32 : n, A.T = null, n = d2, d2 = null;
			var o = s2, s = l2;
			if (o2 = 0, c2 = s2 = null, l2 = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, ly(o.current), ty(o, o.current, s, n), K = c, u3(0, !1), I && typeof I.onPostCommitFiberRoot == "function") try {
				I.onPostCommitFiberRoot(Ct, o);
			} catch {}
			return !0;
		} finally {
			j.p = a, A.T = r, x4(e, t);
		}
	}
	function w4(e, t, n) {
		t = sl(n, t), t = _g(e.stateNode, t, 2), (e = sf(e, t, 2)) !== null && (un(e, 2), l3(e));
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
					e = sl(n, e), n = vg(2), (r = sf(t, n, 2)) !== null && (yg(n, r, t, e), un(r, 2), l3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new py();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (_y = !0, i.add(n), e = E4.bind(null, e, t, n), t.then(e, e));
	}
	function E4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (yy === 4 || yy === 3 && (Y & 62914560) === Y && 300 > mt() - t2 ? K & 2 ? Sy |= n : t4(e, 0) : Sy |= n, wy === Y && (wy = 0)), l3(e);
	}
	function e3(e, t) {
		t === 0 && (t = cn()), (e = yc(e, t)) !== null && (un(e, t), l3(e));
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
			K & 6 ? ut(gt, d3) : f3();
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
								a = (1 << 31 - Tt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, h3(r, a));
						} else a = Y, !((a = an(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || on(r, a) || (n = !0, h3(r, a));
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
			var o = 31 - Tt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = sn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = an(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && dt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || on(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && dt(r), hn(n)) {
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
		return (r = an(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (S2(e, r, t), p3(e, mt()), e.callbackNode != null && e.callbackNode === n ? m3.bind(null, e) : null);
	}
	function h3(e, t) {
		if (S4()) return null;
		S2(e, t, !0);
	}
	function g3() {
		if (c3 === 0) {
			var e = nd;
			e === 0 && (e = en, !((en <<= 1) & 261888) && (en = 256)), c3 = e;
		}
		return c3;
	}
	function _3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ui(e);
	}
	for (var v3 = 0; v3 < oc.length; v3++) {
		var y3 = oc[v3];
		sc(y3.toLowerCase(), "on" + (y3[0].toUpperCase() + y3.slice(1)));
	}
	sc(Ts, "onAnimationEnd"), sc(Es, "onAnimationIteration"), sc(ec, "onAnimationStart"), sc("dblclick", "onDoubleClick"), sc("focusin", "onFocus"), sc("focusout", "onBlur"), sc(tc, "onTransitionRun"), sc(nc, "onTransitionStart"), sc(rc, "onTransitionCancel"), sc(ic, "onTransitionEnd"), z("onMouseEnter", ["mouseout", "mouseover"]), z("onMouseLeave", ["mouseout", "mouseover"]), z("onPointerEnter", ["pointerout", "pointerover"]), z("onPointerLeave", ["pointerout", "pointerover"]), ur("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ur("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ur("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), ur("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ur("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ur("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
						fc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						fc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Sn];
		n === void 0 && (n = t[Sn] = /* @__PURE__ */ new Set());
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
			e[w3] = !0, cr.forEach(function(t) {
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
		n = i.bind(null, t, n, e), i = void 0, !xi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function e6(e, t, n, r, i) {
		var o = r;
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
					if ((s = nr(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		vi(function() {
			var r = o, i = pi(n), s = [];
			e: {
				var c = ac.get(e);
				if (c !== void 0) {
					var l = aa, u = e;
					switch (e) {
						case "keypress": if (ea(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Ca;
							break;
						case "focusin":
							u = "focus", l = ma;
							break;
						case "focusout":
							u = "blur", l = ma;
							break;
						case "beforeblur":
						case "afterblur":
							l = ma;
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
							l = fa;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = pa;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Ea;
							break;
						case Ts:
						case Es:
						case ec:
							l = ha;
							break;
						case ic:
							l = eo;
							break;
						case "scroll":
						case "scrollend":
							l = sa;
							break;
						case "wheel":
							l = to;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = ga;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = wa;
							break;
						case "submit":
							l = Ta;
							break;
						case "toggle":
						case "beforetoggle": l = no;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = yi(m, p)) != null && d.push(t6(m, g, h)), f) break;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== fi && (u = n.relatedTarget || n.fromElement) && (nr(u) || u[xn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? nr(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = fa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = wa, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : ir(c), h = l == null ? u : ir(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, nr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? S(c, l, r6) : null, c !== null && i6(s, u, c, d, !1), l !== null && f !== null && i6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? ir(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = xo;
					else if (ho(c)) {
						if (Co) _ = as;
						else {
							_ = rs;
							var v = ns;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && si(r.elementType) && (_ = xo) : _ = is;
					if (_ &&= _(e, r)) {
						go(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? ir(r) : window, e) {
					case "focusin":
						(ho(v) || v.contentEditable === "true") && (hs = v, gs = r, _s = null);
						break;
					case "focusout":
						_s = gs = hs = null;
						break;
					case "mousedown":
						vs = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						vs = !1, ys(s, n, i);
						break;
					case "selectionchange": if (ms) break;
					case "keydown":
					case "keyup": ys(s, n, i);
				}
				var y;
				if (io) e: {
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
				else po ? uo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (so && n.locale !== "ko" && (po || b !== "onCompositionStart" ? b === "onCompositionEnd" && po && (y = Ei()) : (Ci = i, wi = "value" in Ci ? Ci.value : Ci.textContent, po = !0)), v = n6(r, b), 0 < v.length && (b = new _a(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = fo(n)) !== null) && (b.data = y))), (y = oo ? function(e, t) {
					switch (e) {
						case "compositionend": return fo(t);
						case "keypress": return t.which === 32 ? (lo = !0, co) : null;
						case "textInput": return (e = t.data) === co && lo ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (po) return e === "compositionend" || !io && uo(e, t) ? (e = Ei(), Ti = wi = Ci = null, po = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return so && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = n6(r, "onBeforeInput"), 0 < b.length && (v = new _a("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = _3((i[bn] || null).action), o = r.submitter;
						o && (t = (t = o[bn] || null) ? _3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new aa("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (c3 !== 0) {
											var e = new FormData(i, o);
											gh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), gh(n, {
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
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = yi(e, n)) != null && r.unshift(t6(e, i, a)), (i = yi(e, t)) != null && r.push(t6(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yi(n, a)) != null && o.unshift(t6(n, l, c)) : i || (l = yi(n, a)) != null && o.push(t6(n, l, c))), n = n.return;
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
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || ri(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && ri(e, "" + r);
				else return;
				break;
			case "className":
				gr(e, "class", r);
				break;
			case "tabIndex":
				gr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				gr(e, n, r);
				break;
			case "style":
				oi(e, r, o);
				return;
			case "data": if (t !== "object") {
				gr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ui(r), e.setAttribute(n, r);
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
				r = ui(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = di);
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
				n = ui(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), hr(e, "popover", r);
				break;
			case "xlinkActuate":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				_r(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				_r(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				_r(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				_r(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				hr(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ci.get(n) || n, hr(e, n, r);
			else return;
		}
		B = !0;
	}
	function l6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				oi(e, r, o);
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
				if (typeof r == "string") ri(e, r);
				else if (typeof r == "number" || typeof r == "bigint") ri(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = di);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!lr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[bn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					B = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : hr(e, n, r);
				}
				return;
		}
		B = !0;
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
				Tr(e, o, c, l, u, s, a, !1);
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
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ei(e, !!r, n, !0) : ei(e, !!r, t, !1);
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
				ni(e, r, a, o);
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
			default: if (si(t)) {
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
							m !== f && (B = !0), o = m;
							break;
						case "name":
							m !== f && (B = !0), a = m;
							break;
						case "checked":
							m !== f && (B = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (B = !0), d = m;
							break;
						case "value":
							m !== f && (B = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (B = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				wr(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (B = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (B = !0), c = o;
						break;
					case "multiple": o !== l && (B = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ei(e, !!n, n ? [] : "", !1) : ei(e, !!n, t, !0)) : ei(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (B = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (B = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				ti(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (B = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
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
			default: if (si(t)) {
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
		return n = g6(n).createElement(e), n[yn] = r, n[bn] = t, u6(n, e, t), or(n), n;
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
						a[En] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
		return g(e).addEventListener(t, n, r), !1;
	}
	function hb(e, t, n, r) {
		return g(e).removeEventListener(t, n, r), !1;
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
		return e.tag !== 6 && (e = g(e), function(e, t) {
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
		return e.tag === 6 ? !1 : (e = g(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function Sb(e, t) {
		return e.tag === 6 || (e = g(e), t.observe(e)), !1;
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
				}), d(this._fragmentFiber.child, !1, mb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, pb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = vb(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = gb(i.optionsOrUseCapture), d(this._fragmentFiber.child, !1, hb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, pb.prototype.dispatchEvent = function(e) {
		var t = f(this._fragmentFiber);
		if (t === null) return !0;
		t = g(t);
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
		d(this._fragmentFiber.child, !0, yb, e, void 0, void 0);
	}, pb.prototype.focusLast = function(e) {
		var t = [];
		d(this._fragmentFiber.child, !0, bb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !yb(t[n], e); n--);
	}, pb.prototype.blur = function() {
		var e = f(this._fragmentFiber);
		e !== null && (e = g(e), (e = g6(e).activeElement) !== null && d(this._fragmentFiber.child, !1, xb, e, void 0, void 0));
	}, pb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), d(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
	}, pb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), d(this._fragmentFiber.child, !1, Cb, e, void 0, void 0);
			for (var n = t = 0; n < wb.length; n++) {
				var r = wb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : wb[t++] = r;
			}
			wb.length = t;
		}
	};
	function Cb(e, t) {
		return e.tag === 6 || (e = g(e), t.unobserve(e)), !1;
	}
	var wb = [], Tb = !1;
	function Eb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = g(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function e8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	pb.prototype.getClientRects = function() {
		var e = [];
		return d(this._fragmentFiber.child, !1, Eb, e, void 0, void 0), e;
	}, pb.prototype.getRootNode = function(e) {
		var t = f(this._fragmentFiber);
		return t === null ? this : g(t).getRootNode(e);
	}, pb.prototype.compareDocumentPosition = function(e) {
		var t = f(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		d(this._fragmentFiber.child, !1, bb, n, void 0, void 0);
		var r = g(t);
		if (n.length === 0) {
			if (n = r, p(this._fragmentFiber)) {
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
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = m(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = g(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = g(n[0]), i = g(n[n.length - 1]);
		var a = p(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = nr(i);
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
					for (a = t, t = f(t); a !== null;) {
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
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = S(n, a, x)) === null ? t = !1 : (d(t, !0, y, a, n), a = _, _ = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = S(r, a, x)) === null ? t = !1 : (d(t, !0, b, a, r), a = _, v = _ = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, pb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		d(this._fragmentFiber.child, !1, bb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = m(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || f(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = g(r), e8(e, n);
				return;
			}
			if ((r = g(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = g(a), e8(a, n)) : g(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function t8(e, t) {
		return e = g(e), n8(e, t), !1;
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
					a8(n), tr(n);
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
			} else if (!e[En]) switch (t) {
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
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === di && (e.onclick = null), tr(e);
	}
	function v8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		tr(e);
	}
	var y8 = /* @__PURE__ */ new Map(), b8 = /* @__PURE__ */ new Set();
	function x8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var S8 = j.d;
	j.d = {
		f: function() {
			var e = S8.f(), t = E2();
			return e || t;
		},
		r: function(e) {
			var t = rr(e);
			t !== null && t.tag === 5 && t.type === "form" ? vh(t) : S8.r(e);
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
				var i = "link[rel=\"preload\"][as=\"" + Cr(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Cr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Cr(n.imageSizes) + "\"]")) : i += "[href=\"" + Cr(e) + "\"]";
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
					u6(o, "link", e), t === "style" && (o[er] = !0, o.onload = o.onerror = function() {
						sr(o);
					}), or(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			S8.m(e, t);
			var n = C8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Cr(r) + "\"][href=\"" + Cr(e) + "\"]", a = i;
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
					r = n.createElement("link"), u6(r, "link", e), or(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			S8.X(e, t);
			var n = C8;
			if (n && e) {
				var r = ar(n).hoistableScripts, i = rx(e), a = r.get(i);
				a || ((a = n.querySelector(ix(i))) || (e = C({
					src: e,
					async: !0
				}, t), (t = y8.get(i)) && cx(e, t), a = n.createElement("script"), or(a), u6(a, "link", e), n.head.appendChild(a)), a = {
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
				var i = ar(r).hoistableStyles, a = E8(e);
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
						or(c), u6(c, "link", e), c._p = new Promise(function(e, t) {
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
				var r = ar(n).hoistableScripts, i = rx(e), a = r.get(i);
				a || ((a = n.querySelector(ix(i))) || (e = C({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = y8.get(i)) && cx(e, t), a = n.createElement("script"), or(a), u6(a, "link", e), n.head.appendChild(a)), a = {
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
			var i = Cr(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), b8.has(i) || (b8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), u6(t, "link", e), or(t), r.head.appendChild(t)));
		}
	}
	function T8(e, t, n, r) {
		var a = (a = Ce.current) ? x8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = E8(n.href), t = ar(a).hoistableStyles, (r = t.get(n)) || (r = {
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
					var o = ar(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = rx(n), t = ar(a).hoistableScripts, (r = t.get(n)) || (r = {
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
		return "href=\"" + Cr(e) + "\"";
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
			if (!0 !== t[er]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[er] = !0, t.onload = t.onerror = sr.bind(null, t), u6(t, "link", n), or(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function rx(e) {
		return "[src=\"" + Cr(e) + "\"]";
	}
	function ix(e) {
		return "script[async]" + e;
	}
	function ax(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Cr(n.href) + "\"]");
				if (r) return t.instance = r, or(r), r;
				var a = C({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), or(r), u6(r, "style", a), ox(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = E8(n.href);
				var o = e.querySelector(ex(a));
				if (o) return t.state.loading |= 4, t.instance = o, or(o), o;
				r = tx(n), (a = y8.get(a)) && sx(r, a), o = (e.ownerDocument || e).createElement("link"), or(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), u6(o, "link", r), t.state.loading |= 4, ox(o, n.precedence, e), t.instance = o;
			case "script": return o = rx(n.src), (a = e.querySelector(ix(o))) ? (t.instance = a, or(a), a) : (r = n, (a = y8.get(o)) && (r = C({}, n), cx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), or(a), u6(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[En] || a[yn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = yx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, or(a);
					return;
				}
				a = t.ownerDocument || t, r = tx(r), (i = y8.get(i)) && sx(r, i), a = a.createElement("link"), or(a);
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
		$$typeof: O,
		Provider: null,
		Consumer: null,
		_currentValue: _e,
		_currentValue2: _e,
		_threadCount: 0
	};
	function Tx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ln(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ln(0), this.hiddenUpdates = ln(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Ex(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = Sc : Sc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = of(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = sf(e, r, t)) !== null && (x2(n, e, t), cf(n, e, t));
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
			var t = yc(e, 67108864);
			t !== null && x2(t, e, 67108864), t5(e, 67108864);
		}
	}
	function r5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = v2();
			t = mn(t);
			var n = yc(e, t);
			n !== null && x2(n, e, t), t5(e, t);
		}
	}
	var i5 = !0;
	function a5(e, t, n, r) {
		var i = A.T;
		A.T = null;
		var a = j.p;
		try {
			j.p = 2, s5(e, t, n, r);
		} finally {
			j.p = a, A.T = i;
		}
	}
	function o5(e, t, n, r) {
		var i = A.T;
		A.T = null;
		var a = j.p;
		try {
			j.p = 8, s5(e, t, n, r);
		} finally {
			j.p = a, A.T = i;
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
					var a = rr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = rn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Tt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									l3(a), !(K & 6) && (r2 = mt() + 500, u3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = yc(a, 2)) !== null && x2(s, a, 2), E2(), t5(a, 2);
					}
					if ((a = c5(r)) === null && e6(e, t, r, l5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else e6(e, t, r, null, n);
		}
	}
	function c5(e) {
		return e = pi(e), u5(e);
	}
	var l5 = null;
	function u5(e) {
		if (l5 = null, (e = nr(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = c(t)) !== null) return e;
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
		}, t !== null && (t = rr(t)) !== null && n5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function S5(e) {
		var t = nr(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, _n(e.priority, function() {
							r5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = c(n)) !== null) {
						e.blockedOn = t, _n(e.priority, function() {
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
				fi = r, n.target.dispatchEvent(r), fi = null;
			} else return (t = rr(n)) !== null && n5(t), e.blockedOn = n, !1;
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
				var a = rr(n);
				a !== null && (e.splice(t, 3), t -= 3, gh(a, {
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
			var i = n[r], a = n[r + 1], o = i[bn] || null;
			if (typeof a == "function") o || t7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[bn] || null) s = o.formAction;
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
			Ex(e.current, 2, null, e, null, null), E2(), t[xn] = null;
		}
	}, a7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = gn();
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
	j.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return l(o), e;
						if (s === r) return l(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var c = !1, u = o.child; u;) {
						if (u === n) {
							c = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							c = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!c) {
						for (u = s.child; u;) {
							if (u === n) {
								c = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								c = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!c) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : u(e), e = e === null ? null : e.stateNode;
	};
	var s7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: A,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var c7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!c7.isDisabled && c7.supportsFiber) try {
			Ct = c7.inject(s7), I = c7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = fg, o = pg, s = mg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Tx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = wc(3, null, null, t), e.current = a, a.stateNode = e, t = Cu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, rf(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, r7), e[xn] = t.current, T3(e), new i7(t);
	};
})), 
// src/chessTutorDispatch.js
wo = (/* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = Co();
})))();
function To(e, t) {
	let n = e.move({
		from: t.from,
		to: t.to,
		promotion: t.promotion || "q"
	});
	if (!n) throw Error(`Illegal move: ${t.from} → ${t.to}`);
	return n;
}
function Eo(e, t) {
	let n = String(t ?? "").trim();
	n && n.toLowerCase() !== "start" || (n = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"), e.load(n);
}
// src/normalizeConfig.js
var es = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 
// src/widget.jsx
ts = "#f2c230", ns = "#e08a00";
function rs({ config: e, onEvent: t, hasNextStep: n = !1, registerDispatch: r, registerHelpUi: i }) {
	let a = F.useMemo(() => function(e) {
		let t = e?.interactive !== !1 && e?.readonly !== !0, n = function(e) {
			let t = String(e?.answer_san ?? e?.move_san ?? "").trim(), n = String(e?.answer_from ?? e?.from ?? "").trim().toLowerCase(), r = String(e?.answer_to ?? e?.to ?? "").trim().toLowerCase();
			return t ? {
				kind: "san",
				san: t
			} : n && r ? {
				kind: "uci",
				from: n,
				to: r
			} : null;
		}(e), r = t && n != null, i = function(e) {
			let t = e?.get_help ?? e?.getHelp;
			if (t && typeof t == "object" && t.type) return t;
			let n = String(e?.hint_speak ?? "").trim();
			return n ? {
				type: "speak",
				lines: [n]
			} : null;
		}(e);
		return {
			error: null,
			prompt: String(e?.prompt ?? e?.question ?? "").trim(),
			fen: function(e) {
				let t = String(e ?? "").trim();
				return !t || t.toLowerCase() === "start" ? es : t;
			}(e?.fen),
			orientation: function(e) {
				return String(e ?? "").trim().toLowerCase() === "black" ? "black" : "white";
			}(e?.orientation),
			interactive: t,
			hasQuiz: r,
			answer: n,
			getHelp: i,
			correctSpeak: String(e?.correct_answer_speak ?? "").trim() || "Correct move!",
			wrongSpeak: String(e?.wrong_answer_speak ?? "").trim() || "Not quite. Try a different move.",
			xp: Number(e?.increase_xp_on_correct_answer),
			continueLabel: String(e?.continue_label ?? "").trim() || "Continue",
			lastStep: e?.last_step === !0
		};
	}(e), [e]), o = a.lastStep || !n, s = F.useRef(a.fen), c = F.useRef(null);
	if (!c.current) try {
		c.current = new ve(a.fen);
	} catch {
		c.current = new ve();
	}
	let l = F.useRef(null), u = F.useRef(null), [d, f] = F.useState(!1), [p, m] = F.useState(() => c.current.fen()), [h, g] = F.useState(a.orientation), [_, v] = F.useState({}), [y, b] = F.useState([]), [x, S] = F.useState(null), [C, w] = F.useState(!1), [T, ee] = F.useState(!1), [te, E] = F.useState(""), [D, ne] = F.useState(""), [O, re] = F.useState(!1);
	F.useEffect(() => {
		s.current = a.fen;
		try {
			c.current = new ve(a.fen);
		} catch {
			c.current = new ve();
		}
		m(c.current.fen()), g(a.orientation), v({}), b([]), l.current = null, u.current = null, f(!1), S(null), w(!1), ee(!1), E(""), ne(""), re(!1);
	}, [
		e,
		a.fen,
		a.orientation
	]);
	let ie = F.useCallback(() => {
		try {
			c.current = new ve(s.current);
		} catch {
			c.current = new ve();
		}
		m(c.current.fen()), v({}), b([]), l.current = null, u.current = null, f(!1), S(null), w(!1), ee(!1), E(""), ne(""), re(!1);
	}, []), ae = F.useCallback((e) => {
		let n = (
		// src/moveMatch.js
		function(e, t) {
			if (!e || !t) return !1;
			if (t.kind === "uci") return String(e.from).toLowerCase() === t.from && String(e.to).toLowerCase() === t.to;
			let n = String(t.san).trim();
			return String(e.san).replace(/[+#]$/, "") === n.replace(/[+#]$/, "") || e.san === n;
		})(e, a.answer), r = n ? a.correctSpeak : a.wrongSpeak;
		w(!0), ee(n), E(r), ne(n ? "scw-widget__msg--ok" : "scw-widget__msg--no"), r && t?.("speak", { text: r }), n ? (t?.("correct_answer", { text: r }), Number.isFinite(a.xp) && a.xp > 0 && t?.("increase_xp", { amount: a.xp })) : t?.("wrong_answer", { text: r });
	}, [
		a.answer,
		a.correctSpeak,
		a.wrongSpeak,
		a.xp,
		t
	]), oe = F.useCallback((e, n, r, i) => {
		if (t?.("student", {
			type: "answer",
			from: r,
			to: i,
			correct: n
		}), n) {
			l.current = null, u.current = null, f(!1);
			let n = e.correct || "Correct!";
			n && t?.("speak", { text: n }), e.done?.();
			return;
		}
		e.tries = (e.tries || 0) + 1;
		let a = e.tries >= 2 && e.hint ? e.hint : e.wrong || "Try again.";
		a && t?.("speak", { text: a });
	}, [t]), se = F.useCallback(async (e) => {
		if (!(e && typeof e == "object" && typeof e.type == "string")) throw Error("Expected a chess tutor event object with a type field");
		let n = e.id, r = { ...e };
		delete r.id, t?.("run", e);
		try {
			switch (r.type) {
				case "speak":
					r.text && t?.("speak", { text: r.text });
					break;
				case "move": {
					let e = c.current;
					To(e, r), m(e.fen());
					break;
				}
				case "highlight": {
					let e = Array.isArray(r.squares) ? r.squares : [], t = r.color || ts;
					v((n) => {
						let r = { ...n };
						for (let n of e) n && (r[n] = t);
						return r;
					});
					break;
				}
				case "arrow":
					b((e) => [...e, r]);
					break;
				case "clear":
					v({}), b([]);
					break;
				case "position": {
					let e = c.current;
					Eo(e, r.fen), m(e.fen());
					break;
				}
				case "flip":
					g((e) => e === "white" ? "black" : "white");
					break;
				case "ask":
					await new Promise((e) => {
						l.current = {
							...r,
							tries: 0,
							done: e
						}, u.current = null, f(!0);
					});
					break;
				default: throw Error(`Unknown chess tutor event type: ${r.type}`);
			}
		} finally {
			n && t?.("effect_done", { id: n });
		}
	}, [t]);
	F.useEffect(() => (r?.(se), () => r?.(null)), [se, r]), F.useEffect(() => (i?.(re), () => i?.(null)), [i]);
	let ce = F.useCallback(({ sourceSquare: e, targetSquare: t }) => {
		let n = l.current;
		if (n) {
			let r = c.current, i = null;
			try {
				i = r.move({
					from: e,
					to: t,
					promotion: "q"
				});
			} catch {
				return !1;
			}
			return i ? e !== n.from || t !== n.to ? (r.undo(), oe(n, !1, e, t), !1) : (m(r.fen()), oe(n, !0, e, t), !0) : !1;
		}
		if (!a.interactive || C && T) return !1;
		let r = c.current, i = null;
		try {
			i = r.move({
				from: e,
				to: t,
				promotion: "q"
			});
		} catch {
			return !1;
		}
		return i ? (m(r.fen()), a.hasQuiz && (S(i), C && !T && (w(!1), ee(!1), E(""), ne(""))), !0) : !1;
	}, [
		a.hasQuiz,
		a.interactive,
		C,
		T,
		oe
	]), le = F.useCallback(({ piece: e, square: n }) => {
		t?.("student", {
			type: "squareClick",
			square: n
		});
		let r = l.current;
		if (!r) return;
		let i = c.current, a = u.current;
		if (!a || n === a) {
			u.current = a || !i.get(n) ? null : n;
			return;
		}
		u.current = null;
		let o = null;
		try {
			o = i.move({
				from: a,
				to: n,
				promotion: "q"
			});
		} catch {
			oe(r, !1, a, n);
			return;
		}
		o ? a !== r.from || n !== r.to ? (i.undo(), oe(r, !1, a, n)) : (m(i.fen()), oe(r, !0, a, n)) : oe(r, !1, a, n);
	}, [t, oe]);
	function ue() {
		t?.("next_step", { text: "" });
	}
	function de() {
		ie();
	}
	let fe = F.useCallback(() => {
		a.getHelp && !O && (re(!0), t?.("help", { get_help: a.getHelp }));
	}, [
		a.getHelp,
		O,
		t
	]), pe = F.useMemo(() => {
		let e = {};
		for (let [t, n] of Object.entries(_)) e[t] = { backgroundColor: n };
		return e;
	}, [_]), me = F.useMemo(() => y.map((e) => ({
		startSquare: e.from,
		endSquare: e.to,
		color: e.color || ns
	})), [y]);
	if (a.error) return /* @__PURE__ */ P.jsx("div", {
		className: "scw-widget",
		children: /* @__PURE__ */ P.jsx("p", {
			className: "scw-widget__error",
			children: a.error
		})
	});
	let he = !a.hasQuiz && !d && (n || o), k = C && T && n && !o, ge = C && T && o, A = C && !T, j = !C && a.hasQuiz && !d, _e = !!x, ye = C && T && !o, be = j || A || he || k || ge, xe = (d || a.interactive) && (!C || C && !T);
	return /* @__PURE__ */ P.jsxs("div", {
		className: "scw-widget",
		children: [/* @__PURE__ */ P.jsxs("div", {
			className: "scw-widget__main",
			children: [
				a.prompt ? /* @__PURE__ */ P.jsx("p", {
					className: "scw-widget__prompt",
					children: a.prompt
				}) : null,
				/* @__PURE__ */ P.jsx("div", {
					className: "scw-widget__board-wrap",
					children: /* @__PURE__ */ P.jsx(bo, { options: {
						position: p,
						boardOrientation: h,
						allowDragging: xe,
						squareStyles: pe,
						arrows: me,
						onPieceDrop: ce,
						onSquareClick: le,
						darkSquareStyle: { backgroundColor: "#4a5058" },
						lightSquareStyle: { backgroundColor: "#8b939c" }
					} })
				}),
				/* @__PURE__ */ P.jsx("p", {
					className: `scw-widget__msg ${D}`,
					"aria-live": "polite",
					children: te || (a.hasQuiz ? "\xA0" : "")
				})
			]
		}), /* @__PURE__ */ P.jsxs("footer", {
			className: ["scw-widget__footer", be ? "scw-widget__footer--check-only" : ""].filter(Boolean).join(" "),
			children: [
				j ? /* @__PURE__ */ P.jsx("button", {
					type: "button",
					className: "scw-widget__help",
					onClick: de,
					children: "Start over"
				}) : null,
				A && a.getHelp ? /* @__PURE__ */ P.jsx("button", {
					type: "button",
					className: "scw-widget__help",
					disabled: O,
					"aria-busy": O,
					onClick: fe,
					children: O ? "Help…" : "Get help"
				}) : null,
				ye ? /* @__PURE__ */ P.jsx("button", {
					type: "button",
					className: "scw-widget__help",
					onClick: de,
					children: "Try again"
				}) : null,
				/* @__PURE__ */ P.jsxs("div", {
					className: "scw-widget__primary-slot",
					children: [
						j ? /* @__PURE__ */ P.jsx("button", {
							type: "button",
							className: "scw-widget__check scw-widget__primary-action",
							disabled: !_e,
							onClick: function() {
								a.hasQuiz && !C && x && ae(x);
							},
							children: "Check"
						}) : null,
						A ? /* @__PURE__ */ P.jsx("button", {
							type: "button",
							className: "scw-widget__try-again scw-widget__primary-action",
							onClick: de,
							children: "Try again"
						}) : null,
						k ? /* @__PURE__ */ P.jsx("button", {
							type: "button",
							className: "scw-widget__try-again scw-widget__primary-action",
							onClick: ue,
							children: a.continueLabel
						}) : null,
						ge ? /* @__PURE__ */ P.jsx("button", {
							type: "button",
							className: "scw-widget__try-again scw-widget__primary-action",
							onClick: ue,
							children: a.continueLabel
						}) : null,
						he ? /* @__PURE__ */ P.jsx("button", {
							type: "button",
							className: "scw-widget__try-again scw-widget__primary-action",
							disabled: !n && !o,
							onClick: ue,
							children: a.continueLabel
						}) : null
					]
				})
			]
		})]
	});
}
function is(e, t) {
	let n = { current: null }, r = { current: null }, i = wo.createRoot(e);
	function a() {
		i.unmount(), n.current = null, r.current = null;
	}
	return i.render(/* @__PURE__ */ P.jsx(rs, {
		...t,
		registerDispatch: (e) => {
			n.current = e;
		},
		registerHelpUi: (e) => {
			r.current = e;
		}
	})), a.dispatch = async (e) => {
		if (!n.current) throw Error("SimpleChessWidgetV1 is not ready to receive events yet");
		return n.current(e);
	}, a.setHelpBusy = (e) => {
		r.current?.(e);
	}, a;
}
export { rs as default, is as mount };
