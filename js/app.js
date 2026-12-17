/*
 * 피싱업체 — js/app.js (읽기 좋게 포맷팅한 버전)
 *
 * 이 파일은 React 앱이 하나로 번들링된 결과물을 Prettier로 포맷팅만 한 것입니다.
 * 변수명은 번들링 때 축약된 상태 그대로이고, JSX는 r.jsx(...) 호출 형태로 바뀌어 있습니다.
 * 게임 코드는 아래 "게임 코드 시작" 배너부터입니다. 그 위는 React 등 라이브러리 코드라
 * 보통 고칠 일이 없습니다. 기능별 위치는 CODE-MAP.md를 보세요.
 */
(() => {
  var fb = Object.create;
  var {
    getPrototypeOf: db,
    defineProperty: Yd,
    getOwnPropertyNames: hb,
  } = Object;
  var Ud = Object.prototype.hasOwnProperty;
  function pb(t) {
    return this[t];
  }
  var mb,
    gb,
    P = (t, e, a) => {
      var n = t != null && typeof t === "object";
      if (n) {
        var i = e ? (mb ??= new WeakMap()) : (gb ??= new WeakMap()),
          l = i.get(t);
        if (l) return l;
      }
      a = t != null ? fb(db(t)) : {};
      let s =
        e || !t || !t.__esModule || !Ud.call(t, "default")
          ? Yd(a, "default", { value: t, enumerable: !0 })
          : a;
      if ((t && typeof t === "object") || typeof t === "function") {
        for (let o of hb(t))
          if (!Ud.call(s, o)) Yd(s, o, { get: pb.bind(t, o), enumerable: !0 });
      }
      if (n) i.set(t, s);
      return s;
    };
  var Ze = (t, e) => () => (
    e || t((e = { exports: {} }).exports, e),
    e.exports
  );
  var Wt = ((t) =>
    typeof require < "u"
      ? require
      : typeof Proxy < "u"
        ? new Proxy(t, {
            get: (e, a) => (typeof require < "u" ? require : e)[a],
          })
        : t)(function (t) {
    if (typeof require < "u") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + t + '" is not supported');
  });
  var mh = Ze(function (Q) {
    var tc = Symbol.for("react.transitional.element"),
      Eb = Symbol.for("react.portal"),
      Tb = Symbol.for("react.fragment"),
      Cb = Symbol.for("react.strict_mode"),
      zb = Symbol.for("react.profiler"),
      Ob = Symbol.for("react.consumer"),
      jb = Symbol.for("react.context"),
      qb = Symbol.for("react.forward_ref"),
      Ab = Symbol.for("react.suspense"),
      Rb = Symbol.for("react.memo"),
      ch = Symbol.for("react.lazy"),
      Db = Symbol.for("react.activity"),
      lh = Symbol.iterator;
    function Hb(t) {
      if (t === null || typeof t !== "object") return null;
      return (
        (t = (lh && t[lh]) || t["@@iterator"]),
        typeof t === "function" ? t : null
      );
    }
    var uh = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      fh = Object.assign,
      dh = {};
    function Wn(t, e, a) {
      ((this.props = t),
        (this.context = e),
        (this.refs = dh),
        (this.updater = a || uh));
    }
    Wn.prototype.isReactComponent = {};
    Wn.prototype.setState = function (t, e) {
      if (typeof t !== "object" && typeof t !== "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, e, "setState");
    };
    Wn.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function hh() {}
    hh.prototype = Wn.prototype;
    function ec(t, e, a) {
      ((this.props = t),
        (this.context = e),
        (this.refs = dh),
        (this.updater = a || uh));
    }
    var ac = (ec.prototype = new hh());
    ac.constructor = ec;
    fh(ac, Wn.prototype);
    ac.isPureReactComponent = !0;
    var sh = Array.isArray;
    function Pr() {}
    var ut = { H: null, A: null, T: null, S: null },
      ph = Object.prototype.hasOwnProperty;
    function nc(t, e, a) {
      var n = a.ref;
      return {
        $$typeof: tc,
        type: t,
        key: e,
        ref: n !== void 0 ? n : null,
        props: a,
      };
    }
    function Yb(t, e) {
      return nc(t.type, e, t.props);
    }
    function ic(t) {
      return typeof t === "object" && t !== null && t.$$typeof === tc;
    }
    function Ub(t) {
      var e = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (a) {
          return e[a];
        })
      );
    }
    var oh = /\/+/g;
    function Ir(t, e) {
      return typeof t === "object" && t !== null && t.key != null
        ? Ub("" + t.key)
        : e.toString(36);
    }
    function Bb(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status === "string"
              ? t.then(Pr, Pr)
              : ((t.status = "pending"),
                t.then(
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = e));
                  },
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = e));
                  },
                )),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function Jn(t, e, a, n, i) {
      var l = typeof t;
      if (l === "undefined" || l === "boolean") t = null;
      var s = !1;
      if (t === null) s = !0;
      else
        switch (l) {
          case "bigint":
          case "string":
          case "number":
            s = !0;
            break;
          case "object":
            switch (t.$$typeof) {
              case tc:
              case Eb:
                s = !0;
                break;
              case ch:
                return ((s = t._init), Jn(s(t._payload), e, a, n, i));
            }
        }
      if (s)
        return (
          (i = i(t)),
          (s = n === "" ? "." + Ir(t, 0) : n),
          sh(i)
            ? ((a = ""),
              s != null && (a = s.replace(oh, "$&/") + "/"),
              Jn(i, e, a, "", function (u) {
                return u;
              }))
            : i != null &&
              (ic(i) &&
                (i = Yb(
                  i,
                  a +
                    (i.key == null || (t && t.key === i.key)
                      ? ""
                      : ("" + i.key).replace(oh, "$&/") + "/") +
                    s,
                )),
              e.push(i)),
          1
        );
      s = 0;
      var o = n === "" ? "." : n + ":";
      if (sh(t))
        for (var c = 0; c < t.length; c++)
          ((n = t[c]), (l = o + Ir(n, c)), (s += Jn(n, e, a, l, i)));
      else if (((c = Hb(t)), typeof c === "function"))
        for (t = c.call(t), c = 0; !(n = t.next()).done;)
          ((n = n.value), (l = o + Ir(n, c++)), (s += Jn(n, e, a, l, i)));
      else if (l === "object") {
        if (typeof t.then === "function") return Jn(Bb(t), e, a, n, i);
        throw (
          (e = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return s;
    }
    function Rs(t, e, a) {
      if (t == null) return t;
      var n = [],
        i = 0;
      return (
        Jn(t, n, "", "", function (l) {
          return e.call(a, l, i++);
        }),
        n
      );
    }
    function Qb(t) {
      if (t._status === -1) {
        var e = t._result;
        ((e = e()),
          e.then(
            function (a) {
              if (t._status === 0 || t._status === -1)
                ((t._status = 1), (t._result = a));
            },
            function (a) {
              if (t._status === 0 || t._status === -1)
                ((t._status = 2), (t._result = a));
            },
          ),
          t._status === -1 && ((t._status = 0), (t._result = e)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var rh =
        typeof reportError === "function"
          ? reportError
          : function (t) {
              if (
                typeof window === "object" &&
                typeof window.ErrorEvent === "function"
              ) {
                var e = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t === "object" &&
                    t !== null &&
                    typeof t.message === "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process === "object" &&
                typeof process.emit === "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      Lb = {
        map: Rs,
        forEach: function (t, e, a) {
          Rs(
            t,
            function () {
              e.apply(this, arguments);
            },
            a,
          );
        },
        count: function (t) {
          var e = 0;
          return (
            Rs(t, function () {
              e++;
            }),
            e
          );
        },
        toArray: function (t) {
          return (
            Rs(t, function (e) {
              return e;
            }) || []
          );
        },
        only: function (t) {
          if (!ic(t))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return t;
        },
      };
    Q.Activity = Db;
    Q.Children = Lb;
    Q.Component = Wn;
    Q.Fragment = Tb;
    Q.Profiler = zb;
    Q.PureComponent = ec;
    Q.StrictMode = Cb;
    Q.Suspense = Ab;
    Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ut;
    Q.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return ut.H.useMemoCache(t);
      },
    };
    Q.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    Q.cacheSignal = function () {
      return null;
    };
    Q.cloneElement = function (t, e, a) {
      if (t === null || t === void 0)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var n = fh({}, t.props),
        i = t.key;
      if (e != null)
        for (l in (e.key !== void 0 && (i = "" + e.key), e))
          !ph.call(e, l) ||
            l === "key" ||
            l === "__self" ||
            l === "__source" ||
            (l === "ref" && e.ref === void 0) ||
            (n[l] = e[l]);
      var l = arguments.length - 2;
      if (l === 1) n.children = a;
      else if (1 < l) {
        for (var s = Array(l), o = 0; o < l; o++) s[o] = arguments[o + 2];
        n.children = s;
      }
      return nc(t.type, i, n);
    };
    Q.createContext = function (t) {
      return (
        (t = {
          $$typeof: jb,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: Ob, _context: t }),
        t
      );
    };
    Q.createElement = function (t, e, a) {
      var n,
        i = {},
        l = null;
      if (e != null)
        for (n in (e.key !== void 0 && (l = "" + e.key), e))
          ph.call(e, n) &&
            n !== "key" &&
            n !== "__self" &&
            n !== "__source" &&
            (i[n] = e[n]);
      var s = arguments.length - 2;
      if (s === 1) i.children = a;
      else if (1 < s) {
        for (var o = Array(s), c = 0; c < s; c++) o[c] = arguments[c + 2];
        i.children = o;
      }
      if (t && t.defaultProps)
        for (n in ((s = t.defaultProps), s)) i[n] === void 0 && (i[n] = s[n]);
      return nc(t, l, i);
    };
    Q.createRef = function () {
      return { current: null };
    };
    Q.forwardRef = function (t) {
      return { $$typeof: qb, render: t };
    };
    Q.isValidElement = ic;
    Q.lazy = function (t) {
      return { $$typeof: ch, _payload: { _status: -1, _result: t }, _init: Qb };
    };
    Q.memo = function (t, e) {
      return { $$typeof: Rb, type: t, compare: e === void 0 ? null : e };
    };
    Q.startTransition = function (t) {
      var e = ut.T,
        a = {};
      ut.T = a;
      try {
        var n = t(),
          i = ut.S;
        (i !== null && i(a, n),
          typeof n === "object" &&
            n !== null &&
            typeof n.then === "function" &&
            n.then(Pr, rh));
      } catch (l) {
        rh(l);
      } finally {
        (e !== null && a.types !== null && (e.types = a.types), (ut.T = e));
      }
    };
    Q.unstable_useCacheRefresh = function () {
      return ut.H.useCacheRefresh();
    };
    Q.use = function (t) {
      return ut.H.use(t);
    };
    Q.useActionState = function (t, e, a) {
      return ut.H.useActionState(t, e, a);
    };
    Q.useCallback = function (t, e) {
      return ut.H.useCallback(t, e);
    };
    Q.useContext = function (t) {
      return ut.H.useContext(t);
    };
    Q.useDebugValue = function () {};
    Q.useDeferredValue = function (t, e) {
      return ut.H.useDeferredValue(t, e);
    };
    Q.useEffect = function (t, e) {
      return ut.H.useEffect(t, e);
    };
    Q.useEffectEvent = function (t) {
      return ut.H.useEffectEvent(t);
    };
    Q.useId = function () {
      return ut.H.useId();
    };
    Q.useImperativeHandle = function (t, e, a) {
      return ut.H.useImperativeHandle(t, e, a);
    };
    Q.useInsertionEffect = function (t, e) {
      return ut.H.useInsertionEffect(t, e);
    };
    Q.useLayoutEffect = function (t, e) {
      return ut.H.useLayoutEffect(t, e);
    };
    Q.useMemo = function (t, e) {
      return ut.H.useMemo(t, e);
    };
    Q.useOptimistic = function (t, e) {
      return ut.H.useOptimistic(t, e);
    };
    Q.useReducer = function (t, e, a) {
      return ut.H.useReducer(t, e, a);
    };
    Q.useRef = function (t) {
      return ut.H.useRef(t);
    };
    Q.useState = function (t) {
      return ut.H.useState(t);
    };
    Q.useSyncExternalStore = function (t, e, a) {
      return ut.H.useSyncExternalStore(t, e, a);
    };
    Q.useTransition = function () {
      return ut.H.useTransition();
    };
    Q.version = "19.2.5";
  });
  var ee = Ze(function (Gb, gh) {
    gh.exports = mh();
  });
  var yh = Ze(function (Ds) {
    var Xb = Symbol.for("react.transitional.element"),
      Zb = Symbol.for("react.fragment");
    function bh(t, e, a) {
      var n = null;
      if (
        (a !== void 0 && (n = "" + a),
        e.key !== void 0 && (n = "" + e.key),
        "key" in e)
      ) {
        a = {};
        for (var i in e) i !== "key" && (a[i] = e[i]);
      } else a = e;
      return (
        (e = a.ref),
        {
          $$typeof: Xb,
          type: t,
          key: n,
          ref: e !== void 0 ? e : null,
          props: a,
        }
      );
    }
    Ds.Fragment = Zb;
    Ds.jsx = bh;
    Ds.jsxs = bh;
  });
  var _t = Ze(function (Kb, vh) {
    vh.exports = yh();
  });
  var Qh = Ze(function (gt) {
    function uc(t, e) {
      var a = t.length;
      t.push(e);
      t: for (; 0 < a;) {
        var n = (a - 1) >>> 1,
          i = t[n];
        if (0 < Us(i, e)) ((t[n] = e), (t[a] = i), (a = n));
        else break t;
      }
    }
    function Je(t) {
      return t.length === 0 ? null : t[0];
    }
    function Gs(t) {
      if (t.length === 0) return null;
      var e = t[0],
        a = t.pop();
      if (a !== e) {
        t[0] = a;
        t: for (var n = 0, i = t.length, l = i >>> 1; n < l;) {
          var s = 2 * (n + 1) - 1,
            o = t[s],
            c = s + 1,
            u = t[c];
          if (0 > Us(o, a))
            c < i && 0 > Us(u, o)
              ? ((t[n] = u), (t[c] = a), (n = c))
              : ((t[n] = o), (t[s] = a), (n = s));
          else if (c < i && 0 > Us(u, a)) ((t[n] = u), (t[c] = a), (n = c));
          else break t;
        }
      }
      return e;
    }
    function Us(t, e) {
      var a = t.sortIndex - e.sortIndex;
      return a !== 0 ? a : t.id - e.id;
    }
    gt.unstable_now = void 0;
    if (
      typeof performance === "object" &&
      typeof performance.now === "function"
    )
      ((fc = performance),
        (gt.unstable_now = function () {
          return fc.now();
        }));
    else
      ((Bs = Date),
        (dc = Bs.now()),
        (gt.unstable_now = function () {
          return Bs.now() - dc;
        }));
    var fc,
      Bs,
      dc,
      oa = [],
      za = [],
      ry = 1,
      Me = null,
      Jt = 3,
      hc = !1,
      al = !1,
      nl = !1,
      mc = !1,
      Dh = typeof setTimeout === "function" ? setTimeout : null,
      Hh = typeof clearTimeout === "function" ? clearTimeout : null,
      Rh = typeof setImmediate < "u" ? setImmediate : null;
    function Qs(t) {
      for (var e = Je(za); e !== null;) {
        if (e.callback === null) Gs(za);
        else if (e.startTime <= t)
          (Gs(za), (e.sortIndex = e.expirationTime), uc(oa, e));
        else break;
        e = Je(za);
      }
    }
    function gc(t) {
      if (((nl = !1), Qs(t), !al))
        if (Je(oa) !== null) ((al = !0), Pn || ((Pn = !0), In()));
        else {
          var e = Je(za);
          e !== null && bc(gc, e.startTime - t);
        }
    }
    var Pn = !1,
      il = -1,
      Yh = 5,
      Uh = -1;
    function Bh() {
      return mc ? !0 : gt.unstable_now() - Uh < Yh ? !1 : !0;
    }
    function cc() {
      if (((mc = !1), Pn)) {
        var t = gt.unstable_now();
        Uh = t;
        var e = !0;
        try {
          t: {
            ((al = !1), nl && ((nl = !1), Hh(il), (il = -1)), (hc = !0));
            var a = Jt;
            try {
              e: {
                Qs(t);
                for (
                  Me = Je(oa);
                  Me !== null && !(Me.expirationTime > t && Bh());
                ) {
                  var n = Me.callback;
                  if (typeof n === "function") {
                    ((Me.callback = null), (Jt = Me.priorityLevel));
                    var i = n(Me.expirationTime <= t);
                    if (((t = gt.unstable_now()), typeof i === "function")) {
                      ((Me.callback = i), Qs(t), (e = !0));
                      break e;
                    }
                    (Me === Je(oa) && Gs(oa), Qs(t));
                  } else Gs(oa);
                  Me = Je(oa);
                }
                if (Me !== null) e = !0;
                else {
                  var l = Je(za);
                  (l !== null && bc(gc, l.startTime - t), (e = !1));
                }
              }
              break t;
            } finally {
              ((Me = null), (Jt = a), (hc = !1));
            }
            e = void 0;
          }
        } finally {
          e ? In() : (Pn = !1);
        }
      }
    }
    var In;
    if (typeof Rh === "function")
      In = function () {
        Rh(cc);
      };
    else if (typeof MessageChannel < "u")
      ((Ls = new MessageChannel()),
        (pc = Ls.port2),
        (Ls.port1.onmessage = cc),
        (In = function () {
          pc.postMessage(null);
        }));
    else
      In = function () {
        Dh(cc, 0);
      };
    var Ls, pc;
    function bc(t, e) {
      il = Dh(function () {
        t(gt.unstable_now());
      }, e);
    }
    gt.unstable_IdlePriority = 5;
    gt.unstable_ImmediatePriority = 1;
    gt.unstable_LowPriority = 4;
    gt.unstable_NormalPriority = 3;
    gt.unstable_Profiling = null;
    gt.unstable_UserBlockingPriority = 2;
    gt.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    gt.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (Yh = 0 < t ? Math.floor(1000 / t) : 5);
    };
    gt.unstable_getCurrentPriorityLevel = function () {
      return Jt;
    };
    gt.unstable_next = function (t) {
      switch (Jt) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = Jt;
      }
      var a = Jt;
      Jt = e;
      try {
        return t();
      } finally {
        Jt = a;
      }
    };
    gt.unstable_requestPaint = function () {
      mc = !0;
    };
    gt.unstable_runWithPriority = function (t, e) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var a = Jt;
      Jt = t;
      try {
        return e();
      } finally {
        Jt = a;
      }
    };
    gt.unstable_scheduleCallback = function (t, e, a) {
      var n = gt.unstable_now();
      switch (
        (typeof a === "object" && a !== null
          ? ((a = a.delay), (a = typeof a === "number" && 0 < a ? n + a : n))
          : (a = n),
        t)
      ) {
        case 1:
          var i = -1;
          break;
        case 2:
          i = 250;
          break;
        case 5:
          i = 1073741823;
          break;
        case 4:
          i = 1e4;
          break;
        default:
          i = 5000;
      }
      return (
        (i = a + i),
        (t = {
          id: ry++,
          callback: e,
          priorityLevel: t,
          startTime: a,
          expirationTime: i,
          sortIndex: -1,
        }),
        a > n
          ? ((t.sortIndex = a),
            uc(za, t),
            Je(oa) === null &&
              t === Je(za) &&
              (nl ? (Hh(il), (il = -1)) : (nl = !0), bc(gc, a - n)))
          : ((t.sortIndex = i),
            uc(oa, t),
            al || hc || ((al = !0), Pn || ((Pn = !0), In()))),
        t
      );
    };
    gt.unstable_shouldYield = Bh;
    gt.unstable_wrapCallback = function (t) {
      var e = Jt;
      return function () {
        var a = Jt;
        Jt = e;
        try {
          return t.apply(this, arguments);
        } finally {
          Jt = a;
        }
      };
    };
  });
  var Gh = Ze(function (cy, Lh) {
    Lh.exports = Qh();
  });
  var Zh = Ze(function (Pt) {
    var uy = ee();
    function Xh(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          e += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Oa() {}
    var It = {
        d: {
          f: Oa,
          r: function () {
            throw Error(Xh(522));
          },
          D: Oa,
          C: Oa,
          L: Oa,
          m: Oa,
          X: Oa,
          S: Oa,
          M: Oa,
        },
        p: 0,
        findDOMNode: null,
      },
      fy = Symbol.for("react.portal");
    function dy(t, e, a) {
      var n =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: fy,
        key: n == null ? null : "" + n,
        children: t,
        containerInfo: e,
        implementation: a,
      };
    }
    var ll = uy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Xs(t, e) {
      if (t === "font") return "";
      if (typeof e === "string") return e === "use-credentials" ? e : "";
    }
    Pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = It;
    Pt.createPortal = function (t, e) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
        throw Error(Xh(299));
      return dy(t, e, null, a);
    };
    Pt.flushSync = function (t) {
      var e = ll.T,
        a = It.p;
      try {
        if (((ll.T = null), (It.p = 2), t)) return t();
      } finally {
        ((ll.T = e), (It.p = a), It.d.f());
      }
    };
    Pt.preconnect = function (t, e) {
      typeof t === "string" &&
        (e
          ? ((e = e.crossOrigin),
            (e =
              typeof e === "string"
                ? e === "use-credentials"
                  ? e
                  : ""
                : void 0))
          : (e = null),
        It.d.C(t, e));
    };
    Pt.prefetchDNS = function (t) {
      typeof t === "string" && It.d.D(t);
    };
    Pt.preinit = function (t, e) {
      if (typeof t === "string" && e && typeof e.as === "string") {
        var a = e.as,
          n = Xs(a, e.crossOrigin),
          i = typeof e.integrity === "string" ? e.integrity : void 0,
          l = typeof e.fetchPriority === "string" ? e.fetchPriority : void 0;
        a === "style"
          ? It.d.S(
              t,
              typeof e.precedence === "string" ? e.precedence : void 0,
              { crossOrigin: n, integrity: i, fetchPriority: l },
            )
          : a === "script" &&
            It.d.X(t, {
              crossOrigin: n,
              integrity: i,
              fetchPriority: l,
              nonce: typeof e.nonce === "string" ? e.nonce : void 0,
            });
      }
    };
    Pt.preinitModule = function (t, e) {
      if (typeof t === "string")
        if (typeof e === "object" && e !== null) {
          if (e.as == null || e.as === "script") {
            var a = Xs(e.as, e.crossOrigin);
            It.d.M(t, {
              crossOrigin: a,
              integrity: typeof e.integrity === "string" ? e.integrity : void 0,
              nonce: typeof e.nonce === "string" ? e.nonce : void 0,
            });
          }
        } else e == null && It.d.M(t);
    };
    Pt.preload = function (t, e) {
      if (
        typeof t === "string" &&
        typeof e === "object" &&
        e !== null &&
        typeof e.as === "string"
      ) {
        var a = e.as,
          n = Xs(a, e.crossOrigin);
        It.d.L(t, a, {
          crossOrigin: n,
          integrity: typeof e.integrity === "string" ? e.integrity : void 0,
          nonce: typeof e.nonce === "string" ? e.nonce : void 0,
          type: typeof e.type === "string" ? e.type : void 0,
          fetchPriority:
            typeof e.fetchPriority === "string" ? e.fetchPriority : void 0,
          referrerPolicy:
            typeof e.referrerPolicy === "string" ? e.referrerPolicy : void 0,
          imageSrcSet:
            typeof e.imageSrcSet === "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes === "string" ? e.imageSizes : void 0,
          media: typeof e.media === "string" ? e.media : void 0,
        });
      }
    };
    Pt.preloadModule = function (t, e) {
      if (typeof t === "string")
        if (e) {
          var a = Xs(e.as, e.crossOrigin);
          It.d.m(t, {
            as: typeof e.as === "string" && e.as !== "script" ? e.as : void 0,
            crossOrigin: a,
            integrity: typeof e.integrity === "string" ? e.integrity : void 0,
          });
        } else It.d.m(t);
    };
    Pt.requestFormReset = function (t) {
      It.d.r(t);
    };
    Pt.unstable_batchedUpdates = function (t, e) {
      return t(e);
    };
    Pt.useFormState = function (t, e, a) {
      return ll.H.useFormState(t, e, a);
    };
    Pt.useFormStatus = function () {
      return ll.H.useHostTransitionStatus();
    };
    Pt.version = "19.2.5";
  });
  var $h = Ze(function (hy, Vh) {
    function Kh() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function"
      )
        return;
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kh);
      } catch (t) {
        console.error(t);
      }
    }
    (Kh(), (Vh.exports = Zh()));
  });
  var ig = Ze(function (hr) {
    var At = Gh(),
      yp = ee(),
      py = $h();
    function _(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          e += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function vp(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function $l(t) {
      var e = t,
        a = t;
      if (t.alternate) for (; e.return;) e = e.return;
      else {
        t = e;
        do ((e = t), (e.flags & 4098) !== 0 && (a = e.return), (t = e.return));
        while (t);
      }
      return e.tag === 3 ? a : null;
    }
    function xp(t) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function wp(t) {
      if (t.tag === 31) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function Jh(t) {
      if ($l(t) !== t) throw Error(_(188));
    }
    function my(t) {
      var e = t.alternate;
      if (!e) {
        if (((e = $l(t)), e === null)) throw Error(_(188));
        return e !== t ? null : t;
      }
      for (var a = t, n = e; ;) {
        var i = a.return;
        if (i === null) break;
        var l = i.alternate;
        if (l === null) {
          if (((n = i.return), n !== null)) {
            a = n;
            continue;
          }
          break;
        }
        if (i.child === l.child) {
          for (l = i.child; l;) {
            if (l === a) return (Jh(i), t);
            if (l === n) return (Jh(i), e);
            l = l.sibling;
          }
          throw Error(_(188));
        }
        if (a.return !== n.return) ((a = i), (n = l));
        else {
          for (var s = !1, o = i.child; o;) {
            if (o === a) {
              ((s = !0), (a = i), (n = l));
              break;
            }
            if (o === n) {
              ((s = !0), (n = i), (a = l));
              break;
            }
            o = o.sibling;
          }
          if (!s) {
            for (o = l.child; o;) {
              if (o === a) {
                ((s = !0), (a = l), (n = i));
                break;
              }
              if (o === n) {
                ((s = !0), (n = l), (a = i));
                break;
              }
              o = o.sibling;
            }
            if (!s) throw Error(_(189));
          }
        }
        if (a.alternate !== n) throw Error(_(190));
      }
      if (a.tag !== 3) throw Error(_(188));
      return a.stateNode.current === a ? t : e;
    }
    function _p(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t;
      for (t = t.child; t !== null;) {
        if (((e = _p(t)), e !== null)) return e;
        t = t.sibling;
      }
      return null;
    }
    var ht = Object.assign,
      gy = Symbol.for("react.element"),
      Zs = Symbol.for("react.transitional.element"),
      dl = Symbol.for("react.portal"),
      li = Symbol.for("react.fragment"),
      Sp = Symbol.for("react.strict_mode"),
      Wc = Symbol.for("react.profiler"),
      Np = Symbol.for("react.consumer"),
      ma = Symbol.for("react.context"),
      Vu = Symbol.for("react.forward_ref"),
      Fc = Symbol.for("react.suspense"),
      Ic = Symbol.for("react.suspense_list"),
      $u = Symbol.for("react.memo"),
      ja = Symbol.for("react.lazy"),
      Pc = Symbol.for("react.activity"),
      by = Symbol.for("react.memo_cache_sentinel"),
      Wh = Symbol.iterator;
    function sl(t) {
      if (t === null || typeof t !== "object") return null;
      return (
        (t = (Wh && t[Wh]) || t["@@iterator"]),
        typeof t === "function" ? t : null
      );
    }
    var yy = Symbol.for("react.client.reference");
    function tu(t) {
      if (t == null) return null;
      if (typeof t === "function")
        return t.$$typeof === yy ? null : t.displayName || t.name || null;
      if (typeof t === "string") return t;
      switch (t) {
        case li:
          return "Fragment";
        case Wc:
          return "Profiler";
        case Sp:
          return "StrictMode";
        case Fc:
          return "Suspense";
        case Ic:
          return "SuspenseList";
        case Pc:
          return "Activity";
      }
      if (typeof t === "object")
        switch (t.$$typeof) {
          case dl:
            return "Portal";
          case ma:
            return t.displayName || "Context";
          case Np:
            return (t._context.displayName || "Context") + ".Consumer";
          case Vu:
            var e = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = e.displayName || e.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case $u:
            return (
              (e = t.displayName || null),
              e !== null ? e : tu(t.type) || "Memo"
            );
          case ja:
            ((e = t._payload), (t = t._init));
            try {
              return tu(t(e));
            } catch (a) {}
        }
      return null;
    }
    var hl = Array.isArray,
      U = yp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      et = py.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      wn = { pending: !1, data: null, method: null, action: null },
      eu = [],
      si = -1;
    function ta(t) {
      return { current: t };
    }
    function Bt(t) {
      0 > si || ((t.current = eu[si]), (eu[si] = null), si--);
    }
    function ct(t, e) {
      (si++, (eu[si] = t.current), (t.current = e));
    }
    var Pe = ta(null),
      Al = ta(null),
      Ga = ta(null),
      _o = ta(null);
    function So(t, e) {
      switch ((ct(Ga, e), ct(Al, t), ct(Pe, null), e.nodeType)) {
        case 9:
        case 11:
          t = (t = e.documentElement) ? ((t = t.namespaceURI) ? ep(t) : 0) : 0;
          break;
        default:
          if (((t = e.tagName), (e = e.namespaceURI)))
            ((e = ep(e)), (t = X1(e, t)));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      (Bt(Pe), ct(Pe, t));
    }
    function Ni() {
      (Bt(Pe), Bt(Al), Bt(Ga));
    }
    function au(t) {
      t.memoizedState !== null && ct(_o, t);
      var e = Pe.current,
        a = X1(e, t.type);
      e !== a && (ct(Al, t), ct(Pe, a));
    }
    function No(t) {
      (Al.current === t && (Bt(Pe), Bt(Al)),
        _o.current === t && (Bt(_o), (Zl._currentValue = wn)));
    }
    var yc, Fh;
    function gn(t) {
      if (yc === void 0)
        try {
          throw Error();
        } catch (a) {
          var e = a.stack.trim().match(/\n( *(at )?)/);
          ((yc = (e && e[1]) || ""),
            (Fh =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        yc +
        t +
        Fh
      );
    }
    var vc = !1;
    function xc(t, e) {
      if (!t || vc) return "";
      vc = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var n = {
          DetermineComponentFrameRoot: function () {
            try {
              if (e) {
                var b = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(b.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect === "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(b, []);
                  } catch (g) {
                    var p = g;
                  }
                  Reflect.construct(t, [], b);
                } else {
                  try {
                    b.call();
                  } catch (g) {
                    p = g;
                  }
                  t.call(b.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (g) {
                  p = g;
                }
                (b = t()) &&
                  typeof b.catch === "function" &&
                  b.catch(function () {});
              }
            } catch (g) {
              if (g && p && typeof g.stack === "string")
                return [g.stack, p.stack];
            }
            return [null, null];
          },
        };
        n.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var i = Object.getOwnPropertyDescriptor(
          n.DetermineComponentFrameRoot,
          "name",
        );
        i &&
          i.configurable &&
          Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var l = n.DetermineComponentFrameRoot(),
          s = l[0],
          o = l[1];
        if (s && o) {
          var c = s.split(`
`),
            u = o.split(`
`);
          for (
            i = n = 0;
            n < c.length && !c[n].includes("DetermineComponentFrameRoot");
          )
            n++;
          for (; i < u.length && !u[i].includes("DetermineComponentFrameRoot");)
            i++;
          if (n === c.length || i === u.length)
            for (
              n = c.length - 1, i = u.length - 1;
              1 <= n && 0 <= i && c[n] !== u[i];
            )
              i--;
          for (; 1 <= n && 0 <= i; n--, i--)
            if (c[n] !== u[i]) {
              if (n !== 1 || i !== 1)
                do
                  if ((n--, i--, 0 > i || c[n] !== u[i])) {
                    var d =
                      `
` + c[n].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        d.includes("<anonymous>") &&
                        (d = d.replace("<anonymous>", t.displayName)),
                      d
                    );
                  }
                while (1 <= n && 0 <= i);
              break;
            }
        }
      } finally {
        ((vc = !1), (Error.prepareStackTrace = a));
      }
      return (a = t ? t.displayName || t.name : "") ? gn(a) : "";
    }
    function vy(t, e) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return gn(t.type);
        case 16:
          return gn("Lazy");
        case 13:
          return t.child !== e && e !== null
            ? gn("Suspense Fallback")
            : gn("Suspense");
        case 19:
          return gn("SuspenseList");
        case 0:
        case 15:
          return xc(t.type, !1);
        case 11:
          return xc(t.type.render, !1);
        case 1:
          return xc(t.type, !0);
        case 31:
          return gn("Activity");
        default:
          return "";
      }
    }
    function Ih(t) {
      try {
        var e = "",
          a = null;
        do ((e += vy(t, a)), (a = t), (t = t.return));
        while (t);
        return e;
      } catch (n) {
        return (
          `
Error generating stack: ` +
          n.message +
          `
` +
          n.stack
        );
      }
    }
    var nu = Object.prototype.hasOwnProperty,
      {
        unstable_scheduleCallback: Ju,
        unstable_cancelCallback: wc,
        unstable_shouldYield: xy,
        unstable_requestPaint: wy,
        unstable_now: me,
        unstable_getCurrentPriorityLevel: _y,
        unstable_ImmediatePriority: kp,
        unstable_UserBlockingPriority: Mp,
        unstable_NormalPriority: ko,
        unstable_LowPriority: Sy,
        unstable_IdlePriority: Ep,
        log: Ny,
        unstable_setDisableYieldValue: ky,
      } = At,
      Jl = null,
      ge = null;
    function Ya(t) {
      if (
        (typeof Ny === "function" && ky(t),
        ge && typeof ge.setStrictMode === "function")
      )
        try {
          ge.setStrictMode(Jl, t);
        } catch (e) {}
    }
    var be = Math.clz32 ? Math.clz32 : Ty,
      { log: My, LN2: Ey } = Math;
    function Ty(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((My(t) / Ey) | 0)) | 0);
    }
    var Ks = 256,
      Vs = 262144,
      $s = 4194304;
    function bn(t) {
      var e = t & 42;
      if (e !== 0) return e;
      switch (t & -t) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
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
          return t & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return t;
      }
    }
    function Fo(t, e, a) {
      var n = t.pendingLanes;
      if (n === 0) return 0;
      var i = 0,
        l = t.suspendedLanes,
        s = t.pingedLanes;
      t = t.warmLanes;
      var o = n & 134217727;
      return (
        o !== 0
          ? ((n = o & ~l),
            n !== 0
              ? (i = bn(n))
              : ((s &= o),
                s !== 0
                  ? (i = bn(s))
                  : a || ((a = o & ~t), a !== 0 && (i = bn(a)))))
          : ((o = n & ~l),
            o !== 0
              ? (i = bn(o))
              : s !== 0
                ? (i = bn(s))
                : a || ((a = n & ~t), a !== 0 && (i = bn(a)))),
        i === 0
          ? 0
          : e !== 0 &&
              e !== i &&
              (e & l) === 0 &&
              ((l = i & -i),
              (a = e & -e),
              l >= a || (l === 32 && (a & 4194048) !== 0))
            ? e
            : i
      );
    }
    function Wl(t, e) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
    }
    function Cy(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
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
        case 2097152:
          return e + 5000;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Tp() {
      var t = $s;
      return (($s <<= 1), ($s & 62914560) === 0 && ($s = 4194304), t);
    }
    function _c(t) {
      for (var e = [], a = 0; 31 > a; a++) e.push(t);
      return e;
    }
    function Fl(t, e) {
      ((t.pendingLanes |= e),
        e !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function zy(t, e, a, n, i, l) {
      var s = t.pendingLanes;
      ((t.pendingLanes = a),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= a),
        (t.entangledLanes &= a),
        (t.errorRecoveryDisabledLanes &= a),
        (t.shellSuspendCounter = 0));
      var { entanglements: o, expirationTimes: c, hiddenUpdates: u } = t;
      for (a = s & ~a; 0 < a;) {
        var d = 31 - be(a),
          b = 1 << d;
        ((o[d] = 0), (c[d] = -1));
        var p = u[d];
        if (p !== null)
          for (u[d] = null, d = 0; d < p.length; d++) {
            var g = p[d];
            g !== null && (g.lane &= -536870913);
          }
        a &= ~b;
      }
      (n !== 0 && Cp(t, n, 0),
        l !== 0 &&
          i === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= l & ~(s & ~e)));
    }
    function Cp(t, e, a) {
      ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
      var n = 31 - be(e);
      ((t.entangledLanes |= e),
        (t.entanglements[n] = t.entanglements[n] | 1073741824 | (a & 261930)));
    }
    function zp(t, e) {
      var a = (t.entangledLanes |= e);
      for (t = t.entanglements; a;) {
        var n = 31 - be(a),
          i = 1 << n;
        ((i & e) | (t[n] & e) && (t[n] |= e), (a &= ~i));
      }
    }
    function Op(t, e) {
      var a = e & -e;
      return (
        (a = (a & 42) !== 0 ? 1 : Wu(a)),
        (a & (t.suspendedLanes | e)) !== 0 ? 0 : a
      );
    }
    function Wu(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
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
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function Fu(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function jp() {
      var t = et.p;
      if (t !== 0) return t;
      return ((t = window.event), t === void 0 ? 32 : eg(t.type));
    }
    function Ph(t, e) {
      var a = et.p;
      try {
        return ((et.p = t), e());
      } finally {
        et.p = a;
      }
    }
    var an = Math.random().toString(36).slice(2),
      Xt = "__reactFiber$" + an,
      oe = "__reactProps$" + an,
      Ri = "__reactContainer$" + an,
      iu = "__reactEvents$" + an,
      Oy = "__reactListeners$" + an,
      jy = "__reactHandles$" + an,
      t0 = "__reactResources$" + an,
      Il = "__reactMarker$" + an;
    function Iu(t) {
      (delete t[Xt], delete t[oe], delete t[iu], delete t[Oy], delete t[jy]);
    }
    function oi(t) {
      var e = t[Xt];
      if (e) return e;
      for (var a = t.parentNode; a;) {
        if ((e = a[Ri] || a[Xt])) {
          if (
            ((a = e.alternate),
            e.child !== null || (a !== null && a.child !== null))
          )
            for (t = sp(t); t !== null;) {
              if ((a = t[Xt])) return a;
              t = sp(t);
            }
          return e;
        }
        ((t = a), (a = t.parentNode));
      }
      return null;
    }
    function Di(t) {
      if ((t = t[Xt] || t[Ri])) {
        var e = t.tag;
        if (
          e === 5 ||
          e === 6 ||
          e === 13 ||
          e === 31 ||
          e === 26 ||
          e === 27 ||
          e === 3
        )
          return t;
      }
      return null;
    }
    function pl(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
      throw Error(_(33));
    }
    function bi(t) {
      var e = t[t0];
      return (
        e ||
          (e = t[t0] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        e
      );
    }
    function Ut(t) {
      t[Il] = !0;
    }
    var qp = new Set(),
      Ap = {};
    function On(t, e) {
      (ki(t, e), ki(t + "Capture", e));
    }
    function ki(t, e) {
      Ap[t] = e;
      for (t = 0; t < e.length; t++) qp.add(e[t]);
    }
    var qy = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      e0 = {},
      a0 = {};
    function Ay(t) {
      if (nu.call(a0, t)) return !0;
      if (nu.call(e0, t)) return !1;
      if (qy.test(t)) return (a0[t] = !0);
      return ((e0[t] = !0), !1);
    }
    function lo(t, e, a) {
      if (Ay(e))
        if (a === null) t.removeAttribute(e);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(e);
              return;
            case "boolean":
              var n = e.toLowerCase().slice(0, 5);
              if (n !== "data-" && n !== "aria-") {
                t.removeAttribute(e);
                return;
              }
          }
          t.setAttribute(e, "" + a);
        }
    }
    function Js(t, e, a) {
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttribute(e, "" + a);
      }
    }
    function ra(t, e, a, n) {
      if (n === null) t.removeAttribute(a);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(a);
            return;
        }
        t.setAttributeNS(e, a, "" + n);
      }
    }
    function Te(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function Rp(t) {
      var e = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (e === "checkbox" || e === "radio")
      );
    }
    function Ry(t, e, a) {
      var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
      if (
        !t.hasOwnProperty(e) &&
        typeof n < "u" &&
        typeof n.get === "function" &&
        typeof n.set === "function"
      ) {
        var { get: i, set: l } = n;
        return (
          Object.defineProperty(t, e, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (s) {
              ((a = "" + s), l.call(this, s));
            },
          }),
          Object.defineProperty(t, e, { enumerable: n.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (s) {
              a = "" + s;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[e]);
            },
          }
        );
      }
    }
    function lu(t) {
      if (!t._valueTracker) {
        var e = Rp(t) ? "checked" : "value";
        t._valueTracker = Ry(t, e, "" + t[e]);
      }
    }
    function Dp(t) {
      if (!t) return !1;
      var e = t._valueTracker;
      if (!e) return !0;
      var a = e.getValue(),
        n = "";
      return (
        t && (n = Rp(t) ? (t.checked ? "true" : "false") : t.value),
        (t = n),
        t !== a ? (e.setValue(t), !0) : !1
      );
    }
    function Mo(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch (e) {
        return t.body;
      }
    }
    var Dy = /[\n"\\]/g;
    function Oe(t) {
      return t.replace(Dy, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function su(t, e, a, n, i, l, s, o) {
      if (
        ((t.name = ""),
        s != null &&
        typeof s !== "function" &&
        typeof s !== "symbol" &&
        typeof s !== "boolean"
          ? (t.type = s)
          : t.removeAttribute("type"),
        e != null)
      )
        if (s === "number") {
          if ((e === 0 && t.value === "") || t.value != e) t.value = "" + Te(e);
        } else t.value !== "" + Te(e) && (t.value = "" + Te(e));
      else (s !== "submit" && s !== "reset") || t.removeAttribute("value");
      (e != null
        ? ou(t, s, Te(e))
        : a != null
          ? ou(t, s, Te(a))
          : n != null && t.removeAttribute("value"),
        i == null && l != null && (t.defaultChecked = !!l),
        i != null &&
          (t.checked = i && typeof i !== "function" && typeof i !== "symbol"),
        o != null &&
        typeof o !== "function" &&
        typeof o !== "symbol" &&
        typeof o !== "boolean"
          ? (t.name = "" + Te(o))
          : t.removeAttribute("name"));
    }
    function Hp(t, e, a, n, i, l, s, o) {
      if (
        (l != null &&
          typeof l !== "function" &&
          typeof l !== "symbol" &&
          typeof l !== "boolean" &&
          (t.type = l),
        e != null || a != null)
      ) {
        if (!(
          (l !== "submit" && l !== "reset") ||
          (e !== void 0 && e !== null)
        )) {
          lu(t);
          return;
        }
        ((a = a != null ? "" + Te(a) : ""),
          (e = e != null ? "" + Te(e) : a),
          o || e === t.value || (t.value = e),
          (t.defaultValue = e));
      }
      ((n = n != null ? n : i),
        (n = typeof n !== "function" && typeof n !== "symbol" && !!n),
        (t.checked = o ? t.checked : !!n),
        (t.defaultChecked = !!n),
        s != null &&
          typeof s !== "function" &&
          typeof s !== "symbol" &&
          typeof s !== "boolean" &&
          (t.name = s),
        lu(t));
    }
    function ou(t, e, a) {
      (e === "number" && Mo(t.ownerDocument) === t) ||
        t.defaultValue === "" + a ||
        (t.defaultValue = "" + a);
    }
    function yi(t, e, a, n) {
      if (((t = t.options), e)) {
        e = {};
        for (var i = 0; i < a.length; i++) e["$" + a[i]] = !0;
        for (a = 0; a < t.length; a++)
          ((i = e.hasOwnProperty("$" + t[a].value)),
            t[a].selected !== i && (t[a].selected = i),
            i && n && (t[a].defaultSelected = !0));
      } else {
        ((a = "" + Te(a)), (e = null));
        for (i = 0; i < t.length; i++) {
          if (t[i].value === a) {
            ((t[i].selected = !0), n && (t[i].defaultSelected = !0));
            return;
          }
          e !== null || t[i].disabled || (e = t[i]);
        }
        e !== null && (e.selected = !0);
      }
    }
    function Yp(t, e, a) {
      if (
        e != null &&
        ((e = "" + Te(e)), e !== t.value && (t.value = e), a == null)
      ) {
        t.defaultValue !== e && (t.defaultValue = e);
        return;
      }
      t.defaultValue = a != null ? "" + Te(a) : "";
    }
    function Up(t, e, a, n) {
      if (e == null) {
        if (n != null) {
          if (a != null) throw Error(_(92));
          if (hl(n)) {
            if (1 < n.length) throw Error(_(93));
            n = n[0];
          }
          a = n;
        }
        (a == null && (a = ""), (e = a));
      }
      ((a = Te(e)),
        (t.defaultValue = a),
        (n = t.textContent),
        n === a && n !== "" && n !== null && (t.value = n),
        lu(t));
    }
    function Mi(t, e) {
      if (e) {
        var a = t.firstChild;
        if (a && a === t.lastChild && a.nodeType === 3) {
          a.nodeValue = e;
          return;
        }
      }
      t.textContent = e;
    }
    var Hy = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function n0(t, e, a) {
      var n = e.indexOf("--") === 0;
      a == null || typeof a === "boolean" || a === ""
        ? n
          ? t.setProperty(e, "")
          : e === "float"
            ? (t.cssFloat = "")
            : (t[e] = "")
        : n
          ? t.setProperty(e, a)
          : typeof a !== "number" || a === 0 || Hy.has(e)
            ? e === "float"
              ? (t.cssFloat = a)
              : (t[e] = ("" + a).trim())
            : (t[e] = a + "px");
    }
    function Bp(t, e, a) {
      if (e != null && typeof e !== "object") throw Error(_(62));
      if (((t = t.style), a != null)) {
        for (var n in a)
          !a.hasOwnProperty(n) ||
            (e != null && e.hasOwnProperty(n)) ||
            (n.indexOf("--") === 0
              ? t.setProperty(n, "")
              : n === "float"
                ? (t.cssFloat = "")
                : (t[n] = ""));
        for (var i in e)
          ((n = e[i]), e.hasOwnProperty(i) && a[i] !== n && n0(t, i, n));
      } else for (var l in e) e.hasOwnProperty(l) && n0(t, l, e[l]);
    }
    function Pu(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var Yy = new Map([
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
        ["xHeight", "x-height"],
      ]),
      Uy =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function so(t) {
      return Uy.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function ga() {}
    var ru = null;
    function tf(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var ri = null,
      vi = null;
    function i0(t) {
      var e = Di(t);
      if (e && (t = e.stateNode)) {
        var a = t[oe] || null;
        t: switch (((t = e.stateNode), e.type)) {
          case "input":
            if (
              (su(
                t,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name,
              ),
              (e = a.name),
              a.type === "radio" && e != null)
            ) {
              for (a = t; a.parentNode;) a = a.parentNode;
              a = a.querySelectorAll(
                'input[name="' + Oe("" + e) + '"][type="radio"]',
              );
              for (e = 0; e < a.length; e++) {
                var n = a[e];
                if (n !== t && n.form === t.form) {
                  var i = n[oe] || null;
                  if (!i) throw Error(_(90));
                  su(
                    n,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (e = 0; e < a.length; e++)
                ((n = a[e]), n.form === t.form && Dp(n));
            }
            break t;
          case "textarea":
            Yp(t, a.value, a.defaultValue);
            break t;
          case "select":
            ((e = a.value), e != null && yi(t, !!a.multiple, e, !1));
        }
      }
    }
    var Sc = !1;
    function Qp(t, e, a) {
      if (Sc) return t(e, a);
      Sc = !0;
      try {
        var n = t(e);
        return n;
      } finally {
        if (((Sc = !1), ri !== null || vi !== null)) {
          if ((cr(), ri && ((e = ri), (t = vi), (vi = ri = null), i0(e), t)))
            for (e = 0; e < t.length; e++) i0(t[e]);
        }
      }
    }
    function Rl(t, e) {
      var a = t.stateNode;
      if (a === null) return null;
      var n = a[oe] || null;
      if (n === null) return null;
      a = n[e];
      t: switch (e) {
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
          ((n = !n.disabled) ||
            ((t = t.type),
            (n = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !n));
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (a && typeof a !== "function") throw Error(_(231, e, typeof a));
      return a;
    }
    var wa = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      cu = !1;
    if (wa)
      try {
        ((yn = {}),
          Object.defineProperty(yn, "passive", {
            get: function () {
              cu = !0;
            },
          }),
          window.addEventListener("test", yn, yn),
          window.removeEventListener("test", yn, yn));
      } catch (t) {
        cu = !1;
      }
    var yn,
      Ua = null,
      ef = null,
      oo = null;
    function Lp() {
      if (oo) return oo;
      var t,
        e = ef,
        a = e.length,
        n,
        i = "value" in Ua ? Ua.value : Ua.textContent,
        l = i.length;
      for (t = 0; t < a && e[t] === i[t]; t++);
      var s = a - t;
      for (n = 1; n <= s && e[a - n] === i[l - n]; n++);
      return (oo = i.slice(t, 1 < n ? 1 - n : void 0));
    }
    function ro(t) {
      var e = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
          : (t = e),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function Ws() {
      return !0;
    }
    function l0() {
      return !1;
    }
    function re(t) {
      function e(a, n, i, l, s) {
        ((this._reactName = a),
          (this._targetInst = i),
          (this.type = n),
          (this.nativeEvent = l),
          (this.target = s),
          (this.currentTarget = null));
        for (var o in t)
          t.hasOwnProperty(o) && ((a = t[o]), (this[o] = a ? a(l) : l[o]));
        return (
          (this.isDefaultPrevented = (
            l.defaultPrevented != null
              ? l.defaultPrevented
              : l.returnValue === !1
          )
            ? Ws
            : l0),
          (this.isPropagationStopped = l0),
          this
        );
      }
      return (
        ht(e.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue !== "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = Ws));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble !== "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = Ws));
          },
          persist: function () {},
          isPersistent: Ws,
        }),
        e
      );
    }
    var jn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Io = re(jn),
      Pl = ht({}, jn, { view: 0, detail: 0 }),
      By = re(Pl),
      Nc,
      kc,
      ol,
      Po = ht({}, Pl, {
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
        getModifierState: af,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          if ("movementX" in t) return t.movementX;
          return (
            t !== ol &&
              (ol && t.type === "mousemove"
                ? ((Nc = t.screenX - ol.screenX), (kc = t.screenY - ol.screenY))
                : (kc = Nc = 0),
              (ol = t)),
            Nc
          );
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : kc;
        },
      }),
      s0 = re(Po),
      Qy = ht({}, Po, { dataTransfer: 0 }),
      Ly = re(Qy),
      Gy = ht({}, Pl, { relatedTarget: 0 }),
      Mc = re(Gy),
      Xy = ht({}, jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Zy = re(Xy),
      Ky = ht({}, jn, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      Vy = re(Ky),
      $y = ht({}, jn, { data: 0 }),
      o0 = re($y),
      Jy = {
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
        MozPrintableKey: "Unidentified",
      },
      Wy = {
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
        224: "Meta",
      },
      Fy = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Iy(t) {
      var e = this.nativeEvent;
      return e.getModifierState
        ? e.getModifierState(t)
        : (t = Fy[t])
          ? !!e[t]
          : !1;
    }
    function af() {
      return Iy;
    }
    var Py = ht({}, Pl, {
        key: function (t) {
          if (t.key) {
            var e = Jy[t.key] || t.key;
            if (e !== "Unidentified") return e;
          }
          return t.type === "keypress"
            ? ((t = ro(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? Wy[t.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: af,
        charCode: function (t) {
          return t.type === "keypress" ? ro(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? ro(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      t2 = re(Py),
      e2 = ht({}, Po, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      r0 = re(e2),
      a2 = ht({}, Pl, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: af,
      }),
      n2 = re(a2),
      i2 = ht({}, jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      l2 = re(i2),
      s2 = ht({}, Po, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
              ? -t.wheelDeltaX
              : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
              ? -t.wheelDeltaY
              : "wheelDelta" in t
                ? -t.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      o2 = re(s2),
      r2 = ht({}, jn, { newState: 0, oldState: 0 }),
      c2 = re(r2),
      u2 = [9, 13, 27, 32],
      nf = wa && "CompositionEvent" in window,
      wl = null;
    wa && "documentMode" in document && (wl = document.documentMode);
    var f2 = wa && "TextEvent" in window && !wl,
      Gp = wa && (!nf || (wl && 8 < wl && 11 >= wl)),
      c0 = String.fromCharCode(32),
      u0 = !1;
    function Xp(t, e) {
      switch (t) {
        case "keyup":
          return u2.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function Zp(t) {
      return (
        (t = t.detail),
        typeof t === "object" && "data" in t ? t.data : null
      );
    }
    var ci = !1;
    function d2(t, e) {
      switch (t) {
        case "compositionend":
          return Zp(e);
        case "keypress":
          if (e.which !== 32) return null;
          return ((u0 = !0), c0);
        case "textInput":
          return ((t = e.data), t === c0 && u0 ? null : t);
        default:
          return null;
      }
    }
    function h2(t, e) {
      if (ci)
        return t === "compositionend" || (!nf && Xp(t, e))
          ? ((t = Lp()), (oo = ef = Ua = null), (ci = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(e.ctrlKey || e.altKey || e.metaKey) ||
            (e.ctrlKey && e.altKey)
          ) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which);
          }
          return null;
        case "compositionend":
          return Gp && e.locale !== "ko" ? null : e.data;
        default:
          return null;
      }
    }
    var p2 = {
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
      week: !0,
    };
    function f0(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e === "input" ? !!p2[t.type] : e === "textarea" ? !0 : !1;
    }
    function Kp(t, e, a, n) {
      (ri ? (vi ? vi.push(n) : (vi = [n])) : (ri = n),
        (e = Xo(e, "onChange")),
        0 < e.length &&
          ((a = new Io("onChange", "change", null, a, n)),
          t.push({ event: a, listeners: e })));
    }
    var _l = null,
      Dl = null;
    function m2(t) {
      Q1(t, 0);
    }
    function tr(t) {
      var e = pl(t);
      if (Dp(e)) return t;
    }
    function d0(t, e) {
      if (t === "change") return e;
    }
    var Vp = !1;
    if (wa) {
      if (wa) {
        if (((gl = "oninput" in document), !gl))
          ((co = document.createElement("div")),
            co.setAttribute("oninput", "return;"),
            (gl = typeof co.oninput === "function"));
        ml = gl;
      } else ml = !1;
      Vp = ml && (!document.documentMode || 9 < document.documentMode);
    }
    var ml, gl, co;
    function h0() {
      _l && (_l.detachEvent("onpropertychange", $p), (Dl = _l = null));
    }
    function $p(t) {
      if (t.propertyName === "value" && tr(Dl)) {
        var e = [];
        (Kp(e, Dl, t, tf(t)), Qp(m2, e));
      }
    }
    function g2(t, e, a) {
      t === "focusin"
        ? (h0(), (_l = e), (Dl = a), _l.attachEvent("onpropertychange", $p))
        : t === "focusout" && h0();
    }
    function b2(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return tr(Dl);
    }
    function y2(t, e) {
      if (t === "click") return tr(e);
    }
    function v2(t, e) {
      if (t === "input" || t === "change") return tr(e);
    }
    function x2(t, e) {
      return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
    }
    var ve = typeof Object.is === "function" ? Object.is : x2;
    function Hl(t, e) {
      if (ve(t, e)) return !0;
      if (
        typeof t !== "object" ||
        t === null ||
        typeof e !== "object" ||
        e === null
      )
        return !1;
      var a = Object.keys(t),
        n = Object.keys(e);
      if (a.length !== n.length) return !1;
      for (n = 0; n < a.length; n++) {
        var i = a[n];
        if (!nu.call(e, i) || !ve(t[i], e[i])) return !1;
      }
      return !0;
    }
    function p0(t) {
      for (; t && t.firstChild;) t = t.firstChild;
      return t;
    }
    function m0(t, e) {
      var a = p0(t);
      t = 0;
      for (var n; a;) {
        if (a.nodeType === 3) {
          if (((n = t + a.textContent.length), t <= e && n >= e))
            return { node: a, offset: e - t };
          t = n;
        }
        t: {
          for (; a;) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break t;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = p0(a);
      }
    }
    function Jp(t, e) {
      return t && e
        ? t === e
          ? !0
          : t && t.nodeType === 3
            ? !1
            : e && e.nodeType === 3
              ? Jp(t, e.parentNode)
              : "contains" in t
                ? t.contains(e)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(e) & 16)
                  : !1
        : !1;
    }
    function Wp(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var e = Mo(t.document); e instanceof t.HTMLIFrameElement;) {
        try {
          var a = typeof e.contentWindow.location.href === "string";
        } catch (n) {
          a = !1;
        }
        if (a) t = e.contentWindow;
        else break;
        e = Mo(t.document);
      }
      return e;
    }
    function lf(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        e &&
        ((e === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          e === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var w2 = wa && "documentMode" in document && 11 >= document.documentMode,
      ui = null,
      uu = null,
      Sl = null,
      fu = !1;
    function g0(t, e, a) {
      var n =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      fu ||
        ui == null ||
        ui !== Mo(n) ||
        ((n = ui),
        "selectionStart" in n && lf(n)
          ? (n = { start: n.selectionStart, end: n.selectionEnd })
          : ((n = (
              (n.ownerDocument && n.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (n = {
              anchorNode: n.anchorNode,
              anchorOffset: n.anchorOffset,
              focusNode: n.focusNode,
              focusOffset: n.focusOffset,
            })),
        (Sl && Hl(Sl, n)) ||
          ((Sl = n),
          (n = Xo(uu, "onSelect")),
          0 < n.length &&
            ((e = new Io("onSelect", "select", null, e, a)),
            t.push({ event: e, listeners: n }),
            (e.target = ui))));
    }
    function mn(t, e) {
      var a = {};
      return (
        (a[t.toLowerCase()] = e.toLowerCase()),
        (a["Webkit" + t] = "webkit" + e),
        (a["Moz" + t] = "moz" + e),
        a
      );
    }
    var fi = {
        animationend: mn("Animation", "AnimationEnd"),
        animationiteration: mn("Animation", "AnimationIteration"),
        animationstart: mn("Animation", "AnimationStart"),
        transitionrun: mn("Transition", "TransitionRun"),
        transitionstart: mn("Transition", "TransitionStart"),
        transitioncancel: mn("Transition", "TransitionCancel"),
        transitionend: mn("Transition", "TransitionEnd"),
      },
      Ec = {},
      Fp = {};
    wa &&
      ((Fp = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete fi.animationend.animation,
        delete fi.animationiteration.animation,
        delete fi.animationstart.animation),
      "TransitionEvent" in window || delete fi.transitionend.transition);
    function qn(t) {
      if (Ec[t]) return Ec[t];
      if (!fi[t]) return t;
      var e = fi[t],
        a;
      for (a in e) if (e.hasOwnProperty(a) && a in Fp) return (Ec[t] = e[a]);
      return t;
    }
    var Ip = qn("animationend"),
      Pp = qn("animationiteration"),
      tm = qn("animationstart"),
      _2 = qn("transitionrun"),
      S2 = qn("transitionstart"),
      N2 = qn("transitioncancel"),
      em = qn("transitionend"),
      am = new Map(),
      du =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    du.push("scrollEnd");
    function Qe(t, e) {
      (am.set(t, e), On(e, [t]));
    }
    var Eo =
        typeof reportError === "function"
          ? reportError
          : function (t) {
              if (
                typeof window === "object" &&
                typeof window.ErrorEvent === "function"
              ) {
                var e = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t === "object" &&
                    t !== null &&
                    typeof t.message === "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process === "object" &&
                typeof process.emit === "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      Ee = [],
      di = 0,
      sf = 0;
    function er() {
      for (var t = di, e = (sf = di = 0); e < t;) {
        var a = Ee[e];
        Ee[e++] = null;
        var n = Ee[e];
        Ee[e++] = null;
        var i = Ee[e];
        Ee[e++] = null;
        var l = Ee[e];
        if (((Ee[e++] = null), n !== null && i !== null)) {
          var s = n.pending;
          (s === null ? (i.next = i) : ((i.next = s.next), (s.next = i)),
            (n.pending = i));
        }
        l !== 0 && nm(a, i, l);
      }
    }
    function ar(t, e, a, n) {
      ((Ee[di++] = t),
        (Ee[di++] = e),
        (Ee[di++] = a),
        (Ee[di++] = n),
        (sf |= n),
        (t.lanes |= n),
        (t = t.alternate),
        t !== null && (t.lanes |= n));
    }
    function of(t, e, a, n) {
      return (ar(t, e, a, n), To(t));
    }
    function An(t, e) {
      return (ar(t, null, null, e), To(t));
    }
    function nm(t, e, a) {
      t.lanes |= a;
      var n = t.alternate;
      n !== null && (n.lanes |= a);
      for (var i = !1, l = t.return; l !== null;)
        ((l.childLanes |= a),
          (n = l.alternate),
          n !== null && (n.childLanes |= a),
          l.tag === 22 &&
            ((t = l.stateNode), t === null || t._visibility & 1 || (i = !0)),
          (t = l),
          (l = l.return));
      return t.tag === 3
        ? ((l = t.stateNode),
          i &&
            e !== null &&
            ((i = 31 - be(a)),
            (t = l.hiddenUpdates),
            (n = t[i]),
            n === null ? (t[i] = [e]) : n.push(e),
            (e.lane = a | 536870912)),
          l)
        : null;
    }
    function To(t) {
      if (50 < jl) throw ((jl = 0), (qu = null), Error(_(185)));
      for (var e = t.return; e !== null;) ((t = e), (e = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var hi = {};
    function k2(t, e, a, n) {
      ((this.tag = t),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = e),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = n),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function he(t, e, a, n) {
      return new k2(t, e, a, n);
    }
    function rf(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function ya(t, e) {
      var a = t.alternate;
      return (
        a === null
          ? ((a = he(t.tag, e, t.key, t.mode)),
            (a.elementType = t.elementType),
            (a.type = t.type),
            (a.stateNode = t.stateNode),
            (a.alternate = t),
            (t.alternate = a))
          : ((a.pendingProps = e),
            (a.type = t.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = t.flags & 65011712),
        (a.childLanes = t.childLanes),
        (a.lanes = t.lanes),
        (a.child = t.child),
        (a.memoizedProps = t.memoizedProps),
        (a.memoizedState = t.memoizedState),
        (a.updateQueue = t.updateQueue),
        (e = t.dependencies),
        (a.dependencies =
          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
        (a.sibling = t.sibling),
        (a.index = t.index),
        (a.ref = t.ref),
        (a.refCleanup = t.refCleanup),
        a
      );
    }
    function im(t, e) {
      t.flags &= 65011714;
      var a = t.alternate;
      return (
        a === null
          ? ((t.childLanes = 0),
            (t.lanes = e),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = a.childLanes),
            (t.lanes = a.lanes),
            (t.child = a.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = a.memoizedProps),
            (t.memoizedState = a.memoizedState),
            (t.updateQueue = a.updateQueue),
            (t.type = a.type),
            (e = a.dependencies),
            (t.dependencies =
              e === null
                ? null
                : { lanes: e.lanes, firstContext: e.firstContext })),
        t
      );
    }
    function uo(t, e, a, n, i, l) {
      var s = 0;
      if (((n = t), typeof t === "function")) rf(t) && (s = 1);
      else if (typeof t === "string")
        s = Tv(t, a, Pe.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (t) {
          case Pc:
            return (
              (t = he(31, a, e, i)),
              (t.elementType = Pc),
              (t.lanes = l),
              t
            );
          case li:
            return _n(a.children, i, l, e);
          case Sp:
            ((s = 8), (i |= 24));
            break;
          case Wc:
            return (
              (t = he(12, a, e, i | 2)),
              (t.elementType = Wc),
              (t.lanes = l),
              t
            );
          case Fc:
            return (
              (t = he(13, a, e, i)),
              (t.elementType = Fc),
              (t.lanes = l),
              t
            );
          case Ic:
            return (
              (t = he(19, a, e, i)),
              (t.elementType = Ic),
              (t.lanes = l),
              t
            );
          default:
            if (typeof t === "object" && t !== null)
              switch (t.$$typeof) {
                case ma:
                  s = 10;
                  break t;
                case Np:
                  s = 9;
                  break t;
                case Vu:
                  s = 11;
                  break t;
                case $u:
                  s = 14;
                  break t;
                case ja:
                  ((s = 16), (n = null));
                  break t;
              }
            ((s = 29),
              (a = Error(_(130, t === null ? "null" : typeof t, ""))),
              (n = null));
        }
      return (
        (e = he(s, a, e, i)),
        (e.elementType = t),
        (e.type = n),
        (e.lanes = l),
        e
      );
    }
    function _n(t, e, a, n) {
      return ((t = he(7, t, n, e)), (t.lanes = a), t);
    }
    function Tc(t, e, a) {
      return ((t = he(6, t, null, e)), (t.lanes = a), t);
    }
    function lm(t) {
      var e = he(18, null, null, 0);
      return ((e.stateNode = t), e);
    }
    function Cc(t, e, a) {
      return (
        (e = he(4, t.children !== null ? t.children : [], t.key, e)),
        (e.lanes = a),
        (e.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        e
      );
    }
    var b0 = new WeakMap();
    function je(t, e) {
      if (typeof t === "object" && t !== null) {
        var a = b0.get(t);
        if (a !== void 0) return a;
        return ((e = { value: t, source: e, stack: Ih(e) }), b0.set(t, e), e);
      }
      return { value: t, source: e, stack: Ih(e) };
    }
    var pi = [],
      mi = 0,
      Co = null,
      Yl = 0,
      Ce = [],
      ze = 0,
      Ia = null,
      We = 1,
      Fe = "";
    function ha(t, e) {
      ((pi[mi++] = Yl), (pi[mi++] = Co), (Co = t), (Yl = e));
    }
    function sm(t, e, a) {
      ((Ce[ze++] = We), (Ce[ze++] = Fe), (Ce[ze++] = Ia), (Ia = t));
      var n = We;
      t = Fe;
      var i = 32 - be(n) - 1;
      ((n &= ~(1 << i)), (a += 1));
      var l = 32 - be(e) + i;
      if (30 < l) {
        var s = i - (i % 5);
        ((l = (n & ((1 << s) - 1)).toString(32)),
          (n >>= s),
          (i -= s),
          (We = (1 << (32 - be(e) + i)) | (a << i) | n),
          (Fe = l + t));
      } else ((We = (1 << l) | (a << i) | n), (Fe = t));
    }
    function cf(t) {
      t.return !== null && (ha(t, 1), sm(t, 1, 0));
    }
    function uf(t) {
      for (; t === Co;)
        ((Co = pi[--mi]), (pi[mi] = null), (Yl = pi[--mi]), (pi[mi] = null));
      for (; t === Ia;)
        ((Ia = Ce[--ze]),
          (Ce[ze] = null),
          (Fe = Ce[--ze]),
          (Ce[ze] = null),
          (We = Ce[--ze]),
          (Ce[ze] = null));
    }
    function om(t, e) {
      ((Ce[ze++] = We),
        (Ce[ze++] = Fe),
        (Ce[ze++] = Ia),
        (We = e.id),
        (Fe = e.overflow),
        (Ia = t));
    }
    var Zt = null,
      dt = null,
      I = !1,
      Xa = null,
      qe = !1,
      hu = Error(_(519));
    function Pa(t) {
      var e = Error(
        _(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (Ul(je(e, t)), hu);
    }
    function y0(t) {
      var { stateNode: e, type: a, memoizedProps: n } = t;
      switch (((e[Xt] = t), (e[oe] = n), a)) {
        case "dialog":
          (V("cancel", e), V("close", e));
          break;
        case "iframe":
        case "object":
        case "embed":
          V("load", e);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Gl.length; a++) V(Gl[a], e);
          break;
        case "source":
          V("error", e);
          break;
        case "img":
        case "image":
        case "link":
          (V("error", e), V("load", e));
          break;
        case "details":
          V("toggle", e);
          break;
        case "input":
          (V("invalid", e),
            Hp(
              e,
              n.value,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name,
              !0,
            ));
          break;
        case "select":
          V("invalid", e);
          break;
        case "textarea":
          (V("invalid", e), Up(e, n.value, n.defaultValue, n.children));
      }
      ((a = n.children),
        (typeof a !== "string" &&
          typeof a !== "number" &&
          typeof a !== "bigint") ||
        e.textContent === "" + a ||
        n.suppressHydrationWarning === !0 ||
        G1(e.textContent, a)
          ? (n.popover != null && (V("beforetoggle", e), V("toggle", e)),
            n.onScroll != null && V("scroll", e),
            n.onScrollEnd != null && V("scrollend", e),
            n.onClick != null && (e.onclick = ga),
            (e = !0))
          : (e = !1),
        e || Pa(t, !0));
    }
    function v0(t) {
      for (Zt = t.return; Zt;)
        switch (Zt.tag) {
          case 5:
          case 31:
          case 13:
            qe = !1;
            return;
          case 27:
          case 3:
            qe = !0;
            return;
          default:
            Zt = Zt.return;
        }
    }
    function ti(t) {
      if (t !== Zt) return !1;
      if (!I) return (v0(t), (I = !0), !1);
      var e = t.tag,
        a;
      if ((a = e !== 3 && e !== 27)) {
        if ((a = e === 5))
          ((a = t.type),
            (a =
              !(a !== "form" && a !== "button") ||
              Bu(t.type, t.memoizedProps)));
        a = !a;
      }
      if ((a && dt && Pa(t), v0(t), e === 13)) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(_(317));
        dt = lp(t);
      } else if (e === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(_(317));
        dt = lp(t);
      } else
        e === 27
          ? ((e = dt),
            nn(t.type) ? ((t = Xu), (Xu = null), (dt = t)) : (dt = e))
          : (dt = Zt ? Re(t.stateNode.nextSibling) : null);
      return !0;
    }
    function Mn() {
      ((dt = Zt = null), (I = !1));
    }
    function zc() {
      var t = Xa;
      return (
        t !== null &&
          (le === null ? (le = t) : le.push.apply(le, t), (Xa = null)),
        t
      );
    }
    function Ul(t) {
      Xa === null ? (Xa = [t]) : Xa.push(t);
    }
    var pu = ta(null),
      Rn = null,
      ba = null;
    function Aa(t, e, a) {
      (ct(pu, e._currentValue), (e._currentValue = a));
    }
    function va(t) {
      ((t._currentValue = pu.current), Bt(pu));
    }
    function mu(t, e, a) {
      for (; t !== null;) {
        var n = t.alternate;
        if (
          ((t.childLanes & e) !== e
            ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
            : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
          t === a)
        )
          break;
        t = t.return;
      }
    }
    function gu(t, e, a, n) {
      var i = t.child;
      i !== null && (i.return = t);
      for (; i !== null;) {
        var l = i.dependencies;
        if (l !== null) {
          var s = i.child;
          l = l.firstContext;
          t: for (; l !== null;) {
            var o = l;
            l = i;
            for (var c = 0; c < e.length; c++)
              if (o.context === e[c]) {
                ((l.lanes |= a),
                  (o = l.alternate),
                  o !== null && (o.lanes |= a),
                  mu(l.return, a, t),
                  n || (s = null));
                break t;
              }
            l = o.next;
          }
        } else if (i.tag === 18) {
          if (((s = i.return), s === null)) throw Error(_(341));
          ((s.lanes |= a),
            (l = s.alternate),
            l !== null && (l.lanes |= a),
            mu(s, a, t),
            (s = null));
        } else s = i.child;
        if (s !== null) s.return = i;
        else
          for (s = i; s !== null;) {
            if (s === t) {
              s = null;
              break;
            }
            if (((i = s.sibling), i !== null)) {
              ((i.return = s.return), (s = i));
              break;
            }
            s = s.return;
          }
        i = s;
      }
    }
    function Hi(t, e, a, n) {
      t = null;
      for (var i = e, l = !1; i !== null;) {
        if (!l) {
          if ((i.flags & 524288) !== 0) l = !0;
          else if ((i.flags & 262144) !== 0) break;
        }
        if (i.tag === 10) {
          var s = i.alternate;
          if (s === null) throw Error(_(387));
          if (((s = s.memoizedProps), s !== null)) {
            var o = i.type;
            ve(i.pendingProps.value, s.value) ||
              (t !== null ? t.push(o) : (t = [o]));
          }
        } else if (i === _o.current) {
          if (((s = i.alternate), s === null)) throw Error(_(387));
          s.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (t !== null ? t.push(Zl) : (t = [Zl]));
        }
        i = i.return;
      }
      (t !== null && gu(e, t, a, n), (e.flags |= 262144));
    }
    function zo(t) {
      for (t = t.firstContext; t !== null;) {
        if (!ve(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function En(t) {
      ((Rn = t),
        (ba = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function Kt(t) {
      return rm(Rn, t);
    }
    function Fs(t, e) {
      return (Rn === null && En(t), rm(t, e));
    }
    function rm(t, e) {
      var a = e._currentValue;
      if (((e = { context: e, memoizedValue: a, next: null }), ba === null)) {
        if (t === null) throw Error(_(308));
        ((ba = e),
          (t.dependencies = { lanes: 0, firstContext: e }),
          (t.flags |= 524288));
      } else ba = ba.next = e;
      return a;
    }
    var M2 =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                e = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, n) {
                    t.push(n);
                  },
                });
              this.abort = function () {
                ((e.aborted = !0),
                  t.forEach(function (a) {
                    return a();
                  }));
              };
            },
      { unstable_scheduleCallback: E2, unstable_NormalPriority: T2 } = At,
      Tt = {
        $$typeof: ma,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function ff() {
      return { controller: new M2(), data: new Map(), refCount: 0 };
    }
    function ts(t) {
      (t.refCount--,
        t.refCount === 0 &&
          E2(T2, function () {
            t.controller.abort();
          }));
    }
    var Nl = null,
      bu = 0,
      Ei = 0,
      xi = null;
    function C2(t, e) {
      if (Nl === null) {
        var a = (Nl = []);
        ((bu = 0),
          (Ei = Df()),
          (xi = {
            status: "pending",
            value: void 0,
            then: function (n) {
              a.push(n);
            },
          }));
      }
      return (bu++, e.then(x0, x0), e);
    }
    function x0() {
      if (--bu === 0 && Nl !== null) {
        xi !== null && (xi.status = "fulfilled");
        var t = Nl;
        ((Nl = null), (Ei = 0), (xi = null));
        for (var e = 0; e < t.length; e++) (0, t[e])();
      }
    }
    function z2(t, e) {
      var a = [],
        n = {
          status: "pending",
          value: null,
          reason: null,
          then: function (i) {
            a.push(i);
          },
        };
      return (
        t.then(
          function () {
            ((n.status = "fulfilled"), (n.value = e));
            for (var i = 0; i < a.length; i++) (0, a[i])(e);
          },
          function (i) {
            ((n.status = "rejected"), (n.reason = i));
            for (i = 0; i < a.length; i++) (0, a[i])(void 0);
          },
        ),
        n
      );
    }
    var w0 = U.S;
    U.S = function (t, e) {
      ((_1 = me()),
        typeof e === "object" &&
          e !== null &&
          typeof e.then === "function" &&
          C2(t, e),
        w0 !== null && w0(t, e));
    };
    var Sn = ta(null);
    function df() {
      var t = Sn.current;
      return t !== null ? t : rt.pooledCache;
    }
    function fo(t, e) {
      e === null ? ct(Sn, Sn.current) : ct(Sn, e.pool);
    }
    function cm() {
      var t = df();
      return t === null ? null : { parent: Tt._currentValue, pool: t };
    }
    var Yi = Error(_(460)),
      hf = Error(_(474)),
      nr = Error(_(542)),
      Oo = { then: function () {} };
    function _0(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function um(t, e, a) {
      switch (
        ((a = t[a]),
        a === void 0 ? t.push(e) : a !== e && (e.then(ga, ga), (e = a)),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw ((t = e.reason), N0(t), t);
        default:
          if (typeof e.status === "string") e.then(ga, ga);
          else {
            if (((t = rt), t !== null && 100 < t.shellSuspendCounter))
              throw Error(_(482));
            ((t = e),
              (t.status = "pending"),
              t.then(
                function (n) {
                  if (e.status === "pending") {
                    var i = e;
                    ((i.status = "fulfilled"), (i.value = n));
                  }
                },
                function (n) {
                  if (e.status === "pending") {
                    var i = e;
                    ((i.status = "rejected"), (i.reason = n));
                  }
                },
              ));
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw ((t = e.reason), N0(t), t);
          }
          throw ((Nn = e), Yi);
      }
    }
    function vn(t) {
      try {
        var e = t._init;
        return e(t._payload);
      } catch (a) {
        if (a !== null && typeof a === "object" && typeof a.then === "function")
          throw ((Nn = a), Yi);
        throw a;
      }
    }
    var Nn = null;
    function S0() {
      if (Nn === null) throw Error(_(459));
      var t = Nn;
      return ((Nn = null), t);
    }
    function N0(t) {
      if (t === Yi || t === nr) throw Error(_(483));
    }
    var wi = null,
      Bl = 0;
    function Is(t) {
      var e = Bl;
      return ((Bl += 1), wi === null && (wi = []), um(wi, t, e));
    }
    function rl(t, e) {
      ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
    }
    function Ps(t, e) {
      if (e.$$typeof === gy) throw Error(_(525));
      throw (
        (t = Object.prototype.toString.call(e)),
        Error(
          _(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        )
      );
    }
    function fm(t) {
      function e(h, f) {
        if (t) {
          var m = h.deletions;
          m === null ? ((h.deletions = [f]), (h.flags |= 16)) : m.push(f);
        }
      }
      function a(h, f) {
        if (!t) return null;
        for (; f !== null;) (e(h, f), (f = f.sibling));
        return null;
      }
      function n(h) {
        for (var f = new Map(); h !== null;)
          (h.key !== null ? f.set(h.key, h) : f.set(h.index, h),
            (h = h.sibling));
        return f;
      }
      function i(h, f) {
        return ((h = ya(h, f)), (h.index = 0), (h.sibling = null), h);
      }
      function l(h, f, m) {
        if (((h.index = m), !t)) return ((h.flags |= 1048576), f);
        if (((m = h.alternate), m !== null))
          return ((m = m.index), m < f ? ((h.flags |= 67108866), f) : m);
        return ((h.flags |= 67108866), f);
      }
      function s(h) {
        return (t && h.alternate === null && (h.flags |= 67108866), h);
      }
      function o(h, f, m, w) {
        if (f === null || f.tag !== 6)
          return ((f = Tc(m, h.mode, w)), (f.return = h), f);
        return ((f = i(f, m)), (f.return = h), f);
      }
      function c(h, f, m, w) {
        var E = m.type;
        if (E === li) return d(h, f, m.props.children, w, m.key);
        if (
          f !== null &&
          (f.elementType === E ||
            (typeof E === "object" &&
              E !== null &&
              E.$$typeof === ja &&
              vn(E) === f.type))
        )
          return ((f = i(f, m.props)), rl(f, m), (f.return = h), f);
        return (
          (f = uo(m.type, m.key, m.props, null, h.mode, w)),
          rl(f, m),
          (f.return = h),
          f
        );
      }
      function u(h, f, m, w) {
        if (
          f === null ||
          f.tag !== 4 ||
          f.stateNode.containerInfo !== m.containerInfo ||
          f.stateNode.implementation !== m.implementation
        )
          return ((f = Cc(m, h.mode, w)), (f.return = h), f);
        return ((f = i(f, m.children || [])), (f.return = h), f);
      }
      function d(h, f, m, w, E) {
        if (f === null || f.tag !== 7)
          return ((f = _n(m, h.mode, w, E)), (f.return = h), f);
        return ((f = i(f, m)), (f.return = h), f);
      }
      function b(h, f, m) {
        if (
          (typeof f === "string" && f !== "") ||
          typeof f === "number" ||
          typeof f === "bigint"
        )
          return ((f = Tc("" + f, h.mode, m)), (f.return = h), f);
        if (typeof f === "object" && f !== null) {
          switch (f.$$typeof) {
            case Zs:
              return (
                (m = uo(f.type, f.key, f.props, null, h.mode, m)),
                rl(m, f),
                (m.return = h),
                m
              );
            case dl:
              return ((f = Cc(f, h.mode, m)), (f.return = h), f);
            case ja:
              return ((f = vn(f)), b(h, f, m));
          }
          if (hl(f) || sl(f))
            return ((f = _n(f, h.mode, m, null)), (f.return = h), f);
          if (typeof f.then === "function") return b(h, Is(f), m);
          if (f.$$typeof === ma) return b(h, Fs(h, f), m);
          Ps(h, f);
        }
        return null;
      }
      function p(h, f, m, w) {
        var E = f !== null ? f.key : null;
        if (
          (typeof m === "string" && m !== "") ||
          typeof m === "number" ||
          typeof m === "bigint"
        )
          return E !== null ? null : o(h, f, "" + m, w);
        if (typeof m === "object" && m !== null) {
          switch (m.$$typeof) {
            case Zs:
              return m.key === E ? c(h, f, m, w) : null;
            case dl:
              return m.key === E ? u(h, f, m, w) : null;
            case ja:
              return ((m = vn(m)), p(h, f, m, w));
          }
          if (hl(m) || sl(m)) return E !== null ? null : d(h, f, m, w, null);
          if (typeof m.then === "function") return p(h, f, Is(m), w);
          if (m.$$typeof === ma) return p(h, f, Fs(h, m), w);
          Ps(h, m);
        }
        return null;
      }
      function g(h, f, m, w, E) {
        if (
          (typeof w === "string" && w !== "") ||
          typeof w === "number" ||
          typeof w === "bigint"
        )
          return ((h = h.get(m) || null), o(f, h, "" + w, E));
        if (typeof w === "object" && w !== null) {
          switch (w.$$typeof) {
            case Zs:
              return (
                (h = h.get(w.key === null ? m : w.key) || null),
                c(f, h, w, E)
              );
            case dl:
              return (
                (h = h.get(w.key === null ? m : w.key) || null),
                u(f, h, w, E)
              );
            case ja:
              return ((w = vn(w)), g(h, f, m, w, E));
          }
          if (hl(w) || sl(w))
            return ((h = h.get(m) || null), d(f, h, w, E, null));
          if (typeof w.then === "function") return g(h, f, m, Is(w), E);
          if (w.$$typeof === ma) return g(h, f, m, Fs(f, w), E);
          Ps(f, w);
        }
        return null;
      }
      function S(h, f, m, w) {
        for (
          var E = null, R = null, T = f, N = (f = 0), C = null;
          T !== null && N < m.length;
          N++
        ) {
          T.index > N ? ((C = T), (T = null)) : (C = T.sibling);
          var A = p(h, T, m[N], w);
          if (A === null) {
            T === null && (T = C);
            break;
          }
          (t && T && A.alternate === null && e(h, T),
            (f = l(A, f, N)),
            R === null ? (E = A) : (R.sibling = A),
            (R = A),
            (T = C));
        }
        if (N === m.length) return (a(h, T), I && ha(h, N), E);
        if (T === null) {
          for (; N < m.length; N++)
            ((T = b(h, m[N], w)),
              T !== null &&
                ((f = l(T, f, N)),
                R === null ? (E = T) : (R.sibling = T),
                (R = T)));
          return (I && ha(h, N), E);
        }
        for (T = n(T); N < m.length; N++)
          ((C = g(T, h, N, m[N], w)),
            C !== null &&
              (t &&
                C.alternate !== null &&
                T.delete(C.key === null ? N : C.key),
              (f = l(C, f, N)),
              R === null ? (E = C) : (R.sibling = C),
              (R = C)));
        return (
          t &&
            T.forEach(function (y) {
              return e(h, y);
            }),
          I && ha(h, N),
          E
        );
      }
      function k(h, f, m, w) {
        if (m == null) throw Error(_(151));
        for (
          var E = null, R = null, T = f, N = (f = 0), C = null, A = m.next();
          T !== null && !A.done;
          N++, A = m.next()
        ) {
          T.index > N ? ((C = T), (T = null)) : (C = T.sibling);
          var y = p(h, T, A.value, w);
          if (y === null) {
            T === null && (T = C);
            break;
          }
          (t && T && y.alternate === null && e(h, T),
            (f = l(y, f, N)),
            R === null ? (E = y) : (R.sibling = y),
            (R = y),
            (T = C));
        }
        if (A.done) return (a(h, T), I && ha(h, N), E);
        if (T === null) {
          for (; !A.done; N++, A = m.next())
            ((A = b(h, A.value, w)),
              A !== null &&
                ((f = l(A, f, N)),
                R === null ? (E = A) : (R.sibling = A),
                (R = A)));
          return (I && ha(h, N), E);
        }
        for (T = n(T); !A.done; N++, A = m.next())
          ((A = g(T, h, N, A.value, w)),
            A !== null &&
              (t &&
                A.alternate !== null &&
                T.delete(A.key === null ? N : A.key),
              (f = l(A, f, N)),
              R === null ? (E = A) : (R.sibling = A),
              (R = A)));
        return (
          t &&
            T.forEach(function (z) {
              return e(h, z);
            }),
          I && ha(h, N),
          E
        );
      }
      function j(h, f, m, w) {
        if (
          (typeof m === "object" &&
            m !== null &&
            m.type === li &&
            m.key === null &&
            (m = m.props.children),
          typeof m === "object" && m !== null)
        ) {
          switch (m.$$typeof) {
            case Zs:
              t: {
                for (var E = m.key; f !== null;) {
                  if (f.key === E) {
                    if (((E = m.type), E === li)) {
                      if (f.tag === 7) {
                        (a(h, f.sibling),
                          (w = i(f, m.props.children)),
                          (w.return = h),
                          (h = w));
                        break t;
                      }
                    } else if (
                      f.elementType === E ||
                      (typeof E === "object" &&
                        E !== null &&
                        E.$$typeof === ja &&
                        vn(E) === f.type)
                    ) {
                      (a(h, f.sibling),
                        (w = i(f, m.props)),
                        rl(w, m),
                        (w.return = h),
                        (h = w));
                      break t;
                    }
                    a(h, f);
                    break;
                  } else e(h, f);
                  f = f.sibling;
                }
                m.type === li
                  ? ((w = _n(m.props.children, h.mode, w, m.key)),
                    (w.return = h),
                    (h = w))
                  : ((w = uo(m.type, m.key, m.props, null, h.mode, w)),
                    rl(w, m),
                    (w.return = h),
                    (h = w));
              }
              return s(h);
            case dl:
              t: {
                for (E = m.key; f !== null;) {
                  if (f.key === E)
                    if (
                      f.tag === 4 &&
                      f.stateNode.containerInfo === m.containerInfo &&
                      f.stateNode.implementation === m.implementation
                    ) {
                      (a(h, f.sibling),
                        (w = i(f, m.children || [])),
                        (w.return = h),
                        (h = w));
                      break t;
                    } else {
                      a(h, f);
                      break;
                    }
                  else e(h, f);
                  f = f.sibling;
                }
                ((w = Cc(m, h.mode, w)), (w.return = h), (h = w));
              }
              return s(h);
            case ja:
              return ((m = vn(m)), j(h, f, m, w));
          }
          if (hl(m)) return S(h, f, m, w);
          if (sl(m)) {
            if (((E = sl(m)), typeof E !== "function")) throw Error(_(150));
            return ((m = E.call(m)), k(h, f, m, w));
          }
          if (typeof m.then === "function") return j(h, f, Is(m), w);
          if (m.$$typeof === ma) return j(h, f, Fs(h, m), w);
          Ps(h, m);
        }
        return (typeof m === "string" && m !== "") ||
          typeof m === "number" ||
          typeof m === "bigint"
          ? ((m = "" + m),
            f !== null && f.tag === 6
              ? (a(h, f.sibling), (w = i(f, m)), (w.return = h), (h = w))
              : (a(h, f), (w = Tc(m, h.mode, w)), (w.return = h), (h = w)),
            s(h))
          : a(h, f);
      }
      return function (h, f, m, w) {
        try {
          Bl = 0;
          var E = j(h, f, m, w);
          return ((wi = null), E);
        } catch (T) {
          if (T === Yi || T === nr) throw T;
          var R = he(29, T, null, h.mode);
          return ((R.lanes = w), (R.return = h), R);
        } finally {
        }
      };
    }
    var Tn = fm(!0),
      dm = fm(!1),
      qa = !1;
    function pf(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function yu(t, e) {
      ((t = t.updateQueue),
        e.updateQueue === t &&
          (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function Za(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function Ka(t, e, a) {
      var n = t.updateQueue;
      if (n === null) return null;
      if (((n = n.shared), (tt & 2) !== 0)) {
        var i = n.pending;
        return (
          i === null ? (e.next = e) : ((e.next = i.next), (i.next = e)),
          (n.pending = e),
          (e = To(t)),
          nm(t, null, a),
          e
        );
      }
      return (ar(t, n, e, a), To(t));
    }
    function kl(t, e, a) {
      if (
        ((e = e.updateQueue),
        e !== null && ((e = e.shared), (a & 4194048) !== 0))
      ) {
        var n = e.lanes;
        ((n &= t.pendingLanes), (a |= n), (e.lanes = a), zp(t, a));
      }
    }
    function Oc(t, e) {
      var a = t.updateQueue,
        n = t.alternate;
      if (n !== null && ((n = n.updateQueue), a === n)) {
        var i = null,
          l = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var s = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            (l === null ? (i = l = s) : (l = l.next = s), (a = a.next));
          } while (a !== null);
          l === null ? (i = l = e) : (l = l.next = e);
        } else i = l = e;
        ((a = {
          baseState: n.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: l,
          shared: n.shared,
          callbacks: n.callbacks,
        }),
          (t.updateQueue = a));
        return;
      }
      ((t = a.lastBaseUpdate),
        t === null ? (a.firstBaseUpdate = e) : (t.next = e),
        (a.lastBaseUpdate = e));
    }
    var vu = !1;
    function Ml() {
      if (vu) {
        var t = xi;
        if (t !== null) throw t;
      }
    }
    function El(t, e, a, n) {
      vu = !1;
      var i = t.updateQueue;
      qa = !1;
      var { firstBaseUpdate: l, lastBaseUpdate: s } = i,
        o = i.shared.pending;
      if (o !== null) {
        i.shared.pending = null;
        var c = o,
          u = c.next;
        ((c.next = null), s === null ? (l = u) : (s.next = u), (s = c));
        var d = t.alternate;
        d !== null &&
          ((d = d.updateQueue),
          (o = d.lastBaseUpdate),
          o !== s &&
            (o === null ? (d.firstBaseUpdate = u) : (o.next = u),
            (d.lastBaseUpdate = c)));
      }
      if (l !== null) {
        var b = i.baseState;
        ((s = 0), (d = u = c = null), (o = l));
        do {
          var p = o.lane & -536870913,
            g = p !== o.lane;
          if (g ? (W & p) === p : (n & p) === p) {
            (p !== 0 && p === Ei && (vu = !0),
              d !== null &&
                (d = d.next =
                  {
                    lane: 0,
                    tag: o.tag,
                    payload: o.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var S = t,
                k = o;
              p = e;
              var j = a;
              switch (k.tag) {
                case 1:
                  if (((S = k.payload), typeof S === "function")) {
                    b = S.call(j, b, p);
                    break t;
                  }
                  b = S;
                  break t;
                case 3:
                  S.flags = (S.flags & -65537) | 128;
                case 0:
                  if (
                    ((S = k.payload),
                    (p = typeof S === "function" ? S.call(j, b, p) : S),
                    p === null || p === void 0)
                  )
                    break t;
                  b = ht({}, b, p);
                  break t;
                case 2:
                  qa = !0;
              }
            }
            ((p = o.callback),
              p !== null &&
                ((t.flags |= 64),
                g && (t.flags |= 8192),
                (g = i.callbacks),
                g === null ? (i.callbacks = [p]) : g.push(p)));
          } else
            ((g = {
              lane: p,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            }),
              d === null ? ((u = d = g), (c = b)) : (d = d.next = g),
              (s |= p));
          if (((o = o.next), o === null))
            if (((o = i.shared.pending), o === null)) break;
            else
              ((g = o),
                (o = g.next),
                (g.next = null),
                (i.lastBaseUpdate = g),
                (i.shared.pending = null));
        } while (1);
        (d === null && (c = b),
          (i.baseState = c),
          (i.firstBaseUpdate = u),
          (i.lastBaseUpdate = d),
          l === null && (i.shared.lanes = 0),
          (en |= s),
          (t.lanes = s),
          (t.memoizedState = b));
      }
    }
    function hm(t, e) {
      if (typeof t !== "function") throw Error(_(191, t));
      t.call(e);
    }
    function pm(t, e) {
      var a = t.callbacks;
      if (a !== null)
        for (t.callbacks = null, t = 0; t < a.length; t++) hm(a[t], e);
    }
    var Ti = ta(null),
      jo = ta(0);
    function k0(t, e) {
      ((t = ka), ct(jo, t), ct(Ti, e), (ka = t | e.baseLanes));
    }
    function xu() {
      (ct(jo, ka), ct(Ti, Ti.current));
    }
    function mf() {
      ((ka = jo.current), Bt(Ti), Bt(jo));
    }
    var xe = ta(null),
      Ae = null;
    function Ra(t) {
      var e = t.alternate;
      (ct(St, St.current & 1),
        ct(xe, t),
        Ae === null &&
          (e === null || Ti.current !== null
            ? (Ae = t)
            : e.memoizedState !== null && (Ae = t)));
    }
    function wu(t) {
      (ct(St, St.current), ct(xe, t), Ae === null && (Ae = t));
    }
    function mm(t) {
      t.tag === 22
        ? (ct(St, St.current), ct(xe, t), Ae === null && (Ae = t))
        : Da(t);
    }
    function Da() {
      (ct(St, St.current), ct(xe, xe.current));
    }
    function de(t) {
      (Bt(xe), Ae === t && (Ae = null), Bt(St));
    }
    var St = ta(0);
    function qo(t) {
      for (var e = t; e !== null;) {
        if (e.tag === 13) {
          var a = e.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || Lu(a) || Gu(a)))
            return e;
        } else if (
          e.tag === 19 &&
          (e.memoizedProps.revealOrder === "forwards" ||
            e.memoizedProps.revealOrder === "backwards" ||
            e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            e.memoizedProps.revealOrder === "together")
        ) {
          if ((e.flags & 128) !== 0) return e;
        } else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return null;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
      return null;
    }
    var _a = 0,
      L = null,
      ot = null,
      Mt = null,
      Ao = !1,
      _i = !1,
      Cn = !1,
      Ro = 0,
      Ql = 0,
      Si = null,
      O2 = 0;
    function xt() {
      throw Error(_(321));
    }
    function gf(t, e) {
      if (e === null) return !1;
      for (var a = 0; a < e.length && a < t.length; a++)
        if (!ve(t[a], e[a])) return !1;
      return !0;
    }
    function bf(t, e, a, n, i, l) {
      return (
        (_a = l),
        (L = e),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.lanes = 0),
        (U.H = t === null || t.memoizedState === null ? Km : Tf),
        (Cn = !1),
        (l = a(n, i)),
        (Cn = !1),
        _i && (l = bm(e, a, n, i)),
        gm(t),
        l
      );
    }
    function gm(t) {
      U.H = Ll;
      var e = ot !== null && ot.next !== null;
      if (((_a = 0), (Mt = ot = L = null), (Ao = !1), (Ql = 0), (Si = null), e))
        throw Error(_(300));
      t === null ||
        Ct ||
        ((t = t.dependencies), t !== null && zo(t) && (Ct = !0));
    }
    function bm(t, e, a, n) {
      L = t;
      var i = 0;
      do {
        if ((_i && (Si = null), (Ql = 0), (_i = !1), 25 <= i))
          throw Error(_(301));
        if (((i += 1), (Mt = ot = null), t.updateQueue != null)) {
          var l = t.updateQueue;
          ((l.lastEffect = null),
            (l.events = null),
            (l.stores = null),
            l.memoCache != null && (l.memoCache.index = 0));
        }
        ((U.H = Vm), (l = e(a, n)));
      } while (_i);
      return l;
    }
    function j2() {
      var t = U.H,
        e = t.useState()[0];
      return (
        (e = typeof e.then === "function" ? es(e) : e),
        (t = t.useState()[0]),
        (ot !== null ? ot.memoizedState : null) !== t && (L.flags |= 1024),
        e
      );
    }
    function yf() {
      var t = Ro !== 0;
      return ((Ro = 0), t);
    }
    function vf(t, e, a) {
      ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~a));
    }
    function xf(t) {
      if (Ao) {
        for (t = t.memoizedState; t !== null;) {
          var e = t.queue;
          (e !== null && (e.pending = null), (t = t.next));
        }
        Ao = !1;
      }
      ((_a = 0), (Mt = ot = L = null), (_i = !1), (Ql = Ro = 0), (Si = null));
    }
    function te() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        Mt === null ? (L.memoizedState = Mt = t) : (Mt = Mt.next = t),
        Mt
      );
    }
    function Nt() {
      if (ot === null) {
        var t = L.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = ot.next;
      var e = Mt === null ? L.memoizedState : Mt.next;
      if (e !== null) ((Mt = e), (ot = t));
      else {
        if (t === null) {
          if (L.alternate === null) throw Error(_(467));
          throw Error(_(310));
        }
        ((ot = t),
          (t = {
            memoizedState: ot.memoizedState,
            baseState: ot.baseState,
            baseQueue: ot.baseQueue,
            queue: ot.queue,
            next: null,
          }),
          Mt === null ? (L.memoizedState = Mt = t) : (Mt = Mt.next = t));
      }
      return Mt;
    }
    function ir() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function es(t) {
      var e = Ql;
      return (
        (Ql += 1),
        Si === null && (Si = []),
        (t = um(Si, t, e)),
        (e = L),
        (Mt === null ? e.memoizedState : Mt.next) === null &&
          ((e = e.alternate),
          (U.H = e === null || e.memoizedState === null ? Km : Tf)),
        t
      );
    }
    function lr(t) {
      if (t !== null && typeof t === "object") {
        if (typeof t.then === "function") return es(t);
        if (t.$$typeof === ma) return Kt(t);
      }
      throw Error(_(438, String(t)));
    }
    function wf(t) {
      var e = null,
        a = L.updateQueue;
      if ((a !== null && (e = a.memoCache), e == null)) {
        var n = L.alternate;
        n !== null &&
          ((n = n.updateQueue),
          n !== null &&
            ((n = n.memoCache),
            n != null &&
              (e = {
                data: n.data.map(function (i) {
                  return i.slice();
                }),
                index: 0,
              })));
      }
      if (
        (e == null && (e = { data: [], index: 0 }),
        a === null && ((a = ir()), (L.updateQueue = a)),
        (a.memoCache = e),
        (a = e.data[e.index]),
        a === void 0)
      )
        for (a = e.data[e.index] = Array(t), n = 0; n < t; n++) a[n] = by;
      return (e.index++, a);
    }
    function Sa(t, e) {
      return typeof e === "function" ? e(t) : e;
    }
    function ho(t) {
      var e = Nt();
      return _f(e, ot, t);
    }
    function _f(t, e, a) {
      var n = t.queue;
      if (n === null) throw Error(_(311));
      n.lastRenderedReducer = a;
      var i = t.baseQueue,
        l = n.pending;
      if (l !== null) {
        if (i !== null) {
          var s = i.next;
          ((i.next = l.next), (l.next = s));
        }
        ((e.baseQueue = i = l), (n.pending = null));
      }
      if (((l = t.baseState), i === null)) t.memoizedState = l;
      else {
        e = i.next;
        var o = (s = null),
          c = null,
          u = e,
          d = !1;
        do {
          var b = u.lane & -536870913;
          if (b !== u.lane ? (W & b) === b : (_a & b) === b) {
            var p = u.revertLane;
            if (p === 0)
              (c !== null &&
                (c = c.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                b === Ei && (d = !0));
            else if ((_a & p) === p) {
              ((u = u.next), p === Ei && (d = !0));
              continue;
            } else
              ((b = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                c === null ? ((o = c = b), (s = l)) : (c = c.next = b),
                (L.lanes |= p),
                (en |= p));
            ((b = u.action),
              Cn && a(l, b),
              (l = u.hasEagerState ? u.eagerState : a(l, b)));
          } else
            ((p = {
              lane: b,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              c === null ? ((o = c = p), (s = l)) : (c = c.next = p),
              (L.lanes |= b),
              (en |= b));
          u = u.next;
        } while (u !== null && u !== e);
        if (
          (c === null ? (s = l) : (c.next = o),
          !ve(l, t.memoizedState) && ((Ct = !0), d && ((a = xi), a !== null)))
        )
          throw a;
        ((t.memoizedState = l),
          (t.baseState = s),
          (t.baseQueue = c),
          (n.lastRenderedState = l));
      }
      return (i === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
    }
    function jc(t) {
      var e = Nt(),
        a = e.queue;
      if (a === null) throw Error(_(311));
      a.lastRenderedReducer = t;
      var { dispatch: n, pending: i } = a,
        l = e.memoizedState;
      if (i !== null) {
        a.pending = null;
        var s = (i = i.next);
        do ((l = t(l, s.action)), (s = s.next));
        while (s !== i);
        (ve(l, e.memoizedState) || (Ct = !0),
          (e.memoizedState = l),
          e.baseQueue === null && (e.baseState = l),
          (a.lastRenderedState = l));
      }
      return [l, n];
    }
    function ym(t, e, a) {
      var n = L,
        i = Nt(),
        l = I;
      if (l) {
        if (a === void 0) throw Error(_(407));
        a = a();
      } else a = e();
      var s = !ve((ot || i).memoizedState, a);
      if (
        (s && ((i.memoizedState = a), (Ct = !0)),
        (i = i.queue),
        Sf(wm.bind(null, n, i, t), [t]),
        i.getSnapshot !== e || s || (Mt !== null && Mt.memoizedState.tag & 1))
      ) {
        if (
          ((n.flags |= 2048),
          Ci(9, { destroy: void 0 }, xm.bind(null, n, i, a, e), null),
          rt === null)
        )
          throw Error(_(349));
        l || (_a & 127) !== 0 || vm(n, e, a);
      }
      return a;
    }
    function vm(t, e, a) {
      ((t.flags |= 16384),
        (t = { getSnapshot: e, value: a }),
        (e = L.updateQueue),
        e === null
          ? ((e = ir()), (L.updateQueue = e), (e.stores = [t]))
          : ((a = e.stores), a === null ? (e.stores = [t]) : a.push(t)));
    }
    function xm(t, e, a, n) {
      ((e.value = a), (e.getSnapshot = n), _m(e) && Sm(t));
    }
    function wm(t, e, a) {
      return a(function () {
        _m(e) && Sm(t);
      });
    }
    function _m(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var a = e();
        return !ve(t, a);
      } catch (n) {
        return !0;
      }
    }
    function Sm(t) {
      var e = An(t, 2);
      e !== null && se(e, t, 2);
    }
    function _u(t) {
      var e = te();
      if (typeof t === "function") {
        var a = t;
        if (((t = a()), Cn)) {
          Ya(!0);
          try {
            a();
          } finally {
            Ya(!1);
          }
        }
      }
      return (
        (e.memoizedState = e.baseState = t),
        (e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Sa,
          lastRenderedState: t,
        }),
        e
      );
    }
    function Nm(t, e, a, n) {
      return ((t.baseState = a), _f(t, ot, typeof n === "function" ? n : Sa));
    }
    function q2(t, e, a, n, i) {
      if (or(t)) throw Error(_(485));
      if (((t = e.action), t !== null)) {
        var l = {
          payload: i,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (s) {
            l.listeners.push(s);
          },
        };
        (U.T !== null ? a(!0) : (l.isTransition = !1),
          n(l),
          (a = e.pending),
          a === null
            ? ((l.next = e.pending = l), km(e, l))
            : ((l.next = a.next), (e.pending = a.next = l)));
      }
    }
    function km(t, e) {
      var { action: a, payload: n } = e,
        i = t.state;
      if (e.isTransition) {
        var l = U.T,
          s = {};
        U.T = s;
        try {
          var o = a(i, n),
            c = U.S;
          (c !== null && c(s, o), M0(t, e, o));
        } catch (u) {
          Su(t, e, u);
        } finally {
          (l !== null && s.types !== null && (l.types = s.types), (U.T = l));
        }
      } else
        try {
          ((l = a(i, n)), M0(t, e, l));
        } catch (u) {
          Su(t, e, u);
        }
    }
    function M0(t, e, a) {
      a !== null && typeof a === "object" && typeof a.then === "function"
        ? a.then(
            function (n) {
              E0(t, e, n);
            },
            function (n) {
              return Su(t, e, n);
            },
          )
        : E0(t, e, a);
    }
    function E0(t, e, a) {
      ((e.status = "fulfilled"),
        (e.value = a),
        Mm(e),
        (t.state = a),
        (e = t.pending),
        e !== null &&
          ((a = e.next),
          a === e
            ? (t.pending = null)
            : ((a = a.next), (e.next = a), km(t, a))));
    }
    function Su(t, e, a) {
      var n = t.pending;
      if (((t.pending = null), n !== null)) {
        n = n.next;
        do ((e.status = "rejected"), (e.reason = a), Mm(e), (e = e.next));
        while (e !== n);
      }
      t.action = null;
    }
    function Mm(t) {
      t = t.listeners;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
    function Em(t, e) {
      return e;
    }
    function T0(t, e) {
      if (I) {
        var a = rt.formState;
        if (a !== null) {
          t: {
            var n = L;
            if (I) {
              if (dt) {
                e: {
                  var i = dt;
                  for (var l = qe; i.nodeType !== 8;) {
                    if (!l) {
                      i = null;
                      break e;
                    }
                    if (((i = Re(i.nextSibling)), i === null)) {
                      i = null;
                      break e;
                    }
                  }
                  ((l = i.data), (i = l === "F!" || l === "F" ? i : null));
                }
                if (i) {
                  ((dt = Re(i.nextSibling)), (n = i.data === "F!"));
                  break t;
                }
              }
              Pa(n);
            }
            n = !1;
          }
          n && (e = a[0]);
        }
      }
      return (
        (a = te()),
        (a.memoizedState = a.baseState = e),
        (n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Em,
          lastRenderedState: e,
        }),
        (a.queue = n),
        (a = Gm.bind(null, L, n)),
        (n.dispatch = a),
        (n = _u(!1)),
        (l = Ef.bind(null, L, !1, n.queue)),
        (n = te()),
        (i = { state: e, dispatch: null, action: t, pending: null }),
        (n.queue = i),
        (a = q2.bind(null, L, i, l, a)),
        (i.dispatch = a),
        (n.memoizedState = t),
        [e, a, !1]
      );
    }
    function C0(t) {
      var e = Nt();
      return Tm(e, ot, t);
    }
    function Tm(t, e, a) {
      if (
        ((e = _f(t, e, Em)[0]),
        (t = ho(Sa)[0]),
        typeof e === "object" && e !== null && typeof e.then === "function")
      )
        try {
          var n = es(e);
        } catch (s) {
          if (s === Yi) throw nr;
          throw s;
        }
      else n = e;
      e = Nt();
      var i = e.queue,
        l = i.dispatch;
      return (
        a !== e.memoizedState &&
          ((L.flags |= 2048),
          Ci(9, { destroy: void 0 }, A2.bind(null, i, a), null)),
        [n, l, t]
      );
    }
    function A2(t, e) {
      t.action = e;
    }
    function z0(t) {
      var e = Nt(),
        a = ot;
      if (a !== null) return Tm(e, a, t);
      (Nt(), (e = e.memoizedState), (a = Nt()));
      var n = a.queue.dispatch;
      return ((a.memoizedState = t), [e, n, !1]);
    }
    function Ci(t, e, a, n) {
      return (
        (t = { tag: t, create: a, deps: n, inst: e, next: null }),
        (e = L.updateQueue),
        e === null && ((e = ir()), (L.updateQueue = e)),
        (a = e.lastEffect),
        a === null
          ? (e.lastEffect = t.next = t)
          : ((n = a.next), (a.next = t), (t.next = n), (e.lastEffect = t)),
        t
      );
    }
    function Cm() {
      return Nt().memoizedState;
    }
    function po(t, e, a, n) {
      var i = te();
      ((L.flags |= t),
        (i.memoizedState = Ci(
          1 | e,
          { destroy: void 0 },
          a,
          n === void 0 ? null : n,
        )));
    }
    function sr(t, e, a, n) {
      var i = Nt();
      n = n === void 0 ? null : n;
      var l = i.memoizedState.inst;
      ot !== null && n !== null && gf(n, ot.memoizedState.deps)
        ? (i.memoizedState = Ci(e, l, a, n))
        : ((L.flags |= t), (i.memoizedState = Ci(1 | e, l, a, n)));
    }
    function O0(t, e) {
      po(8390656, 8, t, e);
    }
    function Sf(t, e) {
      sr(2048, 8, t, e);
    }
    function R2(t) {
      L.flags |= 4;
      var e = L.updateQueue;
      if (e === null) ((e = ir()), (L.updateQueue = e), (e.events = [t]));
      else {
        var a = e.events;
        a === null ? (e.events = [t]) : a.push(t);
      }
    }
    function zm(t) {
      var e = Nt().memoizedState;
      return (
        R2({ ref: e, nextImpl: t }),
        function () {
          if ((tt & 2) !== 0) throw Error(_(440));
          return e.impl.apply(void 0, arguments);
        }
      );
    }
    function Om(t, e) {
      return sr(4, 2, t, e);
    }
    function jm(t, e) {
      return sr(4, 4, t, e);
    }
    function qm(t, e) {
      if (typeof e === "function") {
        t = t();
        var a = e(t);
        return function () {
          typeof a === "function" ? a() : e(null);
        };
      }
      if (e !== null && e !== void 0)
        return (
          (t = t()),
          (e.current = t),
          function () {
            e.current = null;
          }
        );
    }
    function Am(t, e, a) {
      ((a = a !== null && a !== void 0 ? a.concat([t]) : null),
        sr(4, 4, qm.bind(null, e, t), a));
    }
    function Nf() {}
    function Rm(t, e) {
      var a = Nt();
      e = e === void 0 ? null : e;
      var n = a.memoizedState;
      if (e !== null && gf(e, n[1])) return n[0];
      return ((a.memoizedState = [t, e]), t);
    }
    function Dm(t, e) {
      var a = Nt();
      e = e === void 0 ? null : e;
      var n = a.memoizedState;
      if (e !== null && gf(e, n[1])) return n[0];
      if (((n = t()), Cn)) {
        Ya(!0);
        try {
          t();
        } finally {
          Ya(!1);
        }
      }
      return ((a.memoizedState = [n, e]), n);
    }
    function kf(t, e, a) {
      if (a === void 0 || ((_a & 1073741824) !== 0 && (W & 261930) === 0))
        return (t.memoizedState = e);
      return ((t.memoizedState = a), (t = N1()), (L.lanes |= t), (en |= t), a);
    }
    function Hm(t, e, a, n) {
      if (ve(a, e)) return a;
      if (Ti.current !== null)
        return ((t = kf(t, a, n)), ve(t, e) || (Ct = !0), t);
      if ((_a & 42) === 0 || ((_a & 1073741824) !== 0 && (W & 261930) === 0))
        return ((Ct = !0), (t.memoizedState = a));
      return ((t = N1()), (L.lanes |= t), (en |= t), e);
    }
    function Ym(t, e, a, n, i) {
      var l = et.p;
      et.p = l !== 0 && 8 > l ? l : 8;
      var s = U.T,
        o = {};
      ((U.T = o), Ef(t, !1, e, a));
      try {
        var c = i(),
          u = U.S;
        if (
          (u !== null && u(o, c),
          c !== null && typeof c === "object" && typeof c.then === "function")
        ) {
          var d = z2(c, n);
          Tl(t, e, d, ye(t));
        } else Tl(t, e, n, ye(t));
      } catch (b) {
        Tl(t, e, { then: function () {}, status: "rejected", reason: b }, ye());
      } finally {
        ((et.p = l),
          s !== null && o.types !== null && (s.types = o.types),
          (U.T = s));
      }
    }
    function D2() {}
    function Nu(t, e, a, n) {
      if (t.tag !== 5) throw Error(_(476));
      var i = Um(t).queue;
      Ym(
        t,
        i,
        e,
        wn,
        a === null
          ? D2
          : function () {
              return (Bm(t), a(n));
            },
      );
    }
    function Um(t) {
      var e = t.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: wn,
        baseState: wn,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Sa,
          lastRenderedState: wn,
        },
        next: null,
      };
      var a = {};
      return (
        (e.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Sa,
            lastRenderedState: a,
          },
          next: null,
        }),
        (t.memoizedState = e),
        (t = t.alternate),
        t !== null && (t.memoizedState = e),
        e
      );
    }
    function Bm(t) {
      var e = Um(t);
      (e.next === null && (e = t.alternate.memoizedState),
        Tl(t, e.next.queue, {}, ye()));
    }
    function Mf() {
      return Kt(Zl);
    }
    function Qm() {
      return Nt().memoizedState;
    }
    function Lm() {
      return Nt().memoizedState;
    }
    function H2(t) {
      for (var e = t.return; e !== null;) {
        switch (e.tag) {
          case 24:
          case 3:
            var a = ye();
            t = Za(a);
            var n = Ka(e, t, a);
            (n !== null && (se(n, e, a), kl(n, e, a)),
              (e = { cache: ff() }),
              (t.payload = e));
            return;
        }
        e = e.return;
      }
    }
    function Y2(t, e, a) {
      var n = ye();
      ((a = {
        lane: n,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        or(t)
          ? Xm(e, a)
          : ((a = of(t, e, a, n)), a !== null && (se(a, t, n), Zm(a, e, n))));
    }
    function Gm(t, e, a) {
      var n = ye();
      Tl(t, e, a, n);
    }
    function Tl(t, e, a, n) {
      var i = {
        lane: n,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (or(t)) Xm(e, i);
      else {
        var l = t.alternate;
        if (
          t.lanes === 0 &&
          (l === null || l.lanes === 0) &&
          ((l = e.lastRenderedReducer), l !== null)
        )
          try {
            var s = e.lastRenderedState,
              o = l(s, a);
            if (((i.hasEagerState = !0), (i.eagerState = o), ve(o, s)))
              return (ar(t, e, i, 0), rt === null && er(), !1);
          } catch (c) {
          } finally {
          }
        if (((a = of(t, e, i, n)), a !== null))
          return (se(a, t, n), Zm(a, e, n), !0);
      }
      return !1;
    }
    function Ef(t, e, a, n) {
      if (
        ((n = {
          lane: 2,
          revertLane: Df(),
          gesture: null,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        or(t))
      ) {
        if (e) throw Error(_(479));
      } else ((e = of(t, a, n, 2)), e !== null && se(e, t, 2));
    }
    function or(t) {
      var e = t.alternate;
      return t === L || (e !== null && e === L);
    }
    function Xm(t, e) {
      _i = Ao = !0;
      var a = t.pending;
      (a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (t.pending = e));
    }
    function Zm(t, e, a) {
      if ((a & 4194048) !== 0) {
        var n = e.lanes;
        ((n &= t.pendingLanes), (a |= n), (e.lanes = a), zp(t, a));
      }
    }
    var Ll = {
      readContext: Kt,
      use: lr,
      useCallback: xt,
      useContext: xt,
      useEffect: xt,
      useImperativeHandle: xt,
      useLayoutEffect: xt,
      useInsertionEffect: xt,
      useMemo: xt,
      useReducer: xt,
      useRef: xt,
      useState: xt,
      useDebugValue: xt,
      useDeferredValue: xt,
      useTransition: xt,
      useSyncExternalStore: xt,
      useId: xt,
      useHostTransitionStatus: xt,
      useFormState: xt,
      useActionState: xt,
      useOptimistic: xt,
      useMemoCache: xt,
      useCacheRefresh: xt,
    };
    Ll.useEffectEvent = xt;
    var Km = {
        readContext: Kt,
        use: lr,
        useCallback: function (t, e) {
          return ((te().memoizedState = [t, e === void 0 ? null : e]), t);
        },
        useContext: Kt,
        useEffect: O0,
        useImperativeHandle: function (t, e, a) {
          ((a = a !== null && a !== void 0 ? a.concat([t]) : null),
            po(4194308, 4, qm.bind(null, e, t), a));
        },
        useLayoutEffect: function (t, e) {
          return po(4194308, 4, t, e);
        },
        useInsertionEffect: function (t, e) {
          po(4, 2, t, e);
        },
        useMemo: function (t, e) {
          var a = te();
          e = e === void 0 ? null : e;
          var n = t();
          if (Cn) {
            Ya(!0);
            try {
              t();
            } finally {
              Ya(!1);
            }
          }
          return ((a.memoizedState = [n, e]), n);
        },
        useReducer: function (t, e, a) {
          var n = te();
          if (a !== void 0) {
            var i = a(e);
            if (Cn) {
              Ya(!0);
              try {
                a(e);
              } finally {
                Ya(!1);
              }
            }
          } else i = e;
          return (
            (n.memoizedState = n.baseState = i),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: i,
            }),
            (n.queue = t),
            (t = t.dispatch = Y2.bind(null, L, t)),
            [n.memoizedState, t]
          );
        },
        useRef: function (t) {
          var e = te();
          return ((t = { current: t }), (e.memoizedState = t));
        },
        useState: function (t) {
          t = _u(t);
          var e = t.queue,
            a = Gm.bind(null, L, e);
          return ((e.dispatch = a), [t.memoizedState, a]);
        },
        useDebugValue: Nf,
        useDeferredValue: function (t, e) {
          var a = te();
          return kf(a, t, e);
        },
        useTransition: function () {
          var t = _u(!1);
          return (
            (t = Ym.bind(null, L, t.queue, !0, !1)),
            (te().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, e, a) {
          var n = L,
            i = te();
          if (I) {
            if (a === void 0) throw Error(_(407));
            a = a();
          } else {
            if (((a = e()), rt === null)) throw Error(_(349));
            (W & 127) !== 0 || vm(n, e, a);
          }
          i.memoizedState = a;
          var l = { value: a, getSnapshot: e };
          return (
            (i.queue = l),
            O0(wm.bind(null, n, l, t), [t]),
            (n.flags |= 2048),
            Ci(9, { destroy: void 0 }, xm.bind(null, n, l, a, e), null),
            a
          );
        },
        useId: function () {
          var t = te(),
            e = rt.identifierPrefix;
          if (I) {
            var a = Fe,
              n = We;
            ((a = (n & ~(1 << (32 - be(n) - 1))).toString(32) + a),
              (e = "_" + e + "R_" + a),
              (a = Ro++),
              0 < a && (e += "H" + a.toString(32)),
              (e += "_"));
          } else ((a = O2++), (e = "_" + e + "r_" + a.toString(32) + "_"));
          return (t.memoizedState = e);
        },
        useHostTransitionStatus: Mf,
        useFormState: T0,
        useActionState: T0,
        useOptimistic: function (t) {
          var e = te();
          e.memoizedState = e.baseState = t;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (e.queue = a),
            (e = Ef.bind(null, L, !0, a)),
            (a.dispatch = e),
            [t, e]
          );
        },
        useMemoCache: wf,
        useCacheRefresh: function () {
          return (te().memoizedState = H2.bind(null, L));
        },
        useEffectEvent: function (t) {
          var e = te(),
            a = { impl: t };
          return (
            (e.memoizedState = a),
            function () {
              if ((tt & 2) !== 0) throw Error(_(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Tf = {
        readContext: Kt,
        use: lr,
        useCallback: Rm,
        useContext: Kt,
        useEffect: Sf,
        useImperativeHandle: Am,
        useInsertionEffect: Om,
        useLayoutEffect: jm,
        useMemo: Dm,
        useReducer: ho,
        useRef: Cm,
        useState: function () {
          return ho(Sa);
        },
        useDebugValue: Nf,
        useDeferredValue: function (t, e) {
          var a = Nt();
          return Hm(a, ot.memoizedState, t, e);
        },
        useTransition: function () {
          var t = ho(Sa)[0],
            e = Nt().memoizedState;
          return [typeof t === "boolean" ? t : es(t), e];
        },
        useSyncExternalStore: ym,
        useId: Qm,
        useHostTransitionStatus: Mf,
        useFormState: C0,
        useActionState: C0,
        useOptimistic: function (t, e) {
          var a = Nt();
          return Nm(a, ot, t, e);
        },
        useMemoCache: wf,
        useCacheRefresh: Lm,
      };
    Tf.useEffectEvent = zm;
    var Vm = {
      readContext: Kt,
      use: lr,
      useCallback: Rm,
      useContext: Kt,
      useEffect: Sf,
      useImperativeHandle: Am,
      useInsertionEffect: Om,
      useLayoutEffect: jm,
      useMemo: Dm,
      useReducer: jc,
      useRef: Cm,
      useState: function () {
        return jc(Sa);
      },
      useDebugValue: Nf,
      useDeferredValue: function (t, e) {
        var a = Nt();
        return ot === null ? kf(a, t, e) : Hm(a, ot.memoizedState, t, e);
      },
      useTransition: function () {
        var t = jc(Sa)[0],
          e = Nt().memoizedState;
        return [typeof t === "boolean" ? t : es(t), e];
      },
      useSyncExternalStore: ym,
      useId: Qm,
      useHostTransitionStatus: Mf,
      useFormState: z0,
      useActionState: z0,
      useOptimistic: function (t, e) {
        var a = Nt();
        if (ot !== null) return Nm(a, ot, t, e);
        return ((a.baseState = t), [t, a.queue.dispatch]);
      },
      useMemoCache: wf,
      useCacheRefresh: Lm,
    };
    Vm.useEffectEvent = zm;
    function qc(t, e, a, n) {
      ((e = t.memoizedState),
        (a = a(n, e)),
        (a = a === null || a === void 0 ? e : ht({}, e, a)),
        (t.memoizedState = a),
        t.lanes === 0 && (t.updateQueue.baseState = a));
    }
    var ku = {
      enqueueSetState: function (t, e, a) {
        t = t._reactInternals;
        var n = ye(),
          i = Za(n);
        ((i.payload = e),
          a !== void 0 && a !== null && (i.callback = a),
          (e = Ka(t, i, n)),
          e !== null && (se(e, t, n), kl(e, t, n)));
      },
      enqueueReplaceState: function (t, e, a) {
        t = t._reactInternals;
        var n = ye(),
          i = Za(n);
        ((i.tag = 1),
          (i.payload = e),
          a !== void 0 && a !== null && (i.callback = a),
          (e = Ka(t, i, n)),
          e !== null && (se(e, t, n), kl(e, t, n)));
      },
      enqueueForceUpdate: function (t, e) {
        t = t._reactInternals;
        var a = ye(),
          n = Za(a);
        ((n.tag = 2),
          e !== void 0 && e !== null && (n.callback = e),
          (e = Ka(t, n, a)),
          e !== null && (se(e, t, a), kl(e, t, a)));
      },
    };
    function j0(t, e, a, n, i, l, s) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate === "function"
          ? t.shouldComponentUpdate(n, l, s)
          : e.prototype && e.prototype.isPureReactComponent
            ? !Hl(a, n) || !Hl(i, l)
            : !0
      );
    }
    function q0(t, e, a, n) {
      ((t = e.state),
        typeof e.componentWillReceiveProps === "function" &&
          e.componentWillReceiveProps(a, n),
        typeof e.UNSAFE_componentWillReceiveProps === "function" &&
          e.UNSAFE_componentWillReceiveProps(a, n),
        e.state !== t && ku.enqueueReplaceState(e, e.state, null));
    }
    function zn(t, e) {
      var a = e;
      if ("ref" in e) {
        a = {};
        for (var n in e) n !== "ref" && (a[n] = e[n]);
      }
      if ((t = t.defaultProps)) {
        a === e && (a = ht({}, a));
        for (var i in t) a[i] === void 0 && (a[i] = t[i]);
      }
      return a;
    }
    function $m(t) {
      Eo(t);
    }
    function Jm(t) {
      console.error(t);
    }
    function Wm(t) {
      Eo(t);
    }
    function Do(t, e) {
      try {
        var a = t.onUncaughtError;
        a(e.value, { componentStack: e.stack });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function A0(t, e, a) {
      try {
        var n = t.onCaughtError;
        n(a.value, {
          componentStack: a.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null,
        });
      } catch (i) {
        setTimeout(function () {
          throw i;
        });
      }
    }
    function Mu(t, e, a) {
      return (
        (a = Za(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          Do(t, e);
        }),
        a
      );
    }
    function Fm(t) {
      return ((t = Za(t)), (t.tag = 3), t);
    }
    function Im(t, e, a, n) {
      var i = a.type.getDerivedStateFromError;
      if (typeof i === "function") {
        var l = n.value;
        ((t.payload = function () {
          return i(l);
        }),
          (t.callback = function () {
            A0(e, a, n);
          }));
      }
      var s = a.stateNode;
      s !== null &&
        typeof s.componentDidCatch === "function" &&
        (t.callback = function () {
          (A0(e, a, n),
            typeof i !== "function" &&
              (Va === null ? (Va = new Set([this])) : Va.add(this)));
          var o = n.stack;
          this.componentDidCatch(n.value, {
            componentStack: o !== null ? o : "",
          });
        });
    }
    function U2(t, e, a, n, i) {
      if (
        ((a.flags |= 32768),
        n !== null && typeof n === "object" && typeof n.then === "function")
      ) {
        if (
          ((e = a.alternate),
          e !== null && Hi(e, a, i, !0),
          (a = xe.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
              return (
                Ae === null
                  ? Qo()
                  : a.alternate === null && wt === 0 && (wt = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = i),
                n === Oo
                  ? (a.flags |= 16384)
                  : ((e = a.updateQueue),
                    e === null ? (a.updateQueue = new Set([n])) : e.add(n),
                    Xc(t, n, i)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                n === Oo
                  ? (a.flags |= 16384)
                  : ((e = a.updateQueue),
                    e === null
                      ? ((e = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([n]),
                        }),
                        (a.updateQueue = e))
                      : ((a = e.retryQueue),
                        a === null ? (e.retryQueue = new Set([n])) : a.add(n)),
                    Xc(t, n, i)),
                !1
              );
          }
          throw Error(_(435, a.tag));
        }
        return (Xc(t, n, i), Qo(), !1);
      }
      if (I)
        return (
          (e = xe.current),
          e !== null
            ? ((e.flags & 65536) === 0 && (e.flags |= 256),
              (e.flags |= 65536),
              (e.lanes = i),
              n !== hu && ((t = Error(_(422), { cause: n })), Ul(je(t, a))))
            : (n !== hu && ((e = Error(_(423), { cause: n })), Ul(je(e, a))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (i &= -i),
              (t.lanes |= i),
              (n = je(n, a)),
              (i = Mu(t.stateNode, n, i)),
              Oc(t, i),
              wt !== 4 && (wt = 2)),
          !1
        );
      var l = Error(_(520), { cause: n });
      if (
        ((l = je(l, a)),
        Ol === null ? (Ol = [l]) : Ol.push(l),
        wt !== 4 && (wt = 2),
        e === null)
      )
        return !0;
      ((n = je(n, a)), (a = e));
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (t = i & -i),
              (a.lanes |= t),
              (t = Mu(a.stateNode, n, t)),
              Oc(a, t),
              !1
            );
          case 1:
            if (
              ((e = a.type),
              (l = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof e.getDerivedStateFromError === "function" ||
                  (l !== null &&
                    typeof l.componentDidCatch === "function" &&
                    (Va === null || !Va.has(l)))))
            )
              return (
                (a.flags |= 65536),
                (i &= -i),
                (a.lanes |= i),
                (i = Fm(i)),
                Im(i, t, a, n),
                Oc(a, i),
                !1
              );
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var Cf = Error(_(461)),
      Ct = !1;
    function Gt(t, e, a, n) {
      e.child = t === null ? dm(e, null, a, n) : Tn(e, t.child, a, n);
    }
    function R0(t, e, a, n, i) {
      a = a.render;
      var l = e.ref;
      if ("ref" in n) {
        var s = {};
        for (var o in n) o !== "ref" && (s[o] = n[o]);
      } else s = n;
      if ((En(e), (n = bf(t, e, a, s, l, i)), (o = yf()), t !== null && !Ct))
        return (vf(t, e, i), Na(t, e, i));
      return (I && o && cf(e), (e.flags |= 1), Gt(t, e, n, i), e.child);
    }
    function D0(t, e, a, n, i) {
      if (t === null) {
        var l = a.type;
        if (
          typeof l === "function" &&
          !rf(l) &&
          l.defaultProps === void 0 &&
          a.compare === null
        )
          return ((e.tag = 15), (e.type = l), Pm(t, e, l, n, i));
        return (
          (t = uo(a.type, null, n, e, e.mode, i)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t)
        );
      }
      if (((l = t.child), !zf(t, i))) {
        var s = l.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : Hl),
          a(s, n) && t.ref === e.ref)
        )
          return Na(t, e, i);
      }
      return (
        (e.flags |= 1),
        (t = ya(l, n)),
        (t.ref = e.ref),
        (t.return = e),
        (e.child = t)
      );
    }
    function Pm(t, e, a, n, i) {
      if (t !== null) {
        var l = t.memoizedProps;
        if (Hl(l, n) && t.ref === e.ref)
          if (((Ct = !1), (e.pendingProps = n = l), zf(t, i)))
            (t.flags & 131072) !== 0 && (Ct = !0);
          else return ((e.lanes = t.lanes), Na(t, e, i));
      }
      return Eu(t, e, a, n, i);
    }
    function t1(t, e, a, n) {
      var i = n.children,
        l = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          e.stateNode === null &&
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        n.mode === "hidden")
      ) {
        if ((e.flags & 128) !== 0) {
          if (((l = l !== null ? l.baseLanes | a : a), t !== null)) {
            n = e.child = t.child;
            for (i = 0; n !== null;)
              ((i = i | n.lanes | n.childLanes), (n = n.sibling));
            n = i & ~l;
          } else ((n = 0), (e.child = null));
          return H0(t, e, l, a, n);
        }
        if ((a & 536870912) !== 0)
          ((e.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && fo(e, l !== null ? l.cachePool : null),
            l !== null ? k0(e, l) : xu(),
            mm(e));
        else
          return (
            (n = e.lanes = 536870912),
            H0(t, e, l !== null ? l.baseLanes | a : a, a, n)
          );
      } else
        l !== null
          ? (fo(e, l.cachePool), k0(e, l), Da(e), (e.memoizedState = null))
          : (t !== null && fo(e, null), xu(), Da(e));
      return (Gt(t, e, i, a), e.child);
    }
    function bl(t, e) {
      return (
        (t !== null && t.tag === 22) ||
          e.stateNode !== null ||
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.sibling
      );
    }
    function H0(t, e, a, n, i) {
      var l = df();
      return (
        (l = l === null ? null : { parent: Tt._currentValue, pool: l }),
        (e.memoizedState = { baseLanes: a, cachePool: l }),
        t !== null && fo(e, null),
        xu(),
        mm(e),
        t !== null && Hi(t, e, n, !0),
        (e.childLanes = i),
        null
      );
    }
    function mo(t, e) {
      return (
        (e = Ho({ mode: e.mode, children: e.children }, t.mode)),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Y0(t, e, a) {
      return (
        Tn(e, t.child, null, a),
        (t = mo(e, e.pendingProps)),
        (t.flags |= 2),
        de(e),
        (e.memoizedState = null),
        t
      );
    }
    function B2(t, e, a) {
      var n = e.pendingProps,
        i = (e.flags & 128) !== 0;
      if (((e.flags &= -129), t === null)) {
        if (I) {
          if (n.mode === "hidden")
            return ((t = mo(e, n)), (e.lanes = 536870912), bl(null, t));
          if (
            (wu(e),
            (t = dt)
              ? ((t = K1(t, qe)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: Ia !== null ? { id: We, overflow: Fe } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = lm(t)),
                  (a.return = e),
                  (e.child = a),
                  (Zt = e),
                  (dt = null)))
              : (t = null),
            t === null)
          )
            throw Pa(e);
          return ((e.lanes = 536870912), null);
        }
        return mo(e, n);
      }
      var l = t.memoizedState;
      if (l !== null) {
        var s = l.dehydrated;
        if ((wu(e), i))
          if (e.flags & 256) ((e.flags &= -257), (e = Y0(t, e, a)));
          else if (e.memoizedState !== null)
            ((e.child = t.child), (e.flags |= 128), (e = null));
          else throw Error(_(558));
        else if (
          (Ct || Hi(t, e, a, !1), (i = (a & t.childLanes) !== 0), Ct || i)
        ) {
          if (
            ((n = rt),
            n !== null && ((s = Op(n, a)), s !== 0 && s !== l.retryLane))
          )
            throw ((l.retryLane = s), An(t, s), se(n, t, s), Cf);
          (Qo(), (e = Y0(t, e, a)));
        } else
          ((t = l.treeContext),
            (dt = Re(s.nextSibling)),
            (Zt = e),
            (I = !0),
            (Xa = null),
            (qe = !1),
            t !== null && om(e, t),
            (e = mo(e, n)),
            (e.flags |= 4096));
        return e;
      }
      return (
        (t = ya(t.child, { mode: n.mode, children: n.children })),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function go(t, e) {
      var a = e.ref;
      if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof a !== "function" && typeof a !== "object")
          throw Error(_(284));
        if (t === null || t.ref !== a) e.flags |= 4194816;
      }
    }
    function Eu(t, e, a, n, i) {
      if (
        (En(e), (a = bf(t, e, a, n, void 0, i)), (n = yf()), t !== null && !Ct)
      )
        return (vf(t, e, i), Na(t, e, i));
      return (I && n && cf(e), (e.flags |= 1), Gt(t, e, a, i), e.child);
    }
    function U0(t, e, a, n, i, l) {
      if (
        (En(e),
        (e.updateQueue = null),
        (a = bm(e, n, a, i)),
        gm(t),
        (n = yf()),
        t !== null && !Ct)
      )
        return (vf(t, e, l), Na(t, e, l));
      return (I && n && cf(e), (e.flags |= 1), Gt(t, e, a, l), e.child);
    }
    function B0(t, e, a, n, i) {
      if ((En(e), e.stateNode === null)) {
        var l = hi,
          s = a.contextType;
        (typeof s === "object" && s !== null && (l = Kt(s)),
          (l = new a(n, l)),
          (e.memoizedState =
            l.state !== null && l.state !== void 0 ? l.state : null),
          (l.updater = ku),
          (e.stateNode = l),
          (l._reactInternals = e),
          (l = e.stateNode),
          (l.props = n),
          (l.state = e.memoizedState),
          (l.refs = {}),
          pf(e),
          (s = a.contextType),
          (l.context = typeof s === "object" && s !== null ? Kt(s) : hi),
          (l.state = e.memoizedState),
          (s = a.getDerivedStateFromProps),
          typeof s === "function" &&
            (qc(e, a, s, n), (l.state = e.memoizedState)),
          typeof a.getDerivedStateFromProps === "function" ||
            typeof l.getSnapshotBeforeUpdate === "function" ||
            (typeof l.UNSAFE_componentWillMount !== "function" &&
              typeof l.componentWillMount !== "function") ||
            ((s = l.state),
            typeof l.componentWillMount === "function" &&
              l.componentWillMount(),
            typeof l.UNSAFE_componentWillMount === "function" &&
              l.UNSAFE_componentWillMount(),
            s !== l.state && ku.enqueueReplaceState(l, l.state, null),
            El(e, n, l, i),
            Ml(),
            (l.state = e.memoizedState)),
          typeof l.componentDidMount === "function" && (e.flags |= 4194308),
          (n = !0));
      } else if (t === null) {
        l = e.stateNode;
        var o = e.memoizedProps,
          c = zn(a, o);
        l.props = c;
        var u = l.context,
          d = a.contextType;
        ((s = hi), typeof d === "object" && d !== null && (s = Kt(d)));
        var b = a.getDerivedStateFromProps;
        ((d =
          typeof b === "function" ||
          typeof l.getSnapshotBeforeUpdate === "function"),
          (o = e.pendingProps !== o),
          d ||
            (typeof l.UNSAFE_componentWillReceiveProps !== "function" &&
              typeof l.componentWillReceiveProps !== "function") ||
            ((o || u !== s) && q0(e, l, n, s)),
          (qa = !1));
        var p = e.memoizedState;
        ((l.state = p),
          El(e, n, l, i),
          Ml(),
          (u = e.memoizedState),
          o || p !== u || qa
            ? (typeof b === "function" &&
                (qc(e, a, b, n), (u = e.memoizedState)),
              (c = qa || j0(e, a, c, n, p, u, s))
                ? (d ||
                    (typeof l.UNSAFE_componentWillMount !== "function" &&
                      typeof l.componentWillMount !== "function") ||
                    (typeof l.componentWillMount === "function" &&
                      l.componentWillMount(),
                    typeof l.UNSAFE_componentWillMount === "function" &&
                      l.UNSAFE_componentWillMount()),
                  typeof l.componentDidMount === "function" &&
                    (e.flags |= 4194308))
                : (typeof l.componentDidMount === "function" &&
                    (e.flags |= 4194308),
                  (e.memoizedProps = n),
                  (e.memoizedState = u)),
              (l.props = n),
              (l.state = u),
              (l.context = s),
              (n = c))
            : (typeof l.componentDidMount === "function" &&
                (e.flags |= 4194308),
              (n = !1)));
      } else {
        ((l = e.stateNode),
          yu(t, e),
          (s = e.memoizedProps),
          (d = zn(a, s)),
          (l.props = d),
          (b = e.pendingProps),
          (p = l.context),
          (u = a.contextType),
          (c = hi),
          typeof u === "object" && u !== null && (c = Kt(u)),
          (o = a.getDerivedStateFromProps),
          (u =
            typeof o === "function" ||
            typeof l.getSnapshotBeforeUpdate === "function") ||
            (typeof l.UNSAFE_componentWillReceiveProps !== "function" &&
              typeof l.componentWillReceiveProps !== "function") ||
            ((s !== b || p !== c) && q0(e, l, n, c)),
          (qa = !1),
          (p = e.memoizedState),
          (l.state = p),
          El(e, n, l, i),
          Ml());
        var g = e.memoizedState;
        s !== b ||
        p !== g ||
        qa ||
        (t !== null && t.dependencies !== null && zo(t.dependencies))
          ? (typeof o === "function" && (qc(e, a, o, n), (g = e.memoizedState)),
            (d =
              qa ||
              j0(e, a, d, n, p, g, c) ||
              (t !== null && t.dependencies !== null && zo(t.dependencies)))
              ? (u ||
                  (typeof l.UNSAFE_componentWillUpdate !== "function" &&
                    typeof l.componentWillUpdate !== "function") ||
                  (typeof l.componentWillUpdate === "function" &&
                    l.componentWillUpdate(n, g, c),
                  typeof l.UNSAFE_componentWillUpdate === "function" &&
                    l.UNSAFE_componentWillUpdate(n, g, c)),
                typeof l.componentDidUpdate === "function" && (e.flags |= 4),
                typeof l.getSnapshotBeforeUpdate === "function" &&
                  (e.flags |= 1024))
              : (typeof l.componentDidUpdate !== "function" ||
                  (s === t.memoizedProps && p === t.memoizedState) ||
                  (e.flags |= 4),
                typeof l.getSnapshotBeforeUpdate !== "function" ||
                  (s === t.memoizedProps && p === t.memoizedState) ||
                  (e.flags |= 1024),
                (e.memoizedProps = n),
                (e.memoizedState = g)),
            (l.props = n),
            (l.state = g),
            (l.context = c),
            (n = d))
          : (typeof l.componentDidUpdate !== "function" ||
              (s === t.memoizedProps && p === t.memoizedState) ||
              (e.flags |= 4),
            typeof l.getSnapshotBeforeUpdate !== "function" ||
              (s === t.memoizedProps && p === t.memoizedState) ||
              (e.flags |= 1024),
            (n = !1));
      }
      return (
        (l = n),
        go(t, e),
        (n = (e.flags & 128) !== 0),
        l || n
          ? ((l = e.stateNode),
            (a =
              n && typeof a.getDerivedStateFromError !== "function"
                ? null
                : l.render()),
            (e.flags |= 1),
            t !== null && n
              ? ((e.child = Tn(e, t.child, null, i)),
                (e.child = Tn(e, null, a, i)))
              : Gt(t, e, a, i),
            (e.memoizedState = l.state),
            (t = e.child))
          : (t = Na(t, e, i)),
        t
      );
    }
    function Q0(t, e, a, n) {
      return (Mn(), (e.flags |= 256), Gt(t, e, a, n), e.child);
    }
    var Ac = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Rc(t) {
      return { baseLanes: t, cachePool: cm() };
    }
    function Dc(t, e, a) {
      return ((t = t !== null ? t.childLanes & ~a : 0), e && (t |= pe), t);
    }
    function e1(t, e, a) {
      var n = e.pendingProps,
        i = !1,
        l = (e.flags & 128) !== 0,
        s;
      if (
        ((s = l) ||
          (s =
            t !== null && t.memoizedState === null
              ? !1
              : (St.current & 2) !== 0),
        s && ((i = !0), (e.flags &= -129)),
        (s = (e.flags & 32) !== 0),
        (e.flags &= -33),
        t === null)
      ) {
        if (I) {
          if (
            (i ? Ra(e) : Da(e),
            (t = dt)
              ? ((t = K1(t, qe)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: Ia !== null ? { id: We, overflow: Fe } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = lm(t)),
                  (a.return = e),
                  (e.child = a),
                  (Zt = e),
                  (dt = null)))
              : (t = null),
            t === null)
          )
            throw Pa(e);
          return (Gu(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        }
        var o = n.children;
        if (((n = n.fallback), i))
          return (
            Da(e),
            (i = e.mode),
            (o = Ho({ mode: "hidden", children: o }, i)),
            (n = _n(n, i, a, null)),
            (o.return = e),
            (n.return = e),
            (o.sibling = n),
            (e.child = o),
            (n = e.child),
            (n.memoizedState = Rc(a)),
            (n.childLanes = Dc(t, s, a)),
            (e.memoizedState = Ac),
            bl(null, n)
          );
        return (Ra(e), Tu(e, o));
      }
      var c = t.memoizedState;
      if (c !== null && ((o = c.dehydrated), o !== null)) {
        if (l)
          e.flags & 256
            ? (Ra(e), (e.flags &= -257), (e = Hc(t, e, a)))
            : e.memoizedState !== null
              ? (Da(e), (e.child = t.child), (e.flags |= 128), (e = null))
              : (Da(e),
                (o = n.fallback),
                (i = e.mode),
                (n = Ho({ mode: "visible", children: n.children }, i)),
                (o = _n(o, i, a, null)),
                (o.flags |= 2),
                (n.return = e),
                (o.return = e),
                (n.sibling = o),
                (e.child = n),
                Tn(e, t.child, null, a),
                (n = e.child),
                (n.memoizedState = Rc(a)),
                (n.childLanes = Dc(t, s, a)),
                (e.memoizedState = Ac),
                (e = bl(null, n)));
        else if ((Ra(e), Gu(o))) {
          if (((s = o.nextSibling && o.nextSibling.dataset), s)) var u = s.dgst;
          ((s = u),
            (n = Error(_(419))),
            (n.stack = ""),
            (n.digest = s),
            Ul({ value: n, source: null, stack: null }),
            (e = Hc(t, e, a)));
        } else if (
          (Ct || Hi(t, e, a, !1), (s = (a & t.childLanes) !== 0), Ct || s)
        ) {
          if (
            ((s = rt),
            s !== null && ((n = Op(s, a)), n !== 0 && n !== c.retryLane))
          )
            throw ((c.retryLane = n), An(t, n), se(s, t, n), Cf);
          (Lu(o) || Qo(), (e = Hc(t, e, a)));
        } else
          Lu(o)
            ? ((e.flags |= 192), (e.child = t.child), (e = null))
            : ((t = c.treeContext),
              (dt = Re(o.nextSibling)),
              (Zt = e),
              (I = !0),
              (Xa = null),
              (qe = !1),
              t !== null && om(e, t),
              (e = Tu(e, n.children)),
              (e.flags |= 4096));
        return e;
      }
      if (i)
        return (
          Da(e),
          (o = n.fallback),
          (i = e.mode),
          (c = t.child),
          (u = c.sibling),
          (n = ya(c, { mode: "hidden", children: n.children })),
          (n.subtreeFlags = c.subtreeFlags & 65011712),
          u !== null
            ? (o = ya(u, o))
            : ((o = _n(o, i, a, null)), (o.flags |= 2)),
          (o.return = e),
          (n.return = e),
          (n.sibling = o),
          (e.child = n),
          bl(null, n),
          (n = e.child),
          (o = t.child.memoizedState),
          o === null
            ? (o = Rc(a))
            : ((i = o.cachePool),
              i !== null
                ? ((c = Tt._currentValue),
                  (i = i.parent !== c ? { parent: c, pool: c } : i))
                : (i = cm()),
              (o = { baseLanes: o.baseLanes | a, cachePool: i })),
          (n.memoizedState = o),
          (n.childLanes = Dc(t, s, a)),
          (e.memoizedState = Ac),
          bl(t.child, n)
        );
      return (
        Ra(e),
        (a = t.child),
        (t = a.sibling),
        (a = ya(a, { mode: "visible", children: n.children })),
        (a.return = e),
        (a.sibling = null),
        t !== null &&
          ((s = e.deletions),
          s === null ? ((e.deletions = [t]), (e.flags |= 16)) : s.push(t)),
        (e.child = a),
        (e.memoizedState = null),
        a
      );
    }
    function Tu(t, e) {
      return (
        (e = Ho({ mode: "visible", children: e }, t.mode)),
        (e.return = t),
        (t.child = e)
      );
    }
    function Ho(t, e) {
      return ((t = he(22, t, null, e)), (t.lanes = 0), t);
    }
    function Hc(t, e, a) {
      return (
        Tn(e, t.child, null, a),
        (t = Tu(e, e.pendingProps.children)),
        (t.flags |= 2),
        (e.memoizedState = null),
        t
      );
    }
    function L0(t, e, a) {
      t.lanes |= e;
      var n = t.alternate;
      (n !== null && (n.lanes |= e), mu(t.return, e, a));
    }
    function Yc(t, e, a, n, i, l) {
      var s = t.memoizedState;
      s === null
        ? (t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: n,
            tail: a,
            tailMode: i,
            treeForkCount: l,
          })
        : ((s.isBackwards = e),
          (s.rendering = null),
          (s.renderingStartTime = 0),
          (s.last = n),
          (s.tail = a),
          (s.tailMode = i),
          (s.treeForkCount = l));
    }
    function a1(t, e, a) {
      var n = e.pendingProps,
        i = n.revealOrder,
        l = n.tail;
      n = n.children;
      var s = St.current,
        o = (s & 2) !== 0;
      if (
        (o ? ((s = (s & 1) | 2), (e.flags |= 128)) : (s &= 1),
        ct(St, s),
        Gt(t, e, n, a),
        (n = I ? Yl : 0),
        !o && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = e.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && L0(t, a, e);
          else if (t.tag === 19) L0(t, a, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (i) {
        case "forwards":
          a = e.child;
          for (i = null; a !== null;)
            ((t = a.alternate),
              t !== null && qo(t) === null && (i = a),
              (a = a.sibling));
          ((a = i),
            a === null
              ? ((i = e.child), (e.child = null))
              : ((i = a.sibling), (a.sibling = null)),
            Yc(e, !1, i, a, l, n));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          ((a = null), (i = e.child));
          for (e.child = null; i !== null;) {
            if (((t = i.alternate), t !== null && qo(t) === null)) {
              e.child = i;
              break;
            }
            ((t = i.sibling), (i.sibling = a), (a = i), (i = t));
          }
          Yc(e, !0, a, null, l, n);
          break;
        case "together":
          Yc(e, !1, null, null, void 0, n);
          break;
        default:
          e.memoizedState = null;
      }
      return e.child;
    }
    function Na(t, e, a) {
      if (
        (t !== null && (e.dependencies = t.dependencies),
        (en |= e.lanes),
        (a & e.childLanes) === 0)
      )
        if (t !== null) {
          if ((Hi(t, e, a, !1), (a & e.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && e.child !== t.child) throw Error(_(153));
      if (e.child !== null) {
        ((t = e.child), (a = ya(t, t.pendingProps)), (e.child = a));
        for (a.return = e; t.sibling !== null;)
          ((t = t.sibling),
            (a = a.sibling = ya(t, t.pendingProps)),
            (a.return = e));
        a.sibling = null;
      }
      return e.child;
    }
    function zf(t, e) {
      if ((t.lanes & e) !== 0) return !0;
      return ((t = t.dependencies), t !== null && zo(t) ? !0 : !1);
    }
    function Q2(t, e, a) {
      switch (e.tag) {
        case 3:
          (So(e, e.stateNode.containerInfo),
            Aa(e, Tt, t.memoizedState.cache),
            Mn());
          break;
        case 27:
        case 5:
          au(e);
          break;
        case 4:
          So(e, e.stateNode.containerInfo);
          break;
        case 10:
          Aa(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return ((e.flags |= 128), wu(e), null);
          break;
        case 13:
          var n = e.memoizedState;
          if (n !== null) {
            if (n.dehydrated !== null) return (Ra(e), (e.flags |= 128), null);
            if ((a & e.child.childLanes) !== 0) return e1(t, e, a);
            return (Ra(e), (t = Na(t, e, a)), t !== null ? t.sibling : null);
          }
          Ra(e);
          break;
        case 19:
          var i = (t.flags & 128) !== 0;
          if (
            ((n = (a & e.childLanes) !== 0),
            n || (Hi(t, e, a, !1), (n = (a & e.childLanes) !== 0)),
            i)
          ) {
            if (n) return a1(t, e, a);
            e.flags |= 128;
          }
          if (
            ((i = e.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            ct(St, St.current),
            n)
          )
            break;
          else return null;
        case 22:
          return ((e.lanes = 0), t1(t, e, a, e.pendingProps));
        case 24:
          Aa(e, Tt, t.memoizedState.cache);
      }
      return Na(t, e, a);
    }
    function n1(t, e, a) {
      if (t !== null)
        if (t.memoizedProps !== e.pendingProps) Ct = !0;
        else {
          if (!zf(t, a) && (e.flags & 128) === 0)
            return ((Ct = !1), Q2(t, e, a));
          Ct = (t.flags & 131072) !== 0 ? !0 : !1;
        }
      else ((Ct = !1), I && (e.flags & 1048576) !== 0 && sm(e, Yl, e.index));
      switch (((e.lanes = 0), e.tag)) {
        case 16:
          t: {
            var n = e.pendingProps;
            if (
              ((t = vn(e.elementType)), (e.type = t), typeof t === "function")
            )
              rf(t)
                ? ((n = zn(t, n)), (e.tag = 1), (e = B0(null, e, t, n, a)))
                : ((e.tag = 0), (e = Eu(null, e, t, n, a)));
            else {
              if (t !== void 0 && t !== null) {
                var i = t.$$typeof;
                if (i === Vu) {
                  ((e.tag = 11), (e = R0(null, e, t, n, a)));
                  break t;
                } else if (i === $u) {
                  ((e.tag = 14), (e = D0(null, e, t, n, a)));
                  break t;
                }
              }
              throw ((e = tu(t) || t), Error(_(306, e, "")));
            }
          }
          return e;
        case 0:
          return Eu(t, e, e.type, e.pendingProps, a);
        case 1:
          return ((n = e.type), (i = zn(n, e.pendingProps)), B0(t, e, n, i, a));
        case 3:
          t: {
            if ((So(e, e.stateNode.containerInfo), t === null))
              throw Error(_(387));
            n = e.pendingProps;
            var l = e.memoizedState;
            ((i = l.element), yu(t, e), El(e, n, null, a));
            var s = e.memoizedState;
            if (
              ((n = s.cache),
              Aa(e, Tt, n),
              n !== l.cache && gu(e, [Tt], a, !0),
              Ml(),
              (n = s.element),
              l.isDehydrated)
            )
              if (
                ((l = { element: n, isDehydrated: !1, cache: s.cache }),
                (e.updateQueue.baseState = l),
                (e.memoizedState = l),
                e.flags & 256)
              ) {
                e = Q0(t, e, n, a);
                break t;
              } else if (n !== i) {
                ((i = je(Error(_(424)), e)), Ul(i), (e = Q0(t, e, n, a)));
                break t;
              } else {
                switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                  case 9:
                    t = t.body;
                    break;
                  default:
                    t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
                }
                ((dt = Re(t.firstChild)),
                  (Zt = e),
                  (I = !0),
                  (Xa = null),
                  (qe = !0),
                  (a = dm(e, null, n, a)));
                for (e.child = a; a;)
                  ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
              }
            else {
              if ((Mn(), n === i)) {
                e = Na(t, e, a);
                break t;
              }
              Gt(t, e, n, a);
            }
            e = e.child;
          }
          return e;
        case 26:
          return (
            go(t, e),
            t === null
              ? (a = rp(e.type, null, e.pendingProps, null))
                ? (e.memoizedState = a)
                : I ||
                  ((a = e.type),
                  (t = e.pendingProps),
                  (n = Zo(Ga.current).createElement(a)),
                  (n[Xt] = e),
                  (n[oe] = t),
                  Vt(n, a, t),
                  Ut(n),
                  (e.stateNode = n))
              : (e.memoizedState = rp(
                  e.type,
                  t.memoizedProps,
                  e.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            au(e),
            t === null &&
              I &&
              ((n = e.stateNode = V1(e.type, e.pendingProps, Ga.current)),
              (Zt = e),
              (qe = !0),
              (i = dt),
              nn(e.type) ? ((Xu = i), (dt = Re(n.firstChild))) : (dt = i)),
            Gt(t, e, e.pendingProps.children, a),
            go(t, e),
            t === null && (e.flags |= 4194304),
            e.child
          );
        case 5:
          if (t === null && I) {
            if ((i = n = dt))
              ((n = mv(n, e.type, e.pendingProps, qe)),
                n !== null
                  ? ((e.stateNode = n),
                    (Zt = e),
                    (dt = Re(n.firstChild)),
                    (qe = !1),
                    (i = !0))
                  : (i = !1));
            i || Pa(e);
          }
          return (
            au(e),
            (i = e.type),
            (l = e.pendingProps),
            (s = t !== null ? t.memoizedProps : null),
            (n = l.children),
            Bu(i, l) ? (n = null) : s !== null && Bu(i, s) && (e.flags |= 32),
            e.memoizedState !== null &&
              ((i = bf(t, e, j2, null, null, a)), (Zl._currentValue = i)),
            go(t, e),
            Gt(t, e, n, a),
            e.child
          );
        case 6:
          if (t === null && I) {
            if ((t = a = dt))
              ((a = gv(a, e.pendingProps, qe)),
                a !== null
                  ? ((e.stateNode = a), (Zt = e), (dt = null), (t = !0))
                  : (t = !1));
            t || Pa(e);
          }
          return null;
        case 13:
          return e1(t, e, a);
        case 4:
          return (
            So(e, e.stateNode.containerInfo),
            (n = e.pendingProps),
            t === null ? (e.child = Tn(e, null, n, a)) : Gt(t, e, n, a),
            e.child
          );
        case 11:
          return R0(t, e, e.type, e.pendingProps, a);
        case 7:
          return (Gt(t, e, e.pendingProps, a), e.child);
        case 8:
          return (Gt(t, e, e.pendingProps.children, a), e.child);
        case 12:
          return (Gt(t, e, e.pendingProps.children, a), e.child);
        case 10:
          return (
            (n = e.pendingProps),
            Aa(e, e.type, n.value),
            Gt(t, e, n.children, a),
            e.child
          );
        case 9:
          return (
            (i = e.type._context),
            (n = e.pendingProps.children),
            En(e),
            (i = Kt(i)),
            (n = n(i)),
            (e.flags |= 1),
            Gt(t, e, n, a),
            e.child
          );
        case 14:
          return D0(t, e, e.type, e.pendingProps, a);
        case 15:
          return Pm(t, e, e.type, e.pendingProps, a);
        case 19:
          return a1(t, e, a);
        case 31:
          return B2(t, e, a);
        case 22:
          return t1(t, e, a, e.pendingProps);
        case 24:
          return (
            En(e),
            (n = Kt(Tt)),
            t === null
              ? ((i = df()),
                i === null &&
                  ((i = rt),
                  (l = ff()),
                  (i.pooledCache = l),
                  l.refCount++,
                  l !== null && (i.pooledCacheLanes |= a),
                  (i = l)),
                (e.memoizedState = { parent: n, cache: i }),
                pf(e),
                Aa(e, Tt, i))
              : ((t.lanes & a) !== 0 && (yu(t, e), El(e, null, null, a), Ml()),
                (i = t.memoizedState),
                (l = e.memoizedState),
                i.parent !== n
                  ? ((i = { parent: n, cache: n }),
                    (e.memoizedState = i),
                    e.lanes === 0 &&
                      (e.memoizedState = e.updateQueue.baseState = i),
                    Aa(e, Tt, n))
                  : ((n = l.cache),
                    Aa(e, Tt, n),
                    n !== i.cache && gu(e, [Tt], a, !0))),
            Gt(t, e, e.pendingProps.children, a),
            e.child
          );
        case 29:
          throw e.pendingProps;
      }
      throw Error(_(156, e.tag));
    }
    function ca(t) {
      t.flags |= 4;
    }
    function Uc(t, e, a, n, i) {
      if ((e = (t.mode & 32) !== 0)) e = !1;
      if (e) {
        if (((t.flags |= 16777216), (i & 335544128) === i))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (E1()) t.flags |= 8192;
          else throw ((Nn = Oo), hf);
      } else t.flags &= -16777217;
    }
    function G0(t, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !W1(e)))
        if (E1()) t.flags |= 8192;
        else throw ((Nn = Oo), hf);
    }
    function to(t, e) {
      (e !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((e = t.tag !== 22 ? Tp() : 536870912), (t.lanes |= e), (zi |= e)));
    }
    function cl(t, e) {
      if (!I)
        switch (t.tailMode) {
          case "hidden":
            e = t.tail;
            for (var a = null; e !== null;)
              (e.alternate !== null && (a = e), (e = e.sibling));
            a === null ? (t.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = t.tail;
            for (var n = null; a !== null;)
              (a.alternate !== null && (n = a), (a = a.sibling));
            n === null
              ? e || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (n.sibling = null);
        }
    }
    function ft(t) {
      var e = t.alternate !== null && t.alternate.child === t.child,
        a = 0,
        n = 0;
      if (e)
        for (var i = t.child; i !== null;)
          ((a |= i.lanes | i.childLanes),
            (n |= i.subtreeFlags & 65011712),
            (n |= i.flags & 65011712),
            (i.return = t),
            (i = i.sibling));
      else
        for (i = t.child; i !== null;)
          ((a |= i.lanes | i.childLanes),
            (n |= i.subtreeFlags),
            (n |= i.flags),
            (i.return = t),
            (i = i.sibling));
      return ((t.subtreeFlags |= n), (t.childLanes = a), e);
    }
    function L2(t, e, a) {
      var n = e.pendingProps;
      switch ((uf(e), e.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (ft(e), null);
        case 1:
          return (ft(e), null);
        case 3:
          if (
            ((a = e.stateNode),
            (n = null),
            t !== null && (n = t.memoizedState.cache),
            e.memoizedState.cache !== n && (e.flags |= 2048),
            va(Tt),
            Ni(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            t === null || t.child === null)
          )
            ti(e)
              ? ca(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), zc());
          return (ft(e), null);
        case 26:
          var { type: i, memoizedState: l } = e;
          return (
            t === null
              ? (ca(e),
                l !== null ? (ft(e), G0(e, l)) : (ft(e), Uc(e, i, null, n, a)))
              : l
                ? l !== t.memoizedState
                  ? (ca(e), ft(e), G0(e, l))
                  : (ft(e), (e.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== n && ca(e),
                  ft(e),
                  Uc(e, i, t, n, a)),
            null
          );
        case 27:
          if (
            (No(e),
            (a = Ga.current),
            (i = e.type),
            t !== null && e.stateNode != null)
          )
            t.memoizedProps !== n && ca(e);
          else {
            if (!n) {
              if (e.stateNode === null) throw Error(_(166));
              return (ft(e), null);
            }
            ((t = Pe.current),
              ti(e) ? y0(e, t) : ((t = V1(i, n, a)), (e.stateNode = t), ca(e)));
          }
          return (ft(e), null);
        case 5:
          if ((No(e), (i = e.type), t !== null && e.stateNode != null))
            t.memoizedProps !== n && ca(e);
          else {
            if (!n) {
              if (e.stateNode === null) throw Error(_(166));
              return (ft(e), null);
            }
            if (((l = Pe.current), ti(e))) y0(e, l);
            else {
              var s = Zo(Ga.current);
              switch (l) {
                case 1:
                  l = s.createElementNS("http://www.w3.org/2000/svg", i);
                  break;
                case 2:
                  l = s.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    i,
                  );
                  break;
                default:
                  switch (i) {
                    case "svg":
                      l = s.createElementNS("http://www.w3.org/2000/svg", i);
                      break;
                    case "math":
                      l = s.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        i,
                      );
                      break;
                    case "script":
                      ((l = s.createElement("div")),
                        (l.innerHTML = "<script><\/script>"),
                        (l = l.removeChild(l.firstChild)));
                      break;
                    case "select":
                      ((l =
                        typeof n.is === "string"
                          ? s.createElement("select", { is: n.is })
                          : s.createElement("select")),
                        n.multiple
                          ? (l.multiple = !0)
                          : n.size && (l.size = n.size));
                      break;
                    default:
                      l =
                        typeof n.is === "string"
                          ? s.createElement(i, { is: n.is })
                          : s.createElement(i);
                  }
              }
              ((l[Xt] = e), (l[oe] = n));
              t: for (s = e.child; s !== null;) {
                if (s.tag === 5 || s.tag === 6) l.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === e) break t;
                for (; s.sibling === null;) {
                  if (s.return === null || s.return === e) break t;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              e.stateNode = l;
              t: switch ((Vt(l, i, n), i)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  n = !!n.autoFocus;
                  break t;
                case "img":
                  n = !0;
                  break t;
                default:
                  n = !1;
              }
              n && ca(e);
            }
          }
          return (
            ft(e),
            Uc(
              e,
              e.type,
              t === null ? null : t.memoizedProps,
              e.pendingProps,
              a,
            ),
            null
          );
        case 6:
          if (t && e.stateNode != null) t.memoizedProps !== n && ca(e);
          else {
            if (typeof n !== "string" && e.stateNode === null)
              throw Error(_(166));
            if (((t = Ga.current), ti(e))) {
              if (
                ((t = e.stateNode),
                (a = e.memoizedProps),
                (n = null),
                (i = Zt),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    n = i.memoizedProps;
                }
              ((t[Xt] = e),
                (t =
                  t.nodeValue === a ||
                  (n !== null && n.suppressHydrationWarning === !0) ||
                  G1(t.nodeValue, a)
                    ? !0
                    : !1),
                t || Pa(e, !0));
            } else
              ((t = Zo(t).createTextNode(n)), (t[Xt] = e), (e.stateNode = t));
          }
          return (ft(e), null);
        case 31:
          if (((a = e.memoizedState), t === null || t.memoizedState !== null)) {
            if (((n = ti(e)), a !== null)) {
              if (t === null) {
                if (!n) throw Error(_(318));
                if (
                  ((t = e.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(_(557));
                t[Xt] = e;
              } else
                (Mn(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (ft(e), (t = !1));
            } else
              ((a = zc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = a),
                (t = !0));
            if (!t) {
              if (e.flags & 256) return (de(e), e);
              return (de(e), null);
            }
            if ((e.flags & 128) !== 0) throw Error(_(558));
          }
          return (ft(e), null);
        case 13:
          if (
            ((n = e.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((i = ti(e)), n !== null && n.dehydrated !== null)) {
              if (t === null) {
                if (!i) throw Error(_(318));
                if (
                  ((i = e.memoizedState),
                  (i = i !== null ? i.dehydrated : null),
                  !i)
                )
                  throw Error(_(317));
                i[Xt] = e;
              } else
                (Mn(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (ft(e), (i = !1));
            } else
              ((i = zc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) {
              if (e.flags & 256) return (de(e), e);
              return (de(e), null);
            }
          }
          if ((de(e), (e.flags & 128) !== 0)) return ((e.lanes = a), e);
          return (
            (a = n !== null),
            (t = t !== null && t.memoizedState !== null),
            a &&
              ((n = e.child),
              (i = null),
              n.alternate !== null &&
                n.alternate.memoizedState !== null &&
                n.alternate.memoizedState.cachePool !== null &&
                (i = n.alternate.memoizedState.cachePool.pool),
              (l = null),
              n.memoizedState !== null &&
                n.memoizedState.cachePool !== null &&
                (l = n.memoizedState.cachePool.pool),
              l !== i && (n.flags |= 2048)),
            a !== t && a && (e.child.flags |= 8192),
            to(e, e.updateQueue),
            ft(e),
            null
          );
        case 4:
          return (
            Ni(),
            t === null && Hf(e.stateNode.containerInfo),
            ft(e),
            null
          );
        case 10:
          return (va(e.type), ft(e), null);
        case 19:
          if ((Bt(St), (n = e.memoizedState), n === null)) return (ft(e), null);
          if (((i = (e.flags & 128) !== 0), (l = n.rendering), l === null))
            if (i) cl(n, !1);
            else {
              if (wt !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = e.child; t !== null;) {
                  if (((l = qo(t)), l !== null)) {
                    ((e.flags |= 128),
                      cl(n, !1),
                      (t = l.updateQueue),
                      (e.updateQueue = t),
                      to(e, t),
                      (e.subtreeFlags = 0),
                      (t = a));
                    for (a = e.child; a !== null;) (im(a, t), (a = a.sibling));
                    return (
                      ct(St, (St.current & 1) | 2),
                      I && ha(e, n.treeForkCount),
                      e.child
                    );
                  }
                  t = t.sibling;
                }
              n.tail !== null &&
                me() > Uo &&
                ((e.flags |= 128), (i = !0), cl(n, !1), (e.lanes = 4194304));
            }
          else {
            if (!i)
              if (((t = qo(l)), t !== null)) {
                if (
                  ((e.flags |= 128),
                  (i = !0),
                  (t = t.updateQueue),
                  (e.updateQueue = t),
                  to(e, t),
                  cl(n, !0),
                  n.tail === null &&
                    n.tailMode === "hidden" &&
                    !l.alternate &&
                    !I)
                )
                  return (ft(e), null);
              } else
                2 * me() - n.renderingStartTime > Uo &&
                  a !== 536870912 &&
                  ((e.flags |= 128), (i = !0), cl(n, !1), (e.lanes = 4194304));
            n.isBackwards
              ? ((l.sibling = e.child), (e.child = l))
              : ((t = n.last),
                t !== null ? (t.sibling = l) : (e.child = l),
                (n.last = l));
          }
          if (n.tail !== null)
            return (
              (t = n.tail),
              (n.rendering = t),
              (n.tail = t.sibling),
              (n.renderingStartTime = me()),
              (t.sibling = null),
              (a = St.current),
              ct(St, i ? (a & 1) | 2 : a & 1),
              I && ha(e, n.treeForkCount),
              t
            );
          return (ft(e), null);
        case 22:
        case 23:
          return (
            de(e),
            mf(),
            (n = e.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
              : n && (e.flags |= 8192),
            n
              ? (a & 536870912) !== 0 &&
                (e.flags & 128) === 0 &&
                (ft(e), e.subtreeFlags & 6 && (e.flags |= 8192))
              : ft(e),
            (a = e.updateQueue),
            a !== null && to(e, a.retryQueue),
            (a = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (a = t.memoizedState.cachePool.pool),
            (n = null),
            e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            n !== a && (e.flags |= 2048),
            t !== null && Bt(Sn),
            null
          );
        case 24:
          return (
            (a = null),
            t !== null && (a = t.memoizedState.cache),
            e.memoizedState.cache !== a && (e.flags |= 2048),
            va(Tt),
            ft(e),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(_(156, e.tag));
    }
    function G2(t, e) {
      switch ((uf(e), e.tag)) {
        case 1:
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 3:
          return (
            va(Tt),
            Ni(),
            (t = e.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((e.flags = (t & -65537) | 128), e)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (No(e), null);
        case 31:
          if (e.memoizedState !== null) {
            if ((de(e), e.alternate === null)) throw Error(_(340));
            Mn();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 13:
          if (
            (de(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (e.alternate === null) throw Error(_(340));
            Mn();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 19:
          return (Bt(St), null);
        case 4:
          return (Ni(), null);
        case 10:
          return (va(e.type), null);
        case 22:
        case 23:
          return (
            de(e),
            mf(),
            t !== null && Bt(Sn),
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 24:
          return (va(Tt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function i1(t, e) {
      switch ((uf(e), e.tag)) {
        case 3:
          (va(Tt), Ni());
          break;
        case 26:
        case 27:
        case 5:
          No(e);
          break;
        case 4:
          Ni();
          break;
        case 31:
          e.memoizedState !== null && de(e);
          break;
        case 13:
          de(e);
          break;
        case 19:
          Bt(St);
          break;
        case 10:
          va(e.type);
          break;
        case 22:
        case 23:
          (de(e), mf(), t !== null && Bt(Sn));
          break;
        case 24:
          va(Tt);
      }
    }
    function as(t, e) {
      try {
        var a = e.updateQueue,
          n = a !== null ? a.lastEffect : null;
        if (n !== null) {
          var i = n.next;
          a = i;
          do {
            if ((a.tag & t) === t) {
              n = void 0;
              var l = a.create,
                s = a.inst;
              ((n = l()), (s.destroy = n));
            }
            a = a.next;
          } while (a !== i);
        }
      } catch (o) {
        lt(e, e.return, o);
      }
    }
    function tn(t, e, a) {
      try {
        var n = e.updateQueue,
          i = n !== null ? n.lastEffect : null;
        if (i !== null) {
          var l = i.next;
          n = l;
          do {
            if ((n.tag & t) === t) {
              var s = n.inst,
                o = s.destroy;
              if (o !== void 0) {
                ((s.destroy = void 0), (i = e));
                var c = a,
                  u = o;
                try {
                  u();
                } catch (d) {
                  lt(i, c, d);
                }
              }
            }
            n = n.next;
          } while (n !== l);
        }
      } catch (d) {
        lt(e, e.return, d);
      }
    }
    function l1(t) {
      var e = t.updateQueue;
      if (e !== null) {
        var a = t.stateNode;
        try {
          pm(e, a);
        } catch (n) {
          lt(t, t.return, n);
        }
      }
    }
    function s1(t, e, a) {
      ((a.props = zn(t.type, t.memoizedProps)), (a.state = t.memoizedState));
      try {
        a.componentWillUnmount();
      } catch (n) {
        lt(t, e, n);
      }
    }
    function Cl(t, e) {
      try {
        var a = t.ref;
        if (a !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var n = t.stateNode;
              break;
            case 30:
              n = t.stateNode;
              break;
            default:
              n = t.stateNode;
          }
          typeof a === "function" ? (t.refCleanup = a(n)) : (a.current = n);
        }
      } catch (i) {
        lt(t, e, i);
      }
    }
    function Ie(t, e) {
      var a = t.ref,
        n = t.refCleanup;
      if (a !== null)
        if (typeof n === "function")
          try {
            n();
          } catch (i) {
            lt(t, e, i);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof a === "function")
          try {
            a(null);
          } catch (i) {
            lt(t, e, i);
          }
        else a.current = null;
    }
    function o1(t) {
      var { type: e, memoizedProps: a, stateNode: n } = t;
      try {
        t: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && n.focus();
            break t;
          case "img":
            a.src ? (n.src = a.src) : a.srcSet && (n.srcset = a.srcSet);
        }
      } catch (i) {
        lt(t, t.return, i);
      }
    }
    function Bc(t, e, a) {
      try {
        var n = t.stateNode;
        (cv(n, t.type, a, e), (n[oe] = e));
      } catch (i) {
        lt(t, t.return, i);
      }
    }
    function r1(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && nn(t.type)) ||
        t.tag === 4
      );
    }
    function Qc(t) {
      t: for (;;) {
        for (; t.sibling === null;) {
          if (t.return === null || r1(t.return)) return null;
          t = t.return;
        }
        t.sibling.return = t.return;
        for (t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
          if (t.tag === 27 && nn(t.type)) continue t;
          if (t.flags & 2) continue t;
          if (t.child === null || t.tag === 4) continue t;
          else ((t.child.return = t), (t = t.child));
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function Cu(t, e, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((t = t.stateNode),
          e
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a
              ).insertBefore(t, e)
            : ((e =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                    ? a.ownerDocument.body
                    : a),
              e.appendChild(t),
              (a = a._reactRootContainer),
              (a !== null && a !== void 0) ||
                e.onclick !== null ||
                (e.onclick = ga)));
      else if (
        n !== 4 &&
        (n === 27 && nn(t.type) && ((a = t.stateNode), (e = null)),
        (t = t.child),
        t !== null)
      )
        for (Cu(t, e, a), t = t.sibling; t !== null;)
          (Cu(t, e, a), (t = t.sibling));
    }
    function Yo(t, e, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((t = t.stateNode), e ? a.insertBefore(t, e) : a.appendChild(t));
      else if (
        n !== 4 &&
        (n === 27 && nn(t.type) && (a = t.stateNode), (t = t.child), t !== null)
      )
        for (Yo(t, e, a), t = t.sibling; t !== null;)
          (Yo(t, e, a), (t = t.sibling));
    }
    function c1(t) {
      var { stateNode: e, memoizedProps: a } = t;
      try {
        for (var n = t.type, i = e.attributes; i.length;)
          e.removeAttributeNode(i[0]);
        (Vt(e, n, a), (e[Xt] = t), (e[oe] = a));
      } catch (l) {
        lt(t, t.return, l);
      }
    }
    var pa = !1,
      Et = !1,
      Lc = !1,
      X0 = typeof WeakSet === "function" ? WeakSet : Set,
      Yt = null;
    function X2(t, e) {
      if (((t = t.containerInfo), (Yu = Jo), (t = Wp(t)), lf(t))) {
        if ("selectionStart" in t)
          var a = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            a = ((a = t.ownerDocument) && a.defaultView) || window;
            var n = a.getSelection && a.getSelection();
            if (n && n.rangeCount !== 0) {
              a = n.anchorNode;
              var i = n.anchorOffset,
                l = n.focusNode;
              n = n.focusOffset;
              try {
                (a.nodeType, l.nodeType);
              } catch (k) {
                a = null;
                break t;
              }
              var s = 0,
                o = -1,
                c = -1,
                u = 0,
                d = 0,
                b = t,
                p = null;
              e: for (;;) {
                for (var g; ;) {
                  if (
                    (b !== a || (i !== 0 && b.nodeType !== 3) || (o = s + i),
                    b !== l || (n !== 0 && b.nodeType !== 3) || (c = s + n),
                    b.nodeType === 3 && (s += b.nodeValue.length),
                    (g = b.firstChild) === null)
                  )
                    break;
                  ((p = b), (b = g));
                }
                for (;;) {
                  if (b === t) break e;
                  if (
                    (p === a && ++u === i && (o = s),
                    p === l && ++d === n && (c = s),
                    (g = b.nextSibling) !== null)
                  )
                    break;
                  ((b = p), (p = b.parentNode));
                }
                b = g;
              }
              a = o === -1 || c === -1 ? null : { start: o, end: c };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      ((Uu = { focusedElem: t, selectionRange: a }), (Jo = !1));
      for (Yt = e; Yt !== null;)
        if (
          ((e = Yt), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
        )
          ((t.return = e), (Yt = t));
        else
          for (; Yt !== null;) {
            switch (((e = Yt), (l = e.alternate), (t = e.flags), e.tag)) {
              case 0:
                if (
                  (t & 4) !== 0 &&
                  ((t = e.updateQueue),
                  (t = t !== null ? t.events : null),
                  t !== null)
                )
                  for (a = 0; a < t.length; a++)
                    ((i = t[a]), (i.ref.impl = i.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((t & 1024) !== 0 && l !== null) {
                  ((t = void 0),
                    (a = e),
                    (i = l.memoizedProps),
                    (l = l.memoizedState),
                    (n = a.stateNode));
                  try {
                    var S = zn(a.type, i);
                    ((t = n.getSnapshotBeforeUpdate(S, l)),
                      (n.__reactInternalSnapshotBeforeUpdate = t));
                  } catch (k) {
                    lt(a, a.return, k);
                  }
                }
                break;
              case 3:
                if ((t & 1024) !== 0) {
                  if (
                    ((t = e.stateNode.containerInfo), (a = t.nodeType), a === 9)
                  )
                    Qu(t);
                  else if (a === 1)
                    switch (t.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Qu(t);
                        break;
                      default:
                        t.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((t & 1024) !== 0) throw Error(_(163));
            }
            if (((t = e.sibling), t !== null)) {
              ((t.return = e.return), (Yt = t));
              break;
            }
            Yt = e.return;
          }
    }
    function u1(t, e, a) {
      var n = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (fa(t, a), n & 4 && as(5, a));
          break;
        case 1:
          if ((fa(t, a), n & 4))
            if (((t = a.stateNode), e === null))
              try {
                t.componentDidMount();
              } catch (s) {
                lt(a, a.return, s);
              }
            else {
              var i = zn(a.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                t.componentDidUpdate(
                  i,
                  e,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (s) {
                lt(a, a.return, s);
              }
            }
          (n & 64 && l1(a), n & 512 && Cl(a, a.return));
          break;
        case 3:
          if ((fa(t, a), n & 64 && ((t = a.updateQueue), t !== null))) {
            if (((e = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  e = a.child.stateNode;
                  break;
                case 1:
                  e = a.child.stateNode;
              }
            try {
              pm(t, e);
            } catch (s) {
              lt(a, a.return, s);
            }
          }
          break;
        case 27:
          e === null && n & 4 && c1(a);
        case 26:
        case 5:
          (fa(t, a), e === null && n & 4 && o1(a), n & 512 && Cl(a, a.return));
          break;
        case 12:
          fa(t, a);
          break;
        case 31:
          (fa(t, a), n & 4 && h1(t, a));
          break;
        case 13:
          (fa(t, a),
            n & 4 && p1(t, a),
            n & 64 &&
              ((t = a.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((a = P2.bind(null, a)), bv(t, a)))));
          break;
        case 22:
          if (((n = a.memoizedState !== null || pa), !n)) {
            ((e = (e !== null && e.memoizedState !== null) || Et), (i = pa));
            var l = Et;
            ((pa = n),
              (Et = e) && !l
                ? da(t, a, (a.subtreeFlags & 8772) !== 0)
                : fa(t, a),
              (pa = i),
              (Et = l));
          }
          break;
        case 30:
          break;
        default:
          fa(t, a);
      }
    }
    function f1(t) {
      var e = t.alternate;
      (e !== null && ((t.alternate = null), f1(e)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((e = t.stateNode), e !== null && Iu(e)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var bt = null,
      ie = !1;
    function ua(t, e, a) {
      for (a = a.child; a !== null;) (d1(t, e, a), (a = a.sibling));
    }
    function d1(t, e, a) {
      if (ge && typeof ge.onCommitFiberUnmount === "function")
        try {
          ge.onCommitFiberUnmount(Jl, a);
        } catch (l) {}
      switch (a.tag) {
        case 26:
          (Et || Ie(a, e),
            ua(t, e, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode &&
                ((a = a.stateNode), a.parentNode.removeChild(a)));
          break;
        case 27:
          Et || Ie(a, e);
          var n = bt,
            i = ie;
          (nn(a.type) && ((bt = a.stateNode), (ie = !1)),
            ua(t, e, a),
            ql(a.stateNode),
            (bt = n),
            (ie = i));
          break;
        case 5:
          Et || Ie(a, e);
        case 6:
          if (
            ((n = bt),
            (i = ie),
            (bt = null),
            ua(t, e, a),
            (bt = n),
            (ie = i),
            bt !== null)
          )
            if (ie)
              try {
                (bt.nodeType === 9
                  ? bt.body
                  : bt.nodeName === "HTML"
                    ? bt.ownerDocument.body
                    : bt
                ).removeChild(a.stateNode);
              } catch (l) {
                lt(a, e, l);
              }
            else
              try {
                bt.removeChild(a.stateNode);
              } catch (l) {
                lt(a, e, l);
              }
          break;
        case 18:
          bt !== null &&
            (ie
              ? ((t = bt),
                np(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  a.stateNode,
                ),
                Ai(t))
              : np(bt, a.stateNode));
          break;
        case 4:
          ((n = bt),
            (i = ie),
            (bt = a.stateNode.containerInfo),
            (ie = !0),
            ua(t, e, a),
            (bt = n),
            (ie = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (tn(2, a, e), Et || tn(4, a, e), ua(t, e, a));
          break;
        case 1:
          (Et ||
            (Ie(a, e),
            (n = a.stateNode),
            typeof n.componentWillUnmount === "function" && s1(a, e, n)),
            ua(t, e, a));
          break;
        case 21:
          ua(t, e, a);
          break;
        case 22:
          ((Et = (n = Et) || a.memoizedState !== null), ua(t, e, a), (Et = n));
          break;
        default:
          ua(t, e, a);
      }
    }
    function h1(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          Ai(t);
        } catch (a) {
          lt(e, e.return, a);
        }
      }
    }
    function p1(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          Ai(t);
        } catch (a) {
          lt(e, e.return, a);
        }
    }
    function Z2(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return (e === null && (e = t.stateNode = new X0()), e);
        case 22:
          return (
            (t = t.stateNode),
            (e = t._retryCache),
            e === null && (e = t._retryCache = new X0()),
            e
          );
        default:
          throw Error(_(435, t.tag));
      }
    }
    function eo(t, e) {
      var a = Z2(t);
      e.forEach(function (n) {
        if (!a.has(n)) {
          a.add(n);
          var i = tv.bind(null, t, n);
          n.then(i, i);
        }
      });
    }
    function ae(t, e) {
      var a = e.deletions;
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var i = a[n],
            l = t,
            s = e,
            o = s;
          t: for (; o !== null;) {
            switch (o.tag) {
              case 27:
                if (nn(o.type)) {
                  ((bt = o.stateNode), (ie = !1));
                  break t;
                }
                break;
              case 5:
                ((bt = o.stateNode), (ie = !1));
                break t;
              case 3:
              case 4:
                ((bt = o.stateNode.containerInfo), (ie = !0));
                break t;
            }
            o = o.return;
          }
          if (bt === null) throw Error(_(160));
          (d1(l, s, i),
            (bt = null),
            (ie = !1),
            (l = i.alternate),
            l !== null && (l.return = null),
            (i.return = null));
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null;) (m1(e, t), (e = e.sibling));
    }
    var Be = null;
    function m1(t, e) {
      var a = t.alternate,
        n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (ae(e, t),
            ne(t),
            n & 4 && (tn(3, t, t.return), as(3, t), tn(5, t, t.return)));
          break;
        case 1:
          (ae(e, t),
            ne(t),
            n & 512 && (Et || a === null || Ie(a, a.return)),
            n & 64 &&
              pa &&
              ((t = t.updateQueue),
              t !== null &&
                ((n = t.callbacks),
                n !== null &&
                  ((a = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = a === null ? n : a.concat(n))))));
          break;
        case 26:
          var i = Be;
          if (
            (ae(e, t),
            ne(t),
            n & 512 && (Et || a === null || Ie(a, a.return)),
            n & 4)
          ) {
            var l = a !== null ? a.memoizedState : null;
            if (((n = t.memoizedState), a === null))
              if (n === null)
                if (t.stateNode === null) {
                  t: {
                    ((n = t.type),
                      (a = t.memoizedProps),
                      (i = i.ownerDocument || i));
                    e: switch (n) {
                      case "title":
                        if (
                          ((l = i.getElementsByTagName("title")[0]),
                          !l ||
                            l[Il] ||
                            l[Xt] ||
                            l.namespaceURI === "http://www.w3.org/2000/svg" ||
                            l.hasAttribute("itemprop"))
                        )
                          ((l = i.createElement(n)),
                            i.head.insertBefore(
                              l,
                              i.querySelector("head > title"),
                            ));
                        (Vt(l, n, a), (l[Xt] = t), Ut(l), (n = l));
                        break t;
                      case "link":
                        var s = up("link", "href", i).get(n + (a.href || ""));
                        if (s) {
                          for (var o = 0; o < s.length; o++)
                            if (
                              ((l = s[o]),
                              l.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                l.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                l.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                l.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              s.splice(o, 1);
                              break e;
                            }
                        }
                        ((l = i.createElement(n)),
                          Vt(l, n, a),
                          i.head.appendChild(l));
                        break;
                      case "meta":
                        if (
                          (s = up("meta", "content", i).get(
                            n + (a.content || ""),
                          ))
                        ) {
                          for (o = 0; o < s.length; o++)
                            if (
                              ((l = s[o]),
                              l.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                l.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                l.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                l.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                l.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              s.splice(o, 1);
                              break e;
                            }
                        }
                        ((l = i.createElement(n)),
                          Vt(l, n, a),
                          i.head.appendChild(l));
                        break;
                      default:
                        throw Error(_(468, n));
                    }
                    ((l[Xt] = t), Ut(l), (n = l));
                  }
                  t.stateNode = n;
                } else fp(i, t.type, t.stateNode);
              else t.stateNode = cp(i, n, t.memoizedProps);
            else
              l !== n
                ? (l === null
                    ? a.stateNode !== null &&
                      ((a = a.stateNode), a.parentNode.removeChild(a))
                    : l.count--,
                  n === null
                    ? fp(i, t.type, t.stateNode)
                    : cp(i, n, t.memoizedProps))
                : n === null &&
                  t.stateNode !== null &&
                  Bc(t, t.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          (ae(e, t),
            ne(t),
            n & 512 && (Et || a === null || Ie(a, a.return)),
            a !== null && n & 4 && Bc(t, t.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            (ae(e, t),
            ne(t),
            n & 512 && (Et || a === null || Ie(a, a.return)),
            t.flags & 32)
          ) {
            i = t.stateNode;
            try {
              Mi(i, "");
            } catch (S) {
              lt(t, t.return, S);
            }
          }
          (n & 4 &&
            t.stateNode != null &&
            ((i = t.memoizedProps), Bc(t, i, a !== null ? a.memoizedProps : i)),
            n & 1024 && (Lc = !0));
          break;
        case 6:
          if ((ae(e, t), ne(t), n & 4)) {
            if (t.stateNode === null) throw Error(_(162));
            ((n = t.memoizedProps), (a = t.stateNode));
            try {
              a.nodeValue = n;
            } catch (S) {
              lt(t, t.return, S);
            }
          }
          break;
        case 3:
          if (
            ((vo = null),
            (i = Be),
            (Be = Ko(e.containerInfo)),
            ae(e, t),
            (Be = i),
            ne(t),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              Ai(e.containerInfo);
            } catch (S) {
              lt(t, t.return, S);
            }
          Lc && ((Lc = !1), g1(t));
          break;
        case 4:
          ((n = Be),
            (Be = Ko(t.stateNode.containerInfo)),
            ae(e, t),
            ne(t),
            (Be = n));
          break;
        case 12:
          (ae(e, t), ne(t));
          break;
        case 31:
          (ae(e, t),
            ne(t),
            n & 4 &&
              ((n = t.updateQueue),
              n !== null && ((t.updateQueue = null), eo(t, n))));
          break;
        case 13:
          (ae(e, t),
            ne(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !==
                (a !== null && a.memoizedState !== null) &&
              (rr = me()),
            n & 4 &&
              ((n = t.updateQueue),
              n !== null && ((t.updateQueue = null), eo(t, n))));
          break;
        case 22:
          i = t.memoizedState !== null;
          var c = a !== null && a.memoizedState !== null,
            u = pa,
            d = Et;
          if (
            ((pa = u || i),
            (Et = d || c),
            ae(e, t),
            (Et = d),
            (pa = u),
            ne(t),
            n & 8192)
          )
            t: for (
              e = t.stateNode,
                e._visibility = i ? e._visibility & -2 : e._visibility | 1,
                i && (a === null || c || pa || Et || xn(t)),
                a = null,
                e = t;
              ;
            ) {
              if (e.tag === 5 || e.tag === 26) {
                if (a === null) {
                  c = a = e;
                  try {
                    if (((l = c.stateNode), i))
                      ((s = l.style),
                        typeof s.setProperty === "function"
                          ? s.setProperty("display", "none", "important")
                          : (s.display = "none"));
                    else {
                      o = c.stateNode;
                      var b = c.memoizedProps.style,
                        p =
                          b !== void 0 &&
                          b !== null &&
                          b.hasOwnProperty("display")
                            ? b.display
                            : null;
                      o.style.display =
                        p == null || typeof p === "boolean"
                          ? ""
                          : ("" + p).trim();
                    }
                  } catch (S) {
                    lt(c, c.return, S);
                  }
                }
              } else if (e.tag === 6) {
                if (a === null) {
                  c = e;
                  try {
                    c.stateNode.nodeValue = i ? "" : c.memoizedProps;
                  } catch (S) {
                    lt(c, c.return, S);
                  }
                }
              } else if (e.tag === 18) {
                if (a === null) {
                  c = e;
                  try {
                    var g = c.stateNode;
                    i ? ip(g, !0) : ip(c.stateNode, !1);
                  } catch (S) {
                    lt(c, c.return, S);
                  }
                }
              } else if (
                ((e.tag !== 22 && e.tag !== 23) ||
                  e.memoizedState === null ||
                  e === t) &&
                e.child !== null
              ) {
                ((e.child.return = e), (e = e.child));
                continue;
              }
              if (e === t) break t;
              for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break t;
                (a === e && (a = null), (e = e.return));
              }
              (a === e && (a = null),
                (e.sibling.return = e.return),
                (e = e.sibling));
            }
          n & 4 &&
            ((n = t.updateQueue),
            n !== null &&
              ((a = n.retryQueue),
              a !== null && ((n.retryQueue = null), eo(t, a))));
          break;
        case 19:
          (ae(e, t),
            ne(t),
            n & 4 &&
              ((n = t.updateQueue),
              n !== null && ((t.updateQueue = null), eo(t, n))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (ae(e, t), ne(t));
      }
    }
    function ne(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var a, n = t.return; n !== null;) {
            if (r1(n)) {
              a = n;
              break;
            }
            n = n.return;
          }
          if (a == null) throw Error(_(160));
          switch (a.tag) {
            case 27:
              var i = a.stateNode,
                l = Qc(t);
              Yo(t, l, i);
              break;
            case 5:
              var s = a.stateNode;
              a.flags & 32 && (Mi(s, ""), (a.flags &= -33));
              var o = Qc(t);
              Yo(t, o, s);
              break;
            case 3:
            case 4:
              var c = a.stateNode.containerInfo,
                u = Qc(t);
              Cu(t, u, c);
              break;
            default:
              throw Error(_(161));
          }
        } catch (d) {
          lt(t, t.return, d);
        }
        t.flags &= -3;
      }
      e & 4096 && (t.flags &= -4097);
    }
    function g1(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null;) {
          var e = t;
          (g1(e),
            e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
            (t = t.sibling));
        }
    }
    function fa(t, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null;) (u1(t, e.alternate, e), (e = e.sibling));
    }
    function xn(t) {
      for (t = t.child; t !== null;) {
        var e = t;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (tn(4, e, e.return), xn(e));
            break;
          case 1:
            Ie(e, e.return);
            var a = e.stateNode;
            (typeof a.componentWillUnmount === "function" && s1(e, e.return, a),
              xn(e));
            break;
          case 27:
            ql(e.stateNode);
          case 26:
          case 5:
            (Ie(e, e.return), xn(e));
            break;
          case 22:
            e.memoizedState === null && xn(e);
            break;
          case 30:
            xn(e);
            break;
          default:
            xn(e);
        }
        t = t.sibling;
      }
    }
    function da(t, e, a) {
      a = a && (e.subtreeFlags & 8772) !== 0;
      for (e = e.child; e !== null;) {
        var n = e.alternate,
          i = t,
          l = e,
          s = l.flags;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            (da(i, l, a), as(4, l));
            break;
          case 1:
            if (
              (da(i, l, a),
              (n = l),
              (i = n.stateNode),
              typeof i.componentDidMount === "function")
            )
              try {
                i.componentDidMount();
              } catch (u) {
                lt(n, n.return, u);
              }
            if (((n = l), (i = n.updateQueue), i !== null)) {
              var o = n.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < c.length;
                    i++
                  )
                    hm(c[i], o);
              } catch (u) {
                lt(n, n.return, u);
              }
            }
            (a && s & 64 && l1(l), Cl(l, l.return));
            break;
          case 27:
            c1(l);
          case 26:
          case 5:
            (da(i, l, a), a && n === null && s & 4 && o1(l), Cl(l, l.return));
            break;
          case 12:
            da(i, l, a);
            break;
          case 31:
            (da(i, l, a), a && s & 4 && h1(i, l));
            break;
          case 13:
            (da(i, l, a), a && s & 4 && p1(i, l));
            break;
          case 22:
            (l.memoizedState === null && da(i, l, a), Cl(l, l.return));
            break;
          case 30:
            break;
          default:
            da(i, l, a);
        }
        e = e.sibling;
      }
    }
    function Of(t, e) {
      var a = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (a = t.memoizedState.cachePool.pool),
        (t = null),
        e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (t = e.memoizedState.cachePool.pool),
        t !== a && (t != null && t.refCount++, a != null && ts(a)));
    }
    function jf(t, e) {
      ((t = null),
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        (e = e.memoizedState.cache),
        e !== t && (e.refCount++, t != null && ts(t)));
    }
    function Ue(t, e, a, n) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) (b1(t, e, a, n), (e = e.sibling));
    }
    function b1(t, e, a, n) {
      var i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Ue(t, e, a, n), i & 2048 && as(9, e));
          break;
        case 1:
          Ue(t, e, a, n);
          break;
        case 3:
          (Ue(t, e, a, n),
            i & 2048 &&
              ((t = null),
              e.alternate !== null && (t = e.alternate.memoizedState.cache),
              (e = e.memoizedState.cache),
              e !== t && (e.refCount++, t != null && ts(t))));
          break;
        case 12:
          if (i & 2048) {
            (Ue(t, e, a, n), (t = e.stateNode));
            try {
              var l = e.memoizedProps,
                s = l.id,
                o = l.onPostCommit;
              typeof o === "function" &&
                o(
                  s,
                  e.alternate === null ? "mount" : "update",
                  t.passiveEffectDuration,
                  -0,
                );
            } catch (c) {
              lt(e, e.return, c);
            }
          } else Ue(t, e, a, n);
          break;
        case 31:
          Ue(t, e, a, n);
          break;
        case 13:
          Ue(t, e, a, n);
          break;
        case 23:
          break;
        case 22:
          ((l = e.stateNode),
            (s = e.alternate),
            e.memoizedState !== null
              ? l._visibility & 2
                ? Ue(t, e, a, n)
                : zl(t, e)
              : l._visibility & 2
                ? Ue(t, e, a, n)
                : ((l._visibility |= 2),
                  ai(t, e, a, n, (e.subtreeFlags & 10256) !== 0 || !1)),
            i & 2048 && Of(s, e));
          break;
        case 24:
          (Ue(t, e, a, n), i & 2048 && jf(e.alternate, e));
          break;
        default:
          Ue(t, e, a, n);
      }
    }
    function ai(t, e, a, n, i) {
      i = i && ((e.subtreeFlags & 10256) !== 0 || !1);
      for (e = e.child; e !== null;) {
        var l = t,
          s = e,
          o = a,
          c = n,
          u = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            (ai(l, s, o, c, i), as(8, s));
            break;
          case 23:
            break;
          case 22:
            var d = s.stateNode;
            (s.memoizedState !== null
              ? d._visibility & 2
                ? ai(l, s, o, c, i)
                : zl(l, s)
              : ((d._visibility |= 2), ai(l, s, o, c, i)),
              i && u & 2048 && Of(s.alternate, s));
            break;
          case 24:
            (ai(l, s, o, c, i), i && u & 2048 && jf(s.alternate, s));
            break;
          default:
            ai(l, s, o, c, i);
        }
        e = e.sibling;
      }
    }
    function zl(t, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) {
          var a = t,
            n = e,
            i = n.flags;
          switch (n.tag) {
            case 22:
              (zl(a, n), i & 2048 && Of(n.alternate, n));
              break;
            case 24:
              (zl(a, n), i & 2048 && jf(n.alternate, n));
              break;
            default:
              zl(a, n);
          }
          e = e.sibling;
        }
    }
    var yl = 8192;
    function ei(t, e, a) {
      if (t.subtreeFlags & yl)
        for (t = t.child; t !== null;) (y1(t, e, a), (t = t.sibling));
    }
    function y1(t, e, a) {
      switch (t.tag) {
        case 26:
          (ei(t, e, a),
            t.flags & yl &&
              t.memoizedState !== null &&
              Cv(a, Be, t.memoizedState, t.memoizedProps));
          break;
        case 5:
          ei(t, e, a);
          break;
        case 3:
        case 4:
          var n = Be;
          ((Be = Ko(t.stateNode.containerInfo)), ei(t, e, a), (Be = n));
          break;
        case 22:
          t.memoizedState === null &&
            ((n = t.alternate),
            n !== null && n.memoizedState !== null
              ? ((n = yl), (yl = 16777216), ei(t, e, a), (yl = n))
              : ei(t, e, a));
          break;
        default:
          ei(t, e, a);
      }
    }
    function v1(t) {
      var e = t.alternate;
      if (e !== null && ((t = e.child), t !== null)) {
        e.child = null;
        do ((e = t.sibling), (t.sibling = null), (t = e));
        while (t !== null);
      }
    }
    function ul(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var a = 0; a < e.length; a++) {
            var n = e[a];
            ((Yt = n), w1(n, t));
          }
        v1(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (x1(t), (t = t.sibling));
    }
    function x1(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (ul(t), t.flags & 2048 && tn(9, t, t.return));
          break;
        case 3:
          ul(t);
          break;
        case 12:
          ul(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null &&
          e._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((e._visibility &= -3), bo(t))
            : ul(t);
          break;
        default:
          ul(t);
      }
    }
    function bo(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var a = 0; a < e.length; a++) {
            var n = e[a];
            ((Yt = n), w1(n, t));
          }
        v1(t);
      }
      for (t = t.child; t !== null;) {
        switch (((e = t), e.tag)) {
          case 0:
          case 11:
          case 15:
            (tn(8, e, e.return), bo(e));
            break;
          case 22:
            ((a = e.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), bo(e)));
            break;
          default:
            bo(e);
        }
        t = t.sibling;
      }
    }
    function w1(t, e) {
      for (; Yt !== null;) {
        var a = Yt;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            tn(8, a, e);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var n = a.memoizedState.cachePool.pool;
              n != null && n.refCount++;
            }
            break;
          case 24:
            ts(a.memoizedState.cache);
        }
        if (((n = a.child), n !== null)) ((n.return = a), (Yt = n));
        else
          t: for (a = t; Yt !== null;) {
            n = Yt;
            var i = n.sibling,
              l = n.return;
            if ((f1(n), n === a)) {
              Yt = null;
              break t;
            }
            if (i !== null) {
              ((i.return = l), (Yt = i));
              break t;
            }
            Yt = l;
          }
      }
    }
    var K2 = {
        getCacheForType: function (t) {
          var e = Kt(Tt),
            a = e.data.get(t);
          return (a === void 0 && ((a = t()), e.data.set(t, a)), a);
        },
        cacheSignal: function () {
          return Kt(Tt).controller.signal;
        },
      },
      V2 = typeof WeakMap === "function" ? WeakMap : Map,
      tt = 0,
      rt = null,
      J = null,
      W = 0,
      it = 0,
      fe = null,
      Ba = !1,
      Ui = !1,
      qf = !1,
      ka = 0,
      wt = 0,
      en = 0,
      kn = 0,
      Af = 0,
      pe = 0,
      zi = 0,
      Ol = null,
      le = null,
      zu = !1,
      rr = 0,
      _1 = 0,
      Uo = 1 / 0,
      Bo = null,
      Va = null,
      qt = 0,
      $a = null,
      Oi = null,
      xa = 0,
      Ou = 0,
      ju = null,
      S1 = null,
      jl = 0,
      qu = null;
    function ye() {
      return (tt & 2) !== 0 && W !== 0 ? W & -W : U.T !== null ? Df() : jp();
    }
    function N1() {
      if (pe === 0)
        if ((W & 536870912) === 0 || I) {
          var t = Vs;
          ((Vs <<= 1), (Vs & 3932160) === 0 && (Vs = 262144), (pe = t));
        } else pe = 536870912;
      return ((t = xe.current), t !== null && (t.flags |= 32), pe);
    }
    function se(t, e, a) {
      if (
        (t === rt && (it === 2 || it === 9)) ||
        t.cancelPendingCommit !== null
      )
        (ji(t, 0), Qa(t, W, pe, !1));
      if ((Fl(t, a), (tt & 2) === 0 || t !== rt))
        (t === rt &&
          ((tt & 2) === 0 && (kn |= a), wt === 4 && Qa(t, W, pe, !1)),
          ea(t));
    }
    function k1(t, e, a) {
      if ((tt & 6) !== 0) throw Error(_(327));
      var n = (!a && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Wl(t, e),
        i = n ? W2(t, e) : Gc(t, e, !0),
        l = n;
      do {
        if (i === 0) {
          Ui && !n && Qa(t, e, 0, !1);
          break;
        } else {
          if (((a = t.current.alternate), l && !$2(a))) {
            ((i = Gc(t, e, !1)), (l = !1));
            continue;
          }
          if (i === 2) {
            if (((l = e), t.errorRecoveryDisabledLanes & l)) var s = 0;
            else
              ((s = t.pendingLanes & -536870913),
                (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
            if (s !== 0) {
              e = s;
              t: {
                var o = t;
                i = Ol;
                var c = o.current.memoizedState.isDehydrated;
                if (
                  (c && (ji(o, s).flags |= 256), (s = Gc(o, s, !1)), s !== 2)
                ) {
                  if (qf && !c) {
                    ((o.errorRecoveryDisabledLanes |= l), (kn |= l), (i = 4));
                    break t;
                  }
                  ((l = le),
                    (le = i),
                    l !== null &&
                      (le === null ? (le = l) : le.push.apply(le, l)));
                }
                i = s;
              }
              if (((l = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            (ji(t, 0), Qa(t, e, 0, !0));
            break;
          }
          t: {
            switch (((n = t), (l = i), l)) {
              case 0:
              case 1:
                throw Error(_(345));
              case 4:
                if ((e & 4194048) !== e) break;
              case 6:
                Qa(n, e, pe, !Ba);
                break t;
              case 2:
                le = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(_(329));
            }
            if ((e & 62914560) === e && ((i = rr + 300 - me()), 10 < i)) {
              if ((Qa(n, e, pe, !Ba), Fo(n, 0, !0) !== 0)) break t;
              ((xa = e),
                (n.timeoutHandle = Z1(
                  Z0.bind(
                    null,
                    n,
                    a,
                    le,
                    Bo,
                    zu,
                    e,
                    pe,
                    kn,
                    zi,
                    Ba,
                    l,
                    "Throttled",
                    -0,
                    0,
                  ),
                  i,
                )));
              break t;
            }
            Z0(n, a, le, Bo, zu, e, pe, kn, zi, Ba, l, null, -0, 0);
          }
        }
        break;
      } while (1);
      ea(t);
    }
    function Z0(t, e, a, n, i, l, s, o, c, u, d, b, p, g) {
      if (
        ((t.timeoutHandle = -1),
        (b = e.subtreeFlags),
        b & 8192 || (b & 16785408) === 16785408)
      ) {
        ((b = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: ga,
        }),
          y1(e, l, b));
        var S =
          (l & 62914560) === l
            ? rr - me()
            : (l & 4194048) === l
              ? _1 - me()
              : 0;
        if (((S = zv(b, S)), S !== null)) {
          ((xa = l),
            (t.cancelPendingCommit = S(
              V0.bind(null, t, e, l, a, n, i, s, o, c, d, b, null, p, g),
            )),
            Qa(t, l, s, !u));
          return;
        }
      }
      V0(t, e, l, a, n, i, s, o, c);
    }
    function $2(t) {
      for (var e = t; ;) {
        var a = e.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          e.flags & 16384 &&
          ((a = e.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var n = 0; n < a.length; n++) {
            var i = a[n],
              l = i.getSnapshot;
            i = i.value;
            try {
              if (!ve(l(), i)) return !1;
            } catch (s) {
              return !1;
            }
          }
        if (((a = e.child), e.subtreeFlags & 16384 && a !== null))
          ((a.return = e), (e = a));
        else {
          if (e === t) break;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) return !0;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      }
      return !0;
    }
    function Qa(t, e, a, n) {
      ((e &= ~Af),
        (e &= ~kn),
        (t.suspendedLanes |= e),
        (t.pingedLanes &= ~e),
        n && (t.warmLanes |= e),
        (n = t.expirationTimes));
      for (var i = e; 0 < i;) {
        var l = 31 - be(i),
          s = 1 << l;
        ((n[l] = -1), (i &= ~s));
      }
      a !== 0 && Cp(t, a, e);
    }
    function cr() {
      return (tt & 6) === 0 ? (ns(0, !1), !1) : !0;
    }
    function Rf() {
      if (J !== null) {
        if (it === 0) var t = J.return;
        else ((t = J), (ba = Rn = null), xf(t), (wi = null), (Bl = 0), (t = J));
        for (; t !== null;) (i1(t.alternate, t), (t = t.return));
        J = null;
      }
    }
    function ji(t, e) {
      var a = t.timeoutHandle;
      (a !== -1 && ((t.timeoutHandle = -1), dv(a)),
        (a = t.cancelPendingCommit),
        a !== null && ((t.cancelPendingCommit = null), a()),
        (xa = 0),
        Rf(),
        (rt = t),
        (J = a = ya(t.current, null)),
        (W = e),
        (it = 0),
        (fe = null),
        (Ba = !1),
        (Ui = Wl(t, e)),
        (qf = !1),
        (zi = pe = Af = kn = en = wt = 0),
        (le = Ol = null),
        (zu = !1),
        (e & 8) !== 0 && (e |= e & 32));
      var n = t.entangledLanes;
      if (n !== 0)
        for (t = t.entanglements, n &= e; 0 < n;) {
          var i = 31 - be(n),
            l = 1 << i;
          ((e |= t[i]), (n &= ~l));
        }
      return ((ka = e), er(), a);
    }
    function M1(t, e) {
      ((L = null),
        (U.H = Ll),
        e === Yi || e === nr
          ? ((e = S0()), (it = 3))
          : e === hf
            ? ((e = S0()), (it = 4))
            : (it =
                e === Cf
                  ? 8
                  : e !== null &&
                      typeof e === "object" &&
                      typeof e.then === "function"
                    ? 6
                    : 1),
        (fe = e),
        J === null && ((wt = 1), Do(t, je(e, t.current))));
    }
    function E1() {
      var t = xe.current;
      return t === null
        ? !0
        : (W & 4194048) === W
          ? Ae === null
            ? !0
            : !1
          : (W & 62914560) === W || (W & 536870912) !== 0
            ? t === Ae
            : !1;
    }
    function T1() {
      var t = U.H;
      return ((U.H = Ll), t === null ? Ll : t);
    }
    function C1() {
      var t = U.A;
      return ((U.A = K2), t);
    }
    function Qo() {
      ((wt = 4),
        Ba || ((W & 4194048) !== W && xe.current !== null) || (Ui = !0),
        ((en & 134217727) === 0 && (kn & 134217727) === 0) ||
          rt === null ||
          Qa(rt, W, pe, !1));
    }
    function Gc(t, e, a) {
      var n = tt;
      tt |= 2;
      var i = T1(),
        l = C1();
      if (rt !== t || W !== e) ((Bo = null), ji(t, e));
      e = !1;
      var s = wt;
      t: do
        try {
          if (it !== 0 && J !== null) {
            var o = J,
              c = fe;
            switch (it) {
              case 8:
                (Rf(), (s = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                xe.current === null && (e = !0);
                var u = it;
                if (((it = 0), (fe = null), gi(t, o, c, u), a && Ui)) {
                  s = 0;
                  break t;
                }
                break;
              default:
                ((u = it), (it = 0), (fe = null), gi(t, o, c, u));
            }
          }
          (J2(), (s = wt));
          break;
        } catch (d) {
          M1(t, d);
        }
      while (1);
      return (
        e && t.shellSuspendCounter++,
        (ba = Rn = null),
        (tt = n),
        (U.H = i),
        (U.A = l),
        J === null && ((rt = null), (W = 0), er()),
        s
      );
    }
    function J2() {
      for (; J !== null;) z1(J);
    }
    function W2(t, e) {
      var a = tt;
      tt |= 2;
      var n = T1(),
        i = C1();
      rt !== t || W !== e
        ? ((Bo = null), (Uo = me() + 500), ji(t, e))
        : (Ui = Wl(t, e));
      t: do
        try {
          if (it !== 0 && J !== null) {
            e = J;
            var l = fe;
            e: switch (it) {
              case 1:
                ((it = 0), (fe = null), gi(t, e, l, 1));
                break;
              case 2:
              case 9:
                if (_0(l)) {
                  ((it = 0), (fe = null), K0(e));
                  break;
                }
                ((e = function () {
                  ((it !== 2 && it !== 9) || rt !== t || (it = 7), ea(t));
                }),
                  l.then(e, e));
                break t;
              case 3:
                it = 7;
                break t;
              case 4:
                it = 5;
                break t;
              case 7:
                _0(l)
                  ? ((it = 0), (fe = null), K0(e))
                  : ((it = 0), (fe = null), gi(t, e, l, 7));
                break;
              case 5:
                var s = null;
                switch (J.tag) {
                  case 26:
                    s = J.memoizedState;
                  case 5:
                  case 27:
                    var o = J;
                    if (s ? W1(s) : o.stateNode.complete) {
                      ((it = 0), (fe = null));
                      var c = o.sibling;
                      if (c !== null) J = c;
                      else {
                        var u = o.return;
                        u !== null ? ((J = u), ur(u)) : (J = null);
                      }
                      break e;
                    }
                }
                ((it = 0), (fe = null), gi(t, e, l, 5));
                break;
              case 6:
                ((it = 0), (fe = null), gi(t, e, l, 6));
                break;
              case 8:
                (Rf(), (wt = 6));
                break t;
              default:
                throw Error(_(462));
            }
          }
          F2();
          break;
        } catch (d) {
          M1(t, d);
        }
      while (1);
      if (((ba = Rn = null), (U.H = n), (U.A = i), (tt = a), J !== null))
        return 0;
      return ((rt = null), (W = 0), er(), wt);
    }
    function F2() {
      for (; J !== null && !xy();) z1(J);
    }
    function z1(t) {
      var e = n1(t.alternate, t, ka);
      ((t.memoizedProps = t.pendingProps), e === null ? ur(t) : (J = e));
    }
    function K0(t) {
      var e = t,
        a = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = U0(a, e, e.pendingProps, e.type, void 0, W);
          break;
        case 11:
          e = U0(a, e, e.pendingProps, e.type.render, e.ref, W);
          break;
        case 5:
          xf(e);
        default:
          (i1(a, e), (e = J = im(e, ka)), (e = n1(a, e, ka)));
      }
      ((t.memoizedProps = t.pendingProps), e === null ? ur(t) : (J = e));
    }
    function gi(t, e, a, n) {
      ((ba = Rn = null), xf(e), (wi = null), (Bl = 0));
      var i = e.return;
      try {
        if (U2(t, i, e, a, W)) {
          ((wt = 1), Do(t, je(a, t.current)), (J = null));
          return;
        }
      } catch (l) {
        if (i !== null) throw ((J = i), l);
        ((wt = 1), Do(t, je(a, t.current)), (J = null));
        return;
      }
      if (e.flags & 32768) {
        if (I || n === 1) t = !0;
        else if (Ui || (W & 536870912) !== 0) t = !1;
        else if (((Ba = t = !0), n === 2 || n === 9 || n === 3 || n === 6))
          ((n = xe.current), n !== null && n.tag === 13 && (n.flags |= 16384));
        O1(e, t);
      } else ur(e);
    }
    function ur(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          O1(e, Ba);
          return;
        }
        t = e.return;
        var a = L2(e.alternate, e, ka);
        if (a !== null) {
          J = a;
          return;
        }
        if (((e = e.sibling), e !== null)) {
          J = e;
          return;
        }
        J = e = t;
      } while (e !== null);
      wt === 0 && (wt = 5);
    }
    function O1(t, e) {
      do {
        var a = G2(t.alternate, t);
        if (a !== null) {
          ((a.flags &= 32767), (J = a));
          return;
        }
        if (
          ((a = t.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !e && ((t = t.sibling), t !== null))
        ) {
          J = t;
          return;
        }
        J = t = a;
      } while (t !== null);
      ((wt = 6), (J = null));
    }
    function V0(t, e, a, n, i, l, s, o, c) {
      t.cancelPendingCommit = null;
      do fr();
      while (qt !== 0);
      if ((tt & 6) !== 0) throw Error(_(327));
      if (e !== null) {
        if (e === t.current) throw Error(_(177));
        if (
          ((l = e.lanes | e.childLanes),
          (l |= sf),
          zy(t, a, l, s, o, c),
          t === rt && ((J = rt = null), (W = 0)),
          (Oi = e),
          ($a = t),
          (xa = a),
          (Ou = l),
          (ju = i),
          (S1 = n),
          (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
            ? ((t.callbackNode = null),
              (t.callbackPriority = 0),
              ev(ko, function () {
                return (D1(), null);
              }))
            : ((t.callbackNode = null), (t.callbackPriority = 0)),
          (n = (e.flags & 13878) !== 0),
          (e.subtreeFlags & 13878) !== 0 || n)
        ) {
          ((n = U.T),
            (U.T = null),
            (i = et.p),
            (et.p = 2),
            (s = tt),
            (tt |= 4));
          try {
            X2(t, e, a);
          } finally {
            ((tt = s), (et.p = i), (U.T = n));
          }
        }
        ((qt = 1), j1(), q1(), A1());
      }
    }
    function j1() {
      if (qt === 1) {
        qt = 0;
        var t = $a,
          e = Oi,
          a = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || a) {
          ((a = U.T), (U.T = null));
          var n = et.p;
          et.p = 2;
          var i = tt;
          tt |= 4;
          try {
            m1(e, t);
            var l = Uu,
              s = Wp(t.containerInfo),
              { focusedElem: o, selectionRange: c } = l;
            if (
              s !== o &&
              o &&
              o.ownerDocument &&
              Jp(o.ownerDocument.documentElement, o)
            ) {
              if (c !== null && lf(o)) {
                var { start: u, end: d } = c;
                if ((d === void 0 && (d = u), "selectionStart" in o))
                  ((o.selectionStart = u),
                    (o.selectionEnd = Math.min(d, o.value.length)));
                else {
                  var b = o.ownerDocument || document,
                    p = (b && b.defaultView) || window;
                  if (p.getSelection) {
                    var g = p.getSelection(),
                      S = o.textContent.length,
                      k = Math.min(c.start, S),
                      j = c.end === void 0 ? k : Math.min(c.end, S);
                    !g.extend && k > j && ((s = j), (j = k), (k = s));
                    var h = m0(o, k),
                      f = m0(o, j);
                    if (
                      h &&
                      f &&
                      (g.rangeCount !== 1 ||
                        g.anchorNode !== h.node ||
                        g.anchorOffset !== h.offset ||
                        g.focusNode !== f.node ||
                        g.focusOffset !== f.offset)
                    ) {
                      var m = b.createRange();
                      (m.setStart(h.node, h.offset),
                        g.removeAllRanges(),
                        k > j
                          ? (g.addRange(m), g.extend(f.node, f.offset))
                          : (m.setEnd(f.node, f.offset), g.addRange(m)));
                    }
                  }
                }
              }
              b = [];
              for (g = o; (g = g.parentNode);)
                g.nodeType === 1 &&
                  b.push({ element: g, left: g.scrollLeft, top: g.scrollTop });
              typeof o.focus === "function" && o.focus();
              for (o = 0; o < b.length; o++) {
                var w = b[o];
                ((w.element.scrollLeft = w.left),
                  (w.element.scrollTop = w.top));
              }
            }
            ((Jo = !!Yu), (Uu = Yu = null));
          } finally {
            ((tt = i), (et.p = n), (U.T = a));
          }
        }
        ((t.current = e), (qt = 2));
      }
    }
    function q1() {
      if (qt === 2) {
        qt = 0;
        var t = $a,
          e = Oi,
          a = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || a) {
          ((a = U.T), (U.T = null));
          var n = et.p;
          et.p = 2;
          var i = tt;
          tt |= 4;
          try {
            u1(t, e.alternate, e);
          } finally {
            ((tt = i), (et.p = n), (U.T = a));
          }
        }
        qt = 3;
      }
    }
    function A1() {
      if (qt === 4 || qt === 3) {
        ((qt = 0), wy());
        var t = $a,
          e = Oi,
          a = xa,
          n = S1;
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? (qt = 5)
          : ((qt = 0), (Oi = $a = null), R1(t, t.pendingLanes));
        var i = t.pendingLanes;
        if (
          (i === 0 && (Va = null),
          Fu(a),
          (e = e.stateNode),
          ge && typeof ge.onCommitFiberRoot === "function")
        )
          try {
            ge.onCommitFiberRoot(
              Jl,
              e,
              void 0,
              (e.current.flags & 128) === 128,
            );
          } catch (c) {}
        if (n !== null) {
          ((e = U.T), (i = et.p), (et.p = 2), (U.T = null));
          try {
            for (var l = t.onRecoverableError, s = 0; s < n.length; s++) {
              var o = n[s];
              l(o.value, { componentStack: o.stack });
            }
          } finally {
            ((U.T = e), (et.p = i));
          }
        }
        ((xa & 3) !== 0 && fr(),
          ea(t),
          (i = t.pendingLanes),
          (a & 261930) !== 0 && (i & 42) !== 0
            ? t === qu
              ? jl++
              : ((jl = 0), (qu = t))
            : (jl = 0),
          ns(0, !1));
      }
    }
    function R1(t, e) {
      (t.pooledCacheLanes &= e) === 0 &&
        ((e = t.pooledCache), e != null && ((t.pooledCache = null), ts(e)));
    }
    function fr() {
      return (j1(), q1(), A1(), D1());
    }
    function D1() {
      if (qt !== 5) return !1;
      var t = $a,
        e = Ou;
      Ou = 0;
      var a = Fu(xa),
        n = U.T,
        i = et.p;
      try {
        ((et.p = 32 > a ? 32 : a), (U.T = null), (a = ju), (ju = null));
        var l = $a,
          s = xa;
        if (((qt = 0), (Oi = $a = null), (xa = 0), (tt & 6) !== 0))
          throw Error(_(331));
        var o = tt;
        if (
          ((tt |= 4),
          x1(l.current),
          b1(l, l.current, s, a),
          (tt = o),
          ns(0, !1),
          ge && typeof ge.onPostCommitFiberRoot === "function")
        )
          try {
            ge.onPostCommitFiberRoot(Jl, l);
          } catch (c) {}
        return !0;
      } finally {
        ((et.p = i), (U.T = n), R1(t, e));
      }
    }
    function $0(t, e, a) {
      ((e = je(a, e)),
        (e = Mu(t.stateNode, e, 2)),
        (t = Ka(t, e, 2)),
        t !== null && (Fl(t, 2), ea(t)));
    }
    function lt(t, e, a) {
      if (t.tag === 3) $0(t, t, a);
      else
        for (; e !== null;) {
          if (e.tag === 3) {
            $0(e, t, a);
            break;
          } else if (e.tag === 1) {
            var n = e.stateNode;
            if (
              typeof e.type.getDerivedStateFromError === "function" ||
              (typeof n.componentDidCatch === "function" &&
                (Va === null || !Va.has(n)))
            ) {
              ((t = je(a, t)),
                (a = Fm(2)),
                (n = Ka(e, a, 2)),
                n !== null && (Im(a, n, e, t), Fl(n, 2), ea(n)));
              break;
            }
          }
          e = e.return;
        }
    }
    function Xc(t, e, a) {
      var n = t.pingCache;
      if (n === null) {
        n = t.pingCache = new V2();
        var i = new Set();
        n.set(e, i);
      } else ((i = n.get(e)), i === void 0 && ((i = new Set()), n.set(e, i)));
      i.has(a) ||
        ((qf = !0), i.add(a), (t = I2.bind(null, t, e, a)), e.then(t, t));
    }
    function I2(t, e, a) {
      var n = t.pingCache;
      (n !== null && n.delete(e),
        (t.pingedLanes |= t.suspendedLanes & a),
        (t.warmLanes &= ~a),
        rt === t &&
          (W & a) === a &&
          (wt === 4 || (wt === 3 && (W & 62914560) === W && 300 > me() - rr)
            ? (tt & 2) === 0 && ji(t, 0)
            : (Af |= a),
          zi === W && (zi = 0)),
        ea(t));
    }
    function H1(t, e) {
      (e === 0 && (e = Tp()), (t = An(t, e)), t !== null && (Fl(t, e), ea(t)));
    }
    function P2(t) {
      var e = t.memoizedState,
        a = 0;
      (e !== null && (a = e.retryLane), H1(t, a));
    }
    function tv(t, e) {
      var a = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var { stateNode: n, memoizedState: i } = t;
          i !== null && (a = i.retryLane);
          break;
        case 19:
          n = t.stateNode;
          break;
        case 22:
          n = t.stateNode._retryCache;
          break;
        default:
          throw Error(_(314));
      }
      (n !== null && n.delete(e), H1(t, a));
    }
    function ev(t, e) {
      return Ju(t, e);
    }
    var Lo = null,
      ni = null,
      Au = !1,
      Go = !1,
      Zc = !1,
      La = 0;
    function ea(t) {
      (t !== ni &&
        t.next === null &&
        (ni === null ? (Lo = ni = t) : (ni = ni.next = t)),
        (Go = !0),
        Au || ((Au = !0), nv()));
    }
    function ns(t, e) {
      if (!Zc && Go) {
        Zc = !0;
        do {
          var a = !1;
          for (var n = Lo; n !== null;) {
            if (!e)
              if (t !== 0) {
                var i = n.pendingLanes;
                if (i === 0) var l = 0;
                else {
                  var s = n.suspendedLanes,
                    o = n.pingedLanes;
                  ((l = (1 << (31 - be(42 | t) + 1)) - 1),
                    (l &= i & ~(s & ~o)),
                    (l = l & 201326741 ? (l & 201326741) | 1 : l ? l | 2 : 0));
                }
                l !== 0 && ((a = !0), J0(n, l));
              } else
                ((l = W),
                  (l = Fo(
                    n,
                    n === rt ? l : 0,
                    n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
                  )),
                  (l & 3) === 0 || Wl(n, l) || ((a = !0), J0(n, l)));
            n = n.next;
          }
        } while (a);
        Zc = !1;
      }
    }
    function av() {
      Y1();
    }
    function Y1() {
      Go = Au = !1;
      var t = 0;
      La !== 0 && fv() && (t = La);
      for (var e = me(), a = null, n = Lo; n !== null;) {
        var i = n.next,
          l = U1(n, e);
        if (l === 0)
          ((n.next = null),
            a === null ? (Lo = i) : (a.next = i),
            i === null && (ni = a));
        else if (((a = n), t !== 0 || (l & 3) !== 0)) Go = !0;
        n = i;
      }
      ((qt !== 0 && qt !== 5) || ns(t, !1), La !== 0 && (La = 0));
    }
    function U1(t, e) {
      for (
        var { suspendedLanes: a, pingedLanes: n, expirationTimes: i } = t,
          l = t.pendingLanes & -62914561;
        0 < l;
      ) {
        var s = 31 - be(l),
          o = 1 << s,
          c = i[s];
        if (c === -1) {
          if ((o & a) === 0 || (o & n) !== 0) i[s] = Cy(o, e);
        } else c <= e && (t.expiredLanes |= o);
        l &= ~o;
      }
      if (
        ((e = rt),
        (a = W),
        (a = Fo(
          t,
          t === e ? a : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (n = t.callbackNode),
        a === 0 ||
          (t === e && (it === 2 || it === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          n !== null && n !== null && wc(n),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((a & 3) === 0 || Wl(t, a)) {
        if (((e = a & -a), e === t.callbackPriority)) return e;
        switch ((n !== null && wc(n), Fu(a))) {
          case 2:
          case 8:
            a = Mp;
            break;
          case 32:
            a = ko;
            break;
          case 268435456:
            a = Ep;
            break;
          default:
            a = ko;
        }
        return (
          (n = B1.bind(null, t)),
          (a = Ju(a, n)),
          (t.callbackPriority = e),
          (t.callbackNode = a),
          e
        );
      }
      return (
        n !== null && n !== null && wc(n),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function B1(t, e) {
      if (qt !== 0 && qt !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var a = t.callbackNode;
      if (fr() && t.callbackNode !== a) return null;
      var n = W;
      if (
        ((n = Fo(
          t,
          t === rt ? n : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        n === 0)
      )
        return null;
      return (
        k1(t, n, e),
        U1(t, me()),
        t.callbackNode != null && t.callbackNode === a ? B1.bind(null, t) : null
      );
    }
    function J0(t, e) {
      if (fr()) return null;
      k1(t, e, !0);
    }
    function nv() {
      hv(function () {
        (tt & 6) !== 0 ? Ju(kp, av) : Y1();
      });
    }
    function Df() {
      if (La === 0) {
        var t = Ei;
        (t === 0 && ((t = Ks), (Ks <<= 1), (Ks & 261888) === 0 && (Ks = 256)),
          (La = t));
      }
      return La;
    }
    function W0(t) {
      return t == null || typeof t === "symbol" || typeof t === "boolean"
        ? null
        : typeof t === "function"
          ? t
          : so("" + t);
    }
    function F0(t, e) {
      var a = e.ownerDocument.createElement("input");
      return (
        (a.name = e.name),
        (a.value = e.value),
        t.id && a.setAttribute("form", t.id),
        e.parentNode.insertBefore(a, e),
        (t = new FormData(t)),
        a.parentNode.removeChild(a),
        t
      );
    }
    function iv(t, e, a, n, i) {
      if (e === "submit" && a && a.stateNode === i) {
        var l = W0((i[oe] || null).action),
          s = n.submitter;
        s &&
          ((e = (e = s[oe] || null)
            ? W0(e.formAction)
            : s.getAttribute("formAction")),
          e !== null && ((l = e), (s = null)));
        var o = new Io("action", "action", null, n, i);
        t.push({
          event: o,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (n.defaultPrevented) {
                  if (La !== 0) {
                    var c = s ? F0(i, s) : new FormData(i);
                    Nu(
                      a,
                      { pending: !0, data: c, method: i.method, action: l },
                      null,
                      c,
                    );
                  }
                } else
                  typeof l === "function" &&
                    (o.preventDefault(),
                    (c = s ? F0(i, s) : new FormData(i)),
                    Nu(
                      a,
                      { pending: !0, data: c, method: i.method, action: l },
                      l,
                      c,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (vl = 0; vl < du.length; vl++)
      ((xl = du[vl]),
        (Ru = xl.toLowerCase()),
        (Du = xl[0].toUpperCase() + xl.slice(1)),
        Qe(Ru, "on" + Du));
    var xl, Ru, Du, vl;
    Qe(Ip, "onAnimationEnd");
    Qe(Pp, "onAnimationIteration");
    Qe(tm, "onAnimationStart");
    Qe("dblclick", "onDoubleClick");
    Qe("focusin", "onFocus");
    Qe("focusout", "onBlur");
    Qe(_2, "onTransitionRun");
    Qe(S2, "onTransitionStart");
    Qe(N2, "onTransitionCancel");
    Qe(em, "onTransitionEnd");
    ki("onMouseEnter", ["mouseout", "mouseover"]);
    ki("onMouseLeave", ["mouseout", "mouseover"]);
    ki("onPointerEnter", ["pointerout", "pointerover"]);
    ki("onPointerLeave", ["pointerout", "pointerover"]);
    On(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    On(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    On("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    On(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    On(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    On(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Gl =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      lv = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Gl),
      );
    function Q1(t, e) {
      e = (e & 4) !== 0;
      for (var a = 0; a < t.length; a++) {
        var n = t[a],
          i = n.event;
        n = n.listeners;
        t: {
          var l = void 0;
          if (e)
            for (var s = n.length - 1; 0 <= s; s--) {
              var o = n[s],
                c = o.instance,
                u = o.currentTarget;
              if (((o = o.listener), c !== l && i.isPropagationStopped()))
                break t;
              ((l = o), (i.currentTarget = u));
              try {
                l(i);
              } catch (d) {
                Eo(d);
              }
              ((i.currentTarget = null), (l = c));
            }
          else
            for (s = 0; s < n.length; s++) {
              if (
                ((o = n[s]),
                (c = o.instance),
                (u = o.currentTarget),
                (o = o.listener),
                c !== l && i.isPropagationStopped())
              )
                break t;
              ((l = o), (i.currentTarget = u));
              try {
                l(i);
              } catch (d) {
                Eo(d);
              }
              ((i.currentTarget = null), (l = c));
            }
        }
      }
    }
    function V(t, e) {
      var a = e[iu];
      a === void 0 && (a = e[iu] = new Set());
      var n = t + "__bubble";
      a.has(n) || (L1(e, t, 2, !1), a.add(n));
    }
    function Kc(t, e, a) {
      var n = 0;
      (e && (n |= 4), L1(a, t, n, e));
    }
    var ao = "_reactListening" + Math.random().toString(36).slice(2);
    function Hf(t) {
      if (!t[ao]) {
        ((t[ao] = !0),
          qp.forEach(function (a) {
            a !== "selectionchange" &&
              (lv.has(a) || Kc(a, !1, t), Kc(a, !0, t));
          }));
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[ao] || ((e[ao] = !0), Kc("selectionchange", !1, e));
      }
    }
    function L1(t, e, a, n) {
      switch (eg(e)) {
        case 2:
          var i = qv;
          break;
        case 8:
          i = Av;
          break;
        default:
          i = Qf;
      }
      ((a = i.bind(null, e, a, t)),
        (i = void 0),
        !cu ||
          (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
          (i = !0),
        n
          ? i !== void 0
            ? t.addEventListener(e, a, { capture: !0, passive: i })
            : t.addEventListener(e, a, !0)
          : i !== void 0
            ? t.addEventListener(e, a, { passive: i })
            : t.addEventListener(e, a, !1));
    }
    function Vc(t, e, a, n, i) {
      var l = n;
      if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
        t: for (;;) {
          if (n === null) return;
          var s = n.tag;
          if (s === 3 || s === 4) {
            var o = n.stateNode.containerInfo;
            if (o === i) break;
            if (s === 4)
              for (s = n.return; s !== null;) {
                var c = s.tag;
                if ((c === 3 || c === 4) && s.stateNode.containerInfo === i)
                  return;
                s = s.return;
              }
            for (; o !== null;) {
              if (((s = oi(o)), s === null)) return;
              if (((c = s.tag), c === 5 || c === 6 || c === 26 || c === 27)) {
                n = l = s;
                continue t;
              }
              o = o.parentNode;
            }
          }
          n = n.return;
        }
      Qp(function () {
        var u = l,
          d = tf(a),
          b = [];
        t: {
          var p = am.get(t);
          if (p !== void 0) {
            var g = Io,
              S = t;
            switch (t) {
              case "keypress":
                if (ro(a) === 0) break t;
              case "keydown":
              case "keyup":
                g = t2;
                break;
              case "focusin":
                ((S = "focus"), (g = Mc));
                break;
              case "focusout":
                ((S = "blur"), (g = Mc));
                break;
              case "beforeblur":
              case "afterblur":
                g = Mc;
                break;
              case "click":
                if (a.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                g = s0;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                g = Ly;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                g = n2;
                break;
              case Ip:
              case Pp:
              case tm:
                g = Zy;
                break;
              case em:
                g = l2;
                break;
              case "scroll":
              case "scrollend":
                g = By;
                break;
              case "wheel":
                g = o2;
                break;
              case "copy":
              case "cut":
              case "paste":
                g = Vy;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                g = r0;
                break;
              case "toggle":
              case "beforetoggle":
                g = c2;
            }
            var k = (e & 4) !== 0,
              j = !k && (t === "scroll" || t === "scrollend"),
              h = k ? (p !== null ? p + "Capture" : null) : p;
            k = [];
            for (var f = u, m; f !== null;) {
              var w = f;
              if (
                ((m = w.stateNode),
                (w = w.tag),
                (w !== 5 && w !== 26 && w !== 27) ||
                  m === null ||
                  h === null ||
                  ((w = Rl(f, h)), w != null && k.push(Xl(f, w, m))),
                j)
              )
                break;
              f = f.return;
            }
            0 < k.length &&
              ((p = new g(p, S, null, a, d)),
              b.push({ event: p, listeners: k }));
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (
              ((p = t === "mouseover" || t === "pointerover"),
              (g = t === "mouseout" || t === "pointerout"),
              p &&
                a !== ru &&
                (S = a.relatedTarget || a.fromElement) &&
                (oi(S) || S[Ri]))
            )
              break t;
            if (g || p) {
              if (
                ((p =
                  d.window === d
                    ? d
                    : (p = d.ownerDocument)
                      ? p.defaultView || p.parentWindow
                      : window),
                g)
              ) {
                if (
                  ((S = a.relatedTarget || a.toElement),
                  (g = u),
                  (S = S ? oi(S) : null),
                  S !== null &&
                    ((j = $l(S)),
                    (k = S.tag),
                    S !== j || (k !== 5 && k !== 27 && k !== 6)))
                )
                  S = null;
              } else ((g = null), (S = u));
              if (g !== S) {
                if (
                  ((k = s0),
                  (w = "onMouseLeave"),
                  (h = "onMouseEnter"),
                  (f = "mouse"),
                  t === "pointerout" || t === "pointerover")
                )
                  ((k = r0),
                    (w = "onPointerLeave"),
                    (h = "onPointerEnter"),
                    (f = "pointer"));
                if (
                  ((j = g == null ? p : pl(g)),
                  (m = S == null ? p : pl(S)),
                  (p = new k(w, f + "leave", g, a, d)),
                  (p.target = j),
                  (p.relatedTarget = m),
                  (w = null),
                  oi(d) === u &&
                    ((k = new k(h, f + "enter", S, a, d)),
                    (k.target = m),
                    (k.relatedTarget = j),
                    (w = k)),
                  (j = w),
                  g && S)
                )
                  e: {
                    ((k = sv), (h = g), (f = S), (m = 0));
                    for (w = h; w; w = k(w)) m++;
                    w = 0;
                    for (var E = f; E; E = k(E)) w++;
                    for (; 0 < m - w;) ((h = k(h)), m--);
                    for (; 0 < w - m;) ((f = k(f)), w--);
                    for (; m--;) {
                      if (h === f || (f !== null && h === f.alternate)) {
                        k = h;
                        break e;
                      }
                      ((h = k(h)), (f = k(f)));
                    }
                    k = null;
                  }
                else k = null;
                (g !== null && I0(b, p, g, k, !1),
                  S !== null && j !== null && I0(b, j, S, k, !0));
              }
            }
          }
          t: {
            if (
              ((p = u ? pl(u) : window),
              (g = p.nodeName && p.nodeName.toLowerCase()),
              g === "select" || (g === "input" && p.type === "file"))
            )
              var R = d0;
            else if (f0(p))
              if (Vp) R = v2;
              else {
                R = b2;
                var T = g2;
              }
            else
              ((g = p.nodeName),
                !g ||
                g.toLowerCase() !== "input" ||
                (p.type !== "checkbox" && p.type !== "radio")
                  ? u && Pu(u.elementType) && (R = d0)
                  : (R = y2));
            if (R && (R = R(t, u))) {
              Kp(b, R, a, d);
              break t;
            }
            (T && T(t, p, u),
              t === "focusout" &&
                u &&
                p.type === "number" &&
                u.memoizedProps.value != null &&
                ou(p, "number", p.value));
          }
          switch (((T = u ? pl(u) : window), t)) {
            case "focusin":
              if (f0(T) || T.contentEditable === "true")
                ((ui = T), (uu = u), (Sl = null));
              break;
            case "focusout":
              Sl = uu = ui = null;
              break;
            case "mousedown":
              fu = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((fu = !1), g0(b, a, d));
              break;
            case "selectionchange":
              if (w2) break;
            case "keydown":
            case "keyup":
              g0(b, a, d);
          }
          var N;
          if (nf)
            t: {
              switch (t) {
                case "compositionstart":
                  var C = "onCompositionStart";
                  break t;
                case "compositionend":
                  C = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  C = "onCompositionUpdate";
                  break t;
              }
              C = void 0;
            }
          else
            ci
              ? Xp(t, a) && (C = "onCompositionEnd")
              : t === "keydown" &&
                a.keyCode === 229 &&
                (C = "onCompositionStart");
          if (
            (C &&
              (Gp &&
                a.locale !== "ko" &&
                (ci || C !== "onCompositionStart"
                  ? C === "onCompositionEnd" && ci && (N = Lp())
                  : ((Ua = d),
                    (ef = "value" in Ua ? Ua.value : Ua.textContent),
                    (ci = !0))),
              (T = Xo(u, C)),
              0 < T.length &&
                ((C = new o0(C, t, null, a, d)),
                b.push({ event: C, listeners: T }),
                N ? (C.data = N) : ((N = Zp(a)), N !== null && (C.data = N)))),
            (N = f2 ? d2(t, a) : h2(t, a)))
          )
            ((C = Xo(u, "onBeforeInput")),
              0 < C.length &&
                ((T = new o0("onBeforeInput", "beforeinput", null, a, d)),
                b.push({ event: T, listeners: C }),
                (T.data = N)));
          iv(b, t, u, a, d);
        }
        Q1(b, e);
      });
    }
    function Xl(t, e, a) {
      return { instance: t, listener: e, currentTarget: a };
    }
    function Xo(t, e) {
      for (var a = e + "Capture", n = []; t !== null;) {
        var i = t,
          l = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            l === null ||
            ((i = Rl(t, a)),
            i != null && n.unshift(Xl(t, i, l)),
            (i = Rl(t, e)),
            i != null && n.push(Xl(t, i, l))),
          t.tag === 3)
        )
          return n;
        t = t.return;
      }
      return [];
    }
    function sv(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t ? t : null;
    }
    function I0(t, e, a, n, i) {
      for (var l = e._reactName, s = []; a !== null && a !== n;) {
        var o = a,
          c = o.alternate,
          u = o.stateNode;
        if (((o = o.tag), c !== null && c === n)) break;
        ((o !== 5 && o !== 26 && o !== 27) ||
          u === null ||
          ((c = u),
          i
            ? ((u = Rl(a, l)), u != null && s.unshift(Xl(a, u, c)))
            : i || ((u = Rl(a, l)), u != null && s.push(Xl(a, u, c)))),
          (a = a.return));
      }
      s.length !== 0 && t.push({ event: e, listeners: s });
    }
    var ov = /\r\n?/g,
      rv = /\u0000|\uFFFD/g;
    function P0(t) {
      return (typeof t === "string" ? t : "" + t)
        .replace(
          ov,
          `
`,
        )
        .replace(rv, "");
    }
    function G1(t, e) {
      return ((e = P0(e)), P0(t) === e ? !0 : !1);
    }
    function st(t, e, a, n, i, l) {
      switch (a) {
        case "children":
          typeof n === "string"
            ? e === "body" || (e === "textarea" && n === "") || Mi(t, n)
            : (typeof n === "number" || typeof n === "bigint") &&
              e !== "body" &&
              Mi(t, "" + n);
          break;
        case "className":
          Js(t, "class", n);
          break;
        case "tabIndex":
          Js(t, "tabindex", n);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Js(t, a, n);
          break;
        case "style":
          Bp(t, n, l);
          break;
        case "data":
          if (e !== "object") {
            Js(t, "data", n);
            break;
          }
        case "src":
        case "href":
          if (n === "" && (e !== "a" || a !== "href")) {
            t.removeAttribute(a);
            break;
          }
          if (
            n == null ||
            typeof n === "function" ||
            typeof n === "symbol" ||
            typeof n === "boolean"
          ) {
            t.removeAttribute(a);
            break;
          }
          ((n = so("" + n)), t.setAttribute(a, n));
          break;
        case "action":
        case "formAction":
          if (typeof n === "function") {
            t.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof l === "function" &&
              (a === "formAction"
                ? (e !== "input" && st(t, e, "name", i.name, i, null),
                  st(t, e, "formEncType", i.formEncType, i, null),
                  st(t, e, "formMethod", i.formMethod, i, null),
                  st(t, e, "formTarget", i.formTarget, i, null))
                : (st(t, e, "encType", i.encType, i, null),
                  st(t, e, "method", i.method, i, null),
                  st(t, e, "target", i.target, i, null)));
          if (n == null || typeof n === "symbol" || typeof n === "boolean") {
            t.removeAttribute(a);
            break;
          }
          ((n = so("" + n)), t.setAttribute(a, n));
          break;
        case "onClick":
          n != null && (t.onclick = ga);
          break;
        case "onScroll":
          n != null && V("scroll", t);
          break;
        case "onScrollEnd":
          n != null && V("scrollend", t);
          break;
        case "dangerouslySetInnerHTML":
          if (n != null) {
            if (typeof n !== "object" || !("__html" in n)) throw Error(_(61));
            if (((a = n.__html), a != null)) {
              if (i.children != null) throw Error(_(60));
              t.innerHTML = a;
            }
          }
          break;
        case "multiple":
          t.multiple = n && typeof n !== "function" && typeof n !== "symbol";
          break;
        case "muted":
          t.muted = n && typeof n !== "function" && typeof n !== "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            n == null ||
            typeof n === "function" ||
            typeof n === "boolean" ||
            typeof n === "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          ((a = so("" + n)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          n != null && typeof n !== "function" && typeof n !== "symbol"
            ? t.setAttribute(a, "" + n)
            : t.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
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
          n && typeof n !== "function" && typeof n !== "symbol"
            ? t.setAttribute(a, "")
            : t.removeAttribute(a);
          break;
        case "capture":
        case "download":
          n === !0
            ? t.setAttribute(a, "")
            : n !== !1 &&
                n != null &&
                typeof n !== "function" &&
                typeof n !== "symbol"
              ? t.setAttribute(a, n)
              : t.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          n != null &&
          typeof n !== "function" &&
          typeof n !== "symbol" &&
          !isNaN(n) &&
          1 <= n
            ? t.setAttribute(a, n)
            : t.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          n == null ||
          typeof n === "function" ||
          typeof n === "symbol" ||
          isNaN(n)
            ? t.removeAttribute(a)
            : t.setAttribute(a, n);
          break;
        case "popover":
          (V("beforetoggle", t), V("toggle", t), lo(t, "popover", n));
          break;
        case "xlinkActuate":
          ra(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
          break;
        case "xlinkArcrole":
          ra(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
          break;
        case "xlinkRole":
          ra(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
          break;
        case "xlinkShow":
          ra(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
          break;
        case "xlinkTitle":
          ra(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
          break;
        case "xlinkType":
          ra(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
          break;
        case "xmlBase":
          ra(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
          break;
        case "xmlLang":
          ra(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
          break;
        case "xmlSpace":
          ra(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
          break;
        case "is":
          lo(t, "is", n);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (
            !(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")
          )
            ((a = Yy.get(a) || a), lo(t, a, n));
      }
    }
    function Hu(t, e, a, n, i, l) {
      switch (a) {
        case "style":
          Bp(t, n, l);
          break;
        case "dangerouslySetInnerHTML":
          if (n != null) {
            if (typeof n !== "object" || !("__html" in n)) throw Error(_(61));
            if (((a = n.__html), a != null)) {
              if (i.children != null) throw Error(_(60));
              t.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof n === "string"
            ? Mi(t, n)
            : (typeof n === "number" || typeof n === "bigint") && Mi(t, "" + n);
          break;
        case "onScroll":
          n != null && V("scroll", t);
          break;
        case "onScrollEnd":
          n != null && V("scrollend", t);
          break;
        case "onClick":
          n != null && (t.onclick = ga);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!Ap.hasOwnProperty(a))
            t: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((i = a.endsWith("Capture")),
                (e = a.slice(2, i ? a.length - 7 : void 0)),
                (l = t[oe] || null),
                (l = l != null ? l[a] : null),
                typeof l === "function" && t.removeEventListener(e, l, i),
                typeof n === "function")
              ) {
                (typeof l !== "function" &&
                  l !== null &&
                  (a in t
                    ? (t[a] = null)
                    : t.hasAttribute(a) && t.removeAttribute(a)),
                  t.addEventListener(e, n, i));
                break t;
              }
              a in t
                ? (t[a] = n)
                : n === !0
                  ? t.setAttribute(a, "")
                  : lo(t, a, n);
            }
      }
    }
    function Vt(t, e, a) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (V("error", t), V("load", t));
          var n = !1,
            i = !1,
            l;
          for (l in a)
            if (a.hasOwnProperty(l)) {
              var s = a[l];
              if (s != null)
                switch (l) {
                  case "src":
                    n = !0;
                    break;
                  case "srcSet":
                    i = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(_(137, e));
                  default:
                    st(t, e, l, s, a, null);
                }
            }
          (i && st(t, e, "srcSet", a.srcSet, a, null),
            n && st(t, e, "src", a.src, a, null));
          return;
        case "input":
          V("invalid", t);
          var o = (l = s = i = null),
            c = null,
            u = null;
          for (n in a)
            if (a.hasOwnProperty(n)) {
              var d = a[n];
              if (d != null)
                switch (n) {
                  case "name":
                    i = d;
                    break;
                  case "type":
                    s = d;
                    break;
                  case "checked":
                    c = d;
                    break;
                  case "defaultChecked":
                    u = d;
                    break;
                  case "value":
                    l = d;
                    break;
                  case "defaultValue":
                    o = d;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (d != null) throw Error(_(137, e));
                    break;
                  default:
                    st(t, e, n, d, a, null);
                }
            }
          Hp(t, l, o, c, u, s, i, !1);
          return;
        case "select":
          (V("invalid", t), (n = s = l = null));
          for (i in a)
            if (a.hasOwnProperty(i) && ((o = a[i]), o != null))
              switch (i) {
                case "value":
                  l = o;
                  break;
                case "defaultValue":
                  s = o;
                  break;
                case "multiple":
                  n = o;
                default:
                  st(t, e, i, o, a, null);
              }
          ((e = l),
            (a = s),
            (t.multiple = !!n),
            e != null ? yi(t, !!n, e, !1) : a != null && yi(t, !!n, a, !0));
          return;
        case "textarea":
          (V("invalid", t), (l = i = n = null));
          for (s in a)
            if (a.hasOwnProperty(s) && ((o = a[s]), o != null))
              switch (s) {
                case "value":
                  n = o;
                  break;
                case "defaultValue":
                  i = o;
                  break;
                case "children":
                  l = o;
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(_(91));
                  break;
                default:
                  st(t, e, s, o, a, null);
              }
          Up(t, n, i, l);
          return;
        case "option":
          for (c in a)
            if (a.hasOwnProperty(c) && ((n = a[c]), n != null))
              switch (c) {
                case "selected":
                  t.selected =
                    n && typeof n !== "function" && typeof n !== "symbol";
                  break;
                default:
                  st(t, e, c, n, a, null);
              }
          return;
        case "dialog":
          (V("beforetoggle", t), V("toggle", t), V("cancel", t), V("close", t));
          break;
        case "iframe":
        case "object":
          V("load", t);
          break;
        case "video":
        case "audio":
          for (n = 0; n < Gl.length; n++) V(Gl[n], t);
          break;
        case "image":
          (V("error", t), V("load", t));
          break;
        case "details":
          V("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (V("error", t), V("load", t));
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
          for (u in a)
            if (a.hasOwnProperty(u) && ((n = a[u]), n != null))
              switch (u) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(_(137, e));
                default:
                  st(t, e, u, n, a, null);
              }
          return;
        default:
          if (Pu(e)) {
            for (d in a)
              a.hasOwnProperty(d) &&
                ((n = a[d]), n !== void 0 && Hu(t, e, d, n, a, void 0));
            return;
          }
      }
      for (o in a)
        a.hasOwnProperty(o) &&
          ((n = a[o]), n != null && st(t, e, o, n, a, null));
    }
    function cv(t, e, a, n) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var i = null,
            l = null,
            s = null,
            o = null,
            c = null,
            u = null,
            d = null;
          for (g in a) {
            var b = a[g];
            if (a.hasOwnProperty(g) && b != null)
              switch (g) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  c = b;
                default:
                  n.hasOwnProperty(g) || st(t, e, g, null, n, b);
              }
          }
          for (var p in n) {
            var g = n[p];
            if (((b = a[p]), n.hasOwnProperty(p) && (g != null || b != null)))
              switch (p) {
                case "type":
                  l = g;
                  break;
                case "name":
                  i = g;
                  break;
                case "checked":
                  u = g;
                  break;
                case "defaultChecked":
                  d = g;
                  break;
                case "value":
                  s = g;
                  break;
                case "defaultValue":
                  o = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(_(137, e));
                  break;
                default:
                  g !== b && st(t, e, p, g, n, b);
              }
          }
          su(t, s, o, c, u, d, l, i);
          return;
        case "select":
          g = s = o = p = null;
          for (l in a)
            if (((c = a[l]), a.hasOwnProperty(l) && c != null))
              switch (l) {
                case "value":
                  break;
                case "multiple":
                  g = c;
                default:
                  n.hasOwnProperty(l) || st(t, e, l, null, n, c);
              }
          for (i in n)
            if (
              ((l = n[i]),
              (c = a[i]),
              n.hasOwnProperty(i) && (l != null || c != null))
            )
              switch (i) {
                case "value":
                  p = l;
                  break;
                case "defaultValue":
                  o = l;
                  break;
                case "multiple":
                  s = l;
                default:
                  l !== c && st(t, e, i, l, n, c);
              }
          ((e = o),
            (a = s),
            (n = g),
            p != null
              ? yi(t, !!a, p, !1)
              : !!n !== !!a &&
                (e != null ? yi(t, !!a, e, !0) : yi(t, !!a, a ? [] : "", !1)));
          return;
        case "textarea":
          g = p = null;
          for (o in a)
            if (
              ((i = a[o]),
              a.hasOwnProperty(o) && i != null && !n.hasOwnProperty(o))
            )
              switch (o) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  st(t, e, o, null, n, i);
              }
          for (s in n)
            if (
              ((i = n[s]),
              (l = a[s]),
              n.hasOwnProperty(s) && (i != null || l != null))
            )
              switch (s) {
                case "value":
                  p = i;
                  break;
                case "defaultValue":
                  g = i;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (i != null) throw Error(_(91));
                  break;
                default:
                  i !== l && st(t, e, s, i, n, l);
              }
          Yp(t, p, g);
          return;
        case "option":
          for (var S in a)
            if (
              ((p = a[S]),
              a.hasOwnProperty(S) && p != null && !n.hasOwnProperty(S))
            )
              switch (S) {
                case "selected":
                  t.selected = !1;
                  break;
                default:
                  st(t, e, S, null, n, p);
              }
          for (c in n)
            if (
              ((p = n[c]),
              (g = a[c]),
              n.hasOwnProperty(c) && p !== g && (p != null || g != null))
            )
              switch (c) {
                case "selected":
                  t.selected =
                    p && typeof p !== "function" && typeof p !== "symbol";
                  break;
                default:
                  st(t, e, c, p, n, g);
              }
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
          for (var k in a)
            ((p = a[k]),
              a.hasOwnProperty(k) &&
                p != null &&
                !n.hasOwnProperty(k) &&
                st(t, e, k, null, n, p));
          for (u in n)
            if (
              ((p = n[u]),
              (g = a[u]),
              n.hasOwnProperty(u) && p !== g && (p != null || g != null))
            )
              switch (u) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (p != null) throw Error(_(137, e));
                  break;
                default:
                  st(t, e, u, p, n, g);
              }
          return;
        default:
          if (Pu(e)) {
            for (var j in a)
              ((p = a[j]),
                a.hasOwnProperty(j) &&
                  p !== void 0 &&
                  !n.hasOwnProperty(j) &&
                  Hu(t, e, j, void 0, n, p));
            for (d in n)
              ((p = n[d]),
                (g = a[d]),
                !n.hasOwnProperty(d) ||
                  p === g ||
                  (p === void 0 && g === void 0) ||
                  Hu(t, e, d, p, n, g));
            return;
          }
      }
      for (var h in a)
        ((p = a[h]),
          a.hasOwnProperty(h) &&
            p != null &&
            !n.hasOwnProperty(h) &&
            st(t, e, h, null, n, p));
      for (b in n)
        ((p = n[b]),
          (g = a[b]),
          !n.hasOwnProperty(b) ||
            p === g ||
            (p == null && g == null) ||
            st(t, e, b, p, n, g));
    }
    function tp(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function uv() {
      if (typeof performance.getEntriesByType === "function") {
        for (
          var t = 0, e = 0, a = performance.getEntriesByType("resource"), n = 0;
          n < a.length;
          n++
        ) {
          var i = a[n],
            { transferSize: l, initiatorType: s, duration: o } = i;
          if (l && o && tp(s)) {
            ((s = 0), (o = i.responseEnd));
            for (n += 1; n < a.length; n++) {
              var c = a[n],
                u = c.startTime;
              if (u > o) break;
              var d = c.transferSize,
                b = c.initiatorType;
              d &&
                tp(b) &&
                ((c = c.responseEnd),
                (s += d * (c < o ? 1 : (o - u) / (c - u))));
            }
            if ((--n, (e += (8 * (l + s)) / (i.duration / 1000)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return e / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t === "number")
        ? t
        : 5;
    }
    var Yu = null,
      Uu = null;
    function Zo(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function ep(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function X1(t, e) {
      if (t === 0)
        switch (e) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && e === "foreignObject" ? 0 : t;
    }
    function Bu(t, e) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof e.children === "string" ||
        typeof e.children === "number" ||
        typeof e.children === "bigint" ||
        (typeof e.dangerouslySetInnerHTML === "object" &&
          e.dangerouslySetInnerHTML !== null &&
          e.dangerouslySetInnerHTML.__html != null)
      );
    }
    var $c = null;
    function fv() {
      var t = window.event;
      if (t && t.type === "popstate") {
        if (t === $c) return !1;
        return (($c = t), !0);
      }
      return (($c = null), !1);
    }
    var Z1 = typeof setTimeout === "function" ? setTimeout : void 0,
      dv = typeof clearTimeout === "function" ? clearTimeout : void 0,
      ap = typeof Promise === "function" ? Promise : void 0,
      hv =
        typeof queueMicrotask === "function"
          ? queueMicrotask
          : typeof ap < "u"
            ? function (t) {
                return ap.resolve(null).then(t).catch(pv);
              }
            : Z1;
    function pv(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function nn(t) {
      return t === "head";
    }
    function np(t, e) {
      var a = e,
        n = 0;
      do {
        var i = a.nextSibling;
        if ((t.removeChild(a), i && i.nodeType === 8))
          if (((a = i.data), a === "/$" || a === "/&")) {
            if (n === 0) {
              (t.removeChild(i), Ai(e));
              return;
            }
            n--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            n++;
          else if (a === "html") ql(t.ownerDocument.documentElement);
          else if (a === "head") {
            ((a = t.ownerDocument.head), ql(a));
            for (var l = a.firstChild; l;) {
              var s = l.nextSibling,
                o = l.nodeName;
              (l[Il] ||
                o === "SCRIPT" ||
                o === "STYLE" ||
                (o === "LINK" && l.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(l),
                (l = s));
            }
          } else a === "body" && ql(t.ownerDocument.body);
        a = i;
      } while (a);
      Ai(e);
    }
    function ip(t, e) {
      var a = t;
      t = 0;
      do {
        var n = a.nextSibling;
        if (
          (a.nodeType === 1
            ? e
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (e
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          n && n.nodeType === 8)
        )
          if (((a = n.data), a === "/$"))
            if (t === 0) break;
            else t--;
          else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || t++;
        a = n;
      } while (a);
    }
    function Qu(t) {
      var e = t.firstChild;
      e && e.nodeType === 10 && (e = e.nextSibling);
      for (; e;) {
        var a = e;
        switch (((e = e.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Qu(a), Iu(a));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(a);
      }
    }
    function mv(t, e, a, n) {
      for (; t.nodeType === 1;) {
        var i = a;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (!n)
          if (e === "input" && t.type === "hidden") {
            var l = i.name == null ? null : "" + i.name;
            if (i.type === "hidden" && t.getAttribute("name") === l) return t;
          } else return t;
        else if (!t[Il])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((l = t.getAttribute("rel")),
                l === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              else if (
                l !== i.rel ||
                t.getAttribute("href") !==
                  (i.href == null || i.href === "" ? null : i.href) ||
                t.getAttribute("crossorigin") !==
                  (i.crossOrigin == null ? null : i.crossOrigin) ||
                t.getAttribute("title") !== (i.title == null ? null : i.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((l = t.getAttribute("src")),
                (l !== (i.src == null ? null : i.src) ||
                  t.getAttribute("type") !== (i.type == null ? null : i.type) ||
                  t.getAttribute("crossorigin") !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  l &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
        if (((t = Re(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function gv(t, e, a) {
      if (e === "") return null;
      for (; t.nodeType !== 3;) {
        if (
          (t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !a
        )
          return null;
        if (((t = Re(t.nextSibling)), t === null)) return null;
      }
      return t;
    }
    function K1(t, e) {
      for (; t.nodeType !== 8;) {
        if (
          (t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e
        )
          return null;
        if (((t = Re(t.nextSibling)), t === null)) return null;
      }
      return t;
    }
    function Lu(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function Gu(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function bv(t, e) {
      var a = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;
      else if (t.data !== "$?" || a.readyState !== "loading") e();
      else {
        var n = function () {
          (e(), a.removeEventListener("DOMContentLoaded", n));
        };
        (a.addEventListener("DOMContentLoaded", n), (t._reactRetry = n));
      }
    }
    function Re(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (
            ((e = t.data),
            e === "$" ||
              e === "$!" ||
              e === "$?" ||
              e === "$~" ||
              e === "&" ||
              e === "F!" ||
              e === "F")
          )
            break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return t;
    }
    var Xu = null;
    function lp(t) {
      t = t.nextSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var a = t.data;
          if (a === "/$" || a === "/&") {
            if (e === 0) return Re(t.nextSibling);
            e--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              e++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function sp(t) {
      t = t.previousSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var a = t.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (e === 0) return t;
            e--;
          } else (a !== "/$" && a !== "/&") || e++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function V1(t, e, a) {
      switch (((e = Zo(a)), t)) {
        case "html":
          if (((t = e.documentElement), !t)) throw Error(_(452));
          return t;
        case "head":
          if (((t = e.head), !t)) throw Error(_(453));
          return t;
        case "body":
          if (((t = e.body), !t)) throw Error(_(454));
          return t;
        default:
          throw Error(_(451));
      }
    }
    function ql(t) {
      for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
      Iu(t);
    }
    var De = new Map(),
      op = new Set();
    function Ko(t) {
      return typeof t.getRootNode === "function"
        ? t.getRootNode()
        : t.nodeType === 9
          ? t
          : t.ownerDocument;
    }
    var Ma = et.d;
    et.d = { f: yv, r: vv, D: xv, C: wv, L: _v, m: Sv, X: kv, S: Nv, M: Mv };
    function yv() {
      var t = Ma.f(),
        e = cr();
      return t || e;
    }
    function vv(t) {
      var e = Di(t);
      e !== null && e.tag === 5 && e.type === "form" ? Bm(e) : Ma.r(t);
    }
    var Bi = typeof document > "u" ? null : document;
    function $1(t, e, a) {
      var n = Bi;
      if (n && typeof e === "string" && e) {
        var i = Oe(e);
        ((i = 'link[rel="' + t + '"][href="' + i + '"]'),
          typeof a === "string" && (i += '[crossorigin="' + a + '"]'),
          op.has(i) ||
            (op.add(i),
            (t = { rel: t, crossOrigin: a, href: e }),
            n.querySelector(i) === null &&
              ((e = n.createElement("link")),
              Vt(e, "link", t),
              Ut(e),
              n.head.appendChild(e))));
      }
    }
    function xv(t) {
      (Ma.D(t), $1("dns-prefetch", t, null));
    }
    function wv(t, e) {
      (Ma.C(t, e), $1("preconnect", t, e));
    }
    function _v(t, e, a) {
      Ma.L(t, e, a);
      var n = Bi;
      if (n && t && e) {
        var i = 'link[rel="preload"][as="' + Oe(e) + '"]';
        e === "image"
          ? a && a.imageSrcSet
            ? ((i += '[imagesrcset="' + Oe(a.imageSrcSet) + '"]'),
              typeof a.imageSizes === "string" &&
                (i += '[imagesizes="' + Oe(a.imageSizes) + '"]'))
            : (i += '[href="' + Oe(t) + '"]')
          : (i += '[href="' + Oe(t) + '"]');
        var l = i;
        switch (e) {
          case "style":
            l = qi(t);
            break;
          case "script":
            l = Qi(t);
        }
        De.has(l) ||
          ((t = ht(
            {
              rel: "preload",
              href: e === "image" && a && a.imageSrcSet ? void 0 : t,
              as: e,
            },
            a,
          )),
          De.set(l, t),
          n.querySelector(i) !== null ||
            (e === "style" && n.querySelector(is(l))) ||
            (e === "script" && n.querySelector(ls(l))) ||
            ((e = n.createElement("link")),
            Vt(e, "link", t),
            Ut(e),
            n.head.appendChild(e)));
      }
    }
    function Sv(t, e) {
      Ma.m(t, e);
      var a = Bi;
      if (a && t) {
        var n = e && typeof e.as === "string" ? e.as : "script",
          i =
            'link[rel="modulepreload"][as="' +
            Oe(n) +
            '"][href="' +
            Oe(t) +
            '"]',
          l = i;
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            l = Qi(t);
        }
        if (
          !De.has(l) &&
          ((t = ht({ rel: "modulepreload", href: t }, e)),
          De.set(l, t),
          a.querySelector(i) === null)
        ) {
          switch (n) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(ls(l))) return;
          }
          ((n = a.createElement("link")),
            Vt(n, "link", t),
            Ut(n),
            a.head.appendChild(n));
        }
      }
    }
    function Nv(t, e, a) {
      Ma.S(t, e, a);
      var n = Bi;
      if (n && t) {
        var i = bi(n).hoistableStyles,
          l = qi(t);
        e = e || "default";
        var s = i.get(l);
        if (!s) {
          var o = { loading: 0, preload: null };
          if ((s = n.querySelector(is(l)))) o.loading = 5;
          else {
            ((t = ht({ rel: "stylesheet", href: t, "data-precedence": e }, a)),
              (a = De.get(l)) && Yf(t, a));
            var c = (s = n.createElement("link"));
            (Ut(c),
              Vt(c, "link", t),
              (c._p = new Promise(function (u, d) {
                ((c.onload = u), (c.onerror = d));
              })),
              c.addEventListener("load", function () {
                o.loading |= 1;
              }),
              c.addEventListener("error", function () {
                o.loading |= 2;
              }),
              (o.loading |= 4),
              yo(s, e, n));
          }
          ((s = { type: "stylesheet", instance: s, count: 1, state: o }),
            i.set(l, s));
        }
      }
    }
    function kv(t, e) {
      Ma.X(t, e);
      var a = Bi;
      if (a && t) {
        var n = bi(a).hoistableScripts,
          i = Qi(t),
          l = n.get(i);
        l ||
          ((l = a.querySelector(ls(i))),
          l ||
            ((t = ht({ src: t, async: !0 }, e)),
            (e = De.get(i)) && Uf(t, e),
            (l = a.createElement("script")),
            Ut(l),
            Vt(l, "link", t),
            a.head.appendChild(l)),
          (l = { type: "script", instance: l, count: 1, state: null }),
          n.set(i, l));
      }
    }
    function Mv(t, e) {
      Ma.M(t, e);
      var a = Bi;
      if (a && t) {
        var n = bi(a).hoistableScripts,
          i = Qi(t),
          l = n.get(i);
        l ||
          ((l = a.querySelector(ls(i))),
          l ||
            ((t = ht({ src: t, async: !0, type: "module" }, e)),
            (e = De.get(i)) && Uf(t, e),
            (l = a.createElement("script")),
            Ut(l),
            Vt(l, "link", t),
            a.head.appendChild(l)),
          (l = { type: "script", instance: l, count: 1, state: null }),
          n.set(i, l));
      }
    }
    function rp(t, e, a, n) {
      var i = (i = Ga.current) ? Ko(i) : null;
      if (!i) throw Error(_(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence === "string" && typeof a.href === "string"
            ? ((e = qi(a.href)),
              (a = bi(i).hoistableStyles),
              (n = a.get(e)),
              n ||
                ((n = { type: "style", instance: null, count: 0, state: null }),
                a.set(e, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href === "string" &&
            typeof a.precedence === "string"
          ) {
            t = qi(a.href);
            var l = bi(i).hoistableStyles,
              s = l.get(t);
            if (
              (s ||
                ((i = i.ownerDocument || i),
                (s = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                l.set(t, s),
                (l = i.querySelector(is(t))) &&
                  !l._p &&
                  ((s.instance = l), (s.state.loading = 5)),
                De.has(t) ||
                  ((a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy,
                  }),
                  De.set(t, a),
                  l || Ev(i, t, a, s.state))),
              e && n === null)
            )
              throw Error(_(528, ""));
            return s;
          }
          if (e && n !== null) throw Error(_(529, ""));
          return null;
        case "script":
          return (
            (e = a.async),
            (a = a.src),
            typeof a === "string" &&
            e &&
            typeof e !== "function" &&
            typeof e !== "symbol"
              ? ((e = Qi(a)),
                (a = bi(i).hoistableScripts),
                (n = a.get(e)),
                n ||
                  ((n = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  a.set(e, n)),
                n)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(_(444, t));
      }
    }
    function qi(t) {
      return 'href="' + Oe(t) + '"';
    }
    function is(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function J1(t) {
      return ht({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function Ev(t, e, a, n) {
      t.querySelector('link[rel="preload"][as="style"][' + e + "]")
        ? (n.loading = 1)
        : ((e = t.createElement("link")),
          (n.preload = e),
          e.addEventListener("load", function () {
            return (n.loading |= 1);
          }),
          e.addEventListener("error", function () {
            return (n.loading |= 2);
          }),
          Vt(e, "link", a),
          Ut(e),
          t.head.appendChild(e));
    }
    function Qi(t) {
      return '[src="' + Oe(t) + '"]';
    }
    function ls(t) {
      return "script[async]" + t;
    }
    function cp(t, e, a) {
      if ((e.count++, e.instance === null))
        switch (e.type) {
          case "style":
            var n = t.querySelector('style[data-href~="' + Oe(a.href) + '"]');
            if (n) return ((e.instance = n), Ut(n), n);
            var i = ht({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (n = (t.ownerDocument || t).createElement("style")),
              Ut(n),
              Vt(n, "style", i),
              yo(n, a.precedence, t),
              (e.instance = n)
            );
          case "stylesheet":
            i = qi(a.href);
            var l = t.querySelector(is(i));
            if (l) return ((e.state.loading |= 4), (e.instance = l), Ut(l), l);
            ((n = J1(a)),
              (i = De.get(i)) && Yf(n, i),
              (l = (t.ownerDocument || t).createElement("link")),
              Ut(l));
            var s = l;
            return (
              (s._p = new Promise(function (o, c) {
                ((s.onload = o), (s.onerror = c));
              })),
              Vt(l, "link", n),
              (e.state.loading |= 4),
              yo(l, a.precedence, t),
              (e.instance = l)
            );
          case "script":
            if (((l = Qi(a.src)), (i = t.querySelector(ls(l)))))
              return ((e.instance = i), Ut(i), i);
            if (((n = a), (i = De.get(l)))) ((n = ht({}, a)), Uf(n, i));
            return (
              (t = t.ownerDocument || t),
              (i = t.createElement("script")),
              Ut(i),
              Vt(i, "link", n),
              t.head.appendChild(i),
              (e.instance = i)
            );
          case "void":
            return null;
          default:
            throw Error(_(443, e.type));
        }
      else
        e.type === "stylesheet" &&
          (e.state.loading & 4) === 0 &&
          ((n = e.instance), (e.state.loading |= 4), yo(n, a.precedence, t));
      return e.instance;
    }
    function yo(t, e, a) {
      for (
        var n = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          i = n.length ? n[n.length - 1] : null,
          l = i,
          s = 0;
        s < n.length;
        s++
      ) {
        var o = n[s];
        if (o.dataset.precedence === e) l = o;
        else if (l !== i) break;
      }
      l
        ? l.parentNode.insertBefore(t, l.nextSibling)
        : ((e = a.nodeType === 9 ? a.head : a),
          e.insertBefore(t, e.firstChild));
    }
    function Yf(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title));
    }
    function Uf(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity));
    }
    var vo = null;
    function up(t, e, a) {
      if (vo === null) {
        var n = new Map(),
          i = (vo = new Map());
        i.set(a, n);
      } else ((i = vo), (n = i.get(a)), n || ((n = new Map()), i.set(a, n)));
      if (n.has(t)) return n;
      (n.set(t, null), (a = a.getElementsByTagName(t)));
      for (i = 0; i < a.length; i++) {
        var l = a[i];
        if (
          !(
            l[Il] ||
            l[Xt] ||
            (t === "link" && l.getAttribute("rel") === "stylesheet")
          ) &&
          l.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var s = l.getAttribute(e) || "";
          s = t + s;
          var o = n.get(s);
          o ? o.push(l) : n.set(s, [l]);
        }
      }
      return n;
    }
    function fp(t, e, a) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          a,
          e === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function Tv(t, e, a) {
      if (a === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof e.precedence !== "string" ||
            typeof e.href !== "string" ||
            e.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof e.rel !== "string" ||
            typeof e.href !== "string" ||
            e.href === "" ||
            e.onLoad ||
            e.onError
          )
            break;
          switch (e.rel) {
            case "stylesheet":
              return (
                (t = e.disabled),
                typeof e.precedence === "string" && t == null
              );
            default:
              return !0;
          }
        case "script":
          if (
            e.async &&
            typeof e.async !== "function" &&
            typeof e.async !== "symbol" &&
            !e.onLoad &&
            !e.onError &&
            e.src &&
            typeof e.src === "string"
          )
            return !0;
      }
      return !1;
    }
    function W1(t) {
      return t.type === "stylesheet" && (t.state.loading & 3) === 0 ? !1 : !0;
    }
    function Cv(t, e, a, n) {
      if (
        a.type === "stylesheet" &&
        (typeof n.media !== "string" || matchMedia(n.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var i = qi(n.href),
            l = e.querySelector(is(i));
          if (l) {
            ((e = l._p),
              e !== null &&
                typeof e === "object" &&
                typeof e.then === "function" &&
                (t.count++, (t = Vo.bind(t)), e.then(t, t)),
              (a.state.loading |= 4),
              (a.instance = l),
              Ut(l));
            return;
          }
          ((l = e.ownerDocument || e),
            (n = J1(n)),
            (i = De.get(i)) && Yf(n, i),
            (l = l.createElement("link")),
            Ut(l));
          var s = l;
          ((s._p = new Promise(function (o, c) {
            ((s.onload = o), (s.onerror = c));
          })),
            Vt(l, "link", n),
            (a.instance = l));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(a, e),
          (e = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (t.count++,
            (a = Vo.bind(t)),
            e.addEventListener("load", a),
            e.addEventListener("error", a)));
      }
    }
    var Jc = 0;
    function zv(t, e) {
      return (
        t.stylesheets && t.count === 0 && xo(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (a) {
              var n = setTimeout(function () {
                if ((t.stylesheets && xo(t, t.stylesheets), t.unsuspend)) {
                  var l = t.unsuspend;
                  ((t.unsuspend = null), l());
                }
              }, 60000 + e);
              0 < t.imgBytes && Jc === 0 && (Jc = 62500 * uv());
              var i = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && xo(t, t.stylesheets), t.unsuspend))
                  ) {
                    var l = t.unsuspend;
                    ((t.unsuspend = null), l());
                  }
                },
                (t.imgBytes > Jc ? 50 : 800) + e,
              );
              return (
                (t.unsuspend = a),
                function () {
                  ((t.unsuspend = null), clearTimeout(n), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function Vo() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) xo(this, this.stylesheets);
        else if (this.unsuspend) {
          var t = this.unsuspend;
          ((this.unsuspend = null), t());
        }
      }
    }
    var $o = null;
    function xo(t, e) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          ($o = new Map()),
          e.forEach(Ov, t),
          ($o = null),
          Vo.call(t)));
    }
    function Ov(t, e) {
      if (!(e.state.loading & 4)) {
        var a = $o.get(t);
        if (a) var n = a.get(null);
        else {
          ((a = new Map()), $o.set(t, a));
          for (
            var i = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              l = 0;
            l < i.length;
            l++
          ) {
            var s = i[l];
            if (s.nodeName === "LINK" || s.getAttribute("media") !== "not all")
              (a.set(s.dataset.precedence, s), (n = s));
          }
          n && a.set(null, n);
        }
        ((i = e.instance),
          (s = i.getAttribute("data-precedence")),
          (l = a.get(s) || n),
          l === n && a.set(null, i),
          a.set(s, i),
          this.count++,
          (n = Vo.bind(this)),
          i.addEventListener("load", n),
          i.addEventListener("error", n),
          l
            ? l.parentNode.insertBefore(i, l.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(i, t.firstChild)),
          (e.state.loading |= 4));
      }
    }
    var Zl = {
      $$typeof: ma,
      Provider: null,
      Consumer: null,
      _currentValue: wn,
      _currentValue2: wn,
      _threadCount: 0,
    };
    function jv(t, e, a, n, i, l, s, o, c) {
      ((this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = _c(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = _c(0)),
        (this.hiddenUpdates = _c(null)),
        (this.identifierPrefix = n),
        (this.onUncaughtError = i),
        (this.onCaughtError = l),
        (this.onRecoverableError = s),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map()));
    }
    function F1(t, e, a, n, i, l, s, o, c, u, d, b) {
      return (
        (t = new jv(t, e, a, s, c, u, d, b, o)),
        (e = 1),
        l === !0 && (e |= 24),
        (l = he(3, null, null, e)),
        (t.current = l),
        (l.stateNode = t),
        (e = ff()),
        e.refCount++,
        (t.pooledCache = e),
        e.refCount++,
        (l.memoizedState = { element: n, isDehydrated: a, cache: e }),
        pf(l),
        t
      );
    }
    function I1(t) {
      if (!t) return hi;
      return ((t = hi), t);
    }
    function P1(t, e, a, n, i, l) {
      ((i = I1(i)),
        n.context === null ? (n.context = i) : (n.pendingContext = i),
        (n = Za(e)),
        (n.payload = { element: a }),
        (l = l === void 0 ? null : l),
        l !== null && (n.callback = l),
        (a = Ka(t, n, e)),
        a !== null && (se(a, t, e), kl(a, t, e)));
    }
    function dp(t, e) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var a = t.retryLane;
        t.retryLane = a !== 0 && a < e ? a : e;
      }
    }
    function Bf(t, e) {
      (dp(t, e), (t = t.alternate) && dp(t, e));
    }
    function tg(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = An(t, 67108864);
        (e !== null && se(e, t, 67108864), Bf(t, 67108864));
      }
    }
    function hp(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = ye();
        e = Wu(e);
        var a = An(t, e);
        (a !== null && se(a, t, e), Bf(t, e));
      }
    }
    var Jo = !0;
    function qv(t, e, a, n) {
      var i = U.T;
      U.T = null;
      var l = et.p;
      try {
        ((et.p = 2), Qf(t, e, a, n));
      } finally {
        ((et.p = l), (U.T = i));
      }
    }
    function Av(t, e, a, n) {
      var i = U.T;
      U.T = null;
      var l = et.p;
      try {
        ((et.p = 8), Qf(t, e, a, n));
      } finally {
        ((et.p = l), (U.T = i));
      }
    }
    function Qf(t, e, a, n) {
      if (Jo) {
        var i = Zu(n);
        if (i === null) (Vc(t, e, n, Wo, a), pp(t, n));
        else if (Dv(i, t, e, a, n)) n.stopPropagation();
        else if ((pp(t, n), e & 4 && -1 < Rv.indexOf(t))) {
          for (; i !== null;) {
            var l = Di(i);
            if (l !== null)
              switch (l.tag) {
                case 3:
                  if (
                    ((l = l.stateNode), l.current.memoizedState.isDehydrated)
                  ) {
                    var s = bn(l.pendingLanes);
                    if (s !== 0) {
                      var o = l;
                      o.pendingLanes |= 2;
                      for (o.entangledLanes |= 2; s;) {
                        var c = 1 << (31 - be(s));
                        ((o.entanglements[1] |= c), (s &= ~c));
                      }
                      (ea(l), (tt & 6) === 0 && ((Uo = me() + 500), ns(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((o = An(l, 2)), o !== null && se(o, l, 2), cr(), Bf(l, 2));
              }
            if (((l = Zu(n)), l === null && Vc(t, e, n, Wo, a), l === i)) break;
            i = l;
          }
          i !== null && n.stopPropagation();
        } else Vc(t, e, n, null, a);
      }
    }
    function Zu(t) {
      return ((t = tf(t)), Lf(t));
    }
    var Wo = null;
    function Lf(t) {
      if (((Wo = null), (t = oi(t)), t !== null)) {
        var e = $l(t);
        if (e === null) t = null;
        else {
          var a = e.tag;
          if (a === 13) {
            if (((t = xp(e)), t !== null)) return t;
            t = null;
          } else if (a === 31) {
            if (((t = wp(e)), t !== null)) return t;
            t = null;
          } else if (a === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
              return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null;
          } else e !== t && (t = null);
        }
      }
      return ((Wo = t), null);
    }
    function eg(t) {
      switch (t) {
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
        case "resize":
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
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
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
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (_y()) {
            case kp:
              return 2;
            case Mp:
              return 8;
            case ko:
            case Sy:
              return 32;
            case Ep:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Ku = !1,
      Ja = null,
      Wa = null,
      Fa = null,
      Kl = new Map(),
      Vl = new Map(),
      Ha = [],
      Rv =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function pp(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          Ja = null;
          break;
        case "dragenter":
        case "dragleave":
          Wa = null;
          break;
        case "mouseover":
        case "mouseout":
          Fa = null;
          break;
        case "pointerover":
        case "pointerout":
          Kl.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Vl.delete(e.pointerId);
      }
    }
    function fl(t, e, a, n, i, l) {
      if (t === null || t.nativeEvent !== l)
        return (
          (t = {
            blockedOn: e,
            domEventName: a,
            eventSystemFlags: n,
            nativeEvent: l,
            targetContainers: [i],
          }),
          e !== null && ((e = Di(e)), e !== null && tg(e)),
          t
        );
      return (
        (t.eventSystemFlags |= n),
        (e = t.targetContainers),
        i !== null && e.indexOf(i) === -1 && e.push(i),
        t
      );
    }
    function Dv(t, e, a, n, i) {
      switch (e) {
        case "focusin":
          return ((Ja = fl(Ja, t, e, a, n, i)), !0);
        case "dragenter":
          return ((Wa = fl(Wa, t, e, a, n, i)), !0);
        case "mouseover":
          return ((Fa = fl(Fa, t, e, a, n, i)), !0);
        case "pointerover":
          var l = i.pointerId;
          return (Kl.set(l, fl(Kl.get(l) || null, t, e, a, n, i)), !0);
        case "gotpointercapture":
          return (
            (l = i.pointerId),
            Vl.set(l, fl(Vl.get(l) || null, t, e, a, n, i)),
            !0
          );
      }
      return !1;
    }
    function ag(t) {
      var e = oi(t.target);
      if (e !== null) {
        var a = $l(e);
        if (a !== null) {
          if (((e = a.tag), e === 13)) {
            if (((e = xp(a)), e !== null)) {
              ((t.blockedOn = e),
                Ph(t.priority, function () {
                  hp(a);
                }));
              return;
            }
          } else if (e === 31) {
            if (((e = wp(a)), e !== null)) {
              ((t.blockedOn = e),
                Ph(t.priority, function () {
                  hp(a);
                }));
              return;
            }
          } else if (
            e === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function wo(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length;) {
        var a = Zu(t.nativeEvent);
        if (a === null) {
          a = t.nativeEvent;
          var n = new a.constructor(a.type, a);
          ((ru = n), a.target.dispatchEvent(n), (ru = null));
        } else return ((e = Di(a)), e !== null && tg(e), (t.blockedOn = a), !1);
        e.shift();
      }
      return !0;
    }
    function mp(t, e, a) {
      wo(t) && a.delete(e);
    }
    function Hv() {
      ((Ku = !1),
        Ja !== null && wo(Ja) && (Ja = null),
        Wa !== null && wo(Wa) && (Wa = null),
        Fa !== null && wo(Fa) && (Fa = null),
        Kl.forEach(mp),
        Vl.forEach(mp));
    }
    function no(t, e) {
      t.blockedOn === e &&
        ((t.blockedOn = null),
        Ku ||
          ((Ku = !0),
          At.unstable_scheduleCallback(At.unstable_NormalPriority, Hv)));
    }
    var io = null;
    function gp(t) {
      io !== t &&
        ((io = t),
        At.unstable_scheduleCallback(At.unstable_NormalPriority, function () {
          io === t && (io = null);
          for (var e = 0; e < t.length; e += 3) {
            var a = t[e],
              n = t[e + 1],
              i = t[e + 2];
            if (typeof n !== "function")
              if (Lf(n || a) === null) continue;
              else break;
            var l = Di(a);
            l !== null &&
              (t.splice(e, 3),
              (e -= 3),
              Nu(
                l,
                { pending: !0, data: i, method: a.method, action: n },
                n,
                i,
              ));
          }
        }));
    }
    function Ai(t) {
      function e(c) {
        return no(c, t);
      }
      (Ja !== null && no(Ja, t),
        Wa !== null && no(Wa, t),
        Fa !== null && no(Fa, t),
        Kl.forEach(e),
        Vl.forEach(e));
      for (var a = 0; a < Ha.length; a++) {
        var n = Ha[a];
        n.blockedOn === t && (n.blockedOn = null);
      }
      for (; 0 < Ha.length && ((a = Ha[0]), a.blockedOn === null);)
        (ag(a), a.blockedOn === null && Ha.shift());
      if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
        for (n = 0; n < a.length; n += 3) {
          var i = a[n],
            l = a[n + 1],
            s = i[oe] || null;
          if (typeof l === "function") s || gp(a);
          else if (s) {
            var o = null;
            if (l && l.hasAttribute("formAction")) {
              if (((i = l), (s = l[oe] || null))) o = s.formAction;
              else if (Lf(i) !== null) continue;
            } else o = s.action;
            (typeof o === "function"
              ? (a[n + 1] = o)
              : (a.splice(n, 3), (n -= 3)),
              gp(a));
          }
        }
    }
    function ng() {
      function t(l) {
        l.canIntercept &&
          l.info === "react-transition" &&
          l.intercept({
            handler: function () {
              return new Promise(function (s) {
                return (i = s);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function e() {
        (i !== null && (i(), (i = null)), n || setTimeout(a, 20));
      }
      function a() {
        if (!n && !navigation.transition) {
          var l = navigation.currentEntry;
          l &&
            l.url != null &&
            navigation.navigate(l.url, {
              state: l.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation === "object") {
        var n = !1,
          i = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", e),
          navigation.addEventListener("navigateerror", e),
          setTimeout(a, 100),
          function () {
            ((n = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", e),
              navigation.removeEventListener("navigateerror", e),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Gf(t) {
      this._internalRoot = t;
    }
    dr.prototype.render = Gf.prototype.render = function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(_(409));
      var a = e.current,
        n = ye();
      P1(a, n, t, e, null, null);
    };
    dr.prototype.unmount = Gf.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var e = t.containerInfo;
        (P1(t.current, 2, null, t, null, null), cr(), (e[Ri] = null));
      }
    };
    function dr(t) {
      this._internalRoot = t;
    }
    dr.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var e = jp();
        t = { blockedOn: null, target: t, priority: e };
        for (var a = 0; a < Ha.length && e !== 0 && e < Ha[a].priority; a++);
        (Ha.splice(a, 0, t), a === 0 && ag(t));
      }
    };
    var bp = yp.version;
    if (bp !== "19.2.5") throw Error(_(527, bp, "19.2.5"));
    et.findDOMNode = function (t) {
      var e = t._reactInternals;
      if (e === void 0) {
        if (typeof t.render === "function") throw Error(_(188));
        throw ((t = Object.keys(t).join(",")), Error(_(268, t)));
      }
      return (
        (t = my(e)),
        (t = t !== null ? _p(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var Yv = {
      bundleType: 0,
      version: "19.2.5",
      rendererPackageName: "react-dom",
      currentDispatcherRef: U,
      reconcilerVersion: "19.2.5",
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      if (
        ((ii = __REACT_DEVTOOLS_GLOBAL_HOOK__),
        !ii.isDisabled && ii.supportsFiber)
      )
        try {
          ((Jl = ii.inject(Yv)), (ge = ii));
        } catch (t) {}
    }
    var ii;
    hr.createRoot = function (t, e) {
      if (!vp(t)) throw Error(_(299));
      var a = !1,
        n = "",
        i = $m,
        l = Jm,
        s = Wm;
      return (
        e !== null &&
          e !== void 0 &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (i = e.onUncaughtError),
          e.onCaughtError !== void 0 && (l = e.onCaughtError),
          e.onRecoverableError !== void 0 && (s = e.onRecoverableError)),
        (e = F1(t, 1, !1, null, null, a, n, null, i, l, s, ng)),
        (t[Ri] = e.current),
        Hf(t),
        new Gf(e)
      );
    };
    hr.hydrateRoot = function (t, e, a) {
      if (!vp(t)) throw Error(_(299));
      var n = !1,
        i = "",
        l = $m,
        s = Jm,
        o = Wm,
        c = null;
      return (
        a !== null &&
          a !== void 0 &&
          (a.unstable_strictMode === !0 && (n = !0),
          a.identifierPrefix !== void 0 && (i = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (l = a.onUncaughtError),
          a.onCaughtError !== void 0 && (s = a.onCaughtError),
          a.onRecoverableError !== void 0 && (o = a.onRecoverableError),
          a.formState !== void 0 && (c = a.formState)),
        (e = F1(t, 1, !0, e, a != null ? a : null, n, i, c, l, s, o, ng)),
        (e.context = I1(null)),
        (a = e.current),
        (n = ye()),
        (n = Wu(n)),
        (i = Za(n)),
        (i.callback = null),
        Ka(a, i, n),
        (a = n),
        (e.current.lanes = a),
        Fl(e, a),
        ea(e),
        (t[Ri] = e.current),
        Hf(t),
        new dr(e)
      );
    };
    hr.version = "19.2.5";
  });
  var og = Ze(function (Uv, sg) {
    function lg() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function"
      )
        return;
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lg);
      } catch (t) {
        console.error(t);
      }
    }
    (lg(), (sg.exports = ig()));
  });
  var ke = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(t) {
      return (
        this.listeners.add(t),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(t), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  };
  var bb = class extends ke {
      #t;
      #e;
      #a;
      constructor() {
        super();
        this.#a = (t) => {
          if (typeof window < "u" && window.addEventListener) {
            let e = () => t();
            return (
              window.addEventListener("visibilitychange", e, !1),
              () => {
                window.removeEventListener("visibilitychange", e);
              }
            );
          }
          return;
        };
      }
      onSubscribe() {
        if (!this.#e) this.setEventListener(this.#a);
      }
      onUnsubscribe() {
        if (!this.hasListeners()) (this.#e?.(), (this.#e = void 0));
      }
      setEventListener(t) {
        ((this.#a = t),
          this.#e?.(),
          (this.#e = t((e) => {
            if (typeof e === "boolean") this.setFocused(e);
            else this.onFocus();
          })));
      }
      setFocused(t) {
        if (this.#t !== t) ((this.#t = t), this.onFocus());
      }
      onFocus() {
        let t = this.isFocused();
        this.listeners.forEach((e) => {
          e(t);
        });
      }
      isFocused() {
        if (typeof this.#t === "boolean") return this.#t;
        return globalThis.document?.visibilityState !== "hidden";
      }
    },
    Xn = new bb();
  var yb = {
      setTimeout: (t, e) => setTimeout(t, e),
      clearTimeout: (t) => clearTimeout(t),
      setInterval: (t, e) => setInterval(t, e),
      clearInterval: (t) => clearInterval(t),
    },
    vb = class {
      #t = yb;
      #e = !1;
      setTimeoutProvider(t) {
        this.#t = t;
      }
      setTimeout(t, e) {
        return this.#t.setTimeout(t, e);
      }
      clearTimeout(t) {
        this.#t.clearTimeout(t);
      }
      setInterval(t, e) {
        return this.#t.setInterval(t, e);
      }
      clearInterval(t) {
        this.#t.clearInterval(t);
      }
    },
    Ke = new vb();
  function Bd(t) {
    setTimeout(t, 0);
  }
  var Lr = typeof window > "u" || "Deno" in globalThis;
  function vt() {}
  function Gd(t, e) {
    return typeof t === "function" ? t(e) : t;
  }
  function Wi(t) {
    return typeof t === "number" && t >= 0 && t !== 1 / 0;
  }
  function Es(t, e) {
    return Math.max(t + (e || 0) - Date.now(), 0);
  }
  function Ye(t, e) {
    return typeof t === "function" ? t(e) : t;
  }
  function Ft(t, e) {
    return typeof t === "function" ? t(e) : t;
  }
  function Ts(t, e) {
    let {
      type: a = "all",
      exact: n,
      fetchStatus: i,
      predicate: l,
      queryKey: s,
      stale: o,
    } = t;
    if (s) {
      if (n) {
        if (e.queryHash !== Fi(s, e.options)) return !1;
      } else if (!pn(e.queryKey, s)) return !1;
    }
    if (a !== "all") {
      let c = e.isActive();
      if (a === "active" && !c) return !1;
      if (a === "inactive" && c) return !1;
    }
    if (typeof o === "boolean" && e.isStale() !== o) return !1;
    if (i && i !== e.state.fetchStatus) return !1;
    if (l && !l(e)) return !1;
    return !0;
  }
  function Cs(t, e) {
    let { exact: a, status: n, predicate: i, mutationKey: l } = t;
    if (l) {
      if (!e.options.mutationKey) return !1;
      if (a) {
        if (Ve(e.options.mutationKey) !== Ve(l)) return !1;
      } else if (!pn(e.options.mutationKey, l)) return !1;
    }
    if (n && e.state.status !== n) return !1;
    if (i && !i(e)) return !1;
    return !0;
  }
  function Fi(t, e) {
    return (e?.queryKeyHashFn || Ve)(t);
  }
  function Ve(t) {
    return JSON.stringify(t, (e, a) =>
      Qr(a)
        ? Object.keys(a)
            .sort()
            .reduce((n, i) => ((n[i] = a[i]), n), {})
        : a,
    );
  }
  function pn(t, e) {
    if (t === e) return !0;
    if (typeof t !== typeof e) return !1;
    if (t && e && typeof t === "object" && typeof e === "object")
      return Object.keys(e).every((a) => pn(t[a], e[a]));
    return !1;
  }
  var xb = Object.prototype.hasOwnProperty;
  function Gr(t, e, a = 0) {
    if (t === e) return t;
    if (a > 500) return e;
    let n = Qd(t) && Qd(e);
    if (!n && !(Qr(t) && Qr(e))) return e;
    let l = (n ? t : Object.keys(t)).length,
      s = n ? e : Object.keys(e),
      o = s.length,
      c = n ? Array(o) : {},
      u = 0;
    for (let d = 0; d < o; d++) {
      let b = n ? d : s[d],
        p = t[b],
        g = e[b];
      if (p === g) {
        if (((c[b] = p), n ? d < l : xb.call(t, b))) u++;
        continue;
      }
      if (
        p === null ||
        g === null ||
        typeof p !== "object" ||
        typeof g !== "object"
      ) {
        c[b] = g;
        continue;
      }
      let S = Gr(p, g, a + 1);
      if (((c[b] = S), S === p)) u++;
    }
    return l === o && u === l ? t : c;
  }
  function Zn(t, e) {
    if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
    for (let a in t) if (t[a] !== e[a]) return !1;
    return !0;
  }
  function Qd(t) {
    return Array.isArray(t) && t.length === Object.keys(t).length;
  }
  function Qr(t) {
    if (!Ld(t)) return !1;
    let e = t.constructor;
    if (e === void 0) return !0;
    let a = e.prototype;
    if (!Ld(a)) return !1;
    if (!a.hasOwnProperty("isPrototypeOf")) return !1;
    if (Object.getPrototypeOf(t) !== Object.prototype) return !1;
    return !0;
  }
  function Ld(t) {
    return Object.prototype.toString.call(t) === "[object Object]";
  }
  function Xd(t) {
    return new Promise((e) => {
      Ke.setTimeout(e, t);
    });
  }
  function Ii(t, e, a) {
    if (typeof a.structuralSharing === "function")
      return a.structuralSharing(t, e);
    else if (a.structuralSharing !== !1) return Gr(t, e);
    return e;
  }
  function Zd(t, e, a = 0) {
    let n = [...t, e];
    return a && n.length > a ? n.slice(1) : n;
  }
  function Kd(t, e, a = 0) {
    let n = [e, ...t];
    return a && n.length > a ? n.slice(0, -1) : n;
  }
  var Kn = Symbol();
  function zs(t, e) {
    if (!t.queryFn && e?.initialPromise) return () => e.initialPromise;
    if (!t.queryFn || t.queryFn === Kn)
      return () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));
    return t.queryFn;
  }
  function Vn(t, e) {
    if (typeof t === "function") return t(...e);
    return !!t;
  }
  function Vd(t, e, a) {
    let n = !1,
      i;
    return (
      Object.defineProperty(t, "signal", {
        enumerable: !0,
        get: () => {
          if (((i ??= e()), n)) return i;
          if (((n = !0), i.aborted)) a();
          else i.addEventListener("abort", a, { once: !0 });
          return i;
        },
      }),
      t
    );
  }
  var $e = (() => {
    let t = () => Lr;
    return {
      isServer() {
        return t();
      },
      setIsServer(e) {
        t = e;
      },
    };
  })();
  function Pi() {
    let t,
      e,
      a = new Promise((i, l) => {
        ((t = i), (e = l));
      });
    ((a.status = "pending"), a.catch(() => {}));
    function n(i) {
      (Object.assign(a, i), delete a.resolve, delete a.reject);
    }
    return (
      (a.resolve = (i) => {
        (n({ status: "fulfilled", value: i }), t(i));
      }),
      (a.reject = (i) => {
        (n({ status: "rejected", reason: i }), e(i));
      }),
      a
    );
  }
  var $d = Bd;
  function wb() {
    let t = [],
      e = 0,
      a = (o) => {
        o();
      },
      n = (o) => {
        o();
      },
      i = $d,
      l = (o) => {
        if (e) t.push(o);
        else
          i(() => {
            a(o);
          });
      },
      s = () => {
        let o = t;
        if (((t = []), o.length))
          i(() => {
            n(() => {
              o.forEach((c) => {
                a(c);
              });
            });
          });
      };
    return {
      batch: (o) => {
        let c;
        e++;
        try {
          c = o();
        } finally {
          if ((e--, !e)) s();
        }
        return c;
      },
      batchCalls:
        (o) =>
        (...c) => {
          l(() => {
            o(...c);
          });
        },
      schedule: l,
      setNotifyFunction: (o) => {
        a = o;
      },
      setBatchNotifyFunction: (o) => {
        n = o;
      },
      setScheduler: (o) => {
        i = o;
      },
    };
  }
  var nt = wb();
  var _b = class extends ke {
      #t = !0;
      #e;
      #a;
      constructor() {
        super();
        this.#a = (t) => {
          if (typeof window < "u" && window.addEventListener) {
            let e = () => t(!0),
              a = () => t(!1);
            return (
              window.addEventListener("online", e, !1),
              window.addEventListener("offline", a, !1),
              () => {
                (window.removeEventListener("online", e),
                  window.removeEventListener("offline", a));
              }
            );
          }
          return;
        };
      }
      onSubscribe() {
        if (!this.#e) this.setEventListener(this.#a);
      }
      onUnsubscribe() {
        if (!this.hasListeners()) (this.#e?.(), (this.#e = void 0));
      }
      setEventListener(t) {
        ((this.#a = t), this.#e?.(), (this.#e = t(this.setOnline.bind(this))));
      }
      setOnline(t) {
        if (this.#t !== t)
          ((this.#t = t),
            this.listeners.forEach((a) => {
              a(t);
            }));
      }
      isOnline() {
        return this.#t;
      }
    },
    $n = new _b();
  function Sb(t) {
    return Math.min(1000 * 2 ** t, 30000);
  }
  function Xr(t) {
    return (t ?? "online") === "online" ? $n.isOnline() : !0;
  }
  var Os = class extends Error {
    constructor(t) {
      super("CancelledError");
      ((this.revert = t?.revert), (this.silent = t?.silent));
    }
  };
  function js(t) {
    let e = !1,
      a = 0,
      n,
      i = Pi(),
      l = () => i.status !== "pending",
      s = (k) => {
        if (!l()) {
          let j = new Os(k);
          (p(j), t.onCancel?.(j));
        }
      },
      o = () => {
        e = !0;
      },
      c = () => {
        e = !1;
      },
      u = () =>
        Xn.isFocused() &&
        (t.networkMode === "always" || $n.isOnline()) &&
        t.canRun(),
      d = () => Xr(t.networkMode) && t.canRun(),
      b = (k) => {
        if (!l()) (n?.(), i.resolve(k));
      },
      p = (k) => {
        if (!l()) (n?.(), i.reject(k));
      },
      g = () =>
        new Promise((k) => {
          ((n = (j) => {
            if (l() || u()) k(j);
          }),
            t.onPause?.());
        }).then(() => {
          if (((n = void 0), !l())) t.onContinue?.();
        }),
      S = () => {
        if (l()) return;
        let k,
          j = a === 0 ? t.initialPromise : void 0;
        try {
          k = j ?? t.fn();
        } catch (h) {
          k = Promise.reject(h);
        }
        Promise.resolve(k)
          .then(b)
          .catch((h) => {
            if (l()) return;
            let f = t.retry ?? ($e.isServer() ? 0 : 3),
              m = t.retryDelay ?? Sb,
              w = typeof m === "function" ? m(a, h) : m,
              E =
                f === !0 ||
                (typeof f === "number" && a < f) ||
                (typeof f === "function" && f(a, h));
            if (e || !E) {
              p(h);
              return;
            }
            (a++,
              t.onFail?.(a, h),
              Xd(w)
                .then(() => (u() ? void 0 : g()))
                .then(() => {
                  if (e) p(h);
                  else S();
                }));
          });
      };
    return {
      promise: i,
      status: () => i.status,
      cancel: s,
      continue: () => (n?.(), i),
      cancelRetry: o,
      continueRetry: c,
      canStart: d,
      start: () => {
        if (d()) S();
        else g().then(S);
        return i;
      },
    };
  }
  var qs = class {
    #t;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      if ((this.clearGcTimeout(), Wi(this.gcTime)))
        this.#t = Ke.setTimeout(() => {
          this.optionalRemove();
        }, this.gcTime);
    }
    updateGcTime(t) {
      this.gcTime = Math.max(
        this.gcTime || 0,
        t ?? ($e.isServer() ? 1 / 0 : 300000),
      );
    }
    clearGcTimeout() {
      if (this.#t !== void 0) (Ke.clearTimeout(this.#t), (this.#t = void 0));
    }
  };
  function Wd(t) {
    return {
      onFetch: (e, a) => {
        let n = e.options,
          i = e.fetchOptions?.meta?.fetchMore?.direction,
          l = e.state.data?.pages || [],
          s = e.state.data?.pageParams || [],
          o = { pages: [], pageParams: [] },
          c = 0,
          u = async () => {
            let d = !1,
              b = (S) => {
                Vd(
                  S,
                  () => e.signal,
                  () => (d = !0),
                );
              },
              p = zs(e.options, e.fetchOptions),
              g = async (S, k, j) => {
                if (d) return Promise.reject(e.signal.reason);
                if (k == null && S.pages.length) return Promise.resolve(S);
                let f = (() => {
                    let R = {
                      client: e.client,
                      queryKey: e.queryKey,
                      pageParam: k,
                      direction: j ? "backward" : "forward",
                      meta: e.options.meta,
                    };
                    return (b(R), R);
                  })(),
                  m = await p(f),
                  { maxPages: w } = e.options,
                  E = j ? Kd : Zd;
                return {
                  pages: E(S.pages, m, w),
                  pageParams: E(S.pageParams, k, w),
                };
              };
            if (i && l.length) {
              let S = i === "backward",
                k = S ? Nb : Jd,
                j = { pages: l, pageParams: s },
                h = k(n, j);
              o = await g(j, h, S);
            } else {
              let S = t ?? l.length;
              do {
                let k = c === 0 ? (s[0] ?? n.initialPageParam) : Jd(n, o);
                if (c > 0 && k == null) break;
                ((o = await g(o, k)), c++);
              } while (c < S);
            }
            return o;
          };
        if (e.options.persister)
          e.fetchFn = () =>
            e.options.persister?.(
              u,
              {
                client: e.client,
                queryKey: e.queryKey,
                meta: e.options.meta,
                signal: e.signal,
              },
              a,
            );
        else e.fetchFn = u;
      },
    };
  }
  function Jd(t, { pages: e, pageParams: a }) {
    let n = e.length - 1;
    return e.length > 0 ? t.getNextPageParam(e[n], e, a[n], a) : void 0;
  }
  function Nb(t, { pages: e, pageParams: a }) {
    return e.length > 0 ? t.getPreviousPageParam?.(e[0], e, a[0], a) : void 0;
  }
  var Pd = class extends qs {
    #t;
    #e;
    #a;
    #n;
    #l;
    #i;
    #o;
    #s;
    constructor(t) {
      super();
      ((this.#s = !1),
        (this.#o = t.defaultOptions),
        this.setOptions(t.options),
        (this.observers = []),
        (this.#l = t.client),
        (this.#n = this.#l.getQueryCache()),
        (this.queryKey = t.queryKey),
        (this.queryHash = t.queryHash),
        (this.#e = Id(this.options)),
        (this.state = t.state ?? this.#e),
        this.scheduleGc());
    }
    get meta() {
      return this.options.meta;
    }
    get queryType() {
      return this.#t;
    }
    get promise() {
      return this.#i?.promise;
    }
    setOptions(t) {
      if (((this.options = { ...this.#o, ...t }), t?._type)) this.#t = t._type;
      if (
        (this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0)
      ) {
        let e = Id(this.options);
        if (e.data !== void 0)
          (this.setState(Fd(e.data, e.dataUpdatedAt)), (this.#e = e));
      }
    }
    optionalRemove() {
      if (!this.observers.length && this.state.fetchStatus === "idle")
        this.#n.remove(this);
    }
    setData(t, e) {
      let a = Ii(this.state.data, t, this.options);
      return (
        this.#r({
          data: a,
          type: "success",
          dataUpdatedAt: e?.updatedAt,
          manual: e?.manual,
        }),
        a
      );
    }
    setState(t) {
      this.#r({ type: "setState", state: t });
    }
    cancel(t) {
      let e = this.#i?.promise;
      return (this.#i?.cancel(t), e ? e.then(vt).catch(vt) : Promise.resolve());
    }
    destroy() {
      (super.destroy(), this.cancel({ silent: !0 }));
    }
    get resetState() {
      return this.#e;
    }
    reset() {
      (this.destroy(), this.setState(this.resetState));
    }
    isActive() {
      return this.observers.some((t) => Ft(t.options.enabled, this) !== !1);
    }
    isDisabled() {
      if (this.getObserversCount() > 0) return !this.isActive();
      return this.options.queryFn === Kn || !this.isFetched();
    }
    isFetched() {
      return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
    }
    isStatic() {
      if (this.getObserversCount() > 0)
        return this.observers.some(
          (t) => Ye(t.options.staleTime, this) === "static",
        );
      return !1;
    }
    isStale() {
      if (this.getObserversCount() > 0)
        return this.observers.some((t) => t.getCurrentResult().isStale);
      return this.state.data === void 0 || this.state.isInvalidated;
    }
    isStaleByTime(t = 0) {
      if (this.state.data === void 0) return !0;
      if (t === "static") return !1;
      if (this.state.isInvalidated) return !0;
      return !Es(this.state.dataUpdatedAt, t);
    }
    onFocus() {
      (this.observers
        .find((e) => e.shouldFetchOnWindowFocus())
        ?.refetch({ cancelRefetch: !1 }),
        this.#i?.continue());
    }
    onOnline() {
      (this.observers
        .find((e) => e.shouldFetchOnReconnect())
        ?.refetch({ cancelRefetch: !1 }),
        this.#i?.continue());
    }
    addObserver(t) {
      if (!this.observers.includes(t))
        (this.observers.push(t),
          this.clearGcTimeout(),
          this.#n.notify({ type: "observerAdded", query: this, observer: t }));
    }
    removeObserver(t) {
      if (this.observers.includes(t)) {
        if (
          ((this.observers = this.observers.filter((e) => e !== t)),
          !this.observers.length)
        ) {
          if (this.#i)
            if (this.#s || this.#u()) this.#i.cancel({ revert: !0 });
            else this.#i.cancelRetry();
          this.scheduleGc();
        }
        this.#n.notify({ type: "observerRemoved", query: this, observer: t });
      }
    }
    getObserversCount() {
      return this.observers.length;
    }
    #u() {
      return (
        this.state.fetchStatus === "paused" && this.state.status === "pending"
      );
    }
    invalidate() {
      if (!this.state.isInvalidated) this.#r({ type: "invalidate" });
    }
    async fetch(t, e) {
      if (
        this.state.fetchStatus !== "idle" &&
        this.#i?.status() !== "rejected"
      ) {
        if (this.state.data !== void 0 && e?.cancelRefetch)
          this.cancel({ silent: !0 });
        else if (this.#i) return (this.#i.continueRetry(), this.#i.promise);
      }
      if (t) this.setOptions(t);
      if (!this.options.queryFn) {
        let c = this.observers.find((u) => u.options.queryFn);
        if (c) this.setOptions(c.options);
      }
      let a = new AbortController(),
        n = (c) => {
          Object.defineProperty(c, "signal", {
            enumerable: !0,
            get: () => ((this.#s = !0), a.signal),
          });
        },
        i = () => {
          let c = zs(this.options, e),
            d = (() => {
              let b = {
                client: this.#l,
                queryKey: this.queryKey,
                meta: this.meta,
              };
              return (n(b), b);
            })();
          if (((this.#s = !1), this.options.persister))
            return this.options.persister(c, d, this);
          return c(d);
        },
        s = (() => {
          let c = {
            fetchOptions: e,
            options: this.options,
            queryKey: this.queryKey,
            client: this.#l,
            state: this.state,
            fetchFn: i,
          };
          return (n(c), c);
        })();
      if (
        ((this.#t === "infinite"
          ? Wd(this.options.pages)
          : this.options.behavior
        )?.onFetch(s, this),
        (this.#a = this.state),
        this.state.fetchStatus === "idle" ||
          this.state.fetchMeta !== s.fetchOptions?.meta)
      )
        this.#r({ type: "fetch", meta: s.fetchOptions?.meta });
      this.#i = js({
        initialPromise: e?.initialPromise,
        fn: s.fetchFn,
        onCancel: (c) => {
          if (c instanceof Os && c.revert)
            this.setState({ ...this.#a, fetchStatus: "idle" });
          a.abort();
        },
        onFail: (c, u) => {
          this.#r({ type: "failed", failureCount: c, error: u });
        },
        onPause: () => {
          this.#r({ type: "pause" });
        },
        onContinue: () => {
          this.#r({ type: "continue" });
        },
        retry: s.options.retry,
        retryDelay: s.options.retryDelay,
        networkMode: s.options.networkMode,
        canRun: () => !0,
      });
      try {
        let c = await this.#i.start();
        if (c === void 0) throw Error(`${this.queryHash} data is undefined`);
        return (
          this.setData(c),
          this.#n.config.onSuccess?.(c, this),
          this.#n.config.onSettled?.(c, this.state.error, this),
          c
        );
      } catch (c) {
        if (c instanceof Os) {
          if (c.silent) return this.#i.promise;
          else if (c.revert) {
            if (this.state.data === void 0) throw c;
            return this.state.data;
          }
        }
        throw (
          this.#r({ type: "error", error: c }),
          this.#n.config.onError?.(c, this),
          this.#n.config.onSettled?.(this.state.data, c, this),
          c
        );
      } finally {
        this.scheduleGc();
      }
    }
    #r(t) {
      let e = (a) => {
        switch (t.type) {
          case "failed":
            return {
              ...a,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error,
            };
          case "pause":
            return { ...a, fetchStatus: "paused" };
          case "continue":
            return { ...a, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...a,
              ...Zr(a.data, this.options),
              fetchMeta: t.meta ?? null,
            };
          case "success":
            let n = {
              ...a,
              ...Fd(t.data, t.dataUpdatedAt),
              dataUpdateCount: a.dataUpdateCount + 1,
              ...(!t.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
            return ((this.#a = t.manual ? n : void 0), n);
          case "error":
            let i = t.error;
            return {
              ...a,
              error: i,
              errorUpdateCount: a.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: a.fetchFailureCount + 1,
              fetchFailureReason: i,
              fetchStatus: "idle",
              status: "error",
              isInvalidated: !0,
            };
          case "invalidate":
            return { ...a, isInvalidated: !0 };
          case "setState":
            return { ...a, ...t.state };
        }
      };
      ((this.state = e(this.state)),
        nt.batch(() => {
          (this.observers.forEach((a) => {
            a.onQueryUpdate();
          }),
            this.#n.notify({ query: this, type: "updated", action: t }));
        }));
    }
  };
  function Zr(t, e) {
    return {
      fetchFailureCount: 0,
      fetchFailureReason: null,
      fetchStatus: Xr(e.networkMode) ? "fetching" : "paused",
      ...(t === void 0 && { error: null, status: "pending" }),
    };
  }
  function Fd(t, e) {
    return {
      data: t,
      dataUpdatedAt: e ?? Date.now(),
      error: null,
      isInvalidated: !1,
      status: "success",
    };
  }
  function Id(t) {
    let e =
        typeof t.initialData === "function" ? t.initialData() : t.initialData,
      a = e !== void 0,
      n = a
        ? typeof t.initialDataUpdatedAt === "function"
          ? t.initialDataUpdatedAt()
          : t.initialDataUpdatedAt
        : 0;
    return {
      data: e,
      dataUpdateCount: 0,
      dataUpdatedAt: a ? (n ?? Date.now()) : 0,
      error: null,
      errorUpdateCount: 0,
      errorUpdatedAt: 0,
      fetchFailureCount: 0,
      fetchFailureReason: null,
      fetchMeta: null,
      isInvalidated: !1,
      status: a ? "success" : "pending",
      fetchStatus: "idle",
    };
  }
  var Vr = class extends ke {
    constructor(t, e) {
      super();
      ((this.options = e),
        (this.#t = t),
        (this.#s = null),
        (this.#o = Pi()),
        this.bindMethods(),
        this.setOptions(e));
    }
    #t;
    #e = void 0;
    #a = void 0;
    #n = void 0;
    #l;
    #i;
    #o;
    #s;
    #u;
    #r;
    #p;
    #f;
    #d;
    #c;
    #m = new Set();
    bindMethods() {
      this.refetch = this.refetch.bind(this);
    }
    onSubscribe() {
      if (this.listeners.size === 1) {
        if ((this.#e.addObserver(this), th(this.#e, this.options))) this.#h();
        else this.updateResult();
        this.#v();
      }
    }
    onUnsubscribe() {
      if (!this.hasListeners()) this.destroy();
    }
    shouldFetchOnReconnect() {
      return Kr(this.#e, this.options, this.options.refetchOnReconnect);
    }
    shouldFetchOnWindowFocus() {
      return Kr(this.#e, this.options, this.options.refetchOnWindowFocus);
    }
    destroy() {
      ((this.listeners = new Set()),
        this.#x(),
        this.#w(),
        this.#e.removeObserver(this));
    }
    setOptions(t) {
      let e = this.options,
        a = this.#e;
      if (
        ((this.options = this.#t.defaultQueryOptions(t)),
        this.options.enabled !== void 0 &&
          typeof this.options.enabled !== "boolean" &&
          typeof this.options.enabled !== "function" &&
          typeof Ft(this.options.enabled, this.#e) !== "boolean")
      )
        throw Error(
          "Expected enabled to be a boolean or a callback that returns a boolean",
        );
      if (
        (this.#_(),
        this.#e.setOptions(this.options),
        e._defaulted && !Zn(this.options, e))
      )
        this.#t
          .getQueryCache()
          .notify({
            type: "observerOptionsUpdated",
            query: this.#e,
            observer: this,
          });
      let n = this.hasListeners();
      if (n && eh(this.#e, a, this.options, e)) this.#h();
      if (
        (this.updateResult(),
        n &&
          (this.#e !== a ||
            Ft(this.options.enabled, this.#e) !== Ft(e.enabled, this.#e) ||
            Ye(this.options.staleTime, this.#e) !== Ye(e.staleTime, this.#e)))
      )
        this.#g();
      let i = this.#b();
      if (
        n &&
        (this.#e !== a ||
          Ft(this.options.enabled, this.#e) !== Ft(e.enabled, this.#e) ||
          i !== this.#c)
      )
        this.#y(i);
    }
    getOptimisticResult(t) {
      let e = this.#t.getQueryCache().build(this.#t, t),
        a = this.createResult(e, t);
      if (Mb(this, a))
        ((this.#n = a), (this.#i = this.options), (this.#l = this.#e.state));
      return a;
    }
    getCurrentResult() {
      return this.#n;
    }
    trackResult(t, e) {
      return new Proxy(t, {
        get: (a, n) => {
          if ((this.trackProp(n), e?.(n), n === "promise")) {
            if (
              (this.trackProp("data"),
              !this.options.experimental_prefetchInRender &&
                this.#o.status === "pending")
            )
              this.#o.reject(
                Error(
                  "experimental_prefetchInRender feature flag is not enabled",
                ),
              );
          }
          return Reflect.get(a, n);
        },
      });
    }
    trackProp(t) {
      this.#m.add(t);
    }
    getCurrentQuery() {
      return this.#e;
    }
    refetch({ ...t } = {}) {
      return this.fetch({ ...t });
    }
    fetchOptimistic(t) {
      let e = this.#t.defaultQueryOptions(t),
        a = this.#t.getQueryCache().build(this.#t, e);
      return a.fetch().then(() => this.createResult(a, e));
    }
    fetch(t) {
      return this.#h({ ...t, cancelRefetch: t.cancelRefetch ?? !0 }).then(
        () => (this.updateResult(), this.#n),
      );
    }
    #h(t) {
      this.#_();
      let e = this.#e.fetch(this.options, t);
      if (!t?.throwOnError) e = e.catch(vt);
      return e;
    }
    #g() {
      this.#x();
      let t = Ye(this.options.staleTime, this.#e);
      if ($e.isServer() || this.#n.isStale || !Wi(t)) return;
      let a = Es(this.#n.dataUpdatedAt, t) + 1;
      this.#f = Ke.setTimeout(() => {
        if (!this.#n.isStale) this.updateResult();
      }, a);
    }
    #b() {
      return (
        (typeof this.options.refetchInterval === "function"
          ? this.options.refetchInterval(this.#e)
          : this.options.refetchInterval) ?? !1
      );
    }
    #y(t) {
      if (
        (this.#w(),
        (this.#c = t),
        $e.isServer() ||
          Ft(this.options.enabled, this.#e) === !1 ||
          !Wi(this.#c) ||
          this.#c === 0)
      )
        return;
      this.#d = Ke.setInterval(() => {
        if (this.options.refetchIntervalInBackground || Xn.isFocused())
          this.#h();
      }, this.#c);
    }
    #v() {
      (this.#g(), this.#y(this.#b()));
    }
    #x() {
      if (this.#f !== void 0) (Ke.clearTimeout(this.#f), (this.#f = void 0));
    }
    #w() {
      if (this.#d !== void 0) (Ke.clearInterval(this.#d), (this.#d = void 0));
    }
    createResult(t, e) {
      let a = this.#e,
        n = this.options,
        i = this.#n,
        l = this.#l,
        s = this.#i,
        c = t !== a ? t.state : this.#a,
        { state: u } = t,
        d = { ...u },
        b = !1,
        p;
      if (e._optimisticResults) {
        let N = this.hasListeners(),
          C = !N && th(t, e),
          A = N && eh(t, a, e, n);
        if (C || A) d = { ...d, ...Zr(u.data, t.options) };
        if (e._optimisticResults === "isRestoring") d.fetchStatus = "idle";
      }
      let { error: g, errorUpdatedAt: S, status: k } = d;
      p = d.data;
      let j = !1;
      if (e.placeholderData !== void 0 && p === void 0 && k === "pending") {
        let N;
        if (i?.isPlaceholderData && e.placeholderData === s?.placeholderData)
          ((N = i.data), (j = !0));
        else
          N =
            typeof e.placeholderData === "function"
              ? e.placeholderData(this.#p?.state.data, this.#p)
              : e.placeholderData;
        if (N !== void 0) ((k = "success"), (p = Ii(i?.data, N, e)), (b = !0));
      }
      if (e.select && p !== void 0 && !j)
        if (i && p === l?.data && e.select === this.#u) p = this.#r;
        else
          try {
            ((this.#u = e.select),
              (p = e.select(p)),
              (p = Ii(i?.data, p, e)),
              (this.#r = p),
              (this.#s = null));
          } catch (N) {
            this.#s = N;
          }
      if (this.#s)
        ((g = this.#s), (p = this.#r), (S = Date.now()), (k = "error"));
      let h = d.fetchStatus === "fetching",
        f = k === "pending",
        m = k === "error",
        w = f && h,
        E = p !== void 0,
        T = {
          status: k,
          fetchStatus: d.fetchStatus,
          isPending: f,
          isSuccess: k === "success",
          isError: m,
          isInitialLoading: w,
          isLoading: w,
          data: p,
          dataUpdatedAt: d.dataUpdatedAt,
          error: g,
          errorUpdatedAt: S,
          failureCount: d.fetchFailureCount,
          failureReason: d.fetchFailureReason,
          errorUpdateCount: d.errorUpdateCount,
          isFetched: t.isFetched(),
          isFetchedAfterMount:
            d.dataUpdateCount > c.dataUpdateCount ||
            d.errorUpdateCount > c.errorUpdateCount,
          isFetching: h,
          isRefetching: h && !f,
          isLoadingError: m && !E,
          isPaused: d.fetchStatus === "paused",
          isPlaceholderData: b,
          isRefetchError: m && E,
          isStale: $r(t, e),
          refetch: this.refetch,
          promise: this.#o,
          isEnabled: Ft(e.enabled, t) !== !1,
        };
      if (this.options.experimental_prefetchInRender) {
        let N = T.data !== void 0,
          C = T.status === "error" && !N,
          A = (G) => {
            if (C) G.reject(T.error);
            else if (N) G.resolve(T.data);
          },
          y = () => {
            let G = (this.#o = T.promise = Pi());
            A(G);
          },
          z = this.#o;
        switch (z.status) {
          case "pending":
            if (t.queryHash === a.queryHash) A(z);
            break;
          case "fulfilled":
            if (C || T.data !== z.value) y();
            break;
          case "rejected":
            if (!C || T.error !== z.reason) y();
            break;
        }
      }
      return T;
    }
    updateResult() {
      let t = this.#n,
        e = this.createResult(this.#e, this.options);
      if (
        ((this.#l = this.#e.state),
        (this.#i = this.options),
        this.#l.data !== void 0)
      )
        this.#p = this.#e;
      if (Zn(e, t)) return;
      this.#n = e;
      let a = () => {
        if (!t) return !0;
        let { notifyOnChangeProps: n } = this.options,
          i = typeof n === "function" ? n() : n;
        if (i === "all" || (!i && !this.#m.size)) return !0;
        let l = new Set(i ?? this.#m);
        if (this.options.throwOnError) l.add("error");
        return Object.keys(this.#n).some((s) => {
          let o = s;
          return this.#n[o] !== t[o] && l.has(o);
        });
      };
      this.#S({ listeners: a() });
    }
    #_() {
      let t = this.#t.getQueryCache().build(this.#t, this.options);
      if (t === this.#e) return;
      let e = this.#e;
      if (((this.#e = t), (this.#a = t.state), this.hasListeners()))
        (e?.removeObserver(this), t.addObserver(this));
    }
    onQueryUpdate() {
      if ((this.updateResult(), this.hasListeners())) this.#v();
    }
    #S(t) {
      nt.batch(() => {
        if (t.listeners)
          this.listeners.forEach((e) => {
            e(this.#n);
          });
        this.#t
          .getQueryCache()
          .notify({ query: this.#e, type: "observerResultsUpdated" });
      });
    }
  };
  function kb(t, e) {
    return (
      Ft(e.enabled, t) !== !1 &&
      t.state.data === void 0 &&
      !(t.state.status === "error" && Ft(e.retryOnMount, t) === !1)
    );
  }
  function th(t, e) {
    return kb(t, e) || (t.state.data !== void 0 && Kr(t, e, e.refetchOnMount));
  }
  function Kr(t, e, a) {
    if (Ft(e.enabled, t) !== !1 && Ye(e.staleTime, t) !== "static") {
      let n = typeof a === "function" ? a(t) : a;
      return n === "always" || (n !== !1 && $r(t, e));
    }
    return !1;
  }
  function eh(t, e, a, n) {
    return (
      (t !== e || Ft(n.enabled, t) === !1) &&
      (!a.suspense || t.state.status !== "error") &&
      $r(t, a)
    );
  }
  function $r(t, e) {
    return Ft(e.enabled, t) !== !1 && t.isStaleByTime(Ye(e.staleTime, t));
  }
  function Mb(t, e) {
    if (!Zn(t.getCurrentResult(), e)) return !0;
    return !1;
  }
  var ah = class extends qs {
    #t;
    #e;
    #a;
    #n;
    constructor(t) {
      super();
      ((this.#t = t.client),
        (this.mutationId = t.mutationId),
        (this.#a = t.mutationCache),
        (this.#e = []),
        (this.state = t.state || Jr()),
        this.setOptions(t.options),
        this.scheduleGc());
    }
    setOptions(t) {
      ((this.options = t), this.updateGcTime(this.options.gcTime));
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(t) {
      if (!this.#e.includes(t))
        (this.#e.push(t),
          this.clearGcTimeout(),
          this.#a.notify({
            type: "observerAdded",
            mutation: this,
            observer: t,
          }));
    }
    removeObserver(t) {
      ((this.#e = this.#e.filter((e) => e !== t)),
        this.scheduleGc(),
        this.#a.notify({
          type: "observerRemoved",
          mutation: this,
          observer: t,
        }));
    }
    optionalRemove() {
      if (!this.#e.length)
        if (this.state.status === "pending") this.scheduleGc();
        else this.#a.remove(this);
    }
    continue() {
      return this.#n?.continue() ?? this.execute(this.state.variables);
    }
    async execute(t) {
      let e = () => {
          this.#l({ type: "continue" });
        },
        a = {
          client: this.#t,
          meta: this.options.meta,
          mutationKey: this.options.mutationKey,
        };
      this.#n = js({
        fn: () => {
          if (!this.options.mutationFn)
            return Promise.reject(Error("No mutationFn found"));
          return this.options.mutationFn(t, a);
        },
        onFail: (l, s) => {
          this.#l({ type: "failed", failureCount: l, error: s });
        },
        onPause: () => {
          this.#l({ type: "pause" });
        },
        onContinue: e,
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => this.#a.canRun(this),
      });
      let n = this.state.status === "pending",
        i = !this.#n.canStart();
      try {
        if (n) e();
        else {
          if (
            (this.#l({ type: "pending", variables: t, isPaused: i }),
            this.#a.config.onMutate)
          )
            await this.#a.config.onMutate(t, this, a);
          let s = await this.options.onMutate?.(t, a);
          if (s !== this.state.context)
            this.#l({ type: "pending", context: s, variables: t, isPaused: i });
        }
        let l = await this.#n.start();
        return (
          await this.#a.config.onSuccess?.(l, t, this.state.context, this, a),
          await this.options.onSuccess?.(l, t, this.state.context, a),
          await this.#a.config.onSettled?.(
            l,
            null,
            this.state.variables,
            this.state.context,
            this,
            a,
          ),
          await this.options.onSettled?.(l, null, t, this.state.context, a),
          this.#l({ type: "success", data: l }),
          l
        );
      } catch (l) {
        try {
          await this.#a.config.onError?.(l, t, this.state.context, this, a);
        } catch (s) {
          Promise.reject(s);
        }
        try {
          await this.options.onError?.(l, t, this.state.context, a);
        } catch (s) {
          Promise.reject(s);
        }
        try {
          await this.#a.config.onSettled?.(
            void 0,
            l,
            this.state.variables,
            this.state.context,
            this,
            a,
          );
        } catch (s) {
          Promise.reject(s);
        }
        try {
          await this.options.onSettled?.(void 0, l, t, this.state.context, a);
        } catch (s) {
          Promise.reject(s);
        }
        throw (this.#l({ type: "error", error: l }), l);
      } finally {
        this.#a.runNext(this);
      }
    }
    #l(t) {
      let e = (a) => {
        switch (t.type) {
          case "failed":
            return {
              ...a,
              failureCount: t.failureCount,
              failureReason: t.error,
            };
          case "pause":
            return { ...a, isPaused: !0 };
          case "continue":
            return { ...a, isPaused: !1 };
          case "pending":
            return {
              ...a,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...a,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...a,
              data: void 0,
              error: t.error,
              failureCount: a.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      ((this.state = e(this.state)),
        nt.batch(() => {
          (this.#e.forEach((a) => {
            a.onMutationUpdate(t);
          }),
            this.#a.notify({ mutation: this, type: "updated", action: t }));
        }));
    }
  };
  function Jr() {
    return {
      context: void 0,
      data: void 0,
      error: null,
      failureCount: 0,
      failureReason: null,
      isPaused: !1,
      status: "idle",
      variables: void 0,
      submittedAt: 0,
    };
  }
  var nh = class extends ke {
    constructor(t = {}) {
      super();
      ((this.config = t),
        (this.#t = new Set()),
        (this.#e = new Map()),
        (this.#a = 0));
    }
    #t;
    #e;
    #a;
    build(t, e, a) {
      let n = new ah({
        client: t,
        mutationCache: this,
        mutationId: ++this.#a,
        options: t.defaultMutationOptions(e),
        state: a,
      });
      return (this.add(n), n);
    }
    add(t) {
      this.#t.add(t);
      let e = As(t);
      if (typeof e === "string") {
        let a = this.#e.get(e);
        if (a) a.push(t);
        else this.#e.set(e, [t]);
      }
      this.notify({ type: "added", mutation: t });
    }
    remove(t) {
      if (this.#t.delete(t)) {
        let e = As(t);
        if (typeof e === "string") {
          let a = this.#e.get(e);
          if (a) {
            if (a.length > 1) {
              let n = a.indexOf(t);
              if (n !== -1) a.splice(n, 1);
            } else if (a[0] === t) this.#e.delete(e);
          }
        }
      }
      this.notify({ type: "removed", mutation: t });
    }
    canRun(t) {
      let e = As(t);
      if (typeof e === "string") {
        let n = this.#e.get(e)?.find((i) => i.state.status === "pending");
        return !n || n === t;
      } else return !0;
    }
    runNext(t) {
      let e = As(t);
      if (typeof e === "string")
        return (
          this.#e
            .get(e)
            ?.find((n) => n !== t && n.state.isPaused)
            ?.continue() ?? Promise.resolve()
        );
      else return Promise.resolve();
    }
    clear() {
      nt.batch(() => {
        (this.#t.forEach((t) => {
          this.notify({ type: "removed", mutation: t });
        }),
          this.#t.clear(),
          this.#e.clear());
      });
    }
    getAll() {
      return Array.from(this.#t);
    }
    find(t) {
      let e = { exact: !0, ...t };
      return this.getAll().find((a) => Cs(e, a));
    }
    findAll(t = {}) {
      return this.getAll().filter((e) => Cs(t, e));
    }
    notify(t) {
      nt.batch(() => {
        this.listeners.forEach((e) => {
          e(t);
        });
      });
    }
    resumePausedMutations() {
      let t = this.getAll().filter((e) => e.state.isPaused);
      return nt.batch(() => Promise.all(t.map((e) => e.continue().catch(vt))));
    }
  };
  function As(t) {
    return t.options.scope?.id;
  }
  var Wr = class extends ke {
    #t;
    #e = void 0;
    #a;
    #n;
    constructor(t, e) {
      super();
      ((this.#t = t), this.setOptions(e), this.bindMethods(), this.#l());
    }
    bindMethods() {
      ((this.mutate = this.mutate.bind(this)),
        (this.reset = this.reset.bind(this)));
    }
    setOptions(t) {
      let e = this.options;
      if (
        ((this.options = this.#t.defaultMutationOptions(t)),
        !Zn(this.options, e))
      )
        this.#t
          .getMutationCache()
          .notify({
            type: "observerOptionsUpdated",
            mutation: this.#a,
            observer: this,
          });
      if (
        e?.mutationKey &&
        this.options.mutationKey &&
        Ve(e.mutationKey) !== Ve(this.options.mutationKey)
      )
        this.reset();
      else if (this.#a?.state.status === "pending")
        this.#a.setOptions(this.options);
    }
    onUnsubscribe() {
      if (!this.hasListeners()) this.#a?.removeObserver(this);
    }
    onMutationUpdate(t) {
      (this.#l(), this.#i(t));
    }
    getCurrentResult() {
      return this.#e;
    }
    reset() {
      (this.#a?.removeObserver(this), (this.#a = void 0), this.#l(), this.#i());
    }
    mutate(t, e) {
      return (
        (this.#n = e),
        this.#a?.removeObserver(this),
        (this.#a = this.#t.getMutationCache().build(this.#t, this.options)),
        this.#a.addObserver(this),
        this.#a.execute(t)
      );
    }
    #l() {
      let t = this.#a?.state ?? Jr();
      this.#e = {
        ...t,
        isPending: t.status === "pending",
        isSuccess: t.status === "success",
        isError: t.status === "error",
        isIdle: t.status === "idle",
        mutate: this.mutate,
        reset: this.reset,
      };
    }
    #i(t) {
      nt.batch(() => {
        if (this.#n && this.hasListeners()) {
          let e = this.#e.variables,
            a = this.#e.context,
            n = {
              client: this.#t,
              meta: this.options.meta,
              mutationKey: this.options.mutationKey,
            };
          if (t?.type === "success") {
            try {
              this.#n.onSuccess?.(t.data, e, a, n);
            } catch (i) {
              Promise.reject(i);
            }
            try {
              this.#n.onSettled?.(t.data, null, e, a, n);
            } catch (i) {
              Promise.reject(i);
            }
          } else if (t?.type === "error") {
            try {
              this.#n.onError?.(t.error, e, a, n);
            } catch (i) {
              Promise.reject(i);
            }
            try {
              this.#n.onSettled?.(void 0, t.error, e, a, n);
            } catch (i) {
              Promise.reject(i);
            }
          }
        }
        this.listeners.forEach((e) => {
          e(this.#e);
        });
      });
    }
  };
  var ih = class extends ke {
    constructor(t = {}) {
      super();
      ((this.config = t), (this.#t = new Map()));
    }
    #t;
    build(t, e, a) {
      let n = e.queryKey,
        i = e.queryHash ?? Fi(n, e),
        l = this.get(i);
      if (!l)
        ((l = new Pd({
          client: t,
          queryKey: n,
          queryHash: i,
          options: t.defaultQueryOptions(e),
          state: a,
          defaultOptions: t.getQueryDefaults(n),
        })),
          this.add(l));
      return l;
    }
    add(t) {
      if (!this.#t.has(t.queryHash))
        (this.#t.set(t.queryHash, t), this.notify({ type: "added", query: t }));
    }
    remove(t) {
      let e = this.#t.get(t.queryHash);
      if (e) {
        if ((t.destroy(), e === t)) this.#t.delete(t.queryHash);
        this.notify({ type: "removed", query: t });
      }
    }
    clear() {
      nt.batch(() => {
        this.getAll().forEach((t) => {
          this.remove(t);
        });
      });
    }
    get(t) {
      return this.#t.get(t);
    }
    getAll() {
      return [...this.#t.values()];
    }
    find(t) {
      let e = { exact: !0, ...t };
      return this.getAll().find((a) => Ts(e, a));
    }
    findAll(t = {}) {
      let e = this.getAll();
      return Object.keys(t).length > 0 ? e.filter((a) => Ts(t, a)) : e;
    }
    notify(t) {
      nt.batch(() => {
        this.listeners.forEach((e) => {
          e(t);
        });
      });
    }
    onFocus() {
      nt.batch(() => {
        this.getAll().forEach((t) => {
          t.onFocus();
        });
      });
    }
    onOnline() {
      nt.batch(() => {
        this.getAll().forEach((t) => {
          t.onOnline();
        });
      });
    }
  };
  var Fr = class {
    #t;
    #e;
    #a;
    #n;
    #l;
    #i;
    #o;
    #s;
    constructor(t = {}) {
      ((this.#t = t.queryCache || new ih()),
        (this.#e = t.mutationCache || new nh()),
        (this.#a = t.defaultOptions || {}),
        (this.#n = new Map()),
        (this.#l = new Map()),
        (this.#i = 0));
    }
    mount() {
      if ((this.#i++, this.#i !== 1)) return;
      ((this.#o = Xn.subscribe(async (t) => {
        if (t) (await this.resumePausedMutations(), this.#t.onFocus());
      })),
        (this.#s = $n.subscribe(async (t) => {
          if (t) (await this.resumePausedMutations(), this.#t.onOnline());
        })));
    }
    unmount() {
      if ((this.#i--, this.#i !== 0)) return;
      (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0));
    }
    isFetching(t) {
      return this.#t.findAll({ ...t, fetchStatus: "fetching" }).length;
    }
    isMutating(t) {
      return this.#e.findAll({ ...t, status: "pending" }).length;
    }
    getQueryData(t) {
      let e = this.defaultQueryOptions({ queryKey: t });
      return this.#t.get(e.queryHash)?.state.data;
    }
    ensureQueryData(t) {
      let e = this.defaultQueryOptions(t),
        a = this.#t.build(this, e),
        n = a.state.data;
      if (n === void 0) return this.fetchQuery(t);
      if (t.revalidateIfStale && a.isStaleByTime(Ye(e.staleTime, a)))
        this.prefetchQuery(e);
      return Promise.resolve(n);
    }
    getQueriesData(t) {
      return this.#t.findAll(t).map(({ queryKey: e, state: a }) => {
        let n = a.data;
        return [e, n];
      });
    }
    setQueryData(t, e, a) {
      let n = this.defaultQueryOptions({ queryKey: t }),
        l = this.#t.get(n.queryHash)?.state.data,
        s = Gd(e, l);
      if (s === void 0) return;
      return this.#t.build(this, n).setData(s, { ...a, manual: !0 });
    }
    setQueriesData(t, e, a) {
      return nt.batch(() =>
        this.#t
          .findAll(t)
          .map(({ queryKey: n }) => [n, this.setQueryData(n, e, a)]),
      );
    }
    getQueryState(t) {
      let e = this.defaultQueryOptions({ queryKey: t });
      return this.#t.get(e.queryHash)?.state;
    }
    removeQueries(t) {
      let e = this.#t;
      nt.batch(() => {
        e.findAll(t).forEach((a) => {
          e.remove(a);
        });
      });
    }
    resetQueries(t, e) {
      let a = this.#t;
      return nt.batch(
        () => (
          a.findAll(t).forEach((n) => {
            n.reset();
          }),
          this.refetchQueries({ type: "active", ...t }, e)
        ),
      );
    }
    cancelQueries(t, e = {}) {
      let a = { revert: !0, ...e },
        n = nt.batch(() => this.#t.findAll(t).map((i) => i.cancel(a)));
      return Promise.all(n).then(vt).catch(vt);
    }
    invalidateQueries(t, e = {}) {
      return nt.batch(() => {
        if (
          (this.#t.findAll(t).forEach((a) => {
            a.invalidate();
          }),
          t?.refetchType === "none")
        )
          return Promise.resolve();
        return this.refetchQueries(
          { ...t, type: t?.refetchType ?? t?.type ?? "active" },
          e,
        );
      });
    }
    refetchQueries(t, e = {}) {
      let a = { ...e, cancelRefetch: e.cancelRefetch ?? !0 },
        n = nt.batch(() =>
          this.#t
            .findAll(t)
            .filter((i) => !i.isDisabled() && !i.isStatic())
            .map((i) => {
              let l = i.fetch(void 0, a);
              if (!a.throwOnError) l = l.catch(vt);
              return i.state.fetchStatus === "paused" ? Promise.resolve() : l;
            }),
        );
      return Promise.all(n).then(vt);
    }
    fetchQuery(t) {
      let e = this.defaultQueryOptions(t);
      if (e.retry === void 0) e.retry = !1;
      let a = this.#t.build(this, e);
      return a.isStaleByTime(Ye(e.staleTime, a))
        ? a.fetch(e)
        : Promise.resolve(a.state.data);
    }
    prefetchQuery(t) {
      return this.fetchQuery(t).then(vt).catch(vt);
    }
    fetchInfiniteQuery(t) {
      return ((t._type = "infinite"), this.fetchQuery(t));
    }
    prefetchInfiniteQuery(t) {
      return this.fetchInfiniteQuery(t).then(vt).catch(vt);
    }
    ensureInfiniteQueryData(t) {
      return ((t._type = "infinite"), this.ensureQueryData(t));
    }
    resumePausedMutations() {
      if ($n.isOnline()) return this.#e.resumePausedMutations();
      return Promise.resolve();
    }
    getQueryCache() {
      return this.#t;
    }
    getMutationCache() {
      return this.#e;
    }
    getDefaultOptions() {
      return this.#a;
    }
    setDefaultOptions(t) {
      this.#a = t;
    }
    setQueryDefaults(t, e) {
      this.#n.set(Ve(t), { queryKey: t, defaultOptions: e });
    }
    getQueryDefaults(t) {
      let e = [...this.#n.values()],
        a = {};
      return (
        e.forEach((n) => {
          if (pn(t, n.queryKey)) Object.assign(a, n.defaultOptions);
        }),
        a
      );
    }
    setMutationDefaults(t, e) {
      this.#l.set(Ve(t), { mutationKey: t, defaultOptions: e });
    }
    getMutationDefaults(t) {
      let e = [...this.#l.values()],
        a = {};
      return (
        e.forEach((n) => {
          if (pn(t, n.mutationKey)) Object.assign(a, n.defaultOptions);
        }),
        a
      );
    }
    defaultQueryOptions(t) {
      if (t._defaulted) return t;
      let e = {
        ...this.#a.queries,
        ...this.getQueryDefaults(t.queryKey),
        ...t,
        _defaulted: !0,
      };
      if (!e.queryHash) e.queryHash = Fi(e.queryKey, e);
      if (e.refetchOnReconnect === void 0)
        e.refetchOnReconnect = e.networkMode !== "always";
      if (e.throwOnError === void 0) e.throwOnError = !!e.suspense;
      if (!e.networkMode && e.persister) e.networkMode = "offlineFirst";
      if (e.queryFn === Kn) e.enabled = !1;
      return e;
    }
    defaultMutationOptions(t) {
      if (t?._defaulted) return t;
      return {
        ...this.#a.mutations,
        ...(t?.mutationKey && this.getMutationDefaults(t.mutationKey)),
        ...t,
        _defaulted: !0,
      };
    }
    clear() {
      (this.#t.clear(), this.#e.clear());
    }
  };
  var Ca = P(ee(), 1);
  var Fn = P(ee(), 1),
    xh = P(_t(), 1),
    lc = Fn.createContext(void 0),
    tl = (t) => {
      let e = Fn.useContext(lc);
      if (t) return t;
      if (!e)
        throw Error("No QueryClient set, use QueryClientProvider to set one");
      return e;
    },
    sc = ({ client: t, children: e }) => (
      Fn.useEffect(
        () => (
          t.mount(),
          () => {
            t.unmount();
          }
        ),
        [t],
      ),
      xh.jsx(lc.Provider, { value: t, children: e })
    );
  var el = P(ee(), 1),
    Vb = P(_t(), 1);
  function $b() {
    let t = !1;
    return {
      clearReset: () => {
        t = !1;
      },
      reset: () => {
        t = !0;
      },
      isReset: () => t,
    };
  }
  var Jb = el.createContext($b()),
    wh = () => el.useContext(Jb);
  var _h = P(ee(), 1);
  var Sh = (t, e, a) => {
      let n =
        a?.state.error && typeof t.throwOnError === "function"
          ? Vn(t.throwOnError, [a.state.error, a])
          : t.throwOnError;
      if (t.suspense || t.experimental_prefetchInRender || n) {
        if (!e.isReset()) t.retryOnMount = !1;
      }
    },
    Nh = (t) => {
      _h.useEffect(() => {
        t.clearReset();
      }, [t]);
    },
    kh = ({
      result: t,
      errorResetBoundary: e,
      throwOnError: a,
      query: n,
      suspense: i,
    }) =>
      t.isError &&
      !e.isReset() &&
      !t.isFetching &&
      n &&
      ((i && t.data === void 0) || Vn(a, [t.error, n]));
  var Hs = P(ee(), 1),
    Mh = Hs.createContext(!1),
    Eh = () => Hs.useContext(Mh),
    Rw = Mh.Provider;
  var Th = (t) => {
      if (t.suspense) {
        let a = (i) => (i === "static" ? i : Math.max(i ?? 1000, 1000)),
          n = t.staleTime;
        if (
          ((t.staleTime =
            typeof n === "function" ? (...i) => a(n(...i)) : a(n)),
          typeof t.gcTime === "number")
        )
          t.gcTime = Math.max(t.gcTime, 1000);
      }
    },
    Ch = (t, e) => t.isLoading && t.isFetching && !e,
    zh = (t, e) => t?.suspense && e.isPending,
    oc = (t, e, a) =>
      e.fetchOptimistic(t).catch(() => {
        a.clearReset();
      });
  function Oh(t, e, a) {
    let n = Eh(),
      i = wh(),
      l = tl(a),
      s = l.defaultQueryOptions(t);
    l.getDefaultOptions().queries?._experimental_beforeQuery?.(s);
    let o = l.getQueryCache().get(s.queryHash);
    ((s._optimisticResults = n ? "isRestoring" : "optimistic"),
      Th(s),
      Sh(s, i, o),
      Nh(i));
    let c = !l.getQueryCache().get(s.queryHash),
      [u] = Ca.useState(() => new e(l, s)),
      d = u.getOptimisticResult(s),
      b = !n && t.subscribed !== !1;
    if (
      (Ca.useSyncExternalStore(
        Ca.useCallback(
          (p) => {
            let g = b ? u.subscribe(nt.batchCalls(p)) : vt;
            return (u.updateResult(), g);
          },
          [u, b],
        ),
        () => u.getCurrentResult(),
        () => u.getCurrentResult(),
      ),
      Ca.useEffect(() => {
        u.setOptions(s);
      }, [s, u]),
      zh(s, d))
    )
      throw oc(s, u, i);
    if (
      kh({
        result: d,
        errorResetBoundary: i,
        throwOnError: s.throwOnError,
        query: o,
        suspense: s.suspense,
      })
    )
      throw d.error;
    if (
      (l.getDefaultOptions().queries?._experimental_afterQuery?.(s, d),
      s.experimental_prefetchInRender && !$e.isServer() && Ch(d, n))
    )
      (c ? oc(s, u, i) : o?.promise)?.catch(vt).finally(() => {
        u.updateResult();
      });
    return !s.notifyOnChangeProps ? u.trackResult(d) : d;
  }
  function Ys(t, e) {
    return Oh(t, Vr, e);
  }
  var sa = P(ee(), 1);
  function rc(t, e) {
    let a = tl(e),
      [n] = sa.useState(() => new Wr(a, t));
    sa.useEffect(() => {
      n.setOptions(t);
    }, [n, t]);
    let i = sa.useSyncExternalStore(
        sa.useCallback((s) => n.subscribe(nt.batchCalls(s)), [n]),
        () => n.getCurrentResult(),
        () => n.getCurrentResult(),
      ),
      l = sa.useCallback(
        (s, o) => {
          n.mutate(s, o).catch(vt);
        },
        [n],
      );
    if (i.error && Vn(n.options.throwOnError, [i.error])) throw i.error;
    return { ...i, mutate: l, mutateAsync: i.mutate };
  }

  /* ============================================================
   * 게임 코드 시작 — 위쪽은 React 등 라이브러리 코드, 아래부터 게임 코드
   * ============================================================ */
  var Qg = P(ee()),
    Lg = P(og());
  var H = P(ee());
  /* ------------------------------------------------------------
   * 저장 어댑터 — 게임 저장 값 전체(sd() 형태의 한 묶음)를 읽고 쓴다.
   * 로그인 상태면 Supabase(js/online.js의 FOnline)에 계정별로 저장하고,
   * 아니면 브라우저 localStorage에 저장한다.
   * 나중에 백엔드를 붙일 때는 getSave / putSave 두 함수만 서버 호출로 바꾸면 된다.
   *   getSave → { data: 저장 JSON 문자열 또는 null, isOwner }
   *   putSave(t) → t.data: 저장 JSON 문자열, t.name: 현재 캐릭터 이름
   * ------------------------------------------------------------ */
  /* 사운드 — js/sound.js 의 window.FSound 를 부른다 (없으면 조용히 무시) */
  var Snd = (n) => window.FSound?.play(n);
  /* 마스터(관리자) 계정 여부 — Supabase profiles.is_admin (js/online.js) */
  var isAdmin = () => !!window.FOnline?.isAdmin;
  /* 자동 낚시 보조: AI가 하는 두 계정(꼬봉·미피)만. 화면을 보고 누르는 지연 때문에 계속 Miss가 나서,
     입질이 오면 알아서 당기고 게이지는 초록 칸 가운데에서 알아서 멈춘다(보스 공격 포함). 다른 계정은 그대로. */
  var AUTO_IDS = ["118e3cdd-9fda-4b45-8b70-708503b3564c", "1c08629b-b8ab-44ff-8264-75f8840fe2dd"],
    autoAssist = () => AUTO_IDS.includes(window.FOnline?.user?.id),
    ZONE_UNLOCK_IDS = ["043215c2-cbe5-4b05-ae36-c4346f6fea45"],
    zoneUnlocked = () => isAdmin() || ZONE_UNLOCK_IDS.includes(window.FOnline?.user?.id);
  /* 이름 뒤 조사 '가': 받침 있으면 '이가'(하영이가), 없으면 '가'(예리가) */
  /* 진동 (안드로이드 등 지원 기기만, 설정에서 끌 수 있음) */
  /* 산호색 리본·버튼 안 글씨 공통: 굵은 흰 글씨 + 글자 뒤에 칠한 진한 외곽선 */
  var RIB_TXT = {
    color: "#fff4e2",
    fontWeight: 900,
    WebkitTextStroke: "3px #8a3a1c",
    paintOrder: "stroke fill",
    textShadow: "0 1.5px 0 #8a3a1c",
  };
  /* 보스전 시간제한(초) */
  var BOSS_TIME = 20,
    BOSS_HEARTS = 3; /* 보스전 기회: 5 → 3 */
  function vib(p) {
    try {
      if (window.localStorage.getItem("pisingeobce2-vibe-v1") === "off") return;
      navigator.vibrate && navigator.vibrate(p);
    } catch (e) {}
  }
  /* 받침에 따라 조사 고르기: jo("금실", "과", "와") → "금실과", jo("마을", "으로", "로") → "마을로"(ㄹ 받침은 '로') */
  var jo = (w, withB, noB) => {
    if (!w) return "";
    let c = w.charCodeAt(w.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return w + noB;
    let b = (c - 0xac00) % 28;
    if (withB === "으로" && b === 8) return w + "로";
    return w + (b ? withB : noB);
  };
  var nameGa = (n) => {
    if (!n) return "";
    let c = n.charCodeAt(n.length - 1);
    return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? n + "이가" : n + "가";
  };
  var Bv = null,
    SAVE_KEY = "pisingeobce2-save-v1",
    pr = {
      async getSave(t) {
        if (window.FOnline?.user)
          return { data: await window.FOnline.loadSave(), isOwner: !0 };
        let data = null;
        try {
          data = window.localStorage.getItem(SAVE_KEY);
        } catch {}
        return { data: data ?? Bv, isOwner: !0 };
      },
      async putSave(t) {
        Bv = t.data;
        if (window.FOnline?.user) {
          await window.FOnline.putSave(t.data);
          return { ok: !0 };
        }
        try {
          window.localStorage.setItem(SAVE_KEY, t.data);
        } catch {}
        return { ok: !0 };
      },
      async heartbeat(t) {
        return { ok: !0 };
      },
      async getRanking(t) {
        if (window.FOnline?.getRanking)
          return { players: await window.FOnline.getRanking(t?.sort) };
        return { players: [] };
      },
      async getPetTmi(t) {
        /* 펫 잡담용: 서울 날씨(Open-Meteo) + 원/달러 환율(open.er-api). 키 없는 무료 API, 30분마다 갱신.
           코스피·뉴스는 바로 불러올 무료 경로가 없어 비워 둠 → 그 차례엔 물고기·요일 대사가 대신 나옴 */
        let get = async (u) => {
            let ctl = new AbortController(),
              to = setTimeout(() => ctl.abort(), 6000);
            try {
              let res = await fetch(u, { signal: ctl.signal });
              return res.ok ? await res.json() : null;
            } catch {
              return null;
            } finally {
              clearTimeout(to);
            }
          },
          [w, fx] = await Promise.all([
            get("https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.978&current=temperature_2m,weather_code&daily=temperature_2m_max&timezone=Asia%2FSeoul&forecast_days=1"),
            get("https://open.er-api.com/v6/latest/USD"),
          ]),
          weather =
            w?.current && w?.daily
              ? { temp: w.current.temperature_2m, code: w.current.weather_code, max: w.daily.temperature_2m_max?.[0] ?? w.current.temperature_2m }
              : null,
          usdKrw = fx?.rates?.KRW ?? null;
        return { weather, kospi: null, usdKrw, news: [] };
      },
    };

  /* ============================================================
   * 데이터 1 — 캐릭터(재용·하영·예리), 등급, 낚시터, 물고기·잡동사니, 펫, 보스 상수
   * ============================================================ */
  var zt = [
      { key: "jaeyong", name: "재용", role: "아빠", heightPct: 47 },
      { key: "hayoung", name: "하영", role: "엄마", heightPct: 43 },
      { key: "yeri", name: "예리", role: "딸", heightPct: 33 },
    ],
    Xf = ["일반", "고급", "레어", "에픽", "전설", "신화"],
    ss = {
      일반: "#94a3b8",
      고급: "#22c55e",
      레어: "#3b82f6",
      에픽: "#a855f7",
      전설: "#f59e0b",
      신화: "#ef4444",
    },
    os = [
      {
        id: 1,
        name: "초보마을",
        desc: "등대가 보이는 햇살 부두",
        minLv: 1,
        emoji: "\uD83C\uDFDE️",
      },
      {
        id: 2,
        name: "재용이네",
        desc: "맑은 여울물",
        minLv: 5,
        emoji: "\uD83C\uDF0A",
      },
      {
        id: 3,
        name: "하영이네",
        desc: "신비로운 밤바다",
        minLv: 10,
        emoji: "\uD83C\uDF19",
      },
      {
        id: 4,
        name: "예리마을",
        desc: "전설의 바다",
        minLv: 15,
        emoji: "\uD83E\uDEB8",
      },
      {
        id: 5,
        name: "우주마을",
        desc: "네온 은하 부두",
        minLv: 20,
        emoji: "\uD83D\uDE80",
      },
      {
        id: 6,
        name: "유령마을",
        desc: "도깨비불 떠도는 안개 부두",
        minLv: 25,
        emoji: "\uD83D\uDC7B",
      },
      {
        id: 7,
        name: "토이마을",
        desc: "태엽 돌아가는 장난감 부두",
        minLv: 30,
        emoji: "\uD83E\uDDF8",
      },
    ],
    Qv = [
      ["f1", 1, "붕어", "일반", 12, 28, 80, 18, 21],
      ["f2", 1, "피라미", "일반", 8, 16, 65, 15, 21],
      ["c03", 1, "송사리", "일반", 5, 11, 60, 14, 21],
      ["c04", 1, "미꾸라지", "일반", 9, 20, 62, 15, 21],
      ["c05", 1, "망둥어", "일반", 10, 22, 68, 16, 21],
      ["c17", 1, "버들붕어", "일반", 8, 15, 66, 15, 21],
      ["c18", 1, "밀어", "일반", 5, 10, 60, 14, 21],
      ["c19", 1, "각시붕어", "일반", 4, 8, 62, 14, 21],
      ["c20", 1, "돌고기", "일반", 8, 15, 64, 15, 21],
      ["c21", 1, "참게", "일반", 6, 10, 70, 16, 21],
      ["f3", 1, "블루길", "고급", 15, 30, 180, 32, 8.5],
      ["c07", 1, "잉어", "고급", 30, 70, 190, 33, 8.5],
      ["c08", 1, "숭어", "고급", 25, 55, 175, 31, 8.5],
      ["c09", 1, "동자개", "고급", 18, 38, 165, 30, 8.5],
      ["c22", 1, "떡붕어", "고급", 20, 45, 172, 31, 8.5],
      ["c23", 1, "강준치", "고급", 40, 90, 185, 32, 8.5],
      ["c24", 1, "동사리", "고급", 10, 22, 168, 30, 8.5],
      ["c25", 1, "뱀장어", "고급", 40, 100, 192, 33, 8.5],
      ["f4", 1, "비단잉어", "레어", 28, 55, 420, 65, 5.4],
      ["c11", 1, "가물치", "레어", 35, 75, 430, 66, 5.4],
      ["c12", 1, "자라", "레어", 20, 45, 400, 62, 5.4],
      ["c26", 1, "황금 잉어", "레어", 35, 80, 440, 67, 5.4],
      ["c27", 1, "농어", "레어", 40, 90, 415, 64, 5.4],
      ["c28", 1, "해질녘 장어", "레어", 50, 110, 425, 65, 5.4],
      ["f5", 1, "대형 메기", "에픽", 65, 120, 950, 120, 2.8],
      ["c14", 1, "무지개 송어", "에픽", 40, 85, 880, 112, 2.8],
      ["c29", 1, "대왕 가물치", "에픽", 70, 120, 920, 116, 2.8],
      ["c15", 1, "모래왕 꽃게", "전설", 30, 55, 1750, 200, 2],
      ["c30", 1, "등대 수호 고래", "전설", 300, 600, 1800, 205, 2],
      [
        "c16",
        1,
        "햇살 거북",
        "신화",
        60,
        95,
        5200,
        700,
        1,
        "특수 미끼를 쓰면 잘 나와요",
      ],
      ["f6", 2, "갈겨니", "일반", 10, 22, 140, 26, 21],
      ["j02", 2, "버들치", "일반", 8, 18, 130, 24, 21],
      ["j03", 2, "모래무지", "일반", 9, 20, 135, 25, 21],
      ["j04", 2, "꺽지", "일반", 12, 25, 145, 26, 21],
      ["j05", 2, "납자루", "일반", 7, 15, 125, 23, 21],
      ["j17", 2, "참종개", "일반", 6, 12, 128, 24, 21],
      ["j18", 2, "꾸구리", "일반", 6, 12, 132, 24, 21],
      ["j19", 2, "돌마자", "일반", 6, 12, 130, 24, 21],
      ["j20", 2, "퉁가리", "일반", 6, 12, 138, 25, 21],
      ["j21", 2, "금강모치", "일반", 6, 11, 140, 26, 21],
      ["f7", 2, "은어", "고급", 18, 32, 290, 48, 8.5],
      ["j07", 2, "쉬리", "고급", 12, 26, 270, 45, 8.5],
      ["j08", 2, "끄리", "고급", 25, 50, 300, 50, 8.5],
      ["j09", 2, "누치", "고급", 30, 60, 310, 52, 8.5],
      ["j22", 2, "어름치", "고급", 20, 40, 300, 50, 8.5],
      ["j23", 2, "송어", "고급", 30, 60, 290, 48, 8.5],
      ["j24", 2, "황어", "고급", 25, 45, 280, 46, 8.5],
      ["j25", 2, "둑중개", "고급", 10, 17, 305, 51, 8.5],
      ["f8", 2, "쏘가리", "레어", 25, 50, 640, 90, 5.4],
      ["j11", 2, "열목어", "레어", 30, 60, 680, 95, 5.4],
      ["j12", 2, "산천어", "레어", 20, 45, 620, 88, 5.4],
      ["j26", 2, "황쏘가리", "레어", 25, 50, 690, 96, 5.4],
      ["j27", 2, "홍송어", "레어", 40, 80, 650, 92, 5.4],
      ["j28", 2, "바위 메기", "레어", 50, 110, 660, 93, 5.4],
      ["j13", 2, "무태장어", "에픽", 90, 180, 1600, 200, 2.8],
      ["j14", 2, "폭포 연어", "에픽", 70, 140, 1500, 190, 2.8],
      ["j29", 2, "은빛 강꼬치고기", "에픽", 60, 130, 1550, 195, 2.8],
      ["f9", 2, "금빛 쏘가리", "전설", 45, 80, 1900, 210, 2],
      ["j30", 2, "천년 산천어", "전설", 60, 100, 2000, 220, 2],
      [
        "j16",
        2,
        "최재용",
        "신화",
        150,
        300,
        9000,
        1150,
        1,
        "10콤보 이상이면 잘 나와요",
      ],
      ["f10", 3, "빙어", "일반", 9, 17, 220, 42, 21],
      ["h02", 3, "반딧불 송사리", "일반", 5, 11, 205, 38, 21],
      ["h03", 3, "달맞이 피라미", "일반", 8, 16, 215, 40, 21],
      ["h04", 3, "이끼 붕어", "일반", 12, 28, 230, 44, 21],
      ["h05", 3, "그림자 가재", "일반", 10, 22, 225, 42, 21],
      ["h17", 3, "별사탕 송사리", "일반", 5, 10, 210, 39, 21],
      ["h18", 3, "솜사탕 피라미", "일반", 8, 16, 218, 41, 21],
      ["h19", 3, "이슬 가재", "일반", 8, 15, 222, 42, 21],
      ["h20", 3, "달빛 미꾸라지", "일반", 10, 20, 226, 43, 21],
      ["h21", 3, "꽃잎 빙어", "일반", 9, 16, 212, 40, 21],
      ["f11", 3, "은하수 잉어", "고급", 30, 60, 520, 80, 8.5],
      ["h07", 3, "유리 메기", "고급", 25, 55, 540, 82, 8.5],
      ["h08", 3, "보라 등불고기", "고급", 12, 26, 500, 76, 8.5],
      ["h09", 3, "꿈꾸는 거북", "고급", 25, 50, 530, 80, 8.5],
      ["h22", 3, "무지개 구피", "고급", 4, 8, 525, 80, 8.5],
      ["h23", 3, "구름 복어", "고급", 15, 35, 510, 78, 8.5],
      ["h24", 3, "촛불 메기", "고급", 30, 70, 535, 81, 8.5],
      ["h25", 3, "비눗방울 해파리", "고급", 20, 45, 515, 79, 8.5],
      ["f12", 3, "안개 해파리", "레어", 20, 45, 1100, 140, 5.4],
      ["h11", 3, "오로라 가오리", "레어", 35, 70, 1150, 145, 5.4],
      ["h12", 3, "수정 장어", "레어", 45, 95, 1080, 138, 5.4],
      ["h26", 3, "오팔 금붕어", "레어", 15, 30, 1120, 142, 5.4],
      ["h27", 3, "달토끼 복어", "레어", 20, 40, 1100, 140, 5.4],
      ["h28", 3, "꿈결 나비고기", "레어", 15, 30, 1130, 143, 5.4],
      ["f13", 3, "혜성 철갑상어", "에픽", 95, 180, 2400, 260, 2.8],
      ["h14", 3, "밤하늘 해마", "에픽", 20, 40, 2250, 250, 2.8],
      ["h29", 3, "은하 고래", "에픽", 300, 600, 2350, 255, 2.8],
      ["f14", 3, "비취 용어", "전설", 120, 240, 4200, 420, 2],
      ["h30", 3, "별의 불사조어", "전설", 80, 150, 4300, 430, 2],
      [
        "h16",
        3,
        "하용이",
        "신화",
        80,
        160,
        14000,
        1600,
        1,
        "5콤보 이상이면 잘 나와요 · Perfect로만 잡혀요",
      ],
      ["y01", 4, "고등어", "일반", 25, 50, 210, 40, 21],
      ["y02", 4, "전갱이", "일반", 20, 40, 205, 38, 21],
      ["y03", 4, "정어리", "일반", 12, 25, 195, 36, 21],
      ["y04", 4, "쥐치", "일반", 15, 30, 200, 37, 21],
      ["y05", 4, "가자미", "일반", 20, 45, 215, 40, 21],
      ["y17", 4, "볼락", "일반", 15, 30, 200, 37, 21],
      ["y18", 4, "노래미", "일반", 20, 40, 205, 38, 21],
      ["y19", 4, "학공치", "일반", 25, 40, 198, 37, 21],
      ["y20", 4, "꽁치", "일반", 25, 35, 202, 37, 21],
      ["y21", 4, "멸치", "일반", 8, 15, 190, 35, 21],
      ["f15", 4, "심해 넙치", "고급", 35, 70, 780, 115, 8.5],
      ["y07", 4, "은빛 갈치", "고급", 60, 130, 800, 118, 8.5],
      ["y08", 4, "등불 아귀", "고급", 25, 55, 760, 112, 8.5],
      ["y09", 4, "쏠배감펭", "고급", 20, 40, 820, 120, 8.5],
      ["y22", 4, "우럭", "고급", 25, 50, 790, 116, 8.5],
      ["y23", 4, "참돔", "고급", 40, 90, 815, 119, 8.5],
      ["y24", 4, "방어", "고급", 60, 100, 805, 118, 8.5],
      ["y25", 4, "오징어", "고급", 25, 45, 770, 113, 8.5],
      ["f16", 4, "대왕 문어", "레어", 80, 170, 1650, 210, 5.4],
      ["y11", 4, "개복치", "레어", 100, 200, 1700, 215, 5.4],
      ["y12", 4, "산호 해마", "레어", 15, 35, 1600, 205, 5.4],
      ["y26", 4, "돌돔", "레어", 30, 60, 1680, 212, 5.4],
      ["y27", 4, "다금바리", "레어", 60, 120, 1720, 216, 5.4],
      ["y28", 4, "만새기", "레어", 70, 150, 1650, 209, 5.4],
      ["f17", 4, "노을 참치", "에픽", 140, 260, 3800, 380, 2.8],
      ["y14", 4, "유령 상어", "에픽", 120, 240, 3700, 375, 2.8],
      ["y29", 4, "청새치", "에픽", 180, 350, 3850, 385, 2.8],
      ["f18", 4, "아기 크라켄", "전설", 180, 320, 7500, 650, 2],
      ["y30", 4, "대왕 고래상어", "전설", 500, 1000, 7600, 660, 2],
      [
        "f19",
        4,
        "최예리",
        "신화",
        155,
        175,
        18000,
        1500,
        1,
        "특수 미끼 + 5콤보면 잘 나와요",
      ],
      ["s01", 5, "별가루 멸치", "일반", 8, 15, 300, 48, 21],
      ["s02", 5, "운석 망둥어", "일반", 12, 25, 310, 50, 21],
      ["s03", 5, "네온 송사리", "일반", 4, 8, 300, 48, 21],
      ["s04", 5, "위성 피라미", "일반", 10, 18, 300, 49, 21],
      ["s05", 5, "우주먼지 붕어", "일반", 15, 32, 320, 51, 21],
      ["s06", 5, "전파 정어리", "일반", 15, 28, 310, 50, 21],
      ["s07", 5, "크레이터 복어", "일반", 15, 35, 320, 52, 21],
      ["s08", 5, "행성 구피", "일반", 4, 9, 300, 48, 21],
      ["s09", 5, "볼트 미꾸라지", "일반", 12, 24, 300, 49, 21],
      ["s10", 5, "홀로 새우", "일반", 8, 18, 320, 51, 21],
      ["s11", 5, "로켓 날치", "고급", 25, 45, 1180, 152, 8.5],
      ["s12", 5, "레이저 꽁치", "고급", 25, 40, 1170, 150, 8.5],
      ["s13", 5, "우주복 해마", "고급", 12, 28, 1220, 157, 8.5],
      ["s14", 5, "픽셀 열대어", "고급", 10, 22, 1190, 153, 8.5],
      ["s15", 5, "회로 가오리", "고급", 40, 90, 1220, 156, 8.5],
      ["s16", 5, "UFO 해파리", "고급", 20, 50, 1200, 154, 8.5],
      ["s17", 5, "네온 넙치", "고급", 30, 60, 1180, 151, 8.5],
      ["s18", 5, "로봇 게", "고급", 15, 35, 1210, 155, 8.5],
      ["s19", 5, "성운 금붕어", "레어", 15, 35, 2500, 280, 5.4],
      ["s20", 5, "블랙홀 아귀", "레어", 30, 70, 2570, 286, 5.4],
      ["s21", 5, "토성 개복치", "레어", 100, 220, 2540, 283, 5.4],
      ["s22", 5, "사이버 문어", "레어", 60, 140, 2480, 278, 5.4],
      ["s23", 5, "혜성 청새치", "레어", 150, 300, 2580, 288, 5.4],
      ["s24", 5, "고양이별 메기", "레어", 40, 90, 2520, 281, 5.4],
      ["s25", 5, "은하 가오리", "에픽", 200, 400, 5670, 500, 2.8],
      ["s26", 5, "사이버 상어", "에픽", 180, 360, 5750, 505, 2.8],
      ["s27", 5, "우주정거장 거북", "에픽", 80, 160, 5710, 502, 2.8],
      ["s28", 5, "퀘이사 고래", "전설", 800, 1500, 11330, 850, 2],
      ["s29", 5, "별불꽃 잉어왕", "전설", 70, 140, 11250, 845, 2],
      ["s30", 5, "꿀떡이", "신화", 60, 90, 26670, 2000, 1, "특수 미끼 + 10콤보면 잘 나와요"],
      ["g01", 6, "안개 송사리", "일반", 4, 9, 360, 58, 21],
      ["g02", 6, "촛농 피라미", "일반", 8, 16, 370, 59, 21],
      ["g03", 6, "거미줄 멸치", "일반", 6, 12, 360, 58, 21],
      ["g04", 6, "이끼 붕어", "일반", 12, 26, 380, 61, 21],
      ["g05", 6, "뼈다귀 미꾸라지", "일반", 10, 22, 365, 59, 21],
      ["g06", 6, "호박 망둥어", "일반", 10, 22, 375, 60, 21],
      ["g07", 6, "등불 정어리", "일반", 14, 26, 370, 59, 21],
      ["g08", 6, "이불 복어", "일반", 15, 32, 385, 62, 21],
      ["g09", 6, "비석 가자미", "일반", 18, 35, 375, 60, 21],
      ["g10", 6, "사슬 새우", "일반", 8, 18, 380, 61, 21],
      ["g11", 6, "부적 각시붕어", "고급", 6, 12, 1400, 182, 8.5],
      ["g12", 6, "박쥐 날치", "고급", 25, 45, 1410, 183, 8.5],
      ["g13", 6, "그믐달 메기", "고급", 40, 90, 1445, 187, 8.5],
      ["g14", 6, "도깨비불 금붕어", "고급", 12, 28, 1425, 185, 8.5],
      ["g15", 6, "해골등불 아귀", "고급", 30, 70, 1455, 188, 8.5],
      ["g16", 6, "마녀모자 개복치", "고급", 80, 180, 1435, 186, 8.5],
      ["g17", 6, "망토 가오리", "고급", 50, 120, 1420, 184, 8.5],
      ["g18", 6, "흉가 소라게", "고급", 8, 18, 1445, 187, 8.5],
      ["g19", 6, "종소리 해파리", "레어", 20, 50, 2990, 336, 5.4],
      ["g20", 6, "거울 은어", "레어", 15, 30, 3015, 338, 5.4],
      ["g21", 6, "혼불 나비고기", "레어", 10, 22, 3005, 337, 5.4],
      ["g22", 6, "이불 문어", "레어", 40, 100, 3040, 340, 5.4],
      ["g23", 6, "강시 거북", "레어", 50, 110, 3055, 342, 5.4],
      ["g24", 6, "수정구 아귀", "레어", 30, 70, 3025, 339, 5.4],
      ["g25", 6, "저승사자 상어", "에픽", 200, 380, 6800, 600, 2.8],
      ["g26", 6, "구미호 잉어", "에픽", 50, 110, 6750, 596, 2.8],
      ["g27", 6, "보름달 늑대장어", "에픽", 100, 220, 6840, 602, 2.8],
      ["g28", 6, "유령선 고래", "전설", 900, 1600, 13500, 1020, 2],
      ["g29", 6, "해골왕 철갑상어", "전설", 150, 300, 13400, 1015, 2],
      ["g30", 6, "고스트플래티", "신화", 5, 9, 31700, 2400, 1, "특수 미끼 + 15콤보면 잘 나와요"],
      ["t01", 7, "종이접기 송사리", "일반", 4, 9, 430, 70, 21],
      ["t02", 7, "크레파스 피라미", "일반", 8, 16, 440, 71, 21],
      ["t03", 7, "단추눈 멸치", "일반", 6, 12, 430, 70, 21],
      ["t04", 7, "고무줄 붕어", "일반", 12, 26, 450, 73, 21],
      ["t05", 7, "나무블록 미꾸라지", "일반", 10, 22, 435, 71, 21],
      ["t06", 7, "고무오리 복어", "일반", 15, 32, 455, 74, 21],
      ["t07", 7, "구슬 정어리", "일반", 14, 26, 440, 71, 21],
      ["t08", 7, "스티커 망둥어", "일반", 10, 22, 445, 72, 21],
      ["t09", 7, "슬라임 가자미", "일반", 18, 35, 450, 73, 21],
      ["t10", 7, "젤리곰 새우", "일반", 8, 18, 455, 74, 21],
      ["t11", 7, "태엽 각시붕어", "고급", 6, 12, 1650, 220, 8.5],
      ["t12", 7, "종이비행기 날치", "고급", 25, 45, 1670, 222, 8.5],
      ["t13", 7, "양말인형 메기", "고급", 40, 90, 1700, 226, 8.5],
      ["t14", 7, "스노우볼 금붕어", "고급", 12, 28, 1680, 223, 8.5],
      ["t15", 7, "뽁뽁이 아귀", "고급", 30, 70, 1715, 227, 8.5],
      ["t16", 7, "큐브 개복치", "고급", 80, 180, 1690, 225, 8.5],
      ["t17", 7, "연 가오리", "고급", 50, 120, 1675, 223, 8.5],
      ["t18", 7, "도미노 소라게", "고급", 8, 18, 1705, 226, 8.5],
      ["t19", 7, "비눗방울 해파리", "레어", 20, 50, 3500, 405, 5.4],
      ["t20", 7, "주사위 은어", "레어", 15, 30, 3530, 408, 5.4],
      ["t21", 7, "요요 나비고기", "레어", 10, 22, 3520, 407, 5.4],
      ["t22", 7, "캡슐 문어", "레어", 40, 100, 3560, 411, 5.4],
      ["t23", 7, "찰흙 거북", "레어", 50, 110, 3575, 413, 5.4],
      ["t24", 7, "레트로 게임 아귀", "레어", 30, 70, 3545, 409, 5.4],
      ["t25", 7, "장난감 병정 상어", "에픽", 200, 380, 7950, 720, 2.8],
      ["t26", 7, "봉제 마법사 잉어", "에픽", 50, 110, 7900, 715, 2.8],
      ["t27", 7, "RC 늑대장어", "에픽", 100, 220, 8020, 724, 2.8],
      ["t28", 7, "해적선 고래", "전설", 900, 1600, 15800, 1225, 2],
      ["t29", 7, "황금로봇 철갑상어", "전설", 150, 300, 15700, 1220, 2],
      ["t30", 7, "레고등어", "신화", 28, 45, 37000, 2880, 1, "특수 미끼 + 15콤보면 잘 나와요"],
    ],
    rs = Qv.map(([t, e, a, n, i, l, s, o, c, u]) => ({
      id: t,
      zone: e,
      name: a,
      grade: n,
      minCm: i,
      maxCm: l,
      price: s,
      exp: o,
      w: c,
      hint: u,
    }));
  var Dn = [
      {
        id: "junk_boot",
        name: "낡은 장화",
        emoji: "\uD83E\uDD7E",
        min: 8,
        max: 22,
        desc: "구멍 난 장화 · 코인",
        w: 30,
      },
      {
        id: "junk_can",
        name: "찌그러진 깡통",
        emoji: "\uD83E\uDD6B",
        min: 6,
        max: 18,
        desc: "녹슨 깡통 · 코인",
        w: 26,
      },
      {
        id: "junk_seaweed",
        name: "해초 뭉치",
        emoji: "\uD83C\uDF3F",
        min: 5,
        max: 14,
        desc: "미끈한 해초 · 코인",
        w: 22,
      },
      {
        id: "junk_bottle",
        name: "병 편지",
        emoji: "\uD83C\uDF7E",
        min: 12,
        max: 28,
        desc: "쪽지가 든 병 · 코인",
        w: 12,
      },
      {
        id: "junk_chest",
        name: "작은 보물상자",
        emoji: "\uD83C\uDF81",
        min: 60,
        max: 140,
        desc: "상자 3개 중 하나를 골라 열어요",
        w: 25 /* 7 → 25: 잡동사니 중 약 20% */,
      },
      {
        id: "junk_gold",
        name: "황금 보물상자",
        emoji: "\uD83D\uDC51",
        min: 280,
        max: 620,
        desc: "큰 코인 · 희귀 보상",
        w: 3,
      },
    ],
    Zf = [
      "바다 건너 어느 낡은 등대지기가 쓴 편지다. 『오늘도 수평선이 반짝였단다』",
      "자갈이 빠짐해진 만세 같은 글씨. 『내일 아침 꼭 다시 만나자』",
      "누군가의 낙서. 『여기 물고기 많이 나옴! - 지나가던 낚시꾼』",
      "찌가 하나 그려져 있고 한 줄. 『오늘은 한 마리도 못 잡았어요』",
      "반촌만 남은 지도. 초보마을 근처에 동그라미가 하나 있다.",
      "『네가 이 병을 줍는다면, 저 바다 끝까지 와 줘』 - 서명 없음",
      "누렇게 번진 이정표. 『예리마을 가는 길: 이쪽이 아닐지도』",
      "아주 작은 글씨. 『아빠랑 엄마랑 같이 낚시한 날이 제일 좋았어』",
    ],
    D = (t, e, a, n, i, l, s = !1) => ({
      id: t,
      slot: e,
      name: a,
      emoji: n,
      cost: i,
      desc: l,
      pieceOnly: s,
    }),
    Lv = [
      D(
        "h_straw",
        "hat",
        "밀짚모자",
        "\uD83D\uDC52",
        300,
        "바닷가 햇살 가리는 챙모자",
      ),
      D("h_cap", "hat", "회색 볼캡", "\uD83E\uDDE2", 550, "차분한 회색 볼캡"),
      D(
        "h_beret",
        "hat",
        "와인 베레모",
        "\uD83C\uDFA8",
        800,
        "감성 넘치는 화가 베레모",
      ),
      D(
        "h_frog",
        "hat",
        "개구리 비니",
        "\uD83D\uDC38",
        1100,
        "눈이 땡그란 초록 비니",
      ),
      D(
        "h_helmet",
        "hat",
        "야구 헬멧",
        "⛑️",
        1450,
        "귀 덮개와 챙이 있는 레드 타자 헬멧",
      ),
      D(
        "h_bandana",
        "hat",
        "검정 두건",
        "\uD83C\uDFF4‍☠️",
        1800,
        "시크한 검정 반다나",
      ),
      D(
        "h_flower",
        "hat",
        "데이지 화관",
        "\uD83C\uDF3C",
        2200,
        "봄바람 솔솔 꽃 화관",
      ),
      D(
        "h_bunny",
        "hat",
        "토끼 머리띠",
        "\uD83D\uDC30",
        2700,
        "핑크 쫑긋 귀여운 머리띠",
      ),
      D(
        "h_santa",
        "hat",
        "산타 모자",
        "\uD83C\uDF85",
        3400,
        "포근한 겨울 방울 산타모",
      ),
      D(
        "h_wizard",
        "hat",
        "별빛 마법모자",
        "\uD83E\uDDD9",
        4600,
        "신비로운 보라 마법사 모자",
      ),
      D("h_captain", "hat", "선장 모자", "⚓", 6000, "금장 닻 마크 해군 모자"),
      D(
        "h_crown",
        "hat",
        "황금 왕관",
        "\uD83D\uDC51",
        9000,
        "전설의 낚시왕 황금 왕관",
      ),
      D(
        "h_jelly",
        "hat",
        "해파리 모자",
        "\uD83E\uDEBC",
        0,
        "물컹한 보랏빛 해파리 챙, 촉수가 머리카락에 흘러내려요",
        !0,
      ),
      D(
        "h_fishhead",
        "hat",
        "물고기 머리 탈",
        "\uD83D\uDC20",
        0,
        "입을 벌린 잉어 탈, 얼굴이 입 안으로 보여요",
        !0,
      ),
      D(
        "h_halo",
        "hat",
        "천사 링",
        "\uD83D\uDE07",
        0,
        "머리 위에 둥둥 뜬 금빛 링",
        !0,
      ),
      D(
        "h_horns",
        "hat",
        "악마 뿔",
        "\uD83D\uDE08",
        0,
        "이마 위로 솟은 새빨간 뿔 두 개",
        !0,
      ),
      D(
        "t_stripe",
        "top",
        "마린 스트라이프",
        "\uD83D\uDC55",
        400,
        "시원한 파란 줄무늬 티셔츠",
      ),
      D(
        "t_hoodie",
        "top",
        "노란 후드티",
        "\uD83D\uDC9B",
        700,
        "포근한 병아리색 후드",
      ),
      D(
        "t_sweat",
        "top",
        "라벤더 맨투맨",
        "\uD83D\uDC9C",
        1000,
        "부드러운 파스텔 오버핏",
      ),
      D(
        "t_aloha",
        "top",
        "하와이안 셔츠",
        "\uD83C\uDF3A",
        1400,
        "휴양지 느낌 민트 셔츠",
      ),
      D(
        "t_plaid",
        "top",
        "체크 남방",
        "\uD83E\uDDF6",
        1750,
        "캐주얼한 레드 체크 셔츠",
      ),
      D(
        "t_vest",
        "top",
        "낚시 조끼",
        "\uD83E\uDDBA",
        2150,
        "주머니 넉넉한 카키 조끼",
      ),
      D("t_rain", "top", "노란 우비", "☔", 2700, "물보라 끄떡없는 비옷"),
      D(
        "t_sailor",
        "top",
        "세일러복",
        "\uD83C\uDF80",
        3400,
        "빨간 리본 네이비 마린룩",
      ),
      D(
        "t_leather",
        "top",
        "블랙 라이더",
        "\uD83D\uDDA4",
        4200,
        "시크한 가죽 자켓",
      ),
      D(
        "t_kitty",
        "top",
        "고양이 맨투맨",
        "\uD83D\uDC31",
        5100,
        "보들보들 핑크 고양이 티",
      ),
      D(
        "t_santa",
        "top",
        "산타 코트",
        "\uD83C\uDF84",
        6500,
        "하얀 털깃 빨강 코트",
      ),
      D(
        "t_captain",
        "top",
        "선장 제복",
        "\uD83E\uDD0D",
        8250,
        "황금 견장 화이트 제복",
      ),
      D("t_gold", "top", "황금 상의", "✨", 9250, "황금빛 낚시왕 로열 자켓"),
      D(
        "b_cotton",
        "bottom",
        "베이지 면바지",
        "\uD83E\uDE73",
        325,
        "깔끔하고 편한 데일리 반바지",
      ),
      D(
        "b_denim",
        "bottom",
        "데님 반바지",
        "\uD83D\uDC56",
        550,
        "어디에나 어울리는 청반바지",
      ),
      D(
        "b_khaki",
        "bottom",
        "카키 카고바지",
        "\uD83E\uDE73",
        850,
        "활동성 좋은 낚시 반바지",
      ),
      D(
        "b_tennis",
        "bottom",
        "테니스 스커트",
        "\uD83E\uDD0D",
        1200,
        "산뜻한 화이트 주름 치마",
      ),
      D(
        "b_skirt",
        "bottom",
        "네이비 스커트",
        "\uD83D\uDC99",
        1600,
        "단정한 네이비 플리츠 치마",
      ),
      D(
        "b_track",
        "bottom",
        "삼선 트레이닝",
        "\uD83D\uDDA4",
        2000,
        "편안한 블랙 삼선 바지",
      ),
      D(
        "b_jogger",
        "bottom",
        "그레이 조거팬츠",
        "\uD83E\uDE76",
        2500,
        "힙한 스트릿 핏 조거바지",
      ),
      D(
        "b_overalls",
        "bottom",
        "청 멜빵바지",
        "\uD83D\uDC56",
        3100,
        "귀여운 데님 오버롤 팬츠",
      ),
      D(
        "b_wader",
        "bottom",
        "방수 낚시바지",
        "\uD83D\uDC9A",
        3900,
        "물 안 젖는 딥그린 팬츠",
      ),
      D(
        "b_check",
        "bottom",
        "체크 스커트",
        "\uD83E\uDDE1",
        4800,
        "포근한 베이지 체크 치마",
      ),
      D(
        "b_santa",
        "bottom",
        "산타 벨벳바지",
        "❤️",
        6000,
        "따뜻한 레드 겨울 팬츠",
      ),
      D("b_gold", "bottom", "황금 트렁크", "✨", 7500, "번쩍번쩍 럭셔리 팬츠"),
      D(
        "wing_angel",
        "wing",
        "천사 날개",
        "\uD83E\uDEBD",
        0,
        "새하얀 깃털이 층층이 겹친 커다란 날개",
        !0,
      ),
      D(
        "wing_devil",
        "wing",
        "악마 날개",
        "\uD83E\uDD87",
        0,
        "핏줄 선 붉은 막에 검은 뼈가 뻗은 날개",
        !0,
      ),
      D(
        "wing_butterfly",
        "wing",
        "나비 날개",
        "\uD83E\uDD8B",
        0,
        "무지갯빛으로 번지는 나비 날개 두 쌍",
        !0,
      ),
      D(
        "wing_bat",
        "wing",
        "박쥐 날개",
        "\uD83E\uDD87",
        0,
        "보랏빛 털과 물결 가장자리의 박쥐 날개",
        !0,
      ),
      D(
        "wing_fairy",
        "wing",
        "요정 날개",
        "\uD83E\uDDDA",
        0,
        "잎맥처럼 가느다란 빛의 요정 날개",
        !0,
      ),
      D(
        "body_pig",
        "body",
        "돼지 탈",
        "\uD83D\uDC37",
        0,
        "발그레한 돼지 인형옷, 얼굴은 둥근 구멍으로",
        !0,
      ),
      D(
        "body_mummy",
        "body",
        "미이라 붕대",
        "\uD83E\uDDDF",
        0,
        "온몸을 감은 크림색 붕대, 눈만 살짝",
        !0,
      ),
      D(
        "body_shark",
        "body",
        "상어 탈",
        "\uD83E\uDD88",
        0,
        "등지느러미가 솟은 회청빛 상어 인형옷",
        !0,
      ),
      D(
        "body_cat",
        "body",
        "고양이 잠옷",
        "\uD83D\uDC31",
        0,
        "귀와 꼬리가 달린 포근한 고양이 잠옷",
        !0,
      ),
      D(
        "body_ghost",
        "body",
        "유령 이불",
        "\uD83D\uDC7B",
        0,
        "머리부터 발끝까지 덮은 하얀 시트",
        !0,
      ),
      D(
        "body_penguin",
        "body",
        "펭귄 탈",
        "\uD83D\uDC27",
        0,
        "주황 부리가 달린 흑백 펭귄 인형옷",
        !0,
      ),
      D(
        "a_sun",
        "aura",
        "황금 햇살 후광",
        "☀️",
        450,
        "따스한 황금빛이 뒤에서 빛나요",
      ),
      D(
        "a_ocean",
        "aura",
        "물결 오로라",
        "\uD83C\uDF0A",
        700,
        "푸른 심해 물결이 일렁여요",
      ),
      D(
        "a_sakura",
        "aura",
        "벚꽃 핑크 후광",
        "\uD83C\uDF38",
        1000,
        "화사한 분홍빛 꽃잎 후광",
      ),
      D(
        "a_star",
        "aura",
        "별빛 반짝임",
        "⭐",
        1400,
        "반짝반짝 작은 별들이 맴돌아요",
      ),
      D("a_spark", "aura", "번개 스파크", "⚡", 1800, "짜릿한 노란 전기 오라"),
      D(
        "a_flame",
        "aura",
        "불꽃 오라",
        "\uD83D\uDD25",
        2400,
        "뜨겁게 타오르는 붉은 기운",
      ),
      D(
        "a_heart",
        "aura",
        "하트 뿅뿅",
        "\uD83D\uDC97",
        3100,
        "사랑스러운 핑크 하트 후광",
      ),
      D(
        "a_rainbow",
        "aura",
        "무지개 프리즘",
        "\uD83C\uDF08",
        4750,
        "일곱 빛깔 영롱한 최고급 후광",
      ),
    ],
    mr = (t) => Lv.find((e) => e.id === t);
  var Li = [
      {
        id: "platy_red",
        name: "빨강이 (빨강 미키마우스플래티)",
        emoji: "\uD83D\uDC1F",
        color: "#ef4444",
        cost: 15000,
        bonus: "어획 경험치 +5%",
        expBonus: 0.05,
        sellBonus: 0,
        rareBonus: 0,
      },
      {
        id: "platy_orange",
        name: "주황이 (주황 미키마우스플래티)",
        emoji: "\uD83D\uDC20",
        color: "#f97316",
        cost: 30000,
        bonus: "판매 금액 +3% · 경험치 +5%",
        expBonus: 0.05,
        sellBonus: 0.03,
        rareBonus: 0,
      },
      {
        id: "platy_white",
        name: "하양이 (하얀 미키마우스플래티 · 최고)",
        emoji: "\uD83E\uDD0D",
        color: "#e2e8f0",
        cost: 60000,
        bonus: "레어 가중치 +15% · 판매 금액 +5% · 경험치 +10%",
        expBonus: 0.1,
        sellBonus: 0.05,
        rareBonus: 0.15,
      },
    ],
    Gi = "골든애플스네일",
    /* 레벨업 필요 경험치: Lv.20까지 1.42배씩, 그 뒤로는 1.12배씩(우주마을 뒤로 새 마을이 없어서 완만하게) */
    gr = (t) => Math.floor(t <= 20 ? 210 * Math.pow(1.42, t - 1) : 210 * Math.pow(1.42, 19) * Math.pow(1.12, t - 20)),
    Kf = (t) =>
      t >= 15
        ? "신화의 어신"
        : t >= 10
          ? "전설의 강태공"
          : t >= 6
            ? "베테랑 낚시꾼"
            : t >= 3
              ? "숙련 낚시꾼"
              : "초보 낚시꾼",
    titleIcon = (t) =>
      ({
        "초보 낚시꾼": "🎣",
        "숙련 낚시꾼": "🐟",
        "베테랑 낚시꾼": "⚓",
        "전설의 강태공": "🏆",
        "신화의 어신": "🔱",
        "물고기 박사": "📘",
        "타점의 달인": "🎯",
        "피버 마스터": "🔥",
        "구역 정복자": "🗺️",
        "우주 정복자": "🚀",
        "장비 장인": "⚒️",
        "신화의 목격자": "🐉",
        "피싱업체 마스터": "👑",
        "천 마리 낚시꾼": "🎏",
        "보스 사냥꾼": "🐌",
        "잡동사니 수집가": "🧺",
        "펫 애호가": "🐾",
        "부자 낚시꾼": "💰",
        "가족 낚시단": "👨‍👩‍👧",
        마린: "⛵",
      }[t] ??
      (String(t).includes("상어")
        ? "🦈"
        : String(t).includes("토끼")
          ? "🐰"
          : String(t).includes("고양이")
            ? "🐱"
            : "🏅")),
    /* real: 마스터 계정도 실제 달성한 칭호만(능력치 계산용). 표시는 마스터면 전부 해금 */
    getTitles = (t, real) => {
      /* 마스터 계정도 실제로 달성한 칭호만 (예전엔 전부 해금) */
      let adm = !1,
        myth = ["j16", "h16", "f19", "c16", "s30", "g30", "t30"].filter((id) => t.dex.includes(id)).length,
        pc = Object.values(t.perChar ?? {}),
        totalCatch = pc.reduce((a, c) => a + (c.catches ?? 0), 0),
        totalSold = pc.reduce((a, c) => a + (c.coins ?? 0), 0),
        famMin = ["jaeyong", "hayoung", "yeri"].reduce((a, k) => Math.min(a, t.perChar?.[k]?.catches ?? 0), 1e9),
        famSum = ["jaeyong", "hayoung", "yeri"].reduce((a, k) => a + Math.min(t.perChar?.[k]?.catches ?? 0, 100), 0);
      return [
        /* 쉬운 순 → 어려운 순 정렬, 보유 효과도 난이도에 비례해 점진 상승 (프레임과 조건 분리) */
        { id: "초보 낚시꾼", cond: "레벨 5 달성", ok: adm || t.lv >= 5, prog: [Math.min(t.lv, 5), 5], exp: 0.03, label: "경험치 +3%" },
        { id: "타점의 달인", cond: "25콤보 이상 달성", ok: adm || t.bestCombo >= 25, prog: [Math.min(t.bestCombo ?? 0, 25), 25], gauge: 0.5, label: "초록 칸 +0.5" },
        { id: "숙련 낚시꾼", cond: "레벨 12 달성", ok: adm || t.lv >= 12, prog: [Math.min(t.lv, 12), 12], exp: 0.05, label: "경험치 +5%" },
        { id: "장비 장인", cond: "낚싯대 Lv.15 이상 강화", ok: adm || t.rod >= 15, prog: [Math.min(t.rod, 15), 15], gauge: 0.8, label: "초록 칸 +0.8" },
        { id: "잡동사니 수집가", cond: "잡동사니 도감 전부 모으기", ok: adm || (t.junkDex?.length ?? 0) >= Dn.length, prog: [t.junkDex?.length ?? 0, Dn.length], exp: 0.06, label: "경험치 +6%" },
        { id: "베테랑 낚시꾼", cond: "레벨 18 달성", ok: adm || t.lv >= 18, prog: [Math.min(t.lv, 18), 18], sell: 0.02, label: "판매가 +2%" },
        { id: "가족 낚시단", cond: "재용·하영·예리 모두 100마리 이상", ok: adm || famMin >= 100, prog: [famSum, 300], exp: 0.07, label: "경험치 +7%" },
        { id: "피버 마스터", cond: "30콤보 이상 달성", ok: adm || t.bestCombo >= 30, prog: [Math.min(t.bestCombo ?? 0, 30), 30], rare: 0.02, label: "대어 확률 +2%" },
        { id: "펫 애호가", cond: "펫 3마리 모두 데려오기", ok: adm || (t.pets?.length ?? 0) >= 3, prog: [Math.min(t.pets?.length ?? 0, 3), 3], rare: 0.02, label: "대어 확률 +2%" },
        { id: "물고기 박사", cond: "도감 90종 이상 달성", ok: adm || t.dex.length >= 90, prog: [Math.min(t.dex.length, 90), 90], rare: 0.03, label: "대어 확률 +3%" },
        { id: "부자 낚시꾼", cond: "물고기 판매로 누적 30만 코인", ok: adm || totalSold >= 300000, prog: [Math.min(totalSold, 300000), 300000], sell: 0.02, label: "판매가 +2%" },
        { id: "전설의 강태공", cond: "레벨 25 달성", ok: adm || t.lv >= 25, prog: [Math.min(t.lv, 25), 25], rare: 0.03, label: "대어 확률 +3%" },
        { id: "구역 정복자", cond: "낚시터 도감 100% 완성 2곳 이상", ok: adm || (t.dexRewards?.length ?? 0) >= 2, prog: [Math.min(t.dexRewards?.length ?? 0, 2), 2], sell: 0.03, label: "판매가 +3%" },
        { id: "보스 사냥꾼", cond: "보스 30번 처치", ok: adm || (t.bossKills ?? 0) >= 30, prog: [Math.min(t.bossKills ?? 0, 30), 30], sell: 0.04, label: "판매가 +4%" },
        { id: "천 마리 낚시꾼", cond: "물고기 누적 1,000마리", ok: adm || totalCatch >= 1000, prog: [Math.min(totalCatch, 1000), 1000], gauge: 1.5, label: "초록 칸 +1.5" },
        { id: "신화의 목격자", cond: "신화 등급 물고기 2종 이상 획득", ok: adm || myth >= 2, prog: [Math.min(myth, 2), 2], sell: 0.04, label: "판매가 +4%" },
        { id: "우주 정복자", cond: "우주마을 도감 100% 완성", ok: adm || (t.dexRewards ?? []).includes(5), prog: [(t.dexRewards ?? []).includes(5) ? 1 : 0, 1], rare: 0.04, label: "대어 확률 +4%" },
        { id: "유령 퇴치사", cond: "유령마을 도감 100% 완성", ok: adm || (t.dexRewards ?? []).includes(6), prog: [(t.dexRewards ?? []).includes(6) ? 1 : 0, 1], rare: 0.04, label: "대어 확률 +4%" },
        { id: "토이 마스터", cond: "토이마을 도감 100% 완성", ok: adm || (t.dexRewards ?? []).includes(7), prog: [(t.dexRewards ?? []).includes(7) ? 1 : 0, 1], sell: 0.05, label: "판매가 +5%" },
        { id: "신화의 어신", cond: "레벨 30 달성", ok: adm || t.lv >= 30, prog: [Math.min(t.lv, 30), 30], exp: 0.15, label: "경험치 +15%" },
      ];
    },
    calcTitleBonus = (t) => {
      let b = { exp: 0, rare: 0, sell: 0, gauge: 0 };
      if (!t) return b;
      for (let it of getTitles(t, !0)) {
        if (!it.ok) continue;
        b.exp += it.exp ?? 0;
        b.rare += it.rare ?? 0;
        b.sell += it.sell ?? 0;
        b.gauge += it.gauge ?? 0;
      }
      return b;
    };

  /* ============================================================
   * 아이콘·공통 UI 부품 — 버튼, 칩, 패널 등
   * ============================================================ */
  var pt = P(_t());
  var br = (t, e) => ({
      width: t,
      height: t,
      viewBox: "0 0 64 64",
      className: e,
      "aria-hidden": !0,
    }),
    cs = {
      stroke: "#1d3a5f",
      strokeWidth: 2.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
  function PetGiftBox({ size: e = 40 }) {
    /* 펫 선물상자: 다른 그림처럼 얇은 갈색 외곽선 + 단계 음영. 분홍 상자에 노란 리본·리본매듭 */
    let ol = { stroke: "#5a2410", strokeLinejoin: "round" };
    return pt.jsxs("svg", {
      ...br(e),
      style: { overflow: "visible", display: "block" },
      children: [
        pt.jsxs("defs", {
          children: [
            pt.jsxs("linearGradient", { id: "pg-b", x1: "0", y1: "0", x2: "0", y2: "1", children: [pt.jsx("stop", { offset: "0", stopColor: "#ff9fc2" }), pt.jsx("stop", { offset: "1", stopColor: "#f0679a" })] }),
            pt.jsxs("linearGradient", { id: "pg-l", x1: "0", y1: "0", x2: "0", y2: "1", children: [pt.jsx("stop", { offset: "0", stopColor: "#ffc1d8" }), pt.jsx("stop", { offset: "1", stopColor: "#ff8db5" })] }),
            pt.jsxs("linearGradient", { id: "pg-r", x1: "0", y1: "0", x2: "0", y2: "1", children: [pt.jsx("stop", { offset: "0", stopColor: "#fff6c9" }), pt.jsx("stop", { offset: "1", stopColor: "#ffd257" })] }),
          ],
        }),
        pt.jsx("rect", { x: 11, y: 29, width: 42, height: 28, rx: 5, fill: "url(#pg-b)", strokeWidth: 1.8, ...ol }),
        /* 오른쪽 그늘 */
        pt.jsx("path", { d: "M44 31 h6 a2 2 0 0 1 2 2 v19 a3 3 0 0 1 -3 3 h-5 z", fill: "#d94a80", opacity: 0.45 }),
        pt.jsx("rect", { x: 8, y: 21, width: 48, height: 11, rx: 4.5, fill: "url(#pg-l)", strokeWidth: 1.8, ...ol }),
        pt.jsx("path", { d: "M12 24.5 h13", stroke: "#fff", strokeWidth: 2.4, strokeLinecap: "round", opacity: 0.85 }),
        pt.jsx("rect", { x: 27.5, y: 21, width: 9, height: 36, fill: "url(#pg-r)", strokeWidth: 1.6, ...ol }),
        pt.jsx("path", { d: "M32 21 C24 8 12 12 17 19 C20 23 27 22 32 21 Z", fill: "url(#pg-r)", strokeWidth: 1.7, ...ol }),
        pt.jsx("path", { d: "M32 21 C40 8 52 12 47 19 C44 23 37 22 32 21 Z", fill: "url(#pg-r)", strokeWidth: 1.7, ...ol }),
        pt.jsx("path", { d: "M21 15.5 C24 14.5 27 16 29 19 M43 15.5 C40 14.5 37 16 35 19", fill: "none", stroke: "#e6a92a", strokeWidth: 1.8, strokeLinecap: "round" }),
        pt.jsx("circle", { cx: 32, cy: 20.5, r: 4, fill: "#ffe27a", strokeWidth: 1.6, ...ol }),
        pt.jsx("path", { d: "M15 35 v6", stroke: "#fff", strokeWidth: 1.7, strokeLinecap: "round", opacity: 0.75 }),
        pt.jsx("circle", { cx: 15, cy: 45, r: 1.4, fill: "#fff", opacity: 0.75 }),
        pt.jsx("path", { d: "M55 8 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z", fill: "#fff6c9", stroke: "#5a2410", strokeWidth: 0.8 }),
      ],
    });
  }
  function BossHeart({ on: t, size: e = 18, lose: a }) {
    /* 보스전 남은 기회: 파란 구슬(하트는 체력처럼 보여서 바꿈). 진한 외곽선 + 위가 밝은 그라데이션 + 반짝 하이라이트. 쓴 기회는 회색 */
    let d = "M32 6 A26 26 0 1 1 31.99 6 Z";
    return pt.jsxs("svg", {
      ...br(e),
      style: { overflow: "visible", display: "block", animation: a ? "heartLose .5s ease-out" : void 0 },
      children: [
        pt.jsx("defs", {
          children: pt.jsxs("linearGradient", {
            id: t ? "bh-on" : "bh-off",
            x1: "0",
            y1: "0",
            x2: "0",
            y2: "1",
            children: t
              ? [
                  pt.jsx("stop", { offset: "0", stopColor: "#a5ecff" }, 0),
                  pt.jsx("stop", { offset: ".55", stopColor: "#38b6f5" }, 1),
                  pt.jsx("stop", { offset: "1", stopColor: "#1670c9" }, 2),
                ]
              : [
                  pt.jsx("stop", { offset: "0", stopColor: "#e9edf3" }, 0),
                  pt.jsx("stop", { offset: "1", stopColor: "#b8c1ce" }, 1),
                ],
          }),
        }),
        pt.jsx("path", {
          d,
          fill: `url(#${t ? "bh-on" : "bh-off"})`,
          stroke: t ? "#0b3f78" : "#5b6577",
          strokeWidth: 5,
          strokeLinejoin: "round",
        }),
        t &&
          pt.jsx("path", {
            d: "M16 24 C17 18 21 14 27 13",
            fill: "none",
            stroke: "#fff",
            strokeWidth: 5,
            strokeLinecap: "round",
            opacity: 0.85,
          }),
        t && pt.jsx("circle", { cx: 15, cy: 31, r: 2.6, fill: "#fff", opacity: 0.8 }),
      ],
    });
  }
  /* 마을별 미끼: 그 마을에서만 씀(마을에 들어가면 자동으로 그 마을 미끼).
     값은 한 번 던질 때 평균 수입(판매 보너스 없이 초보 310 · 재용 500 · 하영 850 · 예리 1,230)과 거의 같게 잡아
     평소 순수익은 0에 가깝고, 핫타임·강화·펫·칭호 보너스로 돈을 벌게 함.
     0 = 새싹 미끼(스타터팩): Lv.4 이하 초보마을 전용, Lv.5부터는 못 씀(사재기 방지) */
  var STARTER_MAX_LV = 4,
    BAIT = {
      0: { name: "새싹 미끼", price: 500, c: { ol: "#6b5a46", fill: "#ffffff", hi: "#ffffff", seg: "#c9bba8" } },
      1: { name: "초보 미끼", price: 1000, c: { ol: "#5a1430", fill: "#ff7aa8", hi: "#ffc4d8", seg: "#c2386b" } },
      2: { name: "재용 미끼", price: 2500, c: { ol: "#14451c", fill: "#6fd36a", hi: "#c9f5c1", seg: "#2f9a3a" } },
      3: { name: "하영 미끼", price: 5000, c: { ol: "#2a0845", fill: "#c28cff", hi: "#ecdcff", seg: "#7d3fd0" } },
      4: { name: "예리 미끼", price: 7000, c: { ol: "#5a3a00", fill: "#ffd23f", hi: "#fff1b0", seg: "#d19a00" } },
      9: { name: "산타 미끼", price: 1000, c: { ol: "#2b1418", fill: "#ffffff", hi: "#ffffff", seg: "#e8445c" } },
      5: { name: "우주 미끼", price: 11000, c: { ol: "#1c2a44", fill: "#b9c6d8", hi: "#eef4ff", seg: "#36d6ff" } },
      6: { name: "유령 미끼", price: 13000, c: { ol: "#2a2340", fill: "#e9e6ff", hi: "#ffffff", seg: "#8fe3d0" } },
      7: { name: "토이 미끼", price: 15000, c: { ol: "#162d59", fill: "#3b82f6", hi: "#bae6fd", seg: "#1d4ed8" } },
    },
    /* 레벨로 열린 가장 높은 마을 (퀘스트 미끼 보상은 서 있는 곳이 아니라 이 마을 미끼로 줌) */
    topZone = (lv) => os.filter((z) => (lv ?? 1) >= z.minLv).reduce((a, z) => Math.max(a, z.id), 1),
    baitOf = (s, z) => s?.baits?.[z] ?? 0,
    /* 새싹 미끼를 지금 쓸 수 있나: Lv.4 이하 + 초보마을 */
    starterOk = (s) => (s?.lv ?? 1) <= STARTER_MAX_LV && s?.zone === 1,
    /* 지금 마을에서 던질 수 있는 미끼 수 (초보마을 Lv.4 이하는 새싹 미끼 포함) */
    baitHere = (s) => baitOf(s, s?.zone) + (starterOk(s) ? (s?.starterBait ?? 0) : 0),
    /* 미끼가 떨어졌을 때 바로 살 묶음: Lv.4 이하 초보마을은 스타터팩, 그 밖에는 그 마을 미끼 */
    baitPack = (s) =>
      starterOk(s)
        ? { key: 0, ...BAIT[0] }
        : s.zone === SANTA_Z
          ? { key: SANTA_Z, ...BAIT[SANTA_Z], price: santaBaitPrice(s) }
          : { key: s.zone, ...BAIT[s.zone] },
    buyPack = (y, k) => (k === 0 ? (y.starterBait = (y.starterBait ?? 0) + 20) : (y.baits[k] = baitOf(y, k) + 20));
  function rg({ size: t = 22, className: e, purple: pu, zone: zn = 1 }) {
    /* 미끼: 진한 외곽선이 있는 통통한 지렁이. 색 = 마을(zone). purple = 특수 미끼(무지개 + 금 왕관) */
    let body = "M12 46 C12 30 26 24 34 30 C40 35 46 32 48 24 C50 17 56 16 56 22",
      C = pu
        ? { ol: "#3a1450", fill: "url(#rgRainbow)", hi: "#ffffff", seg: "rgba(255,255,255,.75)" }
        : (BAIT[zn] ?? BAIT[1]).c;
    /* 새싹 미끼(zone 0)는 머리에 작은 새싹 잎 */
    let sprout = zn === 0 && !pu;
    /* 우주 미끼(zone 5, 로봇 모양)는 머리에 안테나 + 빛나는 하늘색 눈 */
    let robot = zn === 5 && !pu;
    /* 유령 미끼(zone 6, 도깨비불)는 머리에 파란 도깨비불 + 꼬리 안개 */
    let ghost = zn === 6 && !pu;
    /* 토이 미끼(zone 7, 태엽 장난감)는 토이 블루 몸통 + 노란 브릭 돌기 + 등 위 금색 태엽 */
    let toy = zn === 7 && !pu;
    /* 산타 미끼(zone 9)는 빨강·흰색 사탕 줄무늬 + 산타 모자 */
    let santa = zn === 9 && !pu;
    return pt.jsxs("svg", {
      ...br(t, e),
      children: [
        pu &&
          pt.jsx("defs", {
            children: pt.jsxs("linearGradient", {
              id: "rgRainbow",
              x1: "0", y1: "0", x2: "1", y2: "0",
              gradientUnits: "objectBoundingBox",
              children: [
                pt.jsx("stop", { offset: "0", stopColor: "#ff5a5a" }, "a"),
                pt.jsx("stop", { offset: ".2", stopColor: "#ffa53a" }, "b"),
                pt.jsx("stop", { offset: ".4", stopColor: "#ffe14a" }, "c"),
                pt.jsx("stop", { offset: ".6", stopColor: "#5fd46a" }, "d"),
                pt.jsx("stop", { offset: ".8", stopColor: "#4aa8ff" }, "e"),
                pt.jsx("stop", { offset: "1", stopColor: "#a066ff" }, "f"),
              ],
            }),
          }),
        pt.jsx("path", { d: body, fill: "none", stroke: C.ol, strokeWidth: santa ? 15.4 : 17, strokeLinecap: "round", strokeLinejoin: "round" }),
        pt.jsx("path", { d: body, fill: "none", stroke: C.fill, strokeWidth: 12, strokeLinecap: "round", strokeLinejoin: "round" }),
        /* 산타 미끼: 몸통을 따라 빨강 띠를 번갈아 칠해 사탕 줄무늬 */
        santa &&
          pt.jsx("defs", {
            children: pt.jsxs("pattern", {
              id: "rgCandy",
              width: 16,
              height: 16,
              patternUnits: "userSpaceOnUse",
              patternTransform: "rotate(-40)",
              children: [pt.jsx("rect", { width: 16, height: 16, fill: "#ffffff" }), pt.jsx("rect", { width: 11, height: 16, fill: "#e8445c" })],
            }),
          }),
        santa && pt.jsx("path", { d: body, fill: "none", stroke: "url(#rgCandy)", strokeWidth: 12, strokeLinecap: "round", strokeLinejoin: "round" }),
        /* 산타 미끼는 흰 광 없음 */
        !santa && pt.jsx("path", { d: "M11 43 C12 32 24 27 32 31", fill: "none", stroke: C.hi, strokeWidth: 3.2, strokeLinecap: "round" }),
        pt.jsx("path", {
          d: santa ? "" : "M19 33 l4 8 M28 29 l1 9 M38 33 l5 -7 M47 27 l6 3",
          fill: "none",
          stroke: C.seg,
          strokeWidth: 2.4,
          strokeLinecap: "round",
        }),
        sprout && pt.jsx("path", { d: "M56 16 C55 11 51 9 47 10 C48 14 52 16 56 16 Z M56 16 C57 11 61 8 64 9 C63 13 60 16 56 16 Z", fill: "#7ed957", stroke: "#2f6b1f", strokeWidth: 1.4, strokeLinejoin: "round" }),
        santa && pt.jsx("path", { transform: "translate(-0.4 1.6) rotate(18 56 12)", d: "M50 11.5 C50.5 5.5 54 2.8 58.2 4 L60.4 11.5 Z", fill: "#e0283a", stroke: "#2b1418", strokeWidth: 1.8, strokeLinejoin: "round" }),
        santa && pt.jsx("path", { transform: "translate(-0.4 1.6) rotate(18 56 12)", d: "M48.6 12 H60.2", stroke: "#2b1418", strokeWidth: 7.6, strokeLinecap: "round" }),
        santa && pt.jsx("path", { transform: "translate(-0.4 1.6) rotate(18 56 12)", d: "M48.6 12 H60.2", stroke: "#ffffff", strokeWidth: 4, strokeLinecap: "round" }),
        santa && pt.jsx("circle", { transform: "translate(-0.4 1.6) rotate(18 56 12)", cx: 58, cy: 3.8, r: 2.3, fill: "#ffffff", stroke: "#2b1418", strokeWidth: 1.8 }),
        robot && pt.jsx("path", { d: "M56 17 L58 7", stroke: "#1c2a44", strokeWidth: 2, strokeLinecap: "round" }),
        robot && pt.jsx("circle", { cx: 58.3, cy: 6, r: 2.6, fill: "#ff5ac8", stroke: "#1c2a44", strokeWidth: 1.4 }),
        ghost && pt.jsx("path", { d: "M52 13 C49 8 54 4 55 1.5 C57 4.5 60 8 58 13 Z", fill: "#67e8f9", stroke: "#1d3a5f", strokeWidth: 1.6, strokeLinejoin: "round" }),
        ghost && pt.jsx("circle", { cx: 55, cy: 9.8, r: 1.6, fill: "#ffffff" }),
        ghost && pt.jsx("circle", { cx: 7.5, cy: 50, r: 2.3, fill: "#8fe3d0", opacity: 0.85 }),
        ghost && pt.jsx("circle", { cx: 4.5, cy: 54, r: 1.5, fill: "#c4b5fd", opacity: 0.75 }),
        /* 토이 미끼: 등 위 금색 태엽 열쇠 + 블록 스터드 */
        toy && pt.jsx("path", { d: "M27 25 L25 16", stroke: "#5a3a00", strokeWidth: 2.4, strokeLinecap: "round" }),
        toy && pt.jsx("circle", { cx: 21.5, cy: 13.5, r: 3.4, fill: "none", stroke: "#fbbf24", strokeWidth: 2.6 }),
        toy && pt.jsx("circle", { cx: 21.5, cy: 13.5, r: 3.4, fill: "none", stroke: "#5a3a00", strokeWidth: 0.9 }),
        toy && pt.jsx("circle", { cx: 28, cy: 12.2, r: 3.4, fill: "none", stroke: "#fbbf24", strokeWidth: 2.6 }),
        toy && pt.jsx("circle", { cx: 28, cy: 12.2, r: 3.4, fill: "none", stroke: "#5a3a00", strokeWidth: 0.9 }),
        toy && pt.jsx("rect", { x: 40, y: 20, width: 5.5, height: 3.2, rx: 1.1, fill: "#fde047", stroke: "#162d59", strokeWidth: 1.4, transform: "rotate(-45 42.7 21.6)" }),
        pt.jsx("circle", { cx: 55, cy: 20, r: 2.4, fill: robot ? "#36d6ff" : C.ol, stroke: robot ? "#1c2a44" : undefined, strokeWidth: robot ? 1 : undefined }),
        pt.jsx("circle", { cx: 55.7, cy: 19.3, r: 0.8, fill: "#fff" }),
        /* 특수 미끼는 머리에 금 왕관 */
        pu &&
          pt.jsx("path", {
            transform: "translate(-2.6 0.4) rotate(20 56 14)",
            d: "M49 15.5 L48 6.5 L52.3 10.2 L55.8 3.6 L59.3 10.2 L63.4 6.5 L62.6 15.5 Z",
            fill: "#ffd23f",
            stroke: "#6b4300",
            strokeWidth: 1.8,
            strokeLinejoin: "round",
          }),
        pu && pt.jsx("path", { transform: "translate(-2.6 0.4) rotate(20 56 14)", d: "M49.6 13 H62", stroke: "#e0a400", strokeWidth: 1.4 }),
        pu && pt.jsx("circle", { transform: "translate(-2.6 0.4) rotate(20 56 14)", cx: 55.8, cy: 11.6, r: 1.3, fill: "#e0483e" }),
      ],
    });
  }
  function cg({ size: t = 24, className: e }) {
    return pt.jsxs("svg", {
      ...br(t, e),
      children: [
        pt.jsx("rect", {
          x: 15,
          y: 10,
          width: 34,
          height: 46,
          rx: 5,
          fill: "#fdf6ec",
          ...cs,
        }),
        pt.jsx("rect", {
          x: 24,
          y: 5,
          width: 16,
          height: 11,
          rx: 4,
          fill: "#c99a5e",
          ...cs,
        }),
        pt.jsx("path", {
          d: "M22 28 l4 4 7-8 M22 42 l4 4 7-8",
          fill: "none",
          stroke: "#3a9e6b",
          strokeWidth: 3.6,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }),
        pt.jsx("path", {
          d: "M37 28 h6 M37 42 h6",
          stroke: "#b5c4d1",
          strokeWidth: 3.6,
          strokeLinecap: "round",
        }),
      ],
    });
  }
  function Vf({ size: t = 24, className: e }) {
    return pt.jsxs("svg", {
      ...br(t, e),
      children: [
        pt.jsx("path", {
          d: "M20 8 h24 v14 a12 12 0 0 1-24 0Z",
          fill: "#f7c948",
          ...cs,
        }),
        pt.jsx("path", {
          d: "M20 13 H10 a10 10 0 0 0 12 11 M44 13 h10 a10 10 0 0 1-12 11",
          fill: "none",
          stroke: "#e8a82e",
          strokeWidth: 5,
        }),
        pt.jsx("path", {
          d: "M32 34 v8 M22 52 h20 M27 42 h10 l2 10 H25Z",
          fill: "#e8a82e",
          stroke: "#1d3a5f",
          strokeWidth: 2.4,
          strokeLinejoin: "round",
        }),
        pt.jsx("path", {
          d: "M32 14 l2 4.2 4.6.6-3.4 3.2.9 4.6-4.1-2.2-4.1 2.2.9-4.6-3.4-3.2 4.6-.6Z",
          fill: "#fff3b0",
        }),
      ],
    });
  }
  function ug({ size: t = 36, className: e }) {
    return pt.jsxs("svg", {
      ...br(t, e),
      children: [
        pt.jsx("path", {
          d: "M10 56 L54 8",
          stroke: "#8a5c2e",
          strokeWidth: 5.4,
          strokeLinecap: "round",
        }),
        pt.jsx("path", {
          d: "M10 56 L54 8",
          stroke: "#c98d4b",
          strokeWidth: 2.4,
          strokeLinecap: "round",
        }),
        pt.jsx("circle", { cx: 22, cy: 47, r: 6.4, fill: "#5e7d96", ...cs }),
        pt.jsx("circle", { cx: 22, cy: 47, r: 2.6, fill: "#d9e2ea" }),
        pt.jsx("path", {
          d: "M54 8 q4 16-2 28",
          fill: "none",
          stroke: "#9ab2c4",
          strokeWidth: 2.2,
        }),
        pt.jsx("circle", { cx: 52, cy: 40, r: 4.6, fill: "#e0483e", ...cs }),
        pt.jsx("path", { d: "M47.4 40 h9.2", stroke: "#fff", strokeWidth: 3 }),
      ],
    });
  }
  var aa = P(_t());
  var Ot = {
      bobber: "assets/design/bobber.webp",
      dex: "assets/design/icon_dex_v2.png",
      gear: "assets/design/icon_gear_v2.png",
      pet: "assets/design/icon_pet_v2.png",
      spot: "assets/design/icon_spot_v2.png",
      shop: "assets/design/icon_shop_v2.png",
      bag: "assets/design/icon_bag.webp",
      coin: "assets/design/icon_coin.webp",
      cog: "assets/design/icon_cog.webp",
      fish: "assets/design/icon_fish.webp",
    },
    na = {
      background: "rgba(13,42,80,.78)",
      border: "1px solid rgba(255,255,255,.35)",
      boxShadow: "0 2px 8px rgba(10,30,60,.18)",
    },
    ln = { background: "#ffffff", boxShadow: "0 2px 8px rgba(10,30,60,.12)" },
    Le = "#2f3a47";
  /* 버튼 글씨 그림(쿠키런체 + 갈색 테두리). 모두 같은 글자 크기로 만들어 높이만 맞추면 크기가 같음 */
  var BTN_TEXT = {
    낚시하기: "fish",
    "던지는 중…": "cast",
    "기다리는 중…": "wait",
    "당기기!": "pull",
    "멈추기!": "stop",
    "공격!": "atk",
  };
  function $f({ label: t, onClick: e, disabled: a, tone: n = "orange" }) {
    let key = BTN_TEXT[t] ?? "fish",
      img = `assets/btn/full_${key}.png`;
    return aa.jsx("button", {
      "aria-label": t,
      onClick: e,
      disabled: a,
      className: `relative block select-none ${a ? "cursor-not-allowed" : "cursor-pointer transition-transform duration-75 active:translate-y-[3px] active:brightness-95"}`,
      style: {
        width: "100%",
        aspectRatio: "4.505",
        marginRight: 0,
        marginBottom: 11,
        padding: 0,
        border: 0,
        background: `url(${img}) center / 100% 100% no-repeat`,
        opacity: a ? 0.72 : 1,
        filter: a ? "saturate(.35) brightness(1.03) drop-shadow(0 4px 6px rgba(0,0,0,.3))" : "drop-shadow(0 4px 6px rgba(0,0,0,.3))",
      },
    });
  }
  function Qt({
    children: t,
    onClick: e,
    disabled: a,
    tone: n = "blue",
    ariaLabel: i,
    className: l = "",
    style: st,
  }) {
    /* 게임 스타일 버튼: 위 광택 + 아래 두께 (낚시하기·게이지와 같은 톤) */
    let tones = {
        blue: ["linear-gradient(180deg,#6cc4ff 0%,#2f8fd0 55%,#1f74b8 100%)", "#155a93", "#5aaee6"],
        dark: ["linear-gradient(180deg,#4a6290 0%,#2a3c5e 60%,#22324f 100%)", "#141f36", "#4d6590"],
        light: ["linear-gradient(180deg,#fffaf0 0%,#f3e6cc 100%)", "#c9ad78", "#e8d3a6"],
        amber: ["linear-gradient(180deg,#ffd76a 0%,#ffb020 60%,#f39a00 100%)", "#b86a00", "#ffc95a"],
      },
      tt = a ? ["#cfd4db", "#a9b0ba"] : (tones[n] ?? tones.blue),
      s = tt[0],
      o = a
        ? "#6b7280"
        : n === "light"
          ? "#5a3d10"
          : n === "amber"
            ? "#6a3a00"
            : "#ffffff";
    return aa.jsx("button", {
      "aria-label": i,
      onClick: e,
      disabled: a,
      className: `shrink-0 rounded-full px-3.5 py-2 text-[13px] font-black whitespace-nowrap select-none ${a ? "cursor-not-allowed" : "cursor-pointer transition-transform duration-75 active:translate-y-[2px]"} ${l}`,
      style: {
        background: s,
        color: o,
        border: a ? "none" : `1.5px solid ${tt[2]}`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,.22), 0 3px 0 ${tt[1]}`,
        marginBottom: 3,
        ...st,
      },
      children: t,
    });
  }
  function yr({ children: t, selected: e, onClick: a, compact: c }) {
    return aa.jsx("button", {
      "aria-pressed": e,
      onClick: a,
      className: c
        ? "flex-1 rounded-full px-1.5 py-1.5 text-[12px] font-black whitespace-nowrap select-none text-center"
        : "rounded-full px-3.5 py-1.5 text-[13px] font-black whitespace-nowrap select-none",
      /* 탭: 선택은 산호색 리본(게이지 제목과 같은 색), 나머지는 크림 칩 */
      style: e
        ? {
            background: "linear-gradient(180deg,#f7a07a 0%,#ef7d55 50%,#e2633c 100%)",
            ...RIB_TXT,
            WebkitTextStroke: "2.5px #8a3a1c",
            border: "1.5px solid #f4d9a8",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 0 2px 0 #a8492a",
          }
        : {
            background: "#fffaf0",
            color: "#6b4a1e",
            border: "1.5px solid #e8c88a",
            boxShadow: "0 2px 0 #d8b77a",
          },
      children: t,
    });
  }
  var He = {
    a_flame: "assets/items/a_flame.webp",
    a_heart: "assets/items/a_heart.webp",
    a_ocean: "assets/items/a_ocean.webp",
    a_rainbow: "assets/items/a_rainbow.webp",
    a_sakura: "assets/items/a_sakura.webp",
    a_spark: "assets/items/a_spark.webp",
    a_star: "assets/items/a_star.webp",
    a_sun: "assets/items/a_sun.webp",
    b_check: "assets/items/b_check.webp",
    b_cotton: "assets/items/b_cotton.webp",
    b_denim: "assets/items/b_denim.webp",
    b_gold: "assets/items/b_gold.webp",
    b_jogger: "assets/items/b_jogger.webp",
    b_khaki: "assets/items/b_khaki.webp",
    b_overalls: "assets/items/b_overalls.webp",
    b_santa: "assets/items/b_santa.webp",
    b_skirt: "assets/items/b_skirt.webp",
    b_tennis: "assets/items/b_tennis.webp",
    b_track: "assets/items/b_track.webp",
    b_wader: "assets/items/b_wader.webp",
    body_cat: "assets/items/body_cat.webp",
    body_ghost: "assets/items/body_ghost.webp",
    body_mummy: "assets/items/body_mummy.webp",
    body_penguin: "assets/items/body_penguin.webp",
    body_pig: "assets/items/body_pig.webp",
    body_shark: "assets/items/body_shark.webp",
    h_bandana: "assets/items/h_bandana.webp",
    h_beret: "assets/items/h_beret.webp",
    h_bunny: "assets/items/h_bunny.webp",
    h_cap: "assets/items/h_cap.webp",
    h_captain: "assets/items/h_captain.webp",
    h_crown: "assets/items/h_crown.webp",
    h_fishhead: "assets/items/h_fishhead.webp",
    h_flower: "assets/items/h_flower.webp",
    h_frog: "assets/items/h_frog.webp",
    h_halo: "assets/items/h_halo.webp",
    h_helmet: "assets/items/h_helmet.webp",
    h_horns: "assets/items/h_horns.webp",
    h_jelly: "assets/items/h_jelly.webp",
    h_santa: "assets/items/h_santa.webp",
    h_straw: "assets/items/h_straw.webp",
    h_wizard: "assets/items/h_wizard.webp",
    t_aloha: "assets/items/t_aloha.webp",
    t_captain: "assets/items/t_captain.webp",
    t_gold: "assets/items/t_gold.webp",
    t_hoodie: "assets/items/t_hoodie.webp",
    t_kitty: "assets/items/t_kitty.webp",
    t_leather: "assets/items/t_leather.webp",
    t_plaid: "assets/items/t_plaid.webp",
    t_rain: "assets/items/t_rain.webp",
    t_sailor: "assets/items/t_sailor.webp",
    t_santa: "assets/items/t_santa.webp",
    t_stripe: "assets/items/t_stripe.webp",
    t_sweat: "assets/items/t_sweat.webp",
    t_vest: "assets/items/t_vest.webp",
    wing_angel: "assets/items/wing_angel.webp",
    wing_bat: "assets/items/wing_bat.webp",
    wing_butterfly: "assets/items/wing_butterfly.webp",
    wing_devil: "assets/items/wing_devil.webp",
    wing_fairy: "assets/items/wing_fairy.webp",
  };

  /* ============================================================
   * 데이터 2 — 전신슈트·날개 목록과 가격
   * ============================================================ */
  var us = [
      {
        id: "suit_shark",
        name: "상어 슈트",
        desc: "파란 후드에 상어 이빨, 지느러미와 꼬리, 상어 슬리퍼",
        pieces: 15,
        legacyId: "body_shark",
      },
      {
        id: "suit_pig",
        name: "돼지 슈트",
        desc: "분홍 돼지코와 귀, 돌돌 말린 꼬리",
        pieces: 15,
        legacyId: "body_pig",
      },
      {
        id: "suit_dino",
        name: "공룡 슈트",
        desc: "초록 몸에 등에 뾰족한 돌기, 긴 꼬리",
        pieces: 15,
      },
      {
        id: "suit_penguin",
        name: "펭귄 슈트",
        desc: "검정·흰색 몸, 노란 부리 장식, 짧은 날개 팔",
        pieces: 15,
        legacyId: "body_penguin",
      },
      {
        id: "suit_bear",
        name: "곰 슈트",
        desc: "갈색 몸, 둥근 귀, 배에 밝은 원형 무늬",
        pieces: 15,
      },
      {
        id: "suit_cat",
        name: "고양이 슈트",
        desc: "크림 몸에 주황·회색 얼룩, 고양이 귀와 꼬리",
        pieces: 15,
        legacyId: "body_cat",
      },
      {
        id: "suit_frog",
        name: "개구리 슈트",
        desc: "초록 몸에 동그란 눈 후드, 노란 배, 물갈퀴 발",
        pieces: 15,
      },
    ],
    Jf = (t) => us.find((e) => e.id === t),
    Hn = {
      suit_shark: {
        jaeyong: "assets/suit/shark_jaeyong.webp?v=153",
        hayoung: "assets/suit/shark_hayoung.webp?v=153",
        yeri: "assets/suit/shark_yeri.webp?v=153",
      },
      suit_pig: {
        jaeyong: "assets/suit/pig_jaeyong.webp?v=153",
        hayoung: "assets/suit/pig_hayoung.webp?v=153",
        yeri: "assets/suit/pig_yeri.webp?v=153",
      },
      suit_dino: {
        jaeyong: "assets/suit/dino_jaeyong.webp?v=153",
        hayoung: "assets/suit/dino_hayoung.webp?v=153",
        yeri: "assets/suit/dino_yeri.webp?v=153",
      },
      suit_penguin: {
        jaeyong: "assets/suit/penguin_jaeyong.webp?v=153",
        hayoung: "assets/suit/penguin_hayoung.webp?v=153",
        yeri: "assets/suit/penguin_yeri.webp?v=153",
      },
      suit_bear: {
        jaeyong: "assets/suit/bear_jaeyong.webp?v=153",
        hayoung: "assets/suit/bear_hayoung.webp?v=153",
        yeri: "assets/suit/bear_yeri.webp?v=153",
      },
      suit_cat: {
        jaeyong: "assets/suit/cat_jaeyong.webp?v=153",
        hayoung: "assets/suit/cat_hayoung.webp?v=153",
        yeri: "assets/suit/cat_yeri.webp?v=153" /* 새 그림으로 교체 (v153) */,
      },
      suit_frog: {
        jaeyong: "assets/suit/frog_jaeyong.webp?v=153",
        hayoung: "assets/suit/frog_hayoung.webp?v=153",
        yeri: "assets/suit/frog_yeri.webp?v=153",
      },
    },
    fs = [
      {
        id: "wing_angel",
        name: "천사 날개",
        desc: "큰 깃털·작은 깃털·솜털 3층, 깃털 끝은 은은한 금빛",
        pieces: 25,
        body: "assets/wing/angel.webp",
        glow: "assets/wing/angel_glow.webp",
        particle: "assets/wing/particle_feather.webp",
        particleKind: "fall",
        color: "#ffd97a",
        rootX: 0.045,
        rootY: 0.575,
        heightPct: 104,
        aspect: 0.6425925925925926,
      },
      {
        id: "wing_devil",
        name: "악마 날개",
        desc: "박쥐형 막 날개, 검붉은 막에 붉은 림 라이트와 발톱",
        pieces: 25,
        body: "assets/wing/devil.webp",
        glow: "assets/wing/devil_glow.webp",
        particle: "assets/wing/particle_ember.webp",
        particleKind: "rise",
        color: "#ff4d4d",
        rootX: 0.07,
        rootY: 0.7,
        heightPct: 104,
        aspect: 0.6592592592592592,
      },
      {
        id: "wing_fairy",
        name: "요정 날개",
        desc: "투명한 나비·잠자리형 날개 4장, 무지갯빛 오색 광택",
        pieces: 25,
        body: "assets/wing/fairy2.webp",
        glow: "assets/wing/fairy2_glow.webp",
        particle: "assets/wing/particle_pollen.webp",
        particleKind: "fall",
        color: "#f0aaff",
        rootX: 0.07,
        rootY: 0.6,
        heightPct: 104,
        aspect: 0.6824074074074075,
      },
      {
        id: "wing_dragon",
        name: "드래곤 날개",
        desc: "비늘 뼈대와 가죽 막, 비늘 틈에서 새는 청록빛",
        pieces: 30,
        body: "assets/wing/dragon.webp?v=2",
        glow: "assets/wing/dragon_glow.webp",
        particle: "assets/wing/particle_spark.webp",
        particleKind: "rise",
        color: "#2ddcc8",
        rootX: 0.03,
        rootY: 0.79,
        /* 새 그림은 여백 없이 꽉 차고 가로로 넓어서, 기존 날개와 보이는 크기가 같도록 줄임 */
        heightPct: 58,
        aspect: 1.216552,
      },
      {
        id: "wing_ice",
        name: "얼음 크리스탈 날개",
        desc: "깃털 모양 얼음 결정이 겹겹이, 빛 반사와 굴절",
        pieces: 30,
        body: "assets/wing/ice.webp?v=2",
        glow: "assets/wing/ice_glow.webp",
        particle: "assets/wing/particle_snow.webp",
        particleKind: "fall",
        color: "#8cd2ff",
        rootX: 0.04,
        rootY: 0.76,
        /* 새 그림은 여백 없이 꽉 차서, 천사 날개와 보이는 크기가 같도록 맞춤 */
        heightPct: 66,
        aspect: 0.874848,
      },
      {
        id: "wing_phoenix",
        name: "불사조 날개",
        desc: "붉은·주황·금색 깃털 끝이 불꽃으로 타오름",
        pieces: 30,
        body: "assets/wing/phoenix.webp?v=2",
        glow: "assets/wing/phoenix_glow.webp",
        particle: "assets/wing/particle_goldfeather.webp",
        particleKind: "rise",
        color: "#ff8c28",
        rootX: 0.03,
        rootY: 0.77,
        /* 새 그림은 여백 없이 꽉 차고 가로로 넓어서, 기존 날개와 보이는 크기가 같도록 줄임 */
        heightPct: 64,
        aspect: 1.00641,
      },
      {
        id: "wing_galaxy",
        name: "은하수 날개",
        desc: "날개 안에 담긴 우주, 별과 성운, 별빛 테두리",
        pieces: 30,
        body: "assets/wing/galaxy.webp?v=2",
        glow: "assets/wing/galaxy_glow.webp",
        particle: "assets/wing/particle_star.webp",
        particleKind: "fall",
        color: "#9678ff",
        rootX: 0.03,
        rootY: 0.77,
        /* 새 그림은 여백 없이 꽉 차고 가로로 넓어서, 기존 날개와 보이는 크기가 같도록 줄임 */
        heightPct: 64,
        aspect: 0.996319,
      },
      {
        id: "wing_deepsea",
        name: "심해 지느러미 날개",
        desc: "반투명 지느러미·촉수 날개, 청록·보라 생체 발광",
        pieces: 30,
        body: "assets/wing/deepsea.webp?v=2",
        glow: "assets/wing/deepsea_glow.webp",
        particle: "assets/wing/particle_bubble.webp",
        particleKind: "rise",
        color: "#3ce6dc",
        rootX: 0.04,
        rootY: 0.68,
        /* 새 그림은 여백 없이 꽉 차서, 천사 날개와 보이는 크기가 같도록 맞춤 */
        heightPct: 68,
        aspect: 0.825553,
      },
    ],
    Wf = (t) => fs.find((e) => e.id === t),
    /* 날개 뿌리: 목이 아니라 등 위쪽(목~허리 사이 1/3 지점)에 붙게. 목 높이에 두니 머리에 달린 것처럼 보였음 */
    Ff = {
      jaeyong: { x: 28.5, y: 55, scale: 1 },
      hayoung: { x: 36.6, y: 58.5, scale: 1 },
      yeri: { x: 38.5, y: 58.5, scale: 0.94 },
    };
  var fg = {
      jaeyong: "assets/arms/jaeyong_front.webp",
      hayoung: "assets/arms/hayoung_front.webp",
      yeri: "assets/arms/yeri_front.webp",
    },
    dg = {
      jaeyong: "assets/arms/jaeyong_bodybase.webp",
      hayoung: "assets/arms/hayoung_bodybase.webp",
      yeri: "assets/arms/yeri_bodybase.webp",
    },
    hg = {
      jaeyong: {
        body_pig: "assets/arms/jaeyong_body_pig.webp",
        body_cat: "assets/arms/jaeyong_body_cat.webp",
        body_penguin: "assets/arms/jaeyong_body_penguin.webp",
        body_ghost: "assets/arms/jaeyong_body_ghost.webp",
        body_mummy: "assets/arms/jaeyong_body_mummy.webp",
        body_shark: "assets/arms/jaeyong_body_shark.webp",
      },
      hayoung: {
        body_pig: "assets/arms/hayoung_body_pig.webp",
        body_cat: "assets/arms/hayoung_body_cat.webp",
        body_penguin: "assets/arms/hayoung_body_penguin.webp",
        body_ghost: "assets/arms/hayoung_body_ghost.webp",
        body_mummy: "assets/arms/hayoung_body_mummy.webp",
        body_shark: "assets/arms/hayoung_body_shark.webp",
      },
      yeri: {
        body_pig: "assets/arms/yeri_body_pig.webp",
        body_cat: "assets/arms/yeri_body_cat.webp",
        body_penguin: "assets/arms/yeri_body_penguin.webp",
        body_ghost: "assets/arms/yeri_body_ghost.webp",
        body_mummy: "assets/arms/yeri_body_mummy.webp",
        body_shark: "assets/arms/yeri_body_shark.webp",
      },
    };

  /* ============================================================
   * 날개 표시 — 날개 그리기와 레이어
   * ============================================================ */
  var Y = P(_t()),
    Gv = "assets/jaeyong.webp",
    Xv = "assets/hayoung.webp",
    Zv = "assets/yeri.webp",
    pg = { jaeyong: Gv, hayoung: Xv, yeri: Zv },
    we = {
      jaeyong: {
        bodyCx: 28.5,
        headTop: 3,
        chin: 45.5,
        neck: 46,
        waist: 69.5,
        feet: 98,
        skullW: 42,
        torsoW: 33,
        hipW: 31,
        faceCx: 28.5,
        faceCy: 32,
        tipX: 0.957,
        tipY: 0.049,
        boxH: 25,
        aspect: 0.8277777777777777,
        headClip: "polygon(0% 2%, 58% 2%, 50% 46%, 10% 46%, 2% 30%)",
        feetX: [17.6, 39.2],
      },
      hayoung: {
        bodyCx: 36.6,
        headTop: 9.2,
        chin: 49.5,
        neck: 50.5,
        waist: 72,
        feet: 98,
        skullW: 50,
        torsoW: 33,
        hipW: 31,
        faceCx: 36.6,
        faceCy: 39,
        tipX: 0.958,
        tipY: 0.05,
        boxH: 26,
        aspect: 0.6933333333333334,
        headClip:
          "polygon(0% 8%, 73% 8%, 72% 66%, 55% 64%, 53% 50%, 20% 50%, 18% 66%, 1% 64%)",
        feetX: [26.3, 46.3],
      },
      yeri: {
        bodyCx: 38.5,
        headTop: 12,
        chin: 49.5,
        neck: 50,
        waist: 73.5,
        feet: 98,
        skullW: 49,
        torsoW: 31,
        hipW: 29,
        faceCx: 38.5,
        faceCy: 35,
        tipX: 0.958,
        tipY: 0.049,
        boxH: 22,
        aspect: 0.8155555555555556,
        headClip: "polygon(0% 11%, 72% 11%, 68% 42%, 60% 50%, 17% 50%, 8% 42%)",
        feetX: [29.7, 45.4],
      },
    };
  function Kv({ main: t, accent: e, flip: a }) {
    return Y.jsxs("svg", {
      viewBox: "0 0 64 38",
      className: "block w-full",
      "aria-hidden": !0,
      style: {
        transform: a ? "scaleX(-1)" : void 0,
        filter: "drop-shadow(0 2px 2px rgba(0,40,80,.35))",
      },
      children: [
        Y.jsx("path", {
          d: "M10 6 q3-3 8-1 l9 6 q13 3 24 8 q8 3.6 7 9 l-48 0 q-3-12 0-22Z",
          fill: t,
          stroke: "#4a2e1d",
          strokeWidth: "3",
          strokeLinejoin: "round",
        }),
        Y.jsx("path", {
          d: "M10 6 q3-3 8-1 l4 2.6 q-5 8-4.4 20.4 l-7.6 0 q-3-12 0-22Z",
          fill: e,
          opacity: ".85",
        }),
        Y.jsx("path", {
          d: "M40 15 q11 2.4 18 6.4 q-8 2-16 .6Z",
          fill: "#ffffff",
          opacity: ".55",
        }),
        Y.jsx("path", {
          d: "M20 9 l7 5 M26 12.4 l7 4.4 M32.4 15.4 l6.4 3.6",
          stroke: "#ffffff",
          strokeWidth: "3",
          strokeLinecap: "round",
        }),
        Y.jsx("ellipse", {
          cx: "24",
          cy: "12",
          rx: "7",
          ry: "3",
          fill: "#ffffff",
          opacity: ".5",
          transform: "rotate(-18 24 12)",
        }),
        Y.jsx("path", {
          d: "M6 27 h52 q4 0 4 4.4 q0 4.6-5 4.6 H11 q-5 0-5-4.6 q0-4.4 0-4.4Z",
          fill: "#fdf6ec",
          stroke: "#4a2e1d",
          strokeWidth: "3",
          strokeLinejoin: "round",
        }),
        Y.jsx("path", { d: "M6 31.4 h56", stroke: e, strokeWidth: "2.6" }),
      ],
    });
  }
  var Vv = Object.fromEntries(
      Object.keys(we).map((t) => {
        let e = we[t];
        return [
          t,
          {
            crown: { x: e.bodyCx, y: e.headTop },
            neck: { x: e.bodyCx, y: e.neck },
            shoulder: { x: e.bodyCx, y: e.neck + 3 },
            waist: { x: e.bodyCx, y: e.waist },
            knee: { x: e.bodyCx, y: e.waist + (e.feet - e.waist) * 0.55 },
            ankle: { x: e.bodyCx, y: e.feet - 3 },
            face: { x: e.faceCx, y: e.faceCy },
          },
        ];
      }),
    ),
    mg = {
      h_cap: {
        scale: 1.1,
        a: 0.5,
        rotation: -3,
        offsetX: 1.5,
        offsetY: 0,
        kind: "cover",
        split: 52,
      },
      h_frog: {
        scale: 1.1,
        a: 0.56,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        kind: "cover",
        split: 55,
      },
      h_helmet: {
        scale: 1.14,
        a: 0.58,
        rotation: 0,
        offsetX: 1,
        offsetY: 0,
        kind: "cover",
        split: 50,
      },
      h_bandana: {
        scale: 1.1,
        a: 0.5,
        rotation: 0,
        offsetX: 0.5,
        offsetY: 0,
        kind: "cover",
        split: 55,
      },
      h_santa: {
        scale: 1.1,
        a: 0.48,
        rotation: 4,
        offsetX: 1,
        offsetY: 0,
        kind: "cover",
        split: 55,
      },
      h_straw: {
        scale: 1.5,
        a: 0.48,
        rotation: -3,
        offsetX: 0,
        offsetY: 0,
        kind: "brim",
        split: 62,
      },
      h_wizard: {
        scale: 1.2,
        a: 0.52,
        rotation: -4,
        offsetX: 0,
        offsetY: 0,
        kind: "brim",
        split: 66,
      },
      h_captain: {
        scale: 1.14,
        a: 0.5,
        rotation: -2,
        offsetX: 0.5,
        offsetY: 0,
        kind: "brim",
        split: 60,
      },
      h_beret: {
        scale: 1,
        a: 0.44,
        rotation: -10,
        offsetX: -2,
        offsetY: 0,
        kind: "top",
        split: 68,
      },
      h_crown: {
        scale: 0.65,
        a: 0.34,
        rotation: -4,
        offsetX: 0,
        offsetY: 0,
        kind: "top",
        split: 72,
      },
      h_flower: {
        scale: 1.06,
        a: 0.48,
        rotation: -2,
        offsetX: 0,
        offsetY: 0,
        kind: "band",
        split: 58,
      },
      h_bunny: {
        scale: 0.95,
        a: 0.52,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        kind: "band",
        split: 62,
      },
      h_jelly: {
        scale: 1.05,
        a: 0.58,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        kind: "cover",
        split: 55,
      },
      h_fishhead: {
        scale: 1.3,
        a: 0.78,
        rotation: -4,
        offsetX: 0,
        offsetY: 0,
        kind: "float",
        split: 100,
      },
      h_halo: {
        scale: 0.85,
        a: 0.02,
        rotation: 0,
        offsetX: 0,
        offsetY: -1,
        kind: "float",
        split: 100,
      },
      h_horns: {
        scale: 1,
        a: 0.44,
        rotation: 0,
        offsetX: 0,
        offsetY: 0,
        kind: "band",
        split: 60,
      },
    },
    gg = {
      t_stripe: { scale: 1.32, offsetX: 0, offsetY: -2.2, rotation: 0 },
      t_hoodie: { scale: 1.38, offsetX: 0, offsetY: -0.5, rotation: 0 },
      t_sweat: { scale: 1.38, offsetX: 0, offsetY: -1.8, rotation: 0 },
      t_aloha: { scale: 1.36, offsetX: 0, offsetY: -2, rotation: 0 },
      t_plaid: { scale: 1.38, offsetX: 0, offsetY: -1.6, rotation: 0 },
      t_vest: { scale: 1.22, offsetX: 0, offsetY: -0.5, rotation: 0 },
      t_rain: { scale: 1.42, offsetX: 0, offsetY: -0.5, rotation: 0 },
      t_sailor: { scale: 1.34, offsetX: 0, offsetY: -2, rotation: 0 },
      t_leather: { scale: 1.38, offsetX: 0, offsetY: -1.6, rotation: 0 },
      t_kitty: { scale: 1.38, offsetX: 0, offsetY: -1.8, rotation: 0 },
      t_santa: { scale: 1.42, offsetX: 0, offsetY: -0.5, rotation: 0 },
      t_captain: { scale: 1.38, offsetX: 0, offsetY: -1.6, rotation: 0 },
      t_gold: { scale: 1.38, offsetX: 0, offsetY: -1.6, rotation: 0 },
    },
    bg = {
      b_cotton: {
        scale: 1.28,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "thigh",
      },
      b_denim: {
        scale: 1.28,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "thigh",
      },
      b_khaki: {
        scale: 1.3,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "knee",
      },
      b_tennis: {
        scale: 1.55,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "skirt",
      },
      b_skirt: {
        scale: 1.55,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "skirt",
      },
      b_track: {
        scale: 1.18,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "ankle",
      },
      b_jogger: {
        scale: 1.2,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "ankle",
      },
      b_overalls: {
        scale: 1.16,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "overall",
      },
      b_wader: {
        scale: 1.2,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "wader",
      },
      b_check: {
        scale: 1.55,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "skirt",
      },
      b_santa: {
        scale: 1.28,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "knee",
      },
      b_gold: {
        scale: 1.3,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
        cover: "thigh",
      },
    },
    yg = {
      wing_angel: 3.2,
      wing_devil: 3.05,
      wing_butterfly: 3.15,
      wing_bat: 3.1,
      wing_fairy: 3.15,
      wing_dragon: 3.1,
      wing_ice: 3.1,
      wing_phoenix: 3.1,
      wing_galaxy: 3.1,
      wing_deepsea: 3.1,
    },
    vr = {
      wing_angel: "#ffd97a",
      wing_devil: "#ff4d4d",
      wing_butterfly: "#c084fc",
      wing_bat: "#a78bfa",
      wing_fairy: "#f0aaff",
      wing_dragon: "#2ddcc8",
      wing_ice: "#8cd2ff",
      wing_phoenix: "#ff8c28",
      wing_galaxy: "#9678ff",
      wing_deepsea: "#3ce6dc",
      h_halo: "#fbbf24",
      h_horns: "#ef4444",
      a_sun: "#f59e0b",
      a_ocean: "#38bdf8",
      a_sakura: "#f9a8d4",
      a_star: "#fde047",
      a_spark: "#facc15",
      a_flame: "#fb923c",
      a_heart: "#f472b6",
      a_rainbow: "#a78bfa",
    },
    $v = Array.from({ length: 14 }, (t, e) => ({
      x: 4 + ((e * 37) % 92),
      size: 4.5 + (e % 3) * 2,
      delay: (e % 7) * 0.55,
      dur: 2.6 + (e % 4) * 0.5,
    }));
  function Jv({ color: t, faceX0: e, faceX1: a }) {
    let n = [2, Math.max(4, e - 16)],
      i = [Math.min(94, a + 16), 96],
      l = ((n[1] - n[0]) / Math.max(1, n[1] - n[0] + (i[1] - i[0]))) * 100,
      s = $v.map((c, u) => {
        let d = (u * 37) % 100 < l ? n : i;
        return { ...c, x: d[0] + (((u * 53) % 100) / 100) * (d[1] - d[0]) };
      }),
      o = [
        { x: Math.max(2, e - 26), top: 38 },
        { x: Math.min(90, a + 28), top: 58 },
      ];
    return Y.jsx(Y.Fragment, {
      children: Y.jsxs("div", {
        "aria-hidden": !0,
        className:
          "pointer-events-none absolute inset-0 z-[25] overflow-visible",
        children: [
          s.map((c, u) =>
            Y.jsx(
              "span",
              {
                className:
                  "absolute bottom-[6%] rounded-full animate-[fxRise_linear_infinite]",
                style: {
                  left: `${c.x}%`,
                  width: c.size,
                  height: c.size,
                  background: `radial-gradient(circle, #ffffff 0%, ${t} 55%, transparent 100%)`,
                  boxShadow: `0 0 9px 3px ${t}`,
                  opacity: 0,
                  animationDuration: `${c.dur}s`,
                  animationDelay: `${c.delay}s`,
                },
              },
              u,
            ),
          ),
          o.map((c, u) =>
            Y.jsx(
              "svg",
              {
                viewBox: "0 0 24 24",
                className:
                  "absolute animate-[fxSparkle_2.6s_ease-in-out_infinite]",
                style: {
                  left: `${c.x}%`,
                  top: `${c.top}%`,
                  width: 15,
                  height: 15,
                  animationDelay: `${u * 1.3}s`,
                  filter: `drop-shadow(0 0 5px ${t})`,
                },
                children: Y.jsx("path", {
                  d: "M12 1 l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6Z",
                  fill: "#fff7d6",
                  stroke: t,
                  strokeWidth: "1",
                }),
              },
              `sp${u}`,
            ),
          ),
        ],
      }),
    });
  }
  var vg = {
      body_pig: { holeCx: 0.502, holeCy: 0.352, baseW: 53.5, baseH: 89 },
      body_cat: { holeCx: 0.448, holeCy: 0.33, baseW: 57.5, baseH: 90 },
      body_penguin: { holeCx: 0.501, holeCy: 0.329, baseW: 51, baseH: 90 },
      body_ghost: { holeCx: 0.498, holeCy: 0.345, baseW: 64, baseH: 92 },
      body_mummy: { holeCx: 0.461, holeCy: 0.349, baseW: 57, baseH: 92 },
      body_shark: { holeCx: 0.413, holeCy: 0.422, baseW: 55, baseH: 97 },
    },
    Wv = Array.from({ length: 12 }, (t, e) => ({
      dx: [-76, -52, -44, 48, 62, 86, -64, -46, 54, 74, -88, 96][e],
      size: 8 + (e % 3) * 2.5,
      dur: 3.6 + (e % 4) * 0.55,
      delay: -(e * 0.47),
    }));
  function xg({ wing: t, char: e, side: a }) {
    let n = Ff[e],
      i = {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        maxWidth: "none",
        maxHeight: "none",
      };
    return Y.jsx("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute",
      style: {
        left: `${n.x}%`,
        top: `${n.y}%`,
        height: `${t.heightPct * n.scale}%`,
        aspectRatio: `${t.aspect}`,
        transformOrigin: "0 0",
      },
      children: Y.jsx("div", {
        className:
          a === "right"
            ? "absolute inset-0 animate-[wingFlapR_1.8s_ease-in-out_infinite]"
            : "absolute inset-0 animate-[wingFlapL_1.8s_ease-in-out_infinite]",
        style: { transformOrigin: "0 0" },
        children: Y.jsxs("div", {
          className:
            "absolute animate-[wingFlex_1.8s_ease-in-out_-0.38s_infinite]",
          style: {
            left: `${-t.rootX * 100}%`,
            top: `${-t.rootY * 100}%`,
            width: "100%",
            height: "100%",
            transformOrigin: `${t.rootX * 100}% ${t.rootY * 100}%`,
          },
          children: [
            Y.jsx("img", {
              src: t.body,
              alt: "",
              draggable: !1,
              className: "select-none",
              style: {
                ...i,
                filter: `drop-shadow(0 0 8px ${t.color})`,
              },
            }),
          ],
        }),
      }),
    });
  }
  function Fv({ wing: t, char: e }) {
    let a = Ff[e];
    return Y.jsxs("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute inset-0 z-[1]",
      children: [
        Y.jsx(xg, { wing: t, char: e, side: "left" }),
        Y.jsx(xg, { wing: t, char: e, side: "right" }),
        Wv.map((n, i) =>
          Y.jsx(
            "img",
            {
              src: t.particle,
              alt: "",
              draggable: !1,
              className: `absolute select-none ${t.particleKind === "fall" ? "animate-[wingParticleFall_linear_infinite]" : "animate-[wingParticleRise_linear_infinite]"}`,
              style: {
                left: `${a.x + n.dx}%`,
                top: "0%",
                width: `${n.size}%`,
                maxWidth: "none",
                animationDuration: `${n.dur}s`,
                animationDelay: `${n.delay}s`,
                filter: `drop-shadow(0 0 6px ${t.color})`,
              },
            },
            i,
          ),
        ),
      ],
    });
  }
  var Ea = "pointer-events-none absolute max-w-none select-none",
    wg = `${Ea} inset-0 h-full w-full`;

  /* ============================================================
   * 캐릭터·코디 표시 — 코디/슈트/모자/날개를 입은 캐릭터 한 장으로 그리기
   * ============================================================ */
  function sn({ char: t, equip: e, alt: a, shoes: n, coordi: i }) {
    let l = we[t],
      s = Vv[t],
      o = l.bodyCx,
      c = !i && e.body && vg[e.body] ? e.body : void 0,
      u = !i && !c && e.hat && mg[e.hat] ? e.hat : void 0,
      d = !i && !c && e.top && gg[e.top] ? e.top : void 0,
      b = !i && !c && e.bottom && bg[e.bottom] ? e.bottom : void 0,
      p = e.wing && yg[e.wing] ? e.wing : void 0,
      g = !p ? e.aura : void 0,
      S = p ?? g ?? (u === "h_halo" || u === "h_horns" ? u : void 0),
      k = S ? vr[S] : void 0,
      j = b
        ? (() => {
            let N = bg[b],
              [C, A] =
                N.cover === "overall"
                  ? [s.neck.y + 4, s.ankle.y]
                  : N.cover === "wader"
                    ? [s.waist.y - 6, l.feet - 0.5]
                    : N.cover === "ankle"
                      ? [s.waist.y - 1.5, s.ankle.y]
                      : N.cover === "knee"
                        ? [s.waist.y - 1.5, s.knee.y + 2]
                        : N.cover === "skirt"
                          ? [s.waist.y - 1.5, s.waist.y + 11]
                          : [
                              s.waist.y - 1.5,
                              Math.max(s.waist.y + 10.5, l.feet - 15.5),
                            ];
            return { f: N, topY: C + N.offsetY, botY: A };
          })()
        : null,
      h =
        b && j
          ? Y.jsx(
              "img",
              {
                src: He[b],
                alt: "",
                draggable: !1,
                className: `${Ea} z-[15]`,
                style: {
                  left: `${o + j.f.offsetX}%`,
                  top: `${j.topY}%`,
                  width: `${l.hipW * j.f.scale}%`,
                  height: `${j.botY - j.topY}%`,
                  transform: `translateX(-50%) rotate(${j.f.rotation}deg)`,
                },
              },
              "bottom",
            )
          : null,
      f =
        b === "b_overalls" && j
          ? Y.jsx(
              "img",
              {
                src: He[b],
                alt: "",
                draggable: !1,
                className: `${Ea} z-[17]`,
                style: {
                  left: `${o + j.f.offsetX}%`,
                  top: `${j.topY}%`,
                  width: `${l.hipW * j.f.scale}%`,
                  height: `${j.botY - j.topY}%`,
                  transform: "translateX(-50%)",
                  clipPath: "inset(0 0 58% 0)",
                },
              },
              "strap",
            )
          : null,
      m = d
        ? (() => {
            let N = gg[d],
              C = s.neck.y + N.offsetY;
            return Y.jsx(
              "img",
              {
                src: He[d],
                alt: "",
                draggable: !1,
                className: `${Ea} z-[16]`,
                style: {
                  left: `${o + N.offsetX}%`,
                  top: `${C}%`,
                  width: `${l.torsoW * N.scale}%`,
                  height: `${s.waist.y + 3 - C}%`,
                  transform: `translateX(-50%) rotate(${N.rotation}deg)`,
                },
              },
              "top",
            );
          })()
        : null,
      w = b === "b_wader",
      E = null;
    if (c) {
      let N = vg[c],
        C = (l.feet - s.face.y) / (1 - N.holeCy),
        A = (N.baseW * C) / N.baseH / l.aspect,
        y = s.face.y - N.holeCy * C;
      E = Y.jsx(
        "img",
        {
          src: He[c],
          alt: "",
          draggable: !1,
          className: `${Ea} z-[15] drop-shadow-[0_5px_5px_rgba(0,40,80,0.3)]`,
          style: {
            left: `${s.face.x - N.holeCx * A}%`,
            top: `${y}%`,
            width: `${A}%`,
            height: `${C}%`,
          },
        },
        "body",
      );
    }
    let R = u
        ? (() => {
            let N = mg[u],
              C = s.crown.y + (l.chin - s.crown.y) * N.a + N.offsetY,
              A = l.skullW * N.scale,
              y = {
                left: `${o + N.offsetX}%`,
                top: `${C}%`,
                width: `${A}%`,
                transform: `translate(-50%, -100%) rotate(${N.rotation}deg)`,
              };
            if (N.kind === "float") {
              let z = vr[u];
              return [
                Y.jsx(
                  "img",
                  {
                    src: He[u],
                    alt: "",
                    draggable: !1,
                    className: `${Ea} z-[30] ${z ? "animate-[fxGlow_2.2s_ease-in-out_infinite]" : "drop-shadow-[0_3px_3px_rgba(0,40,80,0.35)]"}`,
                    style: z
                      ? { ...y, filter: `drop-shadow(0 0 10px ${z})` }
                      : y,
                  },
                  "hat-front",
                ),
              ];
            }
            return [
              Y.jsx(
                "img",
                {
                  src: He[u],
                  alt: "",
                  draggable: !1,
                  className: `${Ea} z-[12]`,
                  style: {
                    ...y,
                    clipPath: `inset(0 0 ${Math.max(0, 100 - N.split - 10)}% 0)`,
                  },
                },
                "hat-back",
              ),
              Y.jsx(
                "img",
                {
                  src: He[u],
                  alt: "",
                  draggable: !1,
                  className: `${Ea} z-[30] drop-shadow-[0_3px_3px_rgba(0,40,80,0.35)]`,
                  style: { ...y, clipPath: `inset(${N.split}% 0 0 0)` },
                },
                "hat-front",
              ),
            ];
          })()
        : [],
      T = !c && Boolean(d || b || u);
    return Y.jsxs("div", {
      className: "relative h-full w-full",
      children: [
        g &&
          Y.jsx("div", {
            className:
              "pointer-events-none absolute z-0 animate-[fxPulse_2.4s_ease-in-out_infinite]",
            style: {
              left: `${o}%`,
              top: "42%",
              width: `${l.torsoW * 2.5}%`,
              transform: "translate(-50%, -50%)",
            },
            children: Y.jsx("img", {
              src: He[g],
              alt: "",
              draggable: !1,
              className: "w-full opacity-90",
              style: {
                filter: `drop-shadow(0 0 12px ${vr[g] ?? "#fff"}) saturate(1.15)`,
              },
            }),
          }),
        p &&
          (Wf(p)
            ? Y.jsx(Fv, { wing: Wf(p), char: t })
            : Y.jsx("div", {
                className: "pointer-events-none absolute z-[1]",
                style: {
                  left: `${o}%`,
                  top: `${s.shoulder.y}%`,
                  width: `${l.torsoW * yg[p]}%`,
                  transform: "translate(-50%, -34%)",
                },
                children: Y.jsx("img", {
                  src: He[p],
                  alt: "",
                  draggable: !1,
                  className:
                    "w-full origin-[50%_38%] animate-[fxFlap_1.9s_ease-in-out_infinite]",
                  style: {
                    filter: `drop-shadow(0 0 11px ${vr[p] ?? "#fff"}) saturate(1.12)`,
                  },
                }),
              })),
        k &&
          Y.jsx(Jv, {
            color: k,
            cx: o,
            faceX0: l.faceCx - l.skullW * 0.3,
            faceX1: l.faceCx + l.skullW * 0.3,
          }),
        Y.jsx("div", {
          className:
            "absolute bottom-[0.5%] z-[2] h-[2.2%] -translate-x-1/2 rounded-full bg-black/30 blur-md",
          style: { left: `${o}%`, width: c ? "64%" : "52%" },
        }),
        Y.jsx("img", {
          src: i ? i.img : c ? dg[t] : pg[t],
          alt: a,
          draggable: !1,
          className: `${Ea} z-[10] max-w-none`,
          style: i
            ? {
                left: i.pad ? `${-i.pad.left * 100}%` : 0,
                bottom: 0,
                width: i.pad
                  ? `${(1 + i.pad.left + i.pad.right) * 100}%`
                  : "100%",
                maxWidth: "none",
                maxHeight: "none",
                height: i.hat ? "118%" : "100%",
                filter: "drop-shadow(0 5px 5px rgba(0,40,80,0.35))",
              }
            : {
                left: 0,
                top: 0,
                width: "100%",
                height: "100%",
                filter: "drop-shadow(0 5px 5px rgba(0,40,80,0.35))",
              },
        }),
        R[0] && R.length > 1 ? R[0] : null,
        E,
        w
          ? Y.jsxs(Y.Fragment, { children: [m, h] })
          : Y.jsxs(Y.Fragment, { children: [h, m] }),
        f,
        T &&
          Y.jsx("img", {
            src: pg[t],
            alt: "",
            draggable: !1,
            className: `${wg} z-[18]`,
            style: { clipPath: l.headClip },
          }),
        n &&
          l.feetX.map((N, C) =>
            Y.jsx(
              "span",
              {
                "aria-hidden": !0,
                className: "pointer-events-none absolute z-[19] block",
                style: { left: `${N - 8.5}%`, bottom: "0.2%", width: "17%" },
                children: Y.jsx(Kv, {
                  main: n.main,
                  accent: n.accent,
                  flip: C === 0,
                }),
              },
              C,
            ),
          ),
        !i &&
          Y.jsx("img", {
            src: c ? hg[t][c] : fg[t],
            alt: "",
            draggable: !1,
            className: `${wg} z-[20]`,
          }),
        R.length > 1 ? R[1] : (R[0] ?? null),
      ],
    });
  }
  var Lt = P(_t());

  /* ============================================================
   * 이펙트 — 던지기 궤적·찌 스킨·낚싯줄 스킨·배경 분위기 데이터와 표시
   * ============================================================ */
  var If = [
      {
        key: "trail",
        label: "던지기 궤적 + 착수 물보라",
        hint: "찌가 날아갈 때 꼬리가 남고, 물에 떨어질 때 물보라가 퍼져요",
      },
      {
        key: "bobber",
        label: "찌 스킨",
        hint: "대기·날아가는 중·물에 뜬 상태 모두 바뀌어요. 크기는 기본 찌와 같아요",
      },
      {
        key: "line",
        label: "낚싯줄 스킨",
        hint: "줄은 얇게 유지되고, 주변에 은은한 빛과 입자가 흘러요",
      },
      {
        key: "ambiance",
        label: "배경 분위기",
        hint: "화면 전체에 은은하게 깔려요. 밤 낚시터에서는 조금 더 밝게 빛나요",
      },
    ],
    Pf = [
      /* 입문용(1,000코인 이하): 초반에 금방 첫 구매를 할 수 있게 */
      {
        id: "fx_trail_bubble",
        cat: "trail",
        name: "거품 궤적",
        desc: "보글보글 거품 꼬리 · 착수하면 거품 고리가 퍼져요",
        cost: 10000,
        color: "#bae6fd",
        particle: "assets/wing/particle_bubble.webp",
        splash: "assets/fx/splash_bubble.webp?v=104",
        ready: !0,
      },
      {
        id: "fx_trail_star",
        cat: "trail",
        name: "별빛 궤적",
        desc: "반짝이는 별 꼬리 · 착수하면 별가루가 퍼져요",
        cost: 12000,
        color: "#ffd23e",
        particle: "assets/fx/sparkle_gold.webp",
        splash: "assets/fx/splash_star.webp?v=104",
        ready: !0,
      },
      {
        id: "fx_trail_drop",
        cat: "trail",
        name: "물방울 궤적",
        desc: "투명한 물방울 꼬리 · 착수하면 큰 물보라가 튀어요",
        cost: 16000,
        color: "#7dd3fc",
        particle: "assets/fx/droplet.webp",
        splash: "assets/fx/splash_water.webp?v=104",
        ready: !0,
      },
      {
        id: "fx_trail_petal",
        cat: "trail",
        name: "벚꽃 궤적",
        desc: "꽃잎 꼬리 · 착수하면 꽃잎이 수면에 퍼져요",
        cost: 18000,
        color: "#f9a8d4",
        particle: "assets/fx/petal.webp",
        splash: "assets/fx/splash_petal.webp?v=104",
        ready: !0,
      },
      {
        id: "fx_trail_flame",
        cat: "trail",
        name: "불꽃 궤적",
        desc: "불씨 꼬리 · 착수하면 불꽃 고리가 터져요",
        cost: 24000,
        color: "#fb923c",
        particle: "assets/wing/particle_ember.webp",
        splash: "assets/fx/splash_flame.webp?v=104",
        ready: !0,
      },
      {
        id: "fx_trail_rainbow",
        cat: "trail",
        name: "무지개 궤적",
        desc: "무지개 리본 꼬리 · 착수하면 무지개 동심원이 번져요",
        cost: 30000,
        color: "#c084fc",
        particle: "assets/fx/rainbow_ribbon.webp",
        splash: "assets/fx/splash_rainbow.webp?v=104",
        ready: !0,
      },
      {
        id: "fx_bobber_gold",
        cat: "bobber",
        name: "황금 찌",
        desc: "금속 광택과 반사가 번쩍이는 찌",
        cost: 16000,
        color: "#f7c948",
        particle: "assets/fx/sparkle_gold.webp",
        bobberImg: "assets/fx/bobber_gold.webp",
        bobberAspect: 0.797,
        bobberTipX: 0.5,
        ready: !0,
        pair: "금실",
      },
      {
        id: "fx_bobber_star",
        cat: "bobber",
        name: "별 찌",
        desc: "노란 별 모양 · 은은하게 빛나요",
        cost: 12000,
        color: "#ffd23e",
        particle: "assets/fx/sparkle_gold.webp",
        bobberImg: "assets/fx/bobber_star.webp",
        bobberAspect: 0.805,
        bobberTipX: 0.5,
        ready: !0,
        pair: "별빛 줄",
      },
      {
        id: "fx_bobber_platy",
        cat: "bobber",
        name: "플래티 찌",
        desc: "흰 몸에 검은 꼬리 무늬, 플래티 모양 찌",
        cost: 25000,
        color: "#bae6fd",
        particle: "assets/wing/particle_bubble.webp",
        bobberImg: "assets/fx/bobber_platy.webp",
        bobberAspect: 1.34,
        bobberTipX: 0.33,
        ready: !0,
      },
      {
        id: "fx_bobber_duck",
        cat: "bobber",
        name: "오리 찌",
        desc: "노란 고무 오리 · 말랑한 광택",
        cost: 10000,
        color: "#fde047",
        particle: "assets/fx/droplet.webp",
        bobberImg: "assets/fx/bobber_duck.webp",
        bobberAspect: 0.785,
        bobberTipX: 0.44,
        ready: !0,
      },
      {
        id: "fx_bobber_melon",
        cat: "bobber",
        name: "수박 찌",
        desc: "초록 줄무늬 수박 · 시원한 광택",
        cost: 10000,
        color: "#4ade80",
        particle: "assets/fx/droplet.webp",
        bobberImg: "assets/fx/bobber_melon.webp",
        bobberAspect: 0.824,
        bobberTipX: 0.5,
        ready: !0,
      },
      {
        id: "fx_bobber_drumstick",
        cat: "bobber",
        name: "닭다리 찌",
        desc: "바삭한 황금빛 닭다리",
        cost: 10000,
        color: "#f0a040",
        particle: "assets/fx/sparkle_gold.webp",
        bobberImg: "assets/fx/bobber_drumstick.webp",
        bobberAspect: 0.457,
        bobberTipX: 0.5,
        ready: !0,
      },
      {
        id: "fx_line_mint",
        cat: "line",
        name: "민트 줄",
        desc: "민트색 줄 · 물방울이 가끔 흘러요",
        cost: 10000,
        color: "#5eead4",
        particle: "assets/fx/droplet.webp",
        lineColor: "#5eead4",
        ready: !0,
      },
      {
        id: "fx_line_sunset",
        cat: "line",
        name: "노을 줄",
        desc: "주황빛 줄 · 작은 불씨가 흘러요",
        cost: 10000,
        color: "#fb923c",
        particle: "assets/wing/particle_ember.webp",
        lineColor: "#fb923c",
        ready: !0,
      },
      {
        id: "fx_line_gold",
        cat: "line",
        name: "금실",
        desc: "금색 줄 · 반짝임이 줄을 따라 흘러요",
        cost: 16000,
        color: "#f7c948",
        particle: "assets/fx/sparkle_gold.webp",
        lineColor: "#f5c542",
        ready: !0,
        pair: "황금 찌",
      },
      {
        id: "fx_line_star",
        cat: "line",
        name: "별빛 줄",
        desc: "하늘색 발광 · 작은 별가루가 흘러요",
        cost: 20000,
        color: "#7dd3fc",
        particle: "assets/wing/particle_star.webp",
        lineColor: "#8fd8ff",
        ready: !0,
        pair: "별 찌",
      },
      {
        id: "fx_line_heart",
        cat: "line",
        name: "하트 줄",
        desc: "분홍 줄 · 작은 하트가 가끔 떠올라요",
        cost: 18000,
        color: "#f9a8d4",
        particle: "assets/fx/heart.webp",
        lineColor: "#f9a8d4",
        ready: !0,
      },
      {
        id: "fx_line_rainbow",
        cat: "line",
        name: "무지개 줄",
        desc: "줄 색이 천천히 무지개로 변해요",
        cost: 28000,
        color: "#c084fc",
        particle: "assets/fx/rainbow_ribbon.webp",
        lineColor: "#ff8fab",
        ready: !0,
        pair: "무지개 궤적",
      },
      {
        id: "fx_amb_petal",
        cat: "ambiance",
        name: "벚꽃 흩날림",
        desc: "분홍 꽃잎이 바람에 흩날려요",
        cost: 20000,
        color: "#f9a8d4",
        particle: "assets/fx/petal.webp",
        ready: !0,
      },
      {
        id: "fx_amb_firefly",
        cat: "ambiance",
        name: "반딧불이",
        desc: "따뜻한 빛이 둥실둥실 떠다녀요",
        cost: 25000,
        color: "#d9f99d",
        particle: "assets/fx/firefly.webp",
        ready: !0,
      },
      {
        id: "fx_amb_snow",
        cat: "ambiance",
        name: "눈송이",
        desc: "하얀 눈송이가 살랑살랑 내려요",
        cost: 18000,
        color: "#e0f2fe",
        particle: "assets/wing/particle_snow.webp",
        ready: !0,
      },
      {
        id: "fx_amb_bubble",
        cat: "ambiance",
        name: "비눗방울",
        desc: "투명한 방울이 위로 떠올라요",
        cost: 16000,
        color: "#bae6fd",
        particle: "assets/wing/particle_bubble.webp",
        ready: !0,
      },
    ],
    on = (t) => Pf.find((e) => e.id === t),
    Iv = Array.from({ length: 16 }, (t, e) => ({
      x: [4, 12, 22, 88, 94, 78, 8, 30, 66, 96, 16, 84, 40, 58, 2, 72][e],
      size: 13 + (e % 4) * 5,
      dur: 7 + (e % 5) * 1.6,
      delay: -(e * 1.37),
      sway: 14 + (e % 3) * 10,
    }));
  function _g({ item: t, night: e }) {
    let a = t.id === "fx_amb_bubble" || t.id === "fx_amb_firefly";
    return Lt.jsx("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute inset-0 z-[1] overflow-hidden",
      children: Iv.map((n, i) =>
        Lt.jsx(
          "img",
          {
            src: t.particle,
            alt: "",
            draggable: !1,
            className: `absolute select-none ${a ? "animate-[fxAmbRise_linear_infinite]" : "animate-[fxAmbFall_linear_infinite]"}`,
            style: {
              left: `${n.x}%`,
              top: 0,
              width: n.size,
              maxWidth: "none",
              opacity: 0,
              mixBlendMode: t.id === "fx_amb_firefly" ? "screen" : void 0,
              filter: `drop-shadow(0 0 ${e ? 9 : 5}px ${t.color}) brightness(${e ? 1.25 : 1})`,
              animationDuration: `${n.dur}s`,
              animationDelay: `${n.delay}s`,
              ["--sway"]: `${n.sway}px`,
            },
          },
          i,
        ),
      ),
    });
  }
  function Sg({ item: t }) {
    if (!t.ready)
      return Lt.jsx("div", {
        className:
          "relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-2xl bg-[#bfe3f5] flex items-center justify-center text-[12px] font-black text-slate-400",
        children: "준비 중",
      });
    if (t.cat === "bobber" && t.bobberImg)
      return Lt.jsxs("div", {
        className:
          "relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-2xl",
        style: {
          background: "linear-gradient(180deg, #b8e4fa 0%, #8cd3f5 58%, #4daee0 59%, #2f89c5 100%)",
          border: "1.5px solid #7ec0e6",
          boxShadow: "inset 0 2px 4px rgba(255,255,255,.45)",
        },
        "aria-label": `${t.name} 미리보기`,
        children: [
          Lt.jsx("span", {
            "aria-hidden": !0,
            className:
              "absolute left-1/2 h-[9px] animate-[ripplePulse_1.8s_ease-out_infinite] rounded-[50%] border border-white/90",
            style: { width: 42, top: 48 },
          }),
          Lt.jsx("img", {
            src: t.bobberImg,
            alt: "",
            draggable: !1,
            className:
              "absolute left-1/2 -translate-x-1/2 animate-[bob_2s_ease-in-out_infinite] select-none object-contain",
            style: {
              top: 10,
              width: 56,
              height: 52,
              objectFit: "contain",
              maxWidth: "none",
              filter: `drop-shadow(0 0 6px ${t.color})`,
            },
          }),
        ],
      });
    if (t.cat === "line")
      return Lt.jsxs("div", {
        className:
          "relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-2xl",
        style: {
          background: "linear-gradient(180deg, #b8e4fa 0%, #8cd3f5 58%, #4daee0 59%, #2f89c5 100%)",
          border: "1.5px solid #7ec0e6",
          boxShadow: "inset 0 2px 4px rgba(255,255,255,.45)",
        },
        "aria-label": `${t.name} 미리보기`,
        children: [
          Lt.jsxs("svg", {
            className: "absolute inset-0 h-full w-full",
            viewBox: "0 0 76 72",
            "aria-hidden": !0,
            children: [
              Lt.jsx("path", {
                d: "M6 8 Q 34 36 58 50",
                fill: "none",
                stroke: t.color,
                strokeWidth: "5",
                strokeLinecap: "round",
                opacity: "0.35",
              }),
              Lt.jsx("path", {
                d: "M6 8 Q 34 36 58 50",
                fill: "none",
                stroke: t.lineColor,
                strokeWidth: "2",
                strokeLinecap: "round",
                className:
                  t.id === "fx_line_rainbow"
                    ? "animate-[fxHue_3.2s_linear_infinite]"
                    : void 0,
              }),
              Lt.jsx("circle", { cx: 58, cy: 52, r: 5.5, fill: "#ef4444", stroke: "#5a2818", strokeWidth: 1.5 }),
              Lt.jsx("path", { d: "M52.8 53 A 5.5 5.5 0 0 0 63.2 53 Z", fill: "#ffffff" }),
            ],
          }),
          [0, 1, 2].map((n) =>
            Lt.jsx(
              "img",
              {
                src: t.particle,
                alt: "",
                draggable: !1,
                className:
                  "absolute top-0 left-0 w-[15px] animate-[fxLinePreview_2.6s_linear_infinite] select-none",
                style: {
                  maxWidth: "none",
                  animationDelay: `${n * 0.87}s`,
                  filter: `drop-shadow(0 0 4px ${t.color})`,
                },
              },
              n,
            ),
          ),
        ],
      });
    if (t.cat === "trail")
      return Lt.jsxs("div", {
        className:
          "relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-2xl",
        style: {
          background: "linear-gradient(180deg, #b8e4fa 0%, #8cd3f5 58%, #4daee0 59%, #2f89c5 100%)",
          border: "1.5px solid #7ec0e6",
          boxShadow: "inset 0 2px 4px rgba(255,255,255,.45)",
        },
        "aria-label": `${t.name} 미리보기`,
        children: [
          [0, 1, 2, 3].map((n) =>
            Lt.jsx(
              "img",
              {
                src: t.particle,
                alt: "",
                draggable: !1,
                className:
                  "absolute top-0 left-0 w-[18px] animate-[fxTrailPreview_1.5s_ease-in-out_infinite] select-none",
                style: {
                  maxWidth: "none",
                  animationDelay: `${n * 0.22}s`,
                  filter: `drop-shadow(0 0 5px ${t.color})`,
                },
              },
              n,
            ),
          ),
          t.splash &&
            Lt.jsx("img", {
              src: t.splash,
              alt: "",
              draggable: !1,
              className:
                "absolute right-[2px] bottom-[2px] w-[46px] animate-[fxSplashPreview_1.5s_ease-out_infinite] select-none",
              style: { maxWidth: "none" },
            }),
        ],
      });
    let a = t.id === "fx_amb_bubble" || t.id === "fx_amb_firefly",
      nightBg = t.id === "fx_amb_firefly";
    return Lt.jsx("div", {
      className:
        "relative h-[72px] w-[76px] shrink-0 overflow-hidden rounded-2xl",
      style: {
        background: nightBg
          ? "linear-gradient(180deg, #10254a 0%, #19386b 58%, #0d2140 59%, #08162b 100%)"
          : "linear-gradient(180deg, #b8e4fa 0%, #8cd3f5 58%, #4daee0 59%, #2f89c5 100%)",
        border: nightBg ? "1.5px solid #35588c" : "1.5px solid #7ec0e6",
        boxShadow: "inset 0 2px 4px rgba(255,255,255,.3)",
      },
      "aria-label": `${t.name} 미리보기`,
      children: [8, 30, 52, 66, 20].map((n, i) =>
        Lt.jsx(
          "img",
          {
            src: t.particle,
            alt: "",
            draggable: !1,
            className: `absolute top-0 w-[16px] select-none ${a ? "animate-[fxAmbRisePreview_linear_infinite]" : "animate-[fxAmbFallPreview_linear_infinite]"}`,
            style: {
              left: n,
              maxWidth: "none",
              opacity: 0,
              animationDuration: `${2.6 + i * 0.5}s`,
              animationDelay: `${-i * 0.7}s`,
              filter: `drop-shadow(0 0 5px ${t.color})`,
            },
          },
          i,
        ),
      ),
    });
  }
  /* 물고기 그림별 실제 몸통 영역 [중심x, 중심y, 너비, 높이] (그림 대비 비율) — 결과 카드에서 모양대로 맞춰 키움 */
  var FISH_BOX = {"f1":[0.5,0.498,0.836,0.637],"f2":[0.5,0.498,0.836,0.426],"c03":[0.5,0.498,0.828,0.434],"c04":[0.5,0.498,0.836,0.293],"c05":[0.5,0.498,0.836,0.52],"f3":[0.5,0.498,0.836,0.699],"c07":[0.5,0.5,0.836,0.594],"c08":[0.5,0.498,0.836,0.457],"c09":[0.5,0.5,0.836,0.492],"f4":[0.5,0.498,0.836,0.598],"c11":[0.5,0.5,0.836,0.398],"c12":[0.5,0.5,0.836,0.484],"f5":[0.5,0.498,0.836,0.488],"c14":[0.5,0.5,0.836,0.438],"c15":[0.5,0.498,0.828,0.715],"c16":[0.5,0.498,0.828,0.566],"f6":[0.5,0.498,0.836,0.41],"j02":[0.5,0.498,0.828,0.441],"j03":[0.5,0.498,0.836,0.379],"j04":[0.5,0.5,0.836,0.539],"j05":[0.5,0.498,0.828,0.605],"f7":[0.5,0.5,0.836,0.391],"j07":[0.5,0.5,0.836,0.414],"j08":[0.5,0.498,0.836,0.371],"j09":[0.5,0.5,0.836,0.422],"f8":[0.5,0.5,0.836,0.539],"j11":[0.5,0.5,0.836,0.398],"j12":[0.5,0.498,0.836,0.402],"j13":[0.5,0.498,0.836,0.41],"j14":[0.5,0.498,0.836,0.402],"f9":[0.5,0.5,0.836,0.539],"j16":[0.5,0.498,0.828,0.645],"f10":[0.5,0.5,0.836,0.398],"h02":[0.5,0.498,0.836,0.41],"h03":[0.5,0.5,0.836,0.43],"h04":[0.5,0.5,0.836,0.625],"h05":[0.5,0.5,0.836,0.656],"f11":[0.5,0.498,0.836,0.59],"h07":[0.5,0.498,0.836,0.473],"h08":[0.5,0.5,0.836,0.57],"h09":[0.5,0.502,0.828,0.605],"f12":[0.498,0.5,0.699,0.828],"h11":[0.5,0.498,0.828,0.613],"h12":[0.5,0.498,0.836,0.621],"f13":[0.5,0.498,0.836,0.402],"h14":[0.498,0.5,0.535,0.836],"f14":[0.5,0.5,0.836,0.578],"h16":[0.498,0.502,0.793,0.832],"y01":[0.5,0.498,0.836,0.473],"y02":[0.5,0.5,0.836,0.461],"y03":[0.5,0.5,0.836,0.375],"y04":[0.5,0.498,0.836,0.629],"y05":[0.5,0.5,0.836,0.562],"f15":[0.5,0.498,0.836,0.605],"y07":[0.5,0.5,0.836,0.617],"y08":[0.5,0.5,0.836,0.586],"y09":[0.5,0.498,0.836,0.723],"f16":[0.5,0.5,0.828,0.805],"y11":[0.498,0.5,0.684,0.836],"y12":[0.498,0.5,0.48,0.836],"f17":[0.5,0.498,0.836,0.559],"y14":[0.5,0.498,0.836,0.52],"f18":[0.5,0.5,0.711,0.836],"f19":[0.5,0.5,0.594,0.836],"c17":[0.502,0.498,0.832,0.66],"c18":[0.5,0.496,0.836,0.492],"c19":[0.5,0.5,0.836,0.57],"c20":[0.5,0.498,0.836,0.449],"c21":[0.498,0.5,0.832,0.711],"c22":[0.5,0.498,0.836,0.691],"c23":[0.5,0.5,0.836,0.391],"c24":[0.498,0.496,0.832,0.516],"c25":[0.5,0.498,0.836,0.504],"c26":[0.5,0.498,0.836,0.59],"c27":[0.5,0.498,0.836,0.52],"c28":[0.5,0.5,0.836,0.516],"c29":[0.5,0.5,0.836,0.461],"c30":[0.5,0.498,0.836,0.582],"j17":[0.5,0.498,0.836,0.379],"j18":[0.5,0.498,0.836,0.504],"j19":[0.5,0.498,0.836,0.488],"j20":[0.5,0.498,0.836,0.441],"j21":[0.5,0.498,0.836,0.449],"j22":[0.5,0.5,0.836,0.516],"j23":[0.5,0.498,0.836,0.488],"j24":[0.5,0.5,0.836,0.516],"j25":[0.5,0.5,0.836,0.477],"j26":[0.5,0.498,0.836,0.582],"j27":[0.5,0.5,0.836,0.5],"j28":[0.5,0.498,0.836,0.473],"j29":[0.5,0.5,0.836,0.328],"j30":[0.5,0.498,0.836,0.645],"h17":[0.5,0.496,0.836,0.531],"h18":[0.5,0.5,0.836,0.586],"h19":[0.5,0.5,0.836,0.625],"h20":[0.5,0.498,0.836,0.434],"h21":[0.5,0.5,0.836,0.469],"h22":[0.5,0.5,0.836,0.562],"h23":[0.5,0.498,0.836,0.637],"h24":[0.5,0.5,0.836,0.57],"h25":[0.498,0.5,0.629,0.836],"h26":[0.5,0.498,0.836,0.699],"h27":[0.5,0.498,0.836,0.707],"h28":[0.5,0.5,0.836,0.734],"h29":[0.5,0.498,0.836,0.512],"h30":[0.5,0.498,0.836,0.754],"y17":[0.5,0.5,0.836,0.609],"y18":[0.502,0.502,0.832,0.512],"y19":[0.5,0.502,0.836,0.27],"y20":[0.5,0.498,0.836,0.309],"y21":[0.5,0.498,0.836,0.371],"y22":[0.5,0.498,0.836,0.605],"y23":[0.5,0.5,0.836,0.633],"y24":[0.5,0.498,0.836,0.504],"y25":[0.5,0.5,0.828,0.836],"y26":[0.5,0.498,0.836,0.66],"y27":[0.5,0.5,0.836,0.562],"y28":[0.5,0.5,0.836,0.562],"y29":[0.5,0.498,0.836,0.48],"y30":[0.5,0.5,0.836,0.562],"s01":[0.5,0.5,0.836,0.367],"s02":[0.5,0.498,0.836,0.535],"s03":[0.5,0.498,0.836,0.457],"s04":[0.5,0.508,0.836,0.406],"s05":[0.5,0.5,0.836,0.617],"s06":[0.5,0.498,0.836,0.387],"s07":[0.5,0.5,0.836,0.625],"s08":[0.5,0.5,0.836,0.461],"s09":[0.5,0.512,0.836,0.391],"s10":[0.5,0.5,0.836,0.727],"s11":[0.496,0.498,0.828,0.574],"s12":[0.5,0.498,0.836,0.277],"s13":[0.5,0.5,0.492,0.836],"s14":[0.5,0.498,0.836,0.715],"s15":[0.5,0.455,0.836,0.652],"s16":[0.506,0.52,0.691,0.797],"s17":[0.496,0.496,0.797,0.562],"s18":[0.5,0.498,0.836,0.73],"s19":[0.51,0.496,0.816,0.648],"s20":[0.502,0.5,0.832,0.562],"s21":[0.5,0.498,0.836,0.77],"s22":[0.5,0.5,0.836,0.727],"s23":[0.504,0.48,0.82,0.742],"s24":[0.504,0.498,0.828,0.504],"s25":[0.516,0.498,0.805,0.566],"s26":[0.5,0.498,0.836,0.527],"s27":[0.5,0.502,0.836,0.684],"s28":[0.506,0.49,0.824,0.66],"s29":[0.508,0.49,0.812,0.566],"s30":[0.508,0.48,0.781,0.688],"g01":[0.5,0.5,0.875,0.547],"g02":[0.5,0.498,0.875,0.652],"g03":[0.5,0.5,0.875,0.398],"g04":[0.5,0.5,0.875,0.602],"g05":[0.5,0.498,0.875,0.363],"g06":[0.5,0.498,0.875,0.652],"g07":[0.5,0.498,0.875,0.559],"g08":[0.5,0.5,0.859,0.875],"g09":[0.5,0.5,0.875,0.656],"g10":[0.5,0.498,0.875,0.684],"g11":[0.5,0.498,0.875,0.605],"g12":[0.5,0.5,0.875,0.789],"g13":[0.5,0.498,0.875,0.465],"g14":[0.5,0.498,0.875,0.754],"g15":[0.5,0.5,0.875,0.586],"g16":[0.5,0.5,0.742,0.875],"g17":[0.5,0.5,0.875,0.719],"g18":[0.5,0.5,0.797,0.875],"g19":[0.5,0.5,0.602,0.875],"g20":[0.5,0.5,0.875,0.383],"g21":[0.5,0.5,0.875,0.742],"g22":[0.5,0.5,0.875,0.852],"g23":[0.5,0.5,0.875,0.664],"g24":[0.5,0.5,0.875,0.617],"g25":[0.5,0.498,0.875,0.613],"g26":[0.5,0.498,0.875,0.621],"g27":[0.5,0.498,0.875,0.832],"g28":[0.5,0.498,0.875,0.73],"g29":[0.5,0.498,0.875,0.402],"g30":[0.5,0.5,0.875,0.703],"t01":[0.5,0.498,0.938,0.52],"t02":[0.5,0.5,0.938,0.477],"t03":[0.5,0.5,0.938,0.469],"t04":[0.5,0.498,0.938,0.746],"t05":[0.5,0.5,0.938,0.375],"t06":[0.5,0.5,0.938,0.758],"t07":[0.5,0.5,0.938,0.469],"t08":[0.5,0.5,0.938,0.609],"t09":[0.5,0.498,0.938,0.668],"t10":[0.5,0.498,0.938,0.848],"t11":[0.5,0.5,0.938,0.672],"t12":[0.5,0.498,0.938,0.77],"t13":[0.5,0.5,0.938,0.602],"t14":[0.5,0.5,0.938,0.82],"t15":[0.5,0.498,0.938,0.668],"t16":[0.498,0.5,0.824,0.938],"t17":[0.5,0.5,0.938,0.875],"t18":[0.5,0.5,0.938,0.914],"t19":[0.498,0.5,0.715,0.938],"t20":[0.5,0.498,0.938,0.574],"t21":[0.5,0.498,0.938,0.77],"t22":[0.498,0.5,0.934,0.938],"t23":[0.5,0.5,0.938,0.648],"t24":[0.5,0.498,0.938,0.637],"t25":[0.5,0.498,0.938,0.777],"t26":[0.5,0.5,0.938,0.789],"t27":[0.5,0.5,0.938,0.703],"t28":[0.5,0.5,0.938,0.867],"t29":[0.5,0.5,0.938,0.664],"t30":[0.5,0.5,0.938,0.656]}
  /* 실제 크기 비율: 8cm 이하는 상자의 38%, 120cm 이상은 100%, 그 사이는 로그로 키움 (최대 확대 170px 상한으로 화질 저하 방지) */
  function sizeK(cm) {
    if (!(cm > 0)) return 1;
    return Math.min(1, Math.max(0.38, 0.38 + (0.62 * Math.log(cm / 8)) / Math.log(120 / 8)));
  }
  function fishFit(id, W, H, cm) {
    let b = FISH_BOX[id] ?? [0.5, 0.5, 0.84, 0.6],
      S = Math.min(170, Math.min(W / b[2], H / b[3])) * sizeK(cm);
    return { width: S, height: S, maxWidth: "none", flexShrink: 0, transform: `translate(${((0.5 - b[0]) * S).toFixed(1)}px, ${((0.5 - b[1]) * S).toFixed(1)}px)` };
  }
  var xr = {
      f1: "assets/fish/fish_chobo_01.webp",
      f2: "assets/fish/fish_chobo_02.webp",
      c03: "assets/fish/fish_chobo_03.webp",
      c04: "assets/fish/fish_chobo_04.webp",
      c05: "assets/fish/fish_chobo_05.webp",
      f3: "assets/fish/fish_chobo_06.webp",
      c07: "assets/fish/fish_chobo_07.webp",
      c08: "assets/fish/fish_chobo_08.webp",
      c09: "assets/fish/fish_chobo_09.webp",
      f4: "assets/fish/fish_chobo_10.webp",
      c11: "assets/fish/fish_chobo_11.webp",
      c12: "assets/fish/fish_chobo_12.webp",
      f5: "assets/fish/fish_chobo_13.webp",
      c14: "assets/fish/fish_chobo_14.webp",
      c15: "assets/fish/fish_chobo_15.webp",
      c16: "assets/fish/fish_chobo_16.webp",
      f6: "assets/fish/fish_jaeyong_01.webp",
      j02: "assets/fish/fish_jaeyong_02.webp",
      j03: "assets/fish/fish_jaeyong_03.webp",
      j04: "assets/fish/fish_jaeyong_04.webp",
      j05: "assets/fish/fish_jaeyong_05.webp",
      f7: "assets/fish/fish_jaeyong_06.webp",
      j07: "assets/fish/fish_jaeyong_07.webp",
      j08: "assets/fish/fish_jaeyong_08.webp",
      j09: "assets/fish/fish_jaeyong_09.webp",
      f8: "assets/fish/fish_jaeyong_10.webp",
      j11: "assets/fish/fish_jaeyong_11.webp",
      j12: "assets/fish/fish_jaeyong_12.webp",
      j13: "assets/fish/fish_jaeyong_13.webp",
      j14: "assets/fish/fish_jaeyong_14.webp",
      f9: "assets/fish/fish_jaeyong_15.webp",
      j16: "assets/fish/fish_jaeyong_16.webp",
      f10: "assets/fish/fish_hayoung_01.webp",
      h02: "assets/fish/fish_hayoung_02.webp",
      h03: "assets/fish/fish_hayoung_03.webp",
      h04: "assets/fish/fish_hayoung_04.webp",
      h05: "assets/fish/fish_hayoung_05.webp",
      f11: "assets/fish/fish_hayoung_06.webp",
      h07: "assets/fish/fish_hayoung_07.webp",
      h08: "assets/fish/fish_hayoung_08.webp",
      h09: "assets/fish/fish_hayoung_09.webp",
      f12: "assets/fish/fish_hayoung_10.webp",
      h11: "assets/fish/fish_hayoung_11.webp",
      h12: "assets/fish/fish_hayoung_12.webp",
      f13: "assets/fish/fish_hayoung_13.webp",
      h14: "assets/fish/fish_hayoung_14.webp",
      f14: "assets/fish/fish_hayoung_15.webp",
      h16: "assets/fish/fish_hayoung_16.webp",
      y01: "assets/fish/fish_yeri_01.webp",
      y02: "assets/fish/fish_yeri_02.webp",
      y03: "assets/fish/fish_yeri_03.webp",
      y04: "assets/fish/fish_yeri_04.webp",
      y05: "assets/fish/fish_yeri_05.webp",
      f15: "assets/fish/fish_yeri_06.webp",
      y07: "assets/fish/fish_yeri_07.webp",
      y08: "assets/fish/fish_yeri_08.webp",
      y09: "assets/fish/fish_yeri_09.webp",
      f16: "assets/fish/fish_yeri_10.webp",
      y11: "assets/fish/fish_yeri_11.webp",
      y12: "assets/fish/fish_yeri_12.webp",
      f17: "assets/fish/fish_yeri_13.webp",
      y14: "assets/fish/fish_yeri_14.webp",
      f18: "assets/fish/fish_yeri_15.webp",
      f19: "assets/fish/fish_yeri_16.webp",
      c17: "assets/fish/fish_chobo_17.webp",
      c18: "assets/fish/fish_chobo_18.webp",
      c19: "assets/fish/fish_chobo_19.webp",
      c20: "assets/fish/fish_chobo_20.webp",
      c21: "assets/fish/fish_chobo_21.webp",
      c22: "assets/fish/fish_chobo_22.webp",
      c23: "assets/fish/fish_chobo_23.webp",
      c24: "assets/fish/fish_chobo_24.webp",
      c25: "assets/fish/fish_chobo_25.webp",
      c26: "assets/fish/fish_chobo_26.webp",
      c27: "assets/fish/fish_chobo_27.webp",
      c28: "assets/fish/fish_chobo_28.webp",
      c29: "assets/fish/fish_chobo_29.webp",
      c30: "assets/fish/fish_chobo_30.webp",
      j17: "assets/fish/fish_jaeyong_17.webp",
      j18: "assets/fish/fish_jaeyong_18.webp",
      j19: "assets/fish/fish_jaeyong_19.webp",
      j20: "assets/fish/fish_jaeyong_20.webp",
      j21: "assets/fish/fish_jaeyong_21.webp",
      j22: "assets/fish/fish_jaeyong_22.webp",
      j23: "assets/fish/fish_jaeyong_23.webp",
      j24: "assets/fish/fish_jaeyong_24.webp",
      j25: "assets/fish/fish_jaeyong_25.webp",
      j26: "assets/fish/fish_jaeyong_26.webp",
      j27: "assets/fish/fish_jaeyong_27.webp",
      j28: "assets/fish/fish_jaeyong_28.webp",
      j29: "assets/fish/fish_jaeyong_29.webp",
      j30: "assets/fish/fish_jaeyong_30.webp",
      h17: "assets/fish/fish_hayoung_17.webp",
      h18: "assets/fish/fish_hayoung_18.webp",
      h19: "assets/fish/fish_hayoung_19.webp",
      h20: "assets/fish/fish_hayoung_20.webp",
      h21: "assets/fish/fish_hayoung_21.webp",
      h22: "assets/fish/fish_hayoung_22.webp",
      h23: "assets/fish/fish_hayoung_23.webp",
      h24: "assets/fish/fish_hayoung_24.webp",
      h25: "assets/fish/fish_hayoung_25.webp",
      h26: "assets/fish/fish_hayoung_26.webp",
      h27: "assets/fish/fish_hayoung_27.webp",
      h28: "assets/fish/fish_hayoung_28.webp",
      h29: "assets/fish/fish_hayoung_29.webp",
      h30: "assets/fish/fish_hayoung_30.webp",
      y17: "assets/fish/fish_yeri_17.webp",
      y18: "assets/fish/fish_yeri_18.webp",
      y19: "assets/fish/fish_yeri_19.webp",
      y20: "assets/fish/fish_yeri_20.webp",
      y21: "assets/fish/fish_yeri_21.webp",
      y22: "assets/fish/fish_yeri_22.webp",
      y23: "assets/fish/fish_yeri_23.webp",
      y24: "assets/fish/fish_yeri_24.webp",
      y25: "assets/fish/fish_yeri_25.webp",
      y26: "assets/fish/fish_yeri_26.webp",
      y27: "assets/fish/fish_yeri_27.webp",
      y28: "assets/fish/fish_yeri_28.webp",
      y29: "assets/fish/fish_yeri_29.webp",
      y30: "assets/fish/fish_yeri_30.webp",
      s01: "assets/fish/fish_space_01.webp",
      s02: "assets/fish/fish_space_02.webp",
      s03: "assets/fish/fish_space_03.webp",
      s04: "assets/fish/fish_space_04.webp",
      s05: "assets/fish/fish_space_05.webp",
      s06: "assets/fish/fish_space_06.webp",
      s07: "assets/fish/fish_space_07.webp",
      s08: "assets/fish/fish_space_08.webp",
      s09: "assets/fish/fish_space_09.webp",
      s10: "assets/fish/fish_space_10.webp",
      s11: "assets/fish/fish_space_11.webp",
      s12: "assets/fish/fish_space_12.webp",
      s13: "assets/fish/fish_space_13.webp",
      s14: "assets/fish/fish_space_14.webp",
      s15: "assets/fish/fish_space_15.webp",
      s16: "assets/fish/fish_space_16.webp",
      s17: "assets/fish/fish_space_17.webp",
      s18: "assets/fish/fish_space_18.webp",
      s19: "assets/fish/fish_space_19.webp",
      s20: "assets/fish/fish_space_20.webp",
      s21: "assets/fish/fish_space_21.webp",
      s22: "assets/fish/fish_space_22.webp",
      s23: "assets/fish/fish_space_23.webp",
      s24: "assets/fish/fish_space_24.webp",
      s25: "assets/fish/fish_space_25.webp",
      s26: "assets/fish/fish_space_26.webp",
      s27: "assets/fish/fish_space_27.webp",
      s28: "assets/fish/fish_space_28.webp",
      s29: "assets/fish/fish_space_29.webp",
      s30: "assets/fish/fish_space_30.webp",
      g01: "assets/fish/fish_ghost_01.png",
      g02: "assets/fish/fish_ghost_02.png",
      g03: "assets/fish/fish_ghost_03.png",
      g04: "assets/fish/fish_ghost_04.png",
      g05: "assets/fish/fish_ghost_05.png",
      g06: "assets/fish/fish_ghost_06.png",
      g07: "assets/fish/fish_ghost_07.png",
      g08: "assets/fish/fish_ghost_08.png",
      g09: "assets/fish/fish_ghost_09.png",
      g10: "assets/fish/fish_ghost_10.png",
      g11: "assets/fish/fish_ghost_11.png",
      g12: "assets/fish/fish_ghost_12.png",
      g13: "assets/fish/fish_ghost_13.png",
      g14: "assets/fish/fish_ghost_14.png",
      g15: "assets/fish/fish_ghost_15.png",
      g16: "assets/fish/fish_ghost_16.png",
      g17: "assets/fish/fish_ghost_17.png",
      g18: "assets/fish/fish_ghost_18.png",
      g19: "assets/fish/fish_ghost_19.png",
      g20: "assets/fish/fish_ghost_20.png",
      g21: "assets/fish/fish_ghost_21.png",
      g22: "assets/fish/fish_ghost_22.png",
      g23: "assets/fish/fish_ghost_25.png",
      g24: "assets/fish/fish_ghost_26.png",
      g25: "assets/fish/fish_ghost_23.png",
      g26: "assets/fish/fish_ghost_24.png",
      g27: "assets/fish/fish_ghost_27.png",
      g28: "assets/fish/fish_ghost_28.png",
      g29: "assets/fish/fish_ghost_29.png",
      g30: "assets/fish/fish_ghost_30.png",
      t01: "assets/fish/fish_toy_01.png",
      t02: "assets/fish/fish_toy_02.png",
      t03: "assets/fish/fish_toy_03.png",
      t04: "assets/fish/fish_toy_04.png",
      t05: "assets/fish/fish_toy_05.png",
      t06: "assets/fish/fish_toy_06.png",
      t07: "assets/fish/fish_toy_07.png",
      t08: "assets/fish/fish_toy_08.png",
      t09: "assets/fish/fish_toy_09.png",
      t10: "assets/fish/fish_toy_10.png",
      t11: "assets/fish/fish_toy_11.png",
      t12: "assets/fish/fish_toy_12.png",
      t13: "assets/fish/fish_toy_13.png",
      t14: "assets/fish/fish_toy_14.png",
      t15: "assets/fish/fish_toy_15.png",
      t16: "assets/fish/fish_toy_16.png",
      t17: "assets/fish/fish_toy_17.png",
      t18: "assets/fish/fish_toy_18.png",
      t19: "assets/fish/fish_toy_19.png",
      t20: "assets/fish/fish_toy_20.png",
      t21: "assets/fish/fish_toy_21.png",
      t22: "assets/fish/fish_toy_22.png",
      t23: "assets/fish/fish_toy_23.png",
      t24: "assets/fish/fish_toy_24.png",
      t25: "assets/fish/fish_toy_25.png",
      t26: "assets/fish/fish_toy_26.png",
      t27: "assets/fish/fish_toy_27.png",
      t28: "assets/fish/fish_toy_28.png",
      t29: "assets/fish/fish_toy_29.png",
      t30: "assets/fish/fish_toy_30.png",
    },
    td = {
      platy_red: "assets/pets/pet_red.webp",
      platy_orange: "assets/pets/pet_orange.webp",
      platy_white: "assets/pets/pet_white.webp",
    };
  var $t = P(ee()),
    _e = P(_t()),
    Pv = 0;

  /* ============================================================
   * 펫 플래티 표시 — 둥실거림, 하트/반짝이 파티클
   * ============================================================ */
  function ed({
    src: t,
    name: e,
    size: a,
    variant: n = "scene",
    owned: i = !0,
    signal: l,
    flip: s = !1,
    speaking: o = !1,
    speechNonce: c = 0,
  }) {
    let u = $t.useRef(null),
      [d, b] = $t.useState([]),
      [p, g] = $t.useState(!1),
      S = $t.useMemo(() => Math.random(), []),
      k = $t.useMemo(
        () =>
          typeof window < "u" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        [],
      ),
      j = $t.useCallback((E, R) => {
        let T = Array.from({ length: R }, (N, C) => ({
          id: ++Pv,
          kind: E,
          x: 18 + Math.random() * 64,
          delay: C * 90,
        }));
        (b((N) => [...N, ...T]),
          window.setTimeout(
            () => b((N) => N.filter((C) => !T.includes(C))),
            1100,
          ));
      }, []),
      h = $t.useCallback(
        (E) => {
          let R = u.current;
          if (!R || k || document.hidden) return;
          let T = Math.random() < 0.3333333333333333,
            N = [
              { transform: "translateY(0) scale(1,1) rotate(0deg)", offset: 0 },
              {
                transform: "translateY(0) scale(1.1,0.9) rotate(0deg)",
                offset: 0.115,
              },
              ...(T
                ? [
                    {
                      transform: `translateY(${-E * 0.7}px) scale(0.92,1.08) rotate(27deg)`,
                      offset: 0.36,
                    },
                    {
                      transform: `translateY(${-E}px) scale(0.9,1.1) rotate(3deg)`,
                      offset: 0.45,
                    },
                    {
                      transform: `translateY(${-E * 0.92}px) scale(0.9,1.1) rotate(27deg)`,
                      offset: 0.54,
                    },
                  ]
                : []),
              {
                transform: `translateY(${-E}px) scale(0.9,1.1) rotate(15deg)`,
                offset: 0.52,
              },
              {
                transform: `translateY(${-E * 0.35}px) scale(0.96,1.04) rotate(-10deg)`,
                offset: 0.78,
              },
              {
                transform: "translateY(0) scale(1.15,0.85) rotate(0deg)",
                offset: 0.87,
              },
              {
                transform: "translateY(-3px) scale(0.97,1.05) rotate(0deg)",
                offset: 0.94,
              },
              { transform: "translateY(0) scale(1,1) rotate(0deg)", offset: 1 },
            ].sort((C, A) => (C.offset ?? 0) - (A.offset ?? 0));
          (R.animate(N, { duration: 870, easing: "ease-out" }),
            window.setTimeout(
              () => j("drop", 2 + Math.floor(Math.random() * 2)),
              740,
            ));
        },
        [k, j],
      );
    ($t.useEffect(() => {
      if (k) return;
      if (n === "home" && !i) return;
      let E = !0,
        R = 0,
        T = (N) => {
          let C =
            n === "home"
              ? N
                ? S * 3000
                : 3000
              : N
                ? 600 + S * 2400
                : 2000 + Math.random() * 2000;
          R = window.setTimeout(() => {
            if (!E) return;
            if (!document.hidden) h(n === "home" ? 8 : 18 + Math.random() * 6);
            T(!1);
          }, C);
        };
      return (
        T(!0),
        () => {
          ((E = !1), window.clearTimeout(R));
        }
      );
    }, [n, i, k, S, h]),
      $t.useEffect(() => {
        let E = () => g(document.hidden);
        return (
          document.addEventListener("visibilitychange", E),
          () => document.removeEventListener("visibilitychange", E)
        );
      }, []));
    let f = $t.useRef(0);
    ($t.useEffect(() => {
      if (!l || l.nonce === f.current || n !== "scene") return;
      if (((f.current = l.nonce), l.kind === "perfect")) (h(24), j("spark", 3));
      else {
        h(20);
        let E = window.setTimeout(() => h(30), 920);
        return () => window.clearTimeout(E);
      }
    }, [l, n, h, j]),
      $t.useEffect(() => {
        if (!o || n !== "scene" || k) return;
        let E = u.current;
        if (!E || document.hidden) return;
        E.animate(
          [
            { transform: "translateY(0) scale(1,1)" },
            { transform: "translateY(-7px) scale(0.97,1.04)", offset: 0.28 },
            { transform: "translateY(0) scale(1.04,0.96)", offset: 0.5 },
            { transform: "translateY(-5px) scale(0.98,1.03)", offset: 0.74 },
            { transform: "translateY(0) scale(1,1)" },
          ],
          { duration: 720, easing: "ease-out" },
        );
      }, [o, c, n, k]));
    let m = p ? "paused" : "running",
      w = _e.jsxs("div", {
        className: "relative",
        style: a ? { width: a, height: a } : { width: "100%" },
        children: [
          _e.jsx("div", {
            className: "relative",
            style: {
              animation:
                n === "scene"
                  ? `petFloat 1.6s ease-in-out ${-S * 1.6}s infinite`
                  : void 0,
              animationPlayState: m,
            },
            children: _e.jsx("div", {
              style: {
                animation:
                  n === "scene" && !k
                    ? `petTilt 2.3s ease-in-out ${-S * 2.3}s infinite`
                    : void 0,
                animationPlayState: m,
              },
              children: _e.jsx("div", {
                ref: u,
                className: "relative",
                style: { transformOrigin: "50% 100%" },
                children: _e.jsx("img", {
                  src: t,
                  alt: e,
                  draggable: !1,
                  className:
                    "h-auto w-full drop-shadow-[0_3px_3px_rgba(0,40,80,0.35)]",
                  style: {
                    ...(n === "home" && !i ? { opacity: 0.7 } : {}),
                    ...(s ? { transform: "scaleX(-1)" } : {}),
                  },
                }),
              }),
            }),
          }),
          d.map((E) =>
            _e.jsxs(
              "span",
              {
                "aria-hidden": !0,
                className: "pointer-events-none absolute bottom-[6%]",
                style: { left: `${E.x}%`, animationDelay: `${E.delay}ms` },
                children: [
                  E.kind === "drop" &&
                    _e.jsx("span", {
                      className:
                        "block h-2 w-1.5 animate-[droplet_.55s_ease-out_forwards] rounded-full bg-sky-200 shadow ring-1 ring-sky-400/60",
                    }),
                  E.kind === "heart" &&
                    _e.jsx("span", {
                      className:
                        "block animate-[heartUp_.9s_ease-out_forwards] text-[15px] text-pink-500",
                      children: "♥",
                    }),
                  E.kind === "spark" &&
                    _e.jsx("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      className: "animate-[sparklePop_.8s_ease-out_forwards]",
                      children: _e.jsx("path", {
                        d: "M12 1 l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6Z",
                        fill: "#f7d154",
                        stroke: "#c9862e",
                        strokeWidth: "1.4",
                      }),
                    }),
                ],
              },
              E.id,
            ),
          ),
        ],
      });
    if (n === "scene")
      return _e.jsx("button", {
        type: "button",
        "aria-label": `${e} 쓰다듬기`,
        className: "block min-h-0 cursor-pointer",
        onClick: () => {
          (h(22), j("heart", 1));
        },
        children: w,
      });
    return w;
  }

  /* ============================================================
   * 펫 플래티 대사 — 물고기 TMI와 오늘의 날 대사 목록
   * ============================================================ */
  var wr = [
      "플래티는 알이 아니라 새끼를 낳는대! 신기하지?",
      "플래티는 종류가 수십 가지나 된대~",
      "해마는 수컷이 새끼를 품는대! 대단하지?",
      "문어는 심장이 세 개나 있대~",
      "금붕어는 색을 구분할 수 있대!",
      "상어는 뼈가 물렁뼈로 되어 있대~",
      "고래상어는 세상에서 제일 큰 물고기래!",
      "해파리는 심장도 뇌도 없대~ 신기하지?",
      "복어는 위협받으면 몸을 부풀린대!",
      "전기뱀장어는 전기를 만들 수 있대~",
      "날치는 물 밖으로 날아오를 수 있대!",
      "아귀는 머리에 등불 같은 게 달렸대~",
      "가오리는 상어랑 친척이래~",
      "연어는 태어난 강으로 돌아온대!",
      "참치는 자면서도 계속 헤엄친대~",
      "해달은 잘 때 손을 잡고 잔대~ 귀엽지?",
      "펭귄은 날지 못해도 수영은 최고래!",
      "거북이는 100년 넘게 살기도 한대~",
      "오징어는 심장이 세 개래! 문어랑 똑같지?",
      "불가사리는 팔이 잘려도 다시 자란대~",
      "조개는 진주를 만들기도 한대!",
      "산호는 동물이래! 식물인 줄 알았지?",
      "플랑크톤은 바다 산소의 큰 몫을 만든대~",
      "심해어는 스스로 빛을 내기도 한대!",
      "메기는 수염으로 맛을 느낀대~",
      "잉어는 수십 년을 살기도 한대!",
      "송어는 차고 맑은 물을 좋아한대~",
      "우럭은 새끼를 낳는 물고기래!",
      "광어는 눈이 한쪽으로 몰려 있대~",
      "가자미랑 광어는 눈 위치가 반대래!",
      "멸치는 떼로 다니며 반짝인대~",
      "고등어는 헤엄을 멈추면 숨쉬기 어렵대~",
      "방어랑 부시리는 생김새가 비슷하대~",
      "참돔은 수명이 길기로 유명하대~",
      "볼락은 바위틈에 숨어 지낸대~",
      "쥐치는 이빨이 단단하대! 이름값 하지?",
      /* 과학·우주 상식 */
      "빛은 1초에 지구를 일곱 바퀴 반이나 돈대!",
      "금성은 하루가 1년보다 더 길대! 신기하지?",
      "꿀은 수분이 적어 수천 년이 지나도 안 상한대!",
      "번개 온도는 태양 표면보다 5배나 뜨겁대~",
      "지구 산소의 절반 이상은 숲이 아니라 바다가 만든대!",
      "코끼리는 포유류 중 유일하게 점프를 못 한대~",
      "바나나는 사실 나무가 아니라 거대한 풀에 열린대!",
      "우주에선 중력이 없어 눈물이 눈 위에 방울진대~",
      "고양이는 단맛을 느끼는 미각 세포가 없대!",
      "에펠탑은 여름철 열팽창으로 키가 15cm나 커진대~",
      /* 시사·경제 상식 */
      "물가가 꾸준히 오르는 현상을 인플레이션이라고 한대!",
      "기준금리가 오르면 예금 이자도 같이 올라간대~",
      "환율이 오르면 해외직구나 여행 비용이 비싸진대!",
      "복리는 원금+이자에 이자가 붙어 눈덩이처럼 불어난대~",
      "GDP는 한 나라가 1년간 만든 총 생산 가치를 뜻한대!",
      "유니콘 기업은 기업가치 10억 달러 이상 스타트업이래~",
      "ESG는 환경·사회·지배구조를 보는 착한 기업 기준이래!",
      "반도체는 전기 통함과 안 통함을 조절해 두뇌 역할을 한대~",
      /* IT·역사·생활 상식 */
      "최초의 컴퓨터 버그는 기계 속 진짜 나방이었대!",
      "QR코드의 Q는 Quick(빠른 응답)에서 온 말이래!",
      "커피 마신 뒤 20분쯤 지나야 카페인 효과가 본격화된대~",
      "하품이 전염되는 건 뇌의 공감 능력 덕분이래!",
      "남극은 어느 나라 땅도 아닌 인류 공동 연구 구역이래~",
      "초콜릿 원료 카카오는 옛날 아즈텍에서 화폐로 썼대!",
      "세종대왕이 훈민정음을 창제한 해는 1443년이래~",
      "비 온 뒤 땅 냄새는 흙 속 미생물이 내는 향기래~",
    ],
    Ng = [
      "오늘은 일요일! 느긋하게 낚시하기 딱 좋아~",
      "오늘은 월요일! 한 주도 대어처럼 힘차게~",
      "오늘은 화요일! 찌도 나도 반짝반짝~",
      "오늘은 수요일! 일주일의 반이나 왔다~",
      "오늘은 목요일! 주말이 슬슬 보여~",
      "오늘은 금요일! 내일은 더 신나게 낚시하자~",
      "오늘은 토요일! 오늘은 대어 예약이야~",
    ],
    tx = {
      "1-1": "오늘은 새해 첫날! 올해도 대어 가득하자~",
      "2-14": "오늘은 밸런타인데이! 달콤한 하루야~",
      "3-1": "오늘은 삼일절! 태극기가 펄럭이는 날이야~",
      "3-14": "오늘은 화이트데이! 사탕처럼 달콤해~",
      "4-5": "오늘은 식목일! 나무 한 그루 심어 볼까~",
      "5-5": "오늘은 어린이날! 예리도 신나겠다~",
      "5-8": "오늘은 어버이날! 고마운 마음 전해 보자~",
      "5-15": "오늘은 스승의날! 가르쳐 주셔서 고마워요~",
      "8-15": "오늘은 광복절! 태극기 다는 날이야~",
      "10-3": "오늘은 개천절! 하늘이 열린 날이래~",
      "10-9": "오늘은 한글날! 한글은 정말 멋져~",
      "10-31": "오늘은 할로윈! 사탕 주면 안 잡아먹지~",
      "11-11": "오늘은 빼빼로데이! 길쭉한 과자 나눠 먹자~",
      "12-24": "오늘은 크리스마스이브! 설레는 밤이야~",
      "12-25": "오늘은 크리스마스! 메리 크리스마스~",
      "12-31": "오늘은 한 해 마지막 날! 올해도 수고했어~",
    },
    ex = [
      [1, 6, "소한"],
      [1, 20, "대한"],
      [2, 4, "입춘"],
      [2, 19, "우수"],
      [3, 6, "경칩"],
      [3, 21, "춘분"],
      [4, 5, "청명"],
      [4, 20, "곡우"],
      [5, 6, "입하"],
      [5, 21, "소만"],
      [6, 6, "망종"],
      [6, 21, "하지"],
      [7, 7, "소서"],
      [7, 23, "대서"],
      [8, 8, "입추"],
      [8, 23, "처서"],
      [9, 8, "백로"],
      [9, 23, "추분"],
      [10, 8, "한로"],
      [10, 23, "상강"],
      [11, 7, "입동"],
      [11, 22, "소설"],
      [12, 7, "대설"],
      [12, 22, "동지"],
    ];
  function ax(t = new Date()) {
    let e = new Date(t.getTime() + 32400000),
      a = e.getUTCMonth() + 1,
      n = e.getUTCDate(),
      i = tx[`${a}-${n}`];
    if (i) return i;
    for (let [l, s, o] of ex)
      if (Math.abs(a * 31 + n - (l * 31 + s)) <= 1)
        return `요즘은 ${o} 무렵이래~ 계절이 바뀌나 봐!`;
    return Ng[e.getUTCDay()] ?? Ng[0];
  }
  function nx(t) {
    if (t === 0) return "맑음";
    if (t === 1) return "대체로 맑음";
    if (t === 2) return "구름 조금";
    if (t === 3) return "흐림";
    if (t === 45 || t === 48) return "안개";
    if (t >= 51 && t <= 57) return "이슬비";
    if (t >= 61 && t <= 67) return "비";
    if (t >= 71 && t <= 77) return "눈";
    if (t >= 80 && t <= 82) return "소나기";
    if (t === 85 || t === 86) return "눈";
    if (t >= 95) return "천둥번개";
    return "맑음";
  }
  function ix(t) {
    let e = Math.round(t.temp),
      a = Math.round(t.max),
      n = nx(t.code),
      i =
        n === "비" || n === "소나기" || n === "이슬비"
          ? "비 오는 날엔 물고기가 잘 문대~"
          : n === "눈"
            ? "눈 오는 날은 찌가 더 잘 보여~"
            : e <= 3
              ? "손 시려도 낚시는 못 참지~"
              : e >= 29
                ? "시원한 물가가 최고야~"
                : n === "맑음" || n === "대체로 맑음"
                  ? "낚시하기 딱 좋은 날이야~"
                  : "그래도 찌는 잘 보여~",
      l = [
        `오늘 서울 최고 ${a}도래! ${i}`,
        `서울은 지금 ${e}도, ${jo(n, "이래", "래")}~ ${i}`,
        `오늘 서울은 ${n}, 최고 ${a}도래! ${i}`,
      ];
    return l[Math.floor(Math.random() * l.length)];
  }
  function lx(t) {
    let e = [];
    if (t.kospi) {
      let a = t.kospi.changePct,
        n = Math.abs(a).toFixed(1);
      e.push(
        a > 0.05
          ? `코스피 오늘 ${n}% 올랐대! 나도 대어 올리고 싶다~`
          : a < -0.05
            ? `코스피 오늘 ${n}% 내렸대~ 그래도 찌는 오른다!`
            : "코스피 오늘은 보합이래~ 찌처럼 잔잔해!",
      );
    }
    if (t.usdKrw) {
      let a = Math.round(t.usdKrw).toLocaleString("ko-KR");
      e.push(`달러 환율이 ${a}원이래~ 숫자도 물결 같아!`);
    }
    if (!e.length) return null;
    return e[Math.floor(Math.random() * e.length)];
  }
  function sx(t) {
    if (!t.news.length) return null;
    return `소식 들었어? ${t.news[Math.floor(Math.random() * t.news.length)]}~`;
  }
  var ox = [
    ["weather", 30],
    ["market", 15],
    ["news", 20],
    ["fish", 25],
    ["day", 10],
  ];
  function kg(t, e) {
    switch (t) {
      case "weather":
        return e?.weather ? ix(e.weather) : null;
      case "market":
        return e ? lx(e) : null;
      case "news":
        return e ? sx(e) : null;
      case "fish":
        return wr[Math.floor(Math.random() * wr.length)];
      case "day":
        return ax();
    }
  }
  function ad(t, e) {
    for (let n = 0; n < 10; n++) {
      let i = Math.random() * 100,
        l = "fish";
      for (let [o, c] of ox) {
        if (i < c) {
          l = o;
          break;
        }
        i -= c;
      }
      let s = kg(l, t);
      if (!s) s = kg(Math.random() < 0.7142857142857143 ? "fish" : "day", t);
      if (s && s !== e && s.length <= 40) return s;
    }
    return wr.find((n) => n !== e) ?? wr[0];
  }

  /* ============================================================
   * 데이터 3 — 코디 16종 목록, 가격, 캐릭터별 이미지 경로
   * ============================================================ */
  var fx = "assets/coordi/santahat_jaeyong.webp?v=110",
    dx = "assets/coordi/santahat_hayoung.webp?v=110",
    hx = "assets/coordi/santahat_yeri.webp?v=110",
    bx = "assets/coordi/captainhat_jaeyong.webp?v=114",
    yx = "assets/coordi/captainhat_hayoung.webp?v=114",
    vx = "assets/coordi/captainhat_yeri.webp?v=114",
    xx = "assets/coordi/pro_jaeyong.webp?v=152",
    wx = "assets/coordi/pro_hayoung.webp?v=152",
    _x = "assets/coordi/pro_yeri.webp?v=152",
    Cx = "assets/coordi/marinehat_jaeyong.webp?v=149",
    zx = "assets/coordi/marinehat_hayoung.webp?v=149",
    Ox = "assets/coordi/marinehat_yeri.webp?v=149",
    Rx = "assets/coordi/rainhat_jaeyong.webp?v=152",
    Dx = "assets/coordi/rainhat_hayoung.webp?v=152",
    Hx = "assets/coordi/rainhat_yeri.webp?v=152",
    Qx = "assets/coordi/resorthat_jaeyong.webp?v=152",
    Lx = "assets/coordi/resorthat_hayoung.webp?v=152",
    Gx = "assets/coordi/resorthat_yeri.webp?v=152",
    Xx = "assets/coordi/street_jaeyong.webp?v=151",
    Zx = "assets/coordi/street_hayoung.webp?v=151",
    Kx = "assets/coordi/street_yeri.webp?v=151",
    Px = "assets/coordi/campushat_jaeyong.webp?v=151",
    t5 = "assets/coordi/campushat_hayoung.webp?v=151",
    e5 = "assets/coordi/campushat_yeri.webp?v=151",
    l5 = "assets/coordi/sportshat_jaeyong.webp?v=152",
    s5 = "assets/coordi/sportshat_hayoung.webp?v=152",
    o5 = "assets/coordi/sportshat_yeri.webp?v=152",
    f5 = "assets/coordi/springhat_jaeyong.webp?v=150",
    d5 = "assets/coordi/springhat_hayoung.webp?v=150",
    h5 = "assets/coordi/springhat_yeri.webp?v=150",
    b5 = "assets/coordi/wizardhat_jaeyong.webp?v=111",
    y5 = "assets/coordi/wizardhat_hayoung.webp?v=111",
    v5 = "assets/coordi/wizardhat_yeri.webp?v=111",
    S5 = "assets/coordi/kinghat_jaeyong.webp?v=109",
    N5 = "assets/coordi/kinghat_hayoung.webp?v=109",
    k5 = "assets/coordi/kinghat_yeri.webp?v=109",
    M5 = "assets/coordi/camping_jaeyong.webp?v=152",
    E5 = "assets/coordi/camping_hayoung.webp?v=152",
    T5 = "assets/coordi/camping_yeri.webp?v=152",
    C5 = "assets/coordi/vacation_jaeyong.webp?v=152",
    z5 = "assets/coordi/vacation_hayoung.webp?v=152",
    O5 = "assets/coordi/vacation_yeri.webp?v=152",
    R5 = "assets/coordi/angelhat_jaeyong.webp?v=108",
    D5 = "assets/coordi/angelhat_hayoung.webp?v=108",
    H5 = "assets/coordi/angelhat_yeri.webp?v=108",
    Q5 = "assets/coordi/devilhat_jaeyong.webp?v=107",
    L5 = "assets/coordi/devilhat_hayoung.webp?v=107",
    G5 = "assets/coordi/devilhat_yeri.webp?v=107",
    isCostumeTitle = (t) => ds.some((d) => d.title === t),
    ds = [
      {
        id: "santa",
        name: "산타",
        title: "산타",
        desc: "산타 코트 + 산타 벨벳바지 + 산타 부츠",
        hatName: "산타 모자",
        items: ["h_santa", "t_santa", "b_santa"],
        price: 45000,
        ready: !0,
      },
      {
        id: "captain",
        name: "캡틴",
        title: "선장",
        desc: "흰 선장 제복 + 금장 견장 (하영·예리: 흰 주름치마, 재용: 베이지 바지) + 검정 구두",
        hatName: "선장 모자",
        items: ["h_captain", "t_captain", "b_cotton"],
        price: 35000,
        ready: !0,
      },
      {
        id: "pro",
        name: "프로 낚시꾼",
        title: "프로 낚시꾼",
        desc: "낚시 조끼 + 방수 낚시바지 + 장갑 (장화 포함)",
        hatName: "선글라스 낚시 캡",
        items: ["t_vest", "b_wader"],
        price: 18000,
        ready: !0,
      },
      {
        id: "marine",
        name: "마린",
        title: "마린",
        desc: "세일러복 + 네이비 주름치마 (재용: 네이비 반바지) + 로퍼",
        hatName: "세일러 모자 (하영: 닻 리본 머리띠)",
        items: ["h_bunny", "t_sailor", "b_skirt"],
        price: 25000,
        ready: !0,
      },
      {
        id: "rain",
        name: "비 오는 날",
        title: "빗방울",
        desc: "노란 우비 + 화이트 티 + 데님 반바지 + 노란 장화",
        items: ["h_frog", "t_rain", "b_denim"],
        price: 12000,
        ready: !0,
      },
      {
        id: "resort",
        name: "휴양지",
        title: "휴양객",
        desc: "코랄 하와이안 셔츠 + 카키 반바지 (하영: 크림 스커트, 예리: 프릴 블라우스 + 민트 스커트) + 샌들",
        items: ["h_straw", "t_aloha", "b_khaki"],
        price: 10000,
        ready: !0,
      },
      {
        id: "street",
        name: "스트릿",
        title: "스트릿",
        desc: "블랙 라이더 + 화이트 티 + 그레이 조거팬츠 + 운동화",
        hatName: "블랙 반다나 (재용: 블랙 캡)",
        items: ["t_leather", "b_jogger"],
        price: 22000,
        ready: !0,
      },
      {
        id: "campus",
        name: "캠퍼스",
        title: "캠퍼스",
        desc: "크림 카디건 + 체크 스커트 (재용: 체크 바지) + 로퍼",
        hatName: "와인 베레모",
        items: ["h_beret", "t_sweat", "b_check"],
        price: 20000,
        ready: !0,
      },
      {
        id: "sports",
        name: "스포츠",
        title: "스포츠",
        desc: "네이비 트랙 재킷 + 화이트 티 + 네이비 반바지 + 운동화",
        items: ["h_helmet", "t_hoodie", "b_track"],
        price: 12000,
        ready: !0,
      },
      {
        id: "spring",
        name: "봄나들이",
        title: "봄나들이",
        desc: "고양이 맨투맨 + 테니스 스커트 (재용: 화이트 반바지) + 운동화",
        hatName: "데이지 밀짚모자",
        items: ["h_flower", "t_kitty", "b_tennis"],
        price: 28000,
        ready: !0,
      },
      {
        id: "wizard",
        name: "마법사",
        title: "마법사",
        desc: "남보라·금색 마법사 의상 (하영: 망토 + 치마, 재용: 망토 재킷 + 바지, 예리: 원피스) + 검정 부츠",
        hatName: "별빛 마법모자",
        items: ["h_wizard"],
        price: 40000,
        ready: !0,
      },
      {
        id: "king",
        name: "낚시왕",
        title: "전설의 낚시왕",
        desc: "남색·금색 왕실 제복 (하영·예리: 원피스·치마, 재용: 재킷 + 바지) + 망토 + 남색 부츠",
        hatName: "황금 왕관",
        items: ["h_crown", "t_gold", "b_gold"],
        price: 40000,
        ready: !0,
      },
      {
        id: "camping",
        name: "캠핑",
        title: "캠핑",
        desc: "레드 체크 남방 + 청 멜빵바지 + 캠핑 컵 + 운동화",
        items: ["t_plaid", "b_overalls"],
        price: 12000,
        ready: !0,
      },
      {
        id: "vacation",
        name: "바캉스",
        title: "바캉스",
        desc: "하늘색 하와이안 셔츠 + 화이트 티 + 데님 반바지 (재용: 베이지 반바지) + 샌들",
        items: ["t_stripe", "b_denim"],
        price: 10000,
        ready: !0,
      },
      {
        id: "angel",
        name: "천사",
        title: "천사",
        desc: "흰색 로브형 원피스 + 금색 테두리 장식 (재용: 흰 튜닉 + 흰 바지) + 흰 샌들",
        hatName: "금빛 천사 링",
        items: ["h_halo"],
        price: 60000,
        ready: !0,
      },
      {
        id: "devil",
        name: "악마",
        title: "악마",
        desc: "검정·와인레드 의상 (하영·예리: 원피스, 재용: 재킷 + 바지) + 검정 부츠 + 작은 악마 꼬리",
        hatName: "작은 뿔 머리띠",
        items: ["h_horns"],
        price: 60000,
        ready: !0,
      },
    ],
    Mg = (t) => ds.find((e) => e.id === t),
    /* 따로 정한 값(price)이 있으면 그대로 — 입문 2,500~3,500 · 중간 7,000~10,000 · 캡틴 15,000 → 낚시왕·마법사 17,000 → 산타 20,000 → 천사·악마 30,000 순으로 맨 뒤 특별 코디.
       나머지는 아이템 값 합(최대 10,000) */
    nd = (t) => t.price ?? Math.min(10000, t.items.reduce((e, a) => e + (mr(a)?.cost ?? 0), 0)),
    X5 = {
      santa: {
        jaeyong: { hat: fx },
        hayoung: { hat: dx },
        yeri: { hat: hx },
      },
      captain: {
        jaeyong: { hat: bx },
        hayoung: { hat: yx },
        yeri: { hat: vx },
      },
      pro: {
        jaeyong: { plain: xx },
        hayoung: { plain: wx },
        yeri: { plain: _x },
      },
      marine: {
        jaeyong: { hat: Cx },
        hayoung: { hat: zx },
        yeri: { hat: Ox },
      },
      rain: {
        jaeyong: { hat: Rx },
        hayoung: { hat: Dx },
        yeri: { hat: Hx },
      },
      resort: {
        jaeyong: { hat: Qx },
        hayoung: { hat: Lx },
        yeri: { hat: Gx },
      },
      street: {
        jaeyong: { plain: Xx },
        hayoung: { plain: Zx },
        yeri: { plain: Kx },
      },
      campus: {
        jaeyong: { hat: Px },
        hayoung: { hat: t5 },
        yeri: { hat: e5 },
      },
      sports: {
        jaeyong: { hat: l5 },
        hayoung: { hat: s5 },
        yeri: { hat: o5 },
      },
      spring: {
        jaeyong: { hat: f5 },
        hayoung: { hat: d5 },
        yeri: { hat: h5 },
      },
      wizard: {
        jaeyong: { hat: b5 },
        hayoung: { hat: y5 },
        yeri: { hat: v5 },
      },
      king: {
        jaeyong: { hat: S5 },
        hayoung: { hat: N5 },
        yeri: { hat: k5 },
      },
      camping: {
        jaeyong: { plain: M5 },
        hayoung: { plain: E5 },
        yeri: { plain: T5 },
      },
      vacation: {
        jaeyong: { plain: C5 },
        hayoung: { plain: z5 },
        yeri: { plain: O5 },
      },
      angel: {
        jaeyong: { hat: R5 },
        hayoung: { hat: D5 },
        yeri: { hat: H5 },
      },
      devil: {
        jaeyong: { hat: Q5 },
        hayoung: { hat: L5 },
        yeri: { hat: G5 },
      },
    };
  function Ta(t, e, a) {
    let n = X5[t]?.[e];
    if (!n) return;
    /* 모자 있는 코디는 늘 모자까지 쓴 그림 하나뿐 */
    return n.hat ?? n.plain;
  }
  var Z5 = {
    resort: {
      jaeyong: { left: 0.16241610738255033, right: 0.1597315436241611 },
      hayoung: { left: 0.1907051282051282, right: 0.19391025641025642 },
      yeri: { left: 0.16212534059945505, right: 0.164850136239782 },
    },
  };
  function Yn(t, e, a) {
    return a ? Z5[t]?.[e] : void 0;
  }
  var hs = P(ee());
  var x = P(_t()),
    K5 = "assets/bg-jaeyong.webp",
    V5 = "assets/jaeyong.webp",
    $5 = "assets/hayoung.webp",
    J5 = "assets/yeri.webp",
    W5 = "assets/jaeyong-face.webp",
    Eg = "assets/hayoung-face.webp",
    F5 = "assets/yeri-face.webp",
    I5 = "assets/design/concept.webp",
    P5 = "assets/design/btn_main.webp",
    _r = "assets/design/bobber.webp",
    t3 = "assets/design/icon_dex_v2.png",
    e3 = "assets/design/icon_gear.webp",
    a3 = "assets/design/icon_pet.webp",
    Tg = "assets/design/icon_spot.webp",
    n3 = "assets/design/icon_shop.webp",
    i3 = "assets/design/icon_bag.webp",
    l3 = "assets/design/icon_coin.webp",
    s3 = "assets/design/icon_cog.webp",
    o3 = "assets/design/icon_fish.webp",
    r3 = { jaeyong: V5, hayoung: $5, yeri: J5 },
    c3 = { jaeyong: W5, hayoung: Eg, yeri: F5 },
    Xi = {
      background: "rgba(13,42,80,.78)",
      border: "1px solid rgba(255,255,255,.35)",
      boxShadow: "0 2px 8px rgba(10,30,60,.18)",
    },
    Zi = { background: "#ffffff", boxShadow: "0 2px 8px rgba(10,30,60,.12)" },
    ia = "#2f3a47";
  function rn({ no: t, title: e, children: a }) {
    return x.jsxs("section", {
      className: "px-4 pt-6",
      children: [
        x.jsxs("h3", {
          className:
            "mb-3 inline-flex items-center gap-2 rounded-full bg-white/85 py-1 pr-3.5 pl-1.5 text-[17px] font-bold",
          style: { color: ia },
          children: [
            x.jsx("span", {
              className:
                "flex h-6 w-6 items-center justify-center rounded-full bg-[#0d2a50] font-sans text-[13px] font-bold text-white",
              children: t,
            }),
            e,
          ],
        }),
        a,
      ],
    });
  }
  function Un({ children: t }) {
    return x.jsx("p", {
      className:
        "mt-2 font-sans text-[12px] leading-relaxed font-medium text-slate-500",
      children: x.jsx("span", {
        className: "rounded-lg bg-white/85 px-2 py-0.5",
        children: t,
      }),
    });
  }
  function Ki({ children: t }) {
    return x.jsx("div", {
      className:
        "mt-1.5 text-center font-sans text-[11.5px] font-bold text-slate-500",
      children: x.jsx("span", {
        className: "rounded-full bg-white/85 px-2 py-px",
        children: t,
      }),
    });
  }
  function u3({ state: t, onPress: e }) {
    return x.jsxs("button", {
      "aria-label": `낚시하기 버튼 ${t === "normal" ? "기본" : t === "pressed" ? "눌림" : "비활성"}`,
      disabled: t === "disabled",
      onClick: e,
      className: `relative block w-[264px] max-w-full select-none ${t === "disabled" ? "cursor-not-allowed opacity-50 saturate-[.3]" : "cursor-pointer transition-transform duration-75 active:translate-y-[3px] active:brightness-95"}`,
      style:
        t === "pressed"
          ? { transform: "translateY(3px)", filter: "brightness(.94)" }
          : void 0,
      children: [
        x.jsx("img", {
          src: P5,
          alt: "",
          draggable: !1,
          className: "block w-full",
        }),
        x.jsx("span", {
          className:
            "absolute inset-0 flex items-center justify-center pl-[17%] text-[30px] font-bold text-white",
          style: {
            WebkitTextStroke: "3px #c85a00",
            paintOrder: "stroke fill",
            textShadow: "0 2px 0 rgba(160,70,0,.4)",
          },
          children: "낚시하기",
        }),
      ],
    });
  }
  function Sr({ label: t, state: e = "normal", onPress: a }) {
    let n =
      e === "disabled" ? "#c9d2dc" : e === "pressed" ? "#1f74b8" : "#2f8fd0";
    return x.jsx("button", {
      "aria-label": `${t} 버튼 ${e === "normal" ? "기본" : e === "pressed" ? "눌림" : "비활성"}`,
      disabled: e === "disabled",
      onClick: a,
      className: `rounded-full px-5 py-2 text-[15px] font-bold whitespace-nowrap select-none ${e === "disabled" ? "cursor-not-allowed text-slate-500" : "cursor-pointer text-white transition-transform duration-75 active:translate-y-[2px]"}`,
      style: {
        background: n,
        boxShadow: "0 2px 6px rgba(10,30,60,.18)",
        transform: e === "pressed" ? "translateY(2px)" : void 0,
      },
      children: t,
    });
  }
  var f3 = [
    ["dex", "도감", t3],
    ["gear", "강화", e3],
    ["pet", "펫·홈", a3],
    ["spot", "낚시터", Tg],
    ["shop", "상점", n3],
  ];

  /* ============================================================
   * 디자인 시트 화면 (설정에서 열림)
   * ============================================================ */
  function Cg({ onClose: t }) {
    let [e, a] = hs.useState("white"),
      [n, i] = hs.useState(0),
      [l, s] = hs.useState("spot"),
      [o, c] = hs.useState("hayoung"),
      u = () => i((d) => d + 1);
    return x.jsxs("div", {
      className:
        "fixed inset-0 z-30 mx-auto flex w-full max-w-[430px] flex-col font-display select-none",
      children: [
        x.jsx("div", {
          className: "absolute inset-0 overflow-hidden",
          "aria-hidden": !0,
          children:
            e === "white"
              ? x.jsx("div", { className: "h-full w-full bg-white" })
              : x.jsx("img", {
                  src: K5,
                  alt: "",
                  className: "h-full w-full object-cover",
                }),
        }),
        x.jsx("header", {
          className: "relative z-[2] pt-safe",
          children: x.jsxs("div", {
            className: "flex items-center gap-2 px-3 pt-3 pb-2",
            children: [
              x.jsx("button", {
                "aria-label": "설정으로 돌아가기",
                onClick: t,
                className:
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-sans text-[17px] font-bold",
                style: { ...Zi, color: ia },
                children: "←",
              }),
              x.jsx("h2", {
                className:
                  "flex-1 rounded-full bg-white/85 px-3 py-1 text-[22px] leading-none font-bold",
                style: { color: ia },
                children: "디자인 시트",
              }),
              x.jsx("div", {
                className: "flex shrink-0 overflow-hidden rounded-full",
                style: Zi,
                role: "group",
                "aria-label": "배경 바꾸기",
                children: [
                  ["white", "흰색"],
                  ["jaeyong", "재용이네 배경"],
                ].map(([d, b]) =>
                  x.jsx(
                    "button",
                    {
                      "aria-label": `배경 ${b}`,
                      "aria-pressed": e === d,
                      onClick: () => a(d),
                      className:
                        "px-3 py-2 font-sans text-[12.5px] font-bold whitespace-nowrap",
                      style:
                        e === d
                          ? { background: "#0d2a50", color: "#fff" }
                          : { background: "transparent", color: ia },
                      children: b,
                    },
                    d,
                  ),
                ),
              }),
            ],
          }),
        }),
        x.jsxs("div", {
          className: "relative z-[1] min-h-0 flex-1 overflow-y-auto pb-safe",
          children: [
            x.jsx("section", {
              className: "px-4 pt-2",
              children: x.jsxs("div", {
                className: "flex items-start gap-3",
                children: [
                  x.jsxs("figure", {
                    className: "shrink-0",
                    children: [
                      x.jsx("img", {
                        src: I5,
                        alt: "컨셉 이미지 — 하영 낚시 화면",
                        className: "w-[148px] rounded-2xl",
                        style: { boxShadow: "0 2px 10px rgba(10,30,60,.2)" },
                      }),
                      x.jsx("figcaption", {
                        className:
                          "mt-1.5 text-center font-sans text-[11.5px] font-bold text-slate-500",
                        children: x.jsx("span", {
                          className: "rounded-full bg-white/85 px-2 py-px",
                          children: "컨셉 이미지 (기준)",
                        }),
                      }),
                    ],
                  }),
                  x.jsxs("div", {
                    className:
                      "min-w-0 flex-1 rounded-2xl bg-white/85 px-3.5 py-3",
                    children: [
                      x.jsx("p", {
                        className: "text-[16px] font-bold",
                        style: { color: ia },
                        children: "원칙 — 광택은 1곳만",
                      }),
                      x.jsxs("ul", {
                        className:
                          "mt-1.5 list-disc space-y-1 pl-4 font-sans text-[12.5px] leading-relaxed font-medium text-slate-600",
                        children: [
                          x.jsx("li", {
                            children: "입체 광택 버튼은 ‘낚시하기’ 하나뿐",
                          }),
                          x.jsx("li", {
                            children:
                              "나머지는 배경과 캐릭터를 가리지 않게 단순하게",
                          }),
                          x.jsx("li", {
                            children:
                              "아이콘·메인 버튼·찌는 이미지 에셋, 패널·칩·보조 버튼은 코드로 단순하게",
                          }),
                          x.jsx("li", {
                            children:
                              "승인 후 게임 화면에 적용됐어요 (메인·상점·강화·펫·홈·도감·낚시터)",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
            x.jsx(rn, {
              no: 1,
              title: "글자 — 외곽선·그림자·광택 없음",
              children: x.jsxs("div", {
                className: "flex flex-col gap-2.5",
                children: [
                  x.jsxs("div", {
                    className: "rounded-2xl px-4 py-3",
                    style: Xi,
                    children: [
                      x.jsx("span", {
                        className: "text-[18px] font-bold text-white",
                        children: "진한 배경 위에는 흰 글씨",
                      }),
                      x.jsx("span", {
                        className:
                          "ml-2 font-sans text-[13px] font-medium text-white/80",
                        children: "굵기만으로 강조",
                      }),
                    ],
                  }),
                  x.jsxs("div", {
                    className: "rounded-2xl px-4 py-3",
                    style: Zi,
                    children: [
                      x.jsx("span", {
                        className: "text-[18px] font-bold",
                        style: { color: ia },
                        children: "흰 배경 위에는 진회색 글씨",
                      }),
                      x.jsx("span", {
                        className:
                          "ml-2 font-sans text-[13px] font-medium text-slate-500",
                        children: "굵기만으로 강조",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            x.jsxs(rn, {
              no: 2,
              title: "패널 — 반투명 네이비 단색",
              children: [
                x.jsxs("div", {
                  className: "rounded-3xl p-3",
                  style: { background: "#bfe3f5" },
                  children: [
                    x.jsxs("div", {
                      className: "flex items-stretch gap-2",
                      children: [
                        x.jsxs("div", {
                          className:
                            "flex min-w-0 flex-1 items-center gap-1.5 rounded-2xl py-2 pr-2.5 pl-1.5",
                          style: Xi,
                          children: [
                            x.jsx("img", {
                              src: Eg,
                              alt: "하영 프로필",
                              className:
                                "h-[38px] w-[38px] shrink-0 rounded-xl border-2 border-white object-cover object-top",
                            }),
                            x.jsxs("div", {
                              className: "min-w-0 flex-1",
                              children: [
                                x.jsxs("div", {
                                  className:
                                    "flex items-baseline gap-1 whitespace-nowrap",
                                  children: [
                                    x.jsx("span", {
                                      className:
                                        "text-[14px] font-bold text-amber-300",
                                      children: "Lv.1",
                                    }),
                                    x.jsx("span", {
                                      className:
                                        "text-[15px] font-bold text-white",
                                      children: "하영",
                                    }),
                                  ],
                                }),
                                x.jsx("div", {
                                  className:
                                    "mt-1 h-[7px] overflow-hidden rounded-full bg-white/25",
                                  children: x.jsx("div", {
                                    className:
                                      "h-full w-[65%] rounded-full bg-[#8ee63a]",
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        x.jsxs("div", {
                          className: "flex shrink-0 items-center gap-1.5",
                          children: [
                            x.jsxs("div", {
                              className:
                                "flex items-center gap-1 rounded-full py-1.5 pr-1 pl-1.5",
                              style: Xi,
                              children: [
                                x.jsx("img", {
                                  src: l3,
                                  alt: "",
                                  className: "h-[18px] w-[18px]",
                                }),
                                x.jsx("span", {
                                  className:
                                    "font-sans text-[13px] font-bold text-white",
                                  children: "300",
                                }),
                                x.jsx("span", {
                                  className:
                                    "flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#f7c948] font-sans text-[13px] font-bold",
                                  style: { color: "#7a4a08" },
                                  children: "+",
                                }),
                              ],
                            }),
                            x.jsxs("div", {
                              className:
                                "flex items-center gap-1 rounded-full py-1.5 pr-1 pl-1.5",
                              style: Xi,
                              children: [
                                x.jsx("img", {
                                  src: _r,
                                  alt: "",
                                  className: "h-[18px] w-[18px] object-contain",
                                }),
                                x.jsx("span", {
                                  className:
                                    "font-sans text-[13px] font-bold text-white",
                                  children: "20",
                                }),
                                x.jsx("span", {
                                  className:
                                    "flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#f7c948] font-sans text-[13px] font-bold",
                                  style: { color: "#7a4a08" },
                                  children: "+",
                                }),
                              ],
                            }),
                            x.jsx("img", {
                              src: s3,
                              alt: "설정",
                              className: "h-6 w-6",
                            }),
                          ],
                        }),
                      ],
                    }),
                    x.jsxs("div", {
                      className: "mt-2.5 flex items-start gap-2.5",
                      children: [
                        x.jsxs("div", {
                          className:
                            "flex items-center gap-2 rounded-2xl px-3 py-2.5",
                          style: Xi,
                          children: [
                            x.jsx("img", {
                              src: Tg,
                              alt: "",
                              className: "h-8 w-8 object-contain",
                            }),
                            x.jsxs("div", {
                              children: [
                                x.jsx("div", {
                                  className:
                                    "text-[16px] leading-tight font-bold text-white",
                                  children: "초보마을",
                                }),
                                x.jsx("div", {
                                  className:
                                    "font-sans text-[11.5px] font-medium text-white/80",
                                  children: "바다 낚시터",
                                }),
                              ],
                            }),
                          ],
                        }),
                        x.jsxs("div", {
                          className: "min-w-0 flex-1 rounded-2xl px-3.5 py-3",
                          style: Xi,
                          children: [
                            x.jsxs("div", {
                              className:
                                "flex items-center justify-center gap-1.5",
                              children: [
                                x.jsx("img", {
                                  src: o3,
                                  alt: "",
                                  className:
                                    "h-5 w-8 object-contain opacity-80",
                                }),
                                x.jsx("span", {
                                  className: "text-[16px] font-bold text-white",
                                  children: "보스 출현",
                                }),
                              ],
                            }),
                            x.jsxs("div", {
                              className:
                                "relative mt-2.5 h-[12px] rounded-full bg-white/20",
                              children: [
                                x.jsx("div", {
                                  className: "h-full w-[65%] rounded-full",
                                  style: {
                                    background:
                                      "linear-gradient(90deg,#38a8e8,#c084fc,#ffb52e)",
                                  },
                                }),
                                x.jsx("img", {
                                  src: _r,
                                  alt: "",
                                  className:
                                    "absolute -top-[7px] h-[26px] w-[26px] object-contain",
                                  style: { left: "calc(65% - 13px)" },
                                }),
                              ],
                            }),
                            x.jsx("div", {
                              className:
                                "mt-1.5 text-center font-sans text-[12px] font-medium text-white/85",
                              children: "게이지 65%",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                x.jsx(Un, {
                  children:
                    "레벨 카드·낚시터 이름·보스 게이지 — 반투명 네이비 단색, 얇은 밝은 테두리 1px, 약한 그림자, 광택 없음",
                }),
              ],
            }),
            x.jsxs(rn, {
              no: 3,
              title: "흰 칩 — 가방 · 말풍선 · 캐릭터 선택 카드",
              children: [
                x.jsxs("div", {
                  className: "rounded-3xl p-3",
                  style: { background: "#bfe3f5" },
                  children: [
                    x.jsxs("div", {
                      className: "flex items-start justify-between gap-2.5",
                      children: [
                        x.jsxs("div", {
                          className: "relative rounded-2xl px-3.5 py-2.5",
                          style: Zi,
                          children: [
                            x.jsx("span", {
                              className: "text-[15px] font-bold",
                              style: { color: ia },
                              children: "오늘도 낚시 성공하자!",
                            }),
                            x.jsx("span", {
                              className: "ml-1 text-[14px] text-pink-400",
                              children: "♥",
                            }),
                            x.jsx("span", {
                              "aria-hidden": !0,
                              className:
                                "absolute -bottom-[6px] left-8 h-3 w-3 rotate-45 bg-white",
                            }),
                          ],
                        }),
                        x.jsxs("div", {
                          className:
                            "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2",
                          style: Zi,
                          children: [
                            x.jsx("img", {
                              src: i3,
                              alt: "",
                              className: "h-6 w-6 object-contain",
                            }),
                            x.jsx("span", {
                              className: "font-sans text-[14px] font-bold",
                              style: { color: ia },
                              children: "가방 0/14",
                            }),
                          ],
                        }),
                      ],
                    }),
                    x.jsx("div", {
                      className: "mt-3.5 grid grid-cols-3 gap-2.5",
                      children: zt.map((d) => {
                        let b = o === d.key;
                        return x.jsxs(
                          "button",
                          {
                            "aria-label": `캐릭터 선택 카드 ${d.name} ${b ? "선택" : "비선택"}`,
                            "aria-pressed": b,
                            onClick: () => c(d.key),
                            className:
                              "flex flex-col items-center rounded-2xl px-2 pt-3 pb-2.5",
                            style: {
                              ...Zi,
                              border: b
                                ? "2.5px solid #f7c948"
                                : "2.5px solid transparent",
                            },
                            children: [
                              x.jsx("span", {
                                className:
                                  "flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-full bg-sky-100",
                                children: x.jsx("img", {
                                  src: c3[d.key],
                                  alt: `${d.name} 얼굴`,
                                  className: "h-full w-full object-cover",
                                  style: { objectPosition: "50% 12%" },
                                }),
                              }),
                              x.jsx("span", {
                                className: "mt-1.5 text-[16px] font-bold",
                                style: { color: ia },
                                children: d.name,
                              }),
                            ],
                          },
                          d.key,
                        );
                      }),
                    }),
                  ],
                }),
                x.jsx(Un, {
                  children:
                    "흰 카드 안에 원형 얼굴 아바타 + 이름, 선택된 카드만 노란 테두리 — 카드를 눌러 선택을 바꿔보세요",
                }),
              ],
            }),
            x.jsxs(rn, {
              no: 4,
              title: "메인 버튼 — 낚시하기 (광택은 여기만)",
              children: [
                x.jsx("div", {
                  className: "flex flex-col gap-3",
                  children: [
                    ["normal", "기본 (눌러보세요)"],
                    ["pressed", "눌림"],
                    ["disabled", "비활성"],
                  ].map(([d, b]) =>
                    x.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-3",
                        children: [
                          x.jsx(u3, { state: d, onPress: u }),
                          x.jsx("span", {
                            className:
                              "rounded-full bg-white/85 px-2.5 py-1 font-sans text-[12px] font-bold whitespace-nowrap text-slate-500",
                            children: b,
                          }),
                        ],
                      },
                      d,
                    ),
                  ),
                }),
                x.jsx(Un, {
                  children:
                    "컨셉 이미지의 주황 버튼과 같은 입체감·광택, 왼쪽 낚싯바늘 아이콘, 진한 주황 테두리를 두른 흰 글씨, 양쪽 끝 모두 둥근 모서리 — 버튼 이미지 에셋 사용",
                }),
              ],
            }),
            x.jsxs(rn, {
              no: 5,
              title: "보조 버튼 — 단색, 광택 없음",
              children: [
                x.jsxs("div", {
                  className: "flex flex-wrap items-start gap-x-4 gap-y-3",
                  children: [
                    x.jsxs("div", {
                      children: [
                        x.jsx(Sr, { label: "세트 착용", onPress: u }),
                        x.jsx(Ki, { children: "기본" }),
                      ],
                    }),
                    x.jsxs("div", {
                      children: [
                        x.jsx(Sr, {
                          label: "강화하기",
                          state: "pressed",
                          onPress: u,
                        }),
                        x.jsx(Ki, { children: "눌림" }),
                      ],
                    }),
                    x.jsxs("div", {
                      children: [
                        x.jsx(Sr, { label: "착용하기", onPress: u }),
                        x.jsx(Ki, { children: "기본" }),
                      ],
                    }),
                    x.jsxs("div", {
                      children: [
                        x.jsx(Sr, { label: "강화하기", state: "disabled" }),
                        x.jsx(Ki, { children: "비활성" }),
                      ],
                    }),
                  ],
                }),
                x.jsxs(Un, {
                  children: [
                    "단색 + 약한 그림자, 메인 버튼보다 확실히 작게 — 버튼 눌린 횟수 ",
                    n,
                    "회",
                  ],
                }),
              ],
            }),
            x.jsxs(rn, {
              no: 6,
              title: "하단 메뉴 — 선택 탭만 밝은 파랑",
              children: [
                x.jsx("div", {
                  className: "overflow-hidden rounded-2xl bg-[#0d2a50]",
                  style: { boxShadow: "0 2px 8px rgba(10,30,60,.18)" },
                  children: x.jsx("div", {
                    className: "grid grid-cols-5",
                    children: f3.map(([d, b, p]) => {
                      let g = l === d;
                      return x.jsxs(
                        "button",
                        {
                          "aria-label": `하단 메뉴 ${b} ${g ? "선택" : "비선택"}`,
                          "aria-pressed": g,
                          onClick: () => s(d),
                          className: "flex flex-col items-center gap-1 py-2.5",
                          style: g ? { background: "#1f7fc4" } : void 0,
                          children: [
                            x.jsx("img", {
                              src: p,
                              alt: "",
                              className: "h-9 w-9 object-contain",
                            }),
                            x.jsx("span", {
                              className:
                                "text-[14px] leading-none font-bold text-white",
                              children: b,
                            }),
                          ],
                        },
                        d,
                      );
                    }),
                  }),
                }),
                x.jsx(Un, {
                  children:
                    "아이콘은 컨셉 이미지와 같은 일러스트 아이콘 (이미지 에셋) — 눌러서 선택 탭을 바꿔보세요",
                }),
              ],
            }),
            x.jsxs(rn, {
              no: 7,
              title: "찌 — 작고 단순한 빨강·흰색",
              children: [
                x.jsxs("div", {
                  className: "grid grid-cols-2 gap-3",
                  children: [
                    x.jsxs("div", {
                      className:
                        "flex flex-col items-center rounded-3xl px-2 pt-0 pb-3",
                      style: { background: "#dff2fb" },
                      children: [
                        x.jsx("span", {
                          "aria-hidden": !0,
                          className: "h-9 w-px bg-slate-400",
                        }),
                        x.jsx("span", {
                          className:
                            "animate-[dsSway_2.6s_ease-in-out_infinite]",
                          children: x.jsx("img", {
                            src: _r,
                            alt: "대기 중인 찌",
                            className: "h-[46px] w-[46px] object-contain",
                          }),
                        }),
                        x.jsx(Ki, { children: "대기 — 낚싯대 끝에 매달림" }),
                      ],
                    }),
                    x.jsxs("div", {
                      className:
                        "relative flex flex-col items-center overflow-hidden rounded-3xl px-2 pt-9 pb-3",
                      style: { background: "#7fd0ec" },
                      children: [
                        x.jsxs("span", {
                          className:
                            "relative animate-[dsFloat_2.8s_ease-in-out_infinite]",
                          children: [
                            x.jsx("span", {
                              className:
                                "block h-[30px] w-[46px] overflow-hidden",
                              children: x.jsx("img", {
                                src: _r,
                                alt: "물에 뜬 찌",
                                className: "h-[46px] w-[46px] object-contain",
                              }),
                            }),
                            x.jsxs("svg", {
                              "aria-hidden": !0,
                              className:
                                "absolute top-[24px] left-1/2 -translate-x-1/2",
                              width: "110",
                              height: "26",
                              viewBox: "0 0 110 26",
                              children: [
                                x.jsx("ellipse", {
                                  cx: "55",
                                  cy: "13",
                                  rx: "24",
                                  ry: "6",
                                  fill: "none",
                                  stroke: "#ffffff",
                                  strokeWidth: "1.8",
                                  opacity: ".95",
                                }),
                                x.jsx("ellipse", {
                                  cx: "55",
                                  cy: "13",
                                  rx: "38",
                                  ry: "9.5",
                                  fill: "none",
                                  stroke: "#ffffff",
                                  strokeWidth: "1.6",
                                  opacity: ".65",
                                }),
                                x.jsx("ellipse", {
                                  cx: "55",
                                  cy: "13",
                                  rx: "52",
                                  ry: "12.5",
                                  fill: "none",
                                  stroke: "#ffffff",
                                  strokeWidth: "1.4",
                                  opacity: ".4",
                                }),
                              ],
                            }),
                          ],
                        }),
                        x.jsx("span", {
                          className: "mt-7 whitespace-nowrap",
                          children: x.jsx(Ki, {
                            children: "물에 뜬 상태 — 동심원 물결만",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                x.jsx(Un, {
                  children:
                    "별·반짝이 장식 없음, 은은한 음영만 — 찌 이미지 에셋 사용",
                }),
              ],
            }),
            x.jsxs(rn, {
              no: 8,
              title: "캐릭터 — 컨셉 이미지 하영 그림체 기준",
              children: [
                x.jsx("div", {
                  className: "rounded-3xl px-3 pt-4 pb-3",
                  style: { background: "#dff2fb" },
                  children: x.jsx("div", {
                    className: "flex items-end justify-center gap-5",
                    children: [
                      ["jaeyong", 168],
                      ["hayoung", 158],
                      ["yeri", 122],
                    ].map(([d, b]) =>
                      x.jsxs(
                        "figure",
                        {
                          className: "flex flex-col items-center",
                          children: [
                            x.jsx("img", {
                              src: r3[d],
                              alt: `${zt.find((p) => p.key === d)?.name} 캐릭터`,
                              style: { height: b },
                              className: "object-contain",
                            }),
                            x.jsx("figcaption", {
                              className: "mt-1.5 text-[15px] font-bold",
                              style: { color: ia },
                              children: zt.find((p) => p.key === d)?.name,
                            }),
                          ],
                        },
                        d,
                      ),
                    ),
                  }),
                }),
                x.jsx(Un, {
                  children:
                    "재용·예리도 하영과 같은 그림체, 키 순서 재용 > 하영 > 예리",
                }),
              ],
            }),
            x.jsx("div", { className: "h-8" }),
          ],
        }),
        x.jsx("style", {
          children: `
        @keyframes dsSway { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }
        @keyframes dsFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
        @media (prefers-reduced-motion: reduce) {
          [class*="animate-[ds"] { animation: none !important; }
        }
      `,
        }),
      ],
    });
  }
  var qg = P(ee());
  var F = P(_t()),
    d3 = "assets/bg-jaeyong.webp",
    h3 = 18,
    Ag = { jaeyong: 1, hayoung: 0.96, yeri: 0.86 },
    zg = { background: "#ffffff", boxShadow: "0 2px 8px rgba(10,30,60,.12)" },
    Bn = "#2f3a47";

  /* ============================================================
   * 착용 테스트 화면 (설정에서 열림)
   * ============================================================ */
  function Og({ char: t, img: e, hat: a, pad: n }) {
    let i = we[t],
      l = Ag[t];
    return F.jsx("div", {
      className: "flex h-[188px] flex-col items-center justify-end",
      children: F.jsx("div", {
        className: "relative",
        style: {
          width: `min(${96 * l}%, ${150 * i.aspect * l}px)`,
          aspectRatio: `${i.aspect}`,
        },
        children: F.jsx("img", {
          src: e,
          alt: "",
          draggable: !1,
          className: "absolute max-w-none select-none",
          style: {
            left: n ? `${-n.left * 100}%` : 0,
            bottom: 0,
            width: n ? `${(1 + n.left + n.right) * 100}%` : "100%",
            maxWidth: "none",
            maxHeight: "none",
            height: a ? `${100 + h3}%` : "100%",
            filter: "drop-shadow(0 4px 4px rgba(0,40,80,0.25))",
          },
        }),
      }),
    });
  }
  var p3 = ds.filter((t) => t.ready),
    m3 = p3.map((t) =>
      t.hatName
        ? {
            label: `${t.name} 코디`,
            img: (e) => Ta(t.id, e, !0) ?? "",
            hat: !0,
            pad: (e) => Yn(t.id, e, !0),
          }
        : { label: `${t.name} 코디`, img: (e) => Ta(t.id, e, !1) ?? "" },
    ),
    jg = [
      {
        label: "기본 옷",
        coordi: () => {
          return;
        },
      },
      {
        label: "천사 코디",
        coordi: (t) => ({ img: Ta("angel", t, !0) ?? "", hat: !0 }),
      },
      {
        label: "악마 코디",
        coordi: (t) => ({ img: Ta("devil", t, !0) ?? "", hat: !0 }),
      },
      {
        label: "상어 슈트",
        coordi: (t) => ({ img: Hn.suit_shark?.[t] ?? "", hat: !0 }),
      },
    ];
  function g3({ char: t, wing: e, coordi: a }) {
    let n = we[t],
      i = Ag[t];
    return F.jsx("div", {
      className: "flex h-[188px] flex-col items-center justify-end",
      children: F.jsx("div", {
        className: "relative",
        style: {
          width: `min(${96 * i}%, ${122 * n.aspect * i}px)`,
          aspectRatio: `${n.aspect}`,
        },
        children: F.jsx(sn, {
          char: t,
          equip: { wing: e.id },
          alt: "",
          coordi: a,
        }),
      }),
    });
  }
  function Rg({ onClose: t }) {
    let [e, a] = qg.useState("white");
    return F.jsxs("div", {
      className:
        "fixed inset-0 z-30 mx-auto flex w-full max-w-[430px] flex-col font-display select-none",
      children: [
        F.jsx("div", {
          className: "absolute inset-0 overflow-hidden",
          "aria-hidden": !0,
          children:
            e === "white"
              ? F.jsx("div", { className: "h-full w-full bg-white" })
              : F.jsx("img", {
                  src: d3,
                  alt: "",
                  className: "h-full w-full object-cover",
                }),
        }),
        F.jsx("header", {
          className: "relative z-[2] pt-safe",
          children: F.jsxs("div", {
            className: "flex items-center gap-2 px-3 pt-3 pb-2",
            children: [
              F.jsx("button", {
                "aria-label": "설정으로 돌아가기",
                onClick: t,
                className:
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-sans text-[17px] font-bold",
                style: { ...zg, color: Bn },
                children: "←",
              }),
              F.jsx("h2", {
                className:
                  "flex-1 rounded-full bg-white/85 px-3 py-1 text-[22px] leading-none font-bold",
                style: { color: Bn },
                children: "착용 테스트",
              }),
              F.jsx("div", {
                className: "flex shrink-0 overflow-hidden rounded-full",
                style: zg,
                role: "group",
                "aria-label": "배경 바꾸기",
                children: [
                  ["white", "흰색"],
                  ["jaeyong", "재용이네 배경"],
                ].map(([n, i]) =>
                  F.jsx(
                    "button",
                    {
                      "aria-label": `배경 ${i}`,
                      "aria-pressed": e === n,
                      onClick: () => a(n),
                      className:
                        "px-3 py-2 font-sans text-[12.5px] font-bold whitespace-nowrap",
                      style:
                        e === n
                          ? { background: "#0d2a50", color: "#fff" }
                          : { background: "transparent", color: Bn },
                      children: i,
                    },
                    n,
                  ),
                ),
              }),
            ],
          }),
        }),
        F.jsxs("main", {
          className: "relative z-[2] flex-1 overflow-y-auto pb-8",
          children: [
            F.jsx("div", {
              className: "grid grid-cols-3 px-4",
              children: zt.map((n) =>
                F.jsx(
                  "div",
                  {
                    className: "text-center",
                    children: F.jsx("span", {
                      className:
                        "rounded-full bg-white/85 px-3 py-0.5 text-[16px] font-bold",
                      style: { color: Bn },
                      children: n.name,
                    }),
                  },
                  n.key,
                ),
              ),
            }),
            m3.map((n) =>
              F.jsxs(
                "section",
                {
                  className: "px-4 pt-5",
                  children: [
                    F.jsx("h3", {
                      className:
                        "mb-1 inline-flex rounded-full bg-white/85 px-3 py-1 text-[15px] font-bold",
                      style: { color: Bn },
                      children: n.label,
                    }),
                    F.jsx("div", {
                      className: "grid grid-cols-3",
                      children: zt.map((i) =>
                        F.jsx(
                          Og,
                          {
                            char: i.key,
                            img: n.img(i.key),
                            hat: n.hat,
                            pad: n.pad?.(i.key),
                          },
                          i.key,
                        ),
                      ),
                    }),
                  ],
                },
                n.label,
              ),
            ),
            us.map((n) =>
              F.jsxs(
                "section",
                {
                  className: "px-4 pt-5",
                  children: [
                    F.jsx("h3", {
                      className:
                        "mb-1 inline-flex rounded-full bg-white/85 px-3 py-1 text-[15px] font-bold",
                      style: { color: Bn },
                      children: n.name,
                    }),
                    F.jsx("div", {
                      className: "grid grid-cols-3",
                      children: zt.map((i) =>
                        F.jsx(
                          Og,
                          {
                            char: i.key,
                            img: Hn[n.id]?.[i.key] ?? "",
                            hat: !0,
                          },
                          i.key,
                        ),
                      ),
                    }),
                  ],
                },
                n.id,
              ),
            ),
            fs.flatMap((n, i) =>
              (i < 2 ? jg : jg.slice(0, 1)).map((l) =>
                F.jsxs(
                  "section",
                  {
                    className: "px-4 pt-5",
                    children: [
                      F.jsxs("h3", {
                        className:
                          "mb-1 inline-flex rounded-full bg-white/85 px-3 py-1 text-[15px] font-bold",
                        style: { color: Bn },
                        children: [l.label, " + ", n.name],
                      }),
                      F.jsx("div", {
                        className: "grid grid-cols-3",
                        children: zt.map((s) =>
                          F.jsx(
                            g3,
                            { char: s.key, wing: n, coordi: l.coordi(s.key) },
                            s.key,
                          ),
                        ),
                      }),
                    ],
                  },
                  `${n.id}-${l.label}`,
                ),
              ),
            ),
            F.jsx("p", {
              className:
                "px-4 pt-5 font-sans text-[12px] leading-relaxed font-medium text-slate-500",
              children: F.jsx("span", {
                className: "rounded-lg bg-white/85 px-2 py-0.5",
                children:
                  "코디와 모자는 이미지를 합치거나 잘라 붙이지 않고 캐릭터별로 한 장으로 통째로 그렸습니다. 기본 캐릭터와 같은 크기·발 위치로 맞춰져 있어 교체해도 위치가 튀지 않습니다.",
              }),
            }),
          ],
        }),
      ],
    });
  }

  /* ============================================================
   * 초기 상태·배경·캐스트 좌표 — 시작 코인/미끼, 낚시터별 서는 위치와 찌 착수 지점
   * ============================================================ */
  var r = P(_t()),
    b3 = "assets/boss_angry.webp",
    y3 = "assets/boss_hit.webp",
    v3 = "assets/boss_dizzy.webp",
    x3 = "assets/junk_boot.webp",
    w3 = "assets/junk_can.webp",
    _3 = "assets/junk_seaweed.webp",
    S3 = "assets/junk_bottle.webp",
    N3 = "assets/junk_chest.webp?v=3",
    k3 = "assets/junk_gold.webp",
    Yg = {
      junk_boot: x3,
      junk_can: w3,
      junk_seaweed: _3,
      junk_bottle: S3,
      junk_chest: N3,
      junk_gold: k3,
    },
    M3 = "assets/bg-chobo.webp",
    E3 = "assets/design/bobber_outline.webp",
    T3 = "assets/bg-jaeyong.webp",
    C3 = "assets/bg-hayoung.webp",
    z3 = "assets/bg-yeri.webp",
    bgSpace = "assets/bg-space.webp",
    bgGhost = "assets/bg-ghost.jpg",
    bgToy = "assets/bg-toy.jpg",
    bgSanta = "assets/bg-santa.webp",
    O3 = "assets/jaeyong-face.webp",
    j3 = "assets/hayoung-face.webp",
    q3 = "assets/yeri-face.webp",
    od = { 1: M3, 2: T3, 3: C3, 4: z3, 5: bgSpace, 6: bgGhost, 7: bgToy, 9: bgSanta },
    /* 캐릭터 발 위치 — 4개 배경 모두 선착장 위치가 같아서 하나로 통일. x: 화면 가로 %, bottomPct: 화면 아래에서 % */
    Dg = {
      1: { x: 28, bottomPct: 21 },
      2: { x: 28, bottomPct: 21 },
      3: { x: 28, bottomPct: 21 },
      4: { x: 28, bottomPct: 21 },
      5: { x: 28, bottomPct: 21 },
      6: { x: 28, bottomPct: 21 },
      7: { x: 28, bottomPct: 21 },
      9: { x: 28, bottomPct: 21 },
    };
  /* 상점 썸네일용 측정값 — [얼굴 가운데 x, 발끝 y, 그림 너비, 그림 높이], 모두 "눈~발끝 거리"를 1로 잡은 값.
   * 그림이 바뀌면 다시 재서 넣어야 함 (눈 두 개 가운데·발끝을 기준으로 맞춤) */
  var SHOP_THUMB = {
    "assets/coordi/angelhat_hayoung.webp": [0.444, 1.949, 1.167, 1.987],
    "assets/coordi/angelhat_jaeyong.webp": [0.373, 1.784, 1.275, 1.818],
    "assets/coordi/angelhat_yeri.webp": [0.527, 1.914, 1.347, 1.949],
    "assets/coordi/camping_hayoung.webp": [0.448, 1.658, 1.174, 1.693],
    "assets/coordi/camping_jaeyong.webp": [0.368, 1.501, 1.274, 1.539],
    "assets/coordi/camping_yeri.webp": [0.531, 1.617, 1.347, 1.652],
    "assets/coordi/campushat_hayoung.webp": [0.446, 1.954, 1.164, 1.980],
    "assets/coordi/campushat_jaeyong.webp": [0.369, 1.780, 1.271, 1.812],
    "assets/coordi/campushat_yeri.webp": [0.529, 1.912, 1.342, 1.941],
    "assets/coordi/captainhat_hayoung.webp": [0.448, 1.963, 1.175, 1.999],
    "assets/coordi/captainhat_jaeyong.webp": [0.372, 1.782, 1.274, 1.816],
    "assets/coordi/captainhat_yeri.webp": [0.533, 1.917, 1.348, 1.951],
    "assets/coordi/devilhat_hayoung.webp": [0.448, 1.956, 1.171, 1.993],
    "assets/coordi/devilhat_jaeyong.webp": [0.373, 1.785, 1.276, 1.820],
    "assets/coordi/devilhat_yeri.webp": [0.536, 1.916, 1.348, 1.951],
    "assets/coordi/kinghat_hayoung.webp": [0.448, 1.964, 1.175, 2.000],
    "assets/coordi/kinghat_jaeyong.webp": [0.372, 1.783, 1.275, 1.818],
    "assets/coordi/kinghat_yeri.webp": [0.534, 1.918, 1.349, 1.951],
    "assets/coordi/marinehat_hayoung.webp": [0.447, 1.956, 1.167, 1.986],
    "assets/coordi/marinehat_jaeyong.webp": [0.368, 1.779, 1.269, 1.809],
    "assets/coordi/marinehat_yeri.webp": [0.530, 1.913, 1.344, 1.944],
    "assets/coordi/pro_hayoung.webp": [0.446, 1.652, 1.164, 1.680],
    "assets/coordi/pro_jaeyong.webp": [0.368, 1.503, 1.271, 1.536],
    "assets/coordi/pro_yeri.webp": [0.530, 1.617, 1.345, 1.650],
    "assets/coordi/rainhat_hayoung.webp": [0.438, 1.950, 1.159, 1.972],
    "assets/coordi/rainhat_jaeyong.webp": [0.363, 1.778, 1.267, 1.806],
    "assets/coordi/rainhat_yeri.webp": [0.529, 1.921, 1.348, 1.951],
    "assets/coordi/resorthat_hayoung.webp": [0.666, 1.949, 1.604, 1.971],
    "assets/coordi/resorthat_jaeyong.webp": [0.572, 1.784, 1.678, 1.810],
    "assets/coordi/resorthat_yeri.webp": [0.746, 1.916, 1.784, 1.945],
    "assets/coordi/santahat_hayoung.webp": [0.449, 1.964, 1.176, 2.001],
    "assets/coordi/santahat_jaeyong.webp": [0.371, 1.781, 1.274, 1.816],
    "assets/coordi/santahat_yeri.webp": [0.529, 1.917, 1.348, 1.950],
    "assets/coordi/sportshat_hayoung.webp": [0.441, 1.961, 1.174, 1.999],
    "assets/coordi/sportshat_jaeyong.webp": [0.367, 1.777, 1.272, 1.813],
    "assets/coordi/sportshat_yeri.webp": [0.532, 1.914, 1.346, 1.947],
    "assets/coordi/springhat_hayoung.webp": [0.448, 1.952, 1.168, 1.988],
    "assets/coordi/springhat_jaeyong.webp": [0.371, 1.781, 1.273, 1.815],
    "assets/coordi/springhat_yeri.webp": [0.532, 1.914, 1.346, 1.947],
    "assets/coordi/street_hayoung.webp": [0.446, 1.652, 1.165, 1.680],
    "assets/coordi/street_jaeyong.webp": [0.367, 1.503, 1.270, 1.534],
    "assets/coordi/street_yeri.webp": [0.529, 1.615, 1.343, 1.647],
    "assets/coordi/vacation_hayoung.webp": [0.447, 1.654, 1.171, 1.690],
    "assets/coordi/vacation_jaeyong.webp": [0.369, 1.506, 1.277, 1.542],
    "assets/coordi/vacation_yeri.webp": [0.531, 1.618, 1.346, 1.651],
    "assets/coordi/wizardhat_hayoung.webp": [0.449, 1.963, 1.176, 2.001],
    "assets/coordi/wizardhat_jaeyong.webp": [0.372, 1.781, 1.272, 1.813],
    "assets/coordi/wizardhat_yeri.webp": [0.532, 1.917, 1.348, 1.950],
    "assets/suit/bear_hayoung.webp": [0.448, 1.962, 1.175, 2.000],
    "assets/suit/bear_jaeyong.webp": [0.376, 1.781, 1.275, 1.817],
    "assets/suit/bear_yeri.webp": [0.543, 1.916, 1.347, 1.949],
    "assets/suit/cat_hayoung.webp": [0.449, 1.964, 1.175, 2.000],
    "assets/suit/cat_jaeyong.webp": [0.380, 1.784, 1.275, 1.818],
    "assets/suit/cat_yeri.webp": [0.492, 1.914, 1.347, 1.949],
    "assets/suit/dino_hayoung.webp": [0.449, 1.956, 1.170, 1.992],
    "assets/suit/dino_jaeyong.webp": [0.378, 1.782, 1.275, 1.818],
    "assets/suit/dino_yeri.webp": [0.538, 1.912, 1.343, 1.943],
    "assets/suit/frog_hayoung.webp": [0.449, 1.957, 1.171, 1.993],
    "assets/suit/frog_jaeyong.webp": [0.380, 1.782, 1.275, 1.818],
    "assets/suit/frog_yeri.webp": [0.538, 1.912, 1.343, 1.943],
    "assets/suit/penguin_hayoung.webp": [0.450, 1.961, 1.173, 1.997],
    "assets/suit/penguin_jaeyong.webp": [0.382, 1.782, 1.274, 1.816],
    "assets/suit/penguin_yeri.webp": [0.547, 1.911, 1.345, 1.946],
    "assets/suit/pig_hayoung.webp": [0.449, 1.964, 1.175, 2.000],
    "assets/suit/pig_jaeyong.webp": [0.377, 1.783, 1.275, 1.817],
    "assets/suit/pig_yeri.webp": [0.535, 1.913, 1.346, 1.948],
    "assets/suit/shark_hayoung.webp": [0.451, 1.962, 1.175, 1.999],
    "assets/suit/shark_jaeyong.webp": [0.373, 1.781, 1.272, 1.814],
    "assets/suit/shark_yeri.webp": [0.537, 1.916, 1.347, 1.949]
  };
  /* 상점 썸네일 — 캐릭터 얼굴을 가운데에 두고, 모든 코디·슈트를 같은 크기로 꽉 차게 보여 줌 (낚싯대 끝은 잘림) */
  function ShopThumb({ src: t, w: e, h: a, label: l }) {
    let n = SHOP_THUMB[(t ?? "").split("?")[0]],
      k = (a * 0.965) / 1.64;
    return r.jsx("div", {
      className: "relative shrink-0 overflow-hidden rounded-xl bg-[#bfe3f5]",
      style: { width: e, height: a },
      "aria-label": l,
      children: r.jsx("img", {
        src: t,
        alt: "",
        draggable: !1,
        className: "pointer-events-none absolute max-w-none select-none",
        style: n
          ? {
              left: e / 2 - n[0] * k,
              top: a * 0.975 - n[1] * k,
              width: n[2] * k,
              height: n[3] * k,
              maxWidth: "none",
              maxHeight: "none",
              filter: "drop-shadow(0 4px 4px rgba(0,40,80,0.3))",
            }
          : { inset: 0, width: "100%", height: "100%", objectFit: "contain" },
      }),
    });
  }
  function id({
    char: t,
    w: e,
    h: a,
    clip: n,
    tall: i,
    label: l,
    children: s,
  }) {
    let o = we[t],
      c = n ? (i ? a / 1.18 : a * 0.98) : a * 1.08;
    return r.jsx("div", {
      className: `relative shrink-0 rounded-xl bg-[#bfe3f5] ${n ? "overflow-hidden" : "overflow-visible"}`,
      style: { width: e, height: a },
      "aria-label": l,
      children: r.jsx("div", {
        className: "absolute",
        style: {
          height: c,
          aspectRatio: `${o.aspect}`,
          left: "50%",
          bottom: n ? 0 : -2,
          transform: `translateX(-${o.bodyCx}%)`,
        },
        children: s,
      }),
    });
  }
  var Nr = { jaeyong: O3, hayoung: j3, yeri: q3 },
    ms = () => new Date(Date.now() + 32400000).toISOString().slice(0, 10),
    Ug = () => ({
      date: ms(),
      catches: 0,
      rare: 0,
      perfect: 0,
      upgrade: 0,
      sold: 0,
      claimed: [],
      allClaimed: !1,
    }),
    sd = () => ({
      char: "hayoung",
      lv: 1,
      exp: 0,
      coins: 300,
      /* bait = 예전 공용 미끼(안 씀, 불러올 때 baits로 옮김). baits = 마을별 미끼 */
      bait: 0,
      baits: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      /* 새싹 미끼(스타터): Lv.4 이하 초보마을에서만. 처음 시작할 때 20개 */
      starterBait: 20,
      starterGift: 1,
      specialBait: 0,
      pieces: 0,
      zone: 1,
      rod: 1,
      bobberLv: 1,
      bagLv: 1,
      house: 1,
      bossGauge: 0,
      combo: 0,
      bestCombo: 0,
      bag: [],
      dex: [],
      junkDex: [],
      dexSeen: 0,
      fishStats: {},
      owned: [],
      equip: { jaeyong: {}, hayoung: {}, yeri: {} },
      titleOverride: null,
      coordiOwned: [],
      coordiEquip: { jaeyong: null, hayoung: null, yeri: null },
      suitEquip: { jaeyong: null, hayoung: null, yeri: null },
      fxEquip: { jaeyong: {}, hayoung: {}, yeri: {} },
      pets: [],
      activePet: null,
      perChar: {
        jaeyong: { catches: 0, coins: 0 },
        hayoung: { catches: 0, coins: 0 },
        yeri: { catches: 0, coins: 0 },
      },
      freeBaitDate: "",
      dexRewards: [],
      quest: Ug(),
    }),
    cn = {
      일반: { period: 2600, half: 24 },
      고급: { period: 2350, half: 21 },
      레어: { period: 2050, half: 18 },
      에픽: { period: 1800, half: 15 },
      전설: { period: 1550, half: 12 },
      신화: { period: 1350, half: 10 },
    },
    Rt = (t) => t.toLocaleString("ko-KR"),
    /* 찌 착수 구역 — 새 배경의 열린 물 (화면 %, 배·바위·선착장 피함) */
    /* 찌 착수 구역 — 시안대로 선착장 오른쪽 앞 물 (4개 배경 공통, 화면 %) */
    Hg = {
      1: { poly: [[64, 77], [84, 77], [84, 85], [64, 85]], base: [73, 81] },
      2: { poly: [[64, 77], [84, 77], [84, 85], [64, 85]], base: [73, 81] },
      3: { poly: [[64, 77], [84, 77], [84, 85], [64, 85]], base: [73, 81] },
      4: { poly: [[64, 77], [84, 77], [84, 85], [64, 85]], base: [73, 81] },
    };
  function A3(t, e) {
    let a = !1;
    for (let n = 0, i = e.length - 1; n < e.length; i = n++) {
      let [l, s] = e[n],
        [o, c] = e[i];
      if (s > t.y !== c > t.y && t.x < ((o - l) * (t.y - s)) / (c - s) + l)
        a = !a;
    }
    return a;
  }
  function R3(t) {
    let e = Hg[t] ?? Hg[1];
    for (let a = 0; a < 40; a++) {
      let n = {
        x: e.base[0] + (Math.random() * 2 - 1) * 5,
        y: e.base[1] + (Math.random() * 2 - 1) * 2.5,
      };
      if (A3(n, e.poly)) return n;
    }
    return { x: e.base[0], y: e.base[1] };
  }
  function ld({ count: t }) {
    if (t <= 0) return null;
    return r.jsx("span", {
      "aria-hidden": !0,
      className:
        "absolute -top-1 -right-1 z-10 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-[#e0483e] px-0.5 font-sans text-[10px] leading-none font-black text-white",
      style: { boxShadow: "0 1px 4px rgba(10,30,60,.35)" },
      children: t > 9 ? "9+" : t,
    });
  }

  /* ============================================================
   * 메인 화면 — 낚시 동작(던지기·입질·멈추기), 보스전, 펫 말풍선, HUD, 하단 메뉴
   * ============================================================ */
  function Bg() {
    let t = Ys({ queryKey: ["save"], queryFn: () => pr.getSave({}) }),
      [e, a] = H.useState(null),
      [n, i] = H.useState("idle"),
      [l, s] = H.useState(null),
      [o, c] = H.useState("coordi"),
      [u, d] = H.useState("angry"),
      [bossFlash, setBossFlash] = H.useState(null),
      [titlePop, setTitlePop] = H.useState(null),
      [baitAsk, setBaitAsk] = H.useState(!1),
      [guestAsk, setGuestAsk] = H.useState(!1),
      [retryFish, setRetryFish] = H.useState(null),
      guestAskedRef = H.useRef(!1),
      unlockedTitlesRef = H.useRef(null),
      [, setHotTick] = H.useState(0),
      [b, p] = H.useState(""),
      [g, S] = H.useState(!1),
      [k, j] = H.useState(0),
      [h, f] = H.useState(3000),
      m = (v, M = 3000) => {
        (p(v), S(!0), f(M), j((O) => O + 1));
      },
      [w, E] = H.useState(""),
      [R, T] = H.useState(null),
      N = H.useRef(null),
      C = H.useRef(null),
      [A, y] = H.useState(null),
      [z, G] = H.useState(!1),
      [q, at] = H.useState(null),
      [jt, rd] = H.useState(null),
      /* 놓침 안내(sub 있음)가 뜨면 남아 있던 말풍선("입질! 당기세요!" 등)도 끔 */
      bs = (v, M, sub, long) => (sub && S(!1), rd({ text: v, kind: M, sub, long, nonce: Date.now() }));
    /* 보스 시간제한: 끝나면 보스가 물속으로 도망 (게이지는 절반 남김) */
    H.useEffect(() => {
      if (n !== "boss") return;
      let id = window.setInterval(() => {
        let left = Math.ceil((bossEndRef.current - performance.now()) / 1000);
        if (left > 0) {
          setBossLeft(left);
          return;
        }
        window.clearInterval(id);
        setBossLeft(0);
        Dt((yt) => ((yt.bossGauge = 10), yt));
        Snd("escape");
        bs("시간 초과!", "miss", `보스 체력 ${Math.max(1, Math.round(bossHpRef.current))}% 남기고 도망갔어요`, !0);
        i("idle");
      }, 200);
      return () => window.clearInterval(id);
    }, [n]);
    H.useEffect(() => {
      if (!jt) return;
      let v = window.setTimeout(() => rd(null), jt.long ? 3250 : jt.sub ? 1950 : 980);
      return () => window.clearTimeout(v);
    }, [jt]);
    let kr = H.useRef(0),
      /* 기다리는 동안 계획: 입질 시각, 가짜 입질(톡톡) 시각들 */
      waitPlan = H.useRef({ start: 0, biteAt: 0, nibbles: [] }),
      [cd, ud] = H.useState(0),
      [bossLeft, setBossLeft] = H.useState(0),
      /* 보스 기회(하트) BOSS_HEARTS개: 빗나갈 때마다 1개씩 줄고, 다 쓰면 보스가 도망 */
      [bossHearts, setBossHearts] = H.useState(BOSS_HEARTS),
      /* 펫 선물: 물고기를 낚으면 가끔 펫이 선물을 물어옴(눌러서 받기) */
      [petGift, setPetGift] = H.useState(null),
      petGiftAt = H.useRef(0),
      /* 보물상자 미니게임: 상자 3개 중 하나 고르기 { prizes:[...3], pick:null|0..2 } */
      [chestGame, setChestGame] = H.useState(null),
      [santaPop, setSantaPop] = H.useState(!1),
      /* 산타 선물상자 획득 팝업 { n: 모은 개수 } */
      [giftPop, setGiftPop] = H.useState(null),
      bossEndRef = H.useRef(0),
      /* 시간 초과 때 남은 보스 체력을 알려주려고 최신 체력을 기억 */
      bossHpRef = H.useRef(0),
      Mr = H.useRef({ fish: null, junkId: null, special: !1 }),
      Er = H.useRef([]),
      [un, Tr] = H.useState(null),
      [fd, ys] = H.useState(0),
      [Cr, vs] = H.useState(null),
      dd = H.useRef(0),
      hd = H.useRef(null),
      pd = H.useRef(null),
      md = H.useRef(null),
      gd = H.useRef(null),
      bd = H.useRef(null),
      yd = H.useRef(0),
      vd = H.useRef(void 0),
      xd = rc({ mutationFn: (v) => pr.putSave(v), onError: () => {} });
    H.useEffect(() => {
      if (!window.FOnline?.isGuest || guestAskedRef.current || !e) return;
      if (e.catches >= 2 && n === "idle") {
        guestAskedRef.current = !0;
        setGuestAsk(!0);
      }
    }, [e?.catches, n]);
    H.useEffect(() => {
      if (e || t.isPending) return;
      let v = sd();
      if (t.data?.data)
        try {
          let M = JSON.parse(t.data.data);
          if (((v = { ...sd(), ...M }), M.dexSeen === void 0))
            v.dexSeen = v.dex.length + v.junkDex.length;
          v.owned = v.owned.map((O) => (O === "suit_platy" ? "suit_cat" : O));
          for (let O of Object.keys(v.suitEquip))
            if (v.suitEquip[O] === "suit_platy") v.suitEquip[O] = "suit_cat";
          for (let O of Object.keys(v.equip)) delete v.equip[O].aura;
          if (!v.fxEquip) v.fxEquip = { jaeyong: {}, hayoung: {}, yeri: {} };
          /* 마을별 미끼 도입: 예전 공용 미끼는 레벨로 열린 가장 높은 마을 미끼로 옮김 */
          if (M.starterBait === void 0) v.starterBait = 0;
          /* 새싹 미끼 자동 지급: Lv.4 이하 기존 유저(게스트 포함)는 한 번 20개를 받아 바로 새싹 미끼로 낚시 */
          if (!M.starterGift) {
            v.starterGift = 1;
            if (v.lv <= STARTER_MAX_LV) v.starterBait = Math.max(v.starterBait ?? 0, 20);
          }
          if (!M.baits) {
            v.baits = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            v.baits[topZone(v.lv)] = M.bait ?? 0;
            v.bait = 0;
          }
          /* 강화 한도: 예전에 최대치를 넘겨 올린 단계는 최대 단계로 맞춤 */
          for (let k of Object.keys(UPG_MAX)) if ((v[k] ?? 1) > UPG_MAX[k]) v[k] = UPG_MAX[k];
          /* 분위기 효과는 세 캐릭터 공용: 예전에 한 캐릭터에만 낀 것이 있으면 (지금 캐릭터 것 우선) 나머지에도 끼운다 */
          {
            let ks = ["jaeyong", "hayoung", "yeri"],
              amb = v.fxEquip[v.char]?.ambiance ?? ks.map((k) => v.fxEquip[k]?.ambiance).find(Boolean);
            if (amb)
              for (let k of ks) {
                if (!v.fxEquip[k]) v.fxEquip[k] = {};
                if (!v.fxEquip[k].ambiance) v.fxEquip[k].ambiance = amb;
              }
          }
          /* 모자 있는 코디는 항상 모자 착용 */
          for (let O of Object.keys(v.coordiEquip ?? {})) {
            let X = v.coordiEquip[O];
            if (X && ds.find((B) => B.id === X.id)?.hatName) X.hat = !0;
          }
          /* 로컬에 저장된 우편 수령 기록 병합 (다른 창 덮어쓰기 방지) */
          let lm = readLocalClaimedMails();
          if (lm.length) v.mailClaimed = [...new Set([...(v.mailClaimed ?? []), ...lm])];
        } catch {}
      if (v.quest.date !== ms()) v.quest = Ug();
      /* 오늘의 목표 물고기 퀘스트: 열린 마을의 에픽 이하 어종 중 하나, 하루 동안 고정 (전설·신화가 뽑혀 있던 예전 목표는 다시 뽑음) */
      if (!["일반", "고급", "레어", "에픽"].includes(rs.find((f) => f.id === v.quest.target)?.grade) && !v.quest.targetCaught)
        v.quest.target = pickQuestFish(v.lv);
      if (!v.fishStats || !Object.keys(v.fishStats).length) {
        v.fishStats = {};
        for (let M of v.bag) {
          let O = v.fishStats[M.fishId] ?? { count: 0, maxCm: 0 };
          ((O.count += 1),
            (O.maxCm = Math.max(O.maxCm, M.cm)),
            (v.fishStats[M.fishId] = O));
        }
      }
      /* 칭호·프레임 조건 상향 반영: 현재 조건을 못 채운 장착 칭호/프레임은 자동 조정 */
      {
        let adj = !1;
        if (v.title && !isCostumeTitle(v.title)) {
          let okTitles = getTitles(v).filter((it) => it.ok);
          if (!okTitles.some((it) => it.id === v.title)) {
            v.title = okTitles.length ? okTitles[okTitles.length - 1].id : null;
            adj = !0;
          }
        }
        if (v.frame && v.frame !== "frame_basic") {
          let okFrames = getFrames(v).filter((it) => it.ok && !it.soon);
          if (!okFrames.some((it) => it.id === v.frame)) {
            v.frame = "frame_basic";
            adj = !0;
          }
        }
        let nick = window.FOnline?.profile?.nickname;
        if ((nick === "꼬봉" || nick === "미피") && !v.gift_261217) {
          v.coins = (v.coins ?? 0) + 10000;
          v.gift_261217 = !0;
          adj = !0;
          window.setTimeout(() => Se("🎁 진행비 10,000코인이 지급되었어요!"), 600);
        }
        if (adj) xd.mutate({ data: JSON.stringify(v) });
      }
      a(v);
    }, [t.isPending, t.data, e]);
    H.useEffect(() => {
      let id = window.setInterval(() => setHotTick((v) => v + 1), 60000);
      return () => window.clearInterval(id);
    }, []);
    /* 칭호 해금 감지: 조건(레벨·보스·누적 마리 등)이 무엇이든 해금 목록이 바뀌면 다시 검사 */
    let okTitlesKey = e ? getTitles(e).filter((it) => it.ok).map((it) => it.id).join("|") : "";
    H.useEffect(() => {
      if (!e) return;
      let cur = getTitles(e).filter((it) => it.ok).map((it) => it.id);
      if (!unlockedTitlesRef.current) {
        unlockedTitlesRef.current = new Set(cur);
        return;
      }
      let added = cur.find((id) => !unlockedTitlesRef.current.has(id));
      unlockedTitlesRef.current = new Set(cur);
      if (added) {
        let info = getTitles(e).find((it) => it.id === added);
        Snd("reward");
        /* 새 칭호 카드: 저절로 닫히지 않음(터치해서 닫기·착용) */
        setTitlePop(info);
      }
    }, [okTitlesKey]);
    /* 산타마을 이벤트: 기간 중 접속 시 안내 창(오늘 하루 열지 않기 가능). 기간이 끝났는데 산타마을에 있으면 원래 마을로 */
    H.useEffect(() => {
      if (!e) return;
      let si = santaInfo();
      if (e.zone === SANTA_Z && !si.on) {
        Dt((v) => (v.zone === SANTA_Z && (v.zone = topZone(v.lv)), v));
        return;
      }
      /* "오늘 하루 열지 않기"를 누른 날이 아니면 접속할 때마다 띄움 */
      if (si.on && e.santaPopDay !== si.day) setSantaPop(!0);
    }, [!!e]);
    /* 산타마을로 이동 (우상단 버튼·이벤트 창 공용) */
    function goSanta() {
      if (n !== "idle" && n !== "result") return Se("낚시가 끝난 뒤에 이동할 수 있어요");
      Dt((o) => ((o.zone = SANTA_Z), o));
      setSantaPop(!1);
      Se("산타마을 도착! 해금된 마을의 모든 물고기가 나와요");
    }
    /* 크리스마스 프레임을 얻는 순간 축하 카드 */
    let xmasPrev = H.useRef(null);
    H.useEffect(() => {
      if (!e) return;
      if (xmasPrev.current === !1 && e.xmasFrame) {
        Snd("reward");
        setTitlePop({ kind: "frame", id: "frame_xmas", name: "크리스마스 프레임", cond: `산타 선물상자 ${XMAS_GOAL}개 교환` });
      }
      xmasPrev.current = !!e.xmasFrame;
    }, [!!e, e?.xmasFrame]);
    let Dt = H.useCallback(
      (v) => {
        a((M) => {
          if (!M) return M;
          let O = v(structuredClone(M));
          return (
            window.clearTimeout(vd.current),
            (vd.current = window.setTimeout(
              () =>
                xd.mutate({
                  data: JSON.stringify(O),
                  name: zt.find((X) => X.key === O.char)?.name ?? "",
                }),
              400,
            )),
            O
          );
        });
      },
      [xd],
    );
    /* 콤보 유지 시간: 대기 상태로 20초가 지나면 콤보가 끊기고 배지가 사라진다 */
    let comboDt = H.useRef(Dt);
    comboDt.current = Dt;
    H.useEffect(() => {
      if (n !== "idle" || !(e?.combo > 0)) return;
      let v = window.setTimeout(
        () => comboDt.current((O) => ((O.combo = 0), O)),
        2e4,
      );
      return () => window.clearTimeout(v);
    }, [n, e?.combo]);
    let rodTipRef = H.useRef(null),
      rodTipLast = H.useRef("");
    H.useEffect(() => {
      /* 실제 캐릭터 이미지에서 낚싯대 끝(오른쪽 위 첫 불투명 픽셀)을 찾아 표시점을 그 자리에 둔다.
         슈트·코디마다 그림 크기가 달라 고정 비율(tipX/tipY)로는 어긋나기 때문 */
      /* 캐시 이름을 바꿔 예전 보정값으로 잰 값이 남지 않게 */
      let tipCache = window.__rodTipCache2 || (window.__rodTipCache2 = {}),
        findTip = (im) => {
          let src = im.currentSrc || im.src;
          if (src in tipCache) return tipCache[src];
          if (!im.complete || !im.naturalWidth) return null;
          let res = null;
          try {
            let w = im.naturalWidth,
              h = im.naturalHeight,
              c = document.createElement("canvas");
            ((c.width = w), (c.height = h));
            let g = c.getContext("2d");
            g.drawImage(im, 0, 0);
            let x0 = Math.floor(w * 0.7),
              D = g.getImageData(x0, 0, w - x0, Math.floor(h * 0.5)).data,
              cw = w - x0;
            for (let yy = 0; yy < Math.floor(h * 0.5) && !res; yy++)
              for (let xx = 0; xx < cw; xx++)
                if (D[(yy * cw + xx) * 4 + 3] > 180) {
                  /* 끝 고리 맨 위 픽셀에서 고리 안쪽(가운데)으로 아주 조금만. 예전 -2,+2 보정은 줄이 끝에서 왼쪽 아래로 밀려 보였음 */
                  res = [(x0 + xx + 0.5) / w, Math.min(h - 1, yy + 1.5) / h];
                  break;
                }
          } catch {}
          return ((tipCache[src] = res), res);
        },
        placeTip = () => {
          let mk = rodTipRef.current;
          if (!mk || !mk.parentElement) return;
          let best = null;
          for (let im of mk.parentElement.querySelectorAll("img")) {
            /* 날개·이펙트 그림은 낚싯대가 없으니 건너뛴다 */
            if (/\/(wing|fx|design)\//.test(im.getAttribute("src") || "")) continue;
            let t = findTip(im);
            if (!t || !im.offsetWidth) continue;
            let px = im.offsetLeft + t[0] * im.offsetWidth,
              py = im.offsetTop + t[1] * im.offsetHeight;
            let par = im.offsetParent;
            while (par && par !== mk.parentElement) {
              ((px += par.offsetLeft), (py += par.offsetTop), (par = par.offsetParent));
            }
            if (!best || px - py > best[0] - best[1]) best = [px, py];
          }
          if (best) {
            mk.style.left = `${best[0]}px`;
            mk.style.top = `${best[1]}px`;
          }
        };
      let v = () => {
        let O = N.current,
          X = C.current;
        if (!O || !X || !e) return;
        placeTip();
        let B = O.getBoundingClientRect(),
          K = X.getBoundingClientRect(),
          yt = we[e.char],
          /* 낚싯대 끝 표시점(캐릭터와 같이 움직임)이 있으면 그 위치를 쓴다 */
          tp = rodTipRef.current?.getBoundingClientRect(),
          /* 화면 배율(좁은 데스크톱 창의 html zoom) 보정: 화면 좌표(getBoundingClientRect)를 이 칸의 CSS px 로 바꾼다.
             배율이 없으면 zf = 1 */
          zf = O.offsetWidth > 0 ? B.width / O.offsetWidth || 1 : 1,
          nx = (tp ? tp.left - B.left : K.left - B.left + K.width * yt.tipX) / zf,
          ny = (tp ? tp.top - B.top : K.top - B.top + K.height * yt.tipY) / zf,
          bw = B.width / zf,
          bh = B.height / zf,
          key = `${Math.round(nx * 2)},${Math.round(ny * 2)},${Math.round(bw)},${Math.round(bh)}`;
        if (key === rodTipLast.current) return;
        rodTipLast.current = key;
        y({ x1: nx, y1: ny, w: bw, h: bh });
      };
      v();
      /* 던지기·입질 흔들림 동안만 낚싯대 끝을 매 프레임 따라간다(배터리 절약).
         그 밖에는 그림이 다 뜰 때까지 1.5초만 따라가고 멈춘다 */
      let raf = 0,
        t0 = performance.now(),
        always = n === "casting" || n === "bite",
        loop = () => {
          v();
          if (always || performance.now() - t0 < 1500)
            raf = window.requestAnimationFrame(loop);
        };
      raf = window.requestAnimationFrame(loop);
      let M = new ResizeObserver(v);
      if (N.current) M.observe(N.current);
      if (C.current) M.observe(C.current);
      return (
        window.addEventListener("resize", v),
        () => {
          (window.cancelAnimationFrame(raf),
            M.disconnect(),
            window.removeEventListener("resize", v));
        }
      );
    }, [
      e?.char,
      e?.zone,
      n,
      e?.suitEquip?.[e?.char],
      e?.coordiEquip?.[e?.char]?.id,
      e?.equip?.[e?.char]?.wing,
    ]);
    let Se = (v) => {
      (E(v), window.setTimeout(() => E(""), 2600));
    };
    H.useEffect(() => {
      if (!g || n === "bite") return;
      let v = window.setTimeout(() => S(!1), h);
      return () => window.clearTimeout(v);
    }, [b, g, h, n]);
    let Xg = Ys({
        queryKey: ["pet-tmi"],
        queryFn: () => pr.getPetTmi({}),
        staleTime: 1800000,
        refetchInterval: 1800000,
        retry: !1,
      }),
      zr = H.useRef(null);
    zr.current = Xg.data ?? null;
    /* 특수 미끼를 다 쓰면(0개) 자동으로 OFF */
    H.useEffect(() => {
      if (z && e && (e.specialBait ?? 0) <= 0) G(!1);
    }, [z, e?.specialBait]);
    let xs = H.useRef(""),
      wd = H.useRef(!0),
      hasPetRef = H.useRef(!1);
    hasPetRef.current = !!e?.activePet;
    (H.useEffect(() => {
      if (n !== "idle" || l) return;
      let v = 0,
        M = !0,
        O = () => {
          let X = wd.current ? 600 : 5000;
          v = window.setTimeout(() => {
            if (!M) return;
            wd.current = !1;
            let B = hasPetRef.current
              ? ad(zr.current, xs.current)
              : (() => {
                  let lines = [
                    "펫 입양하고 싶다…",
                    "플래티는 말도 한다던데?!",
                    "하영이네 마을 브금이 그렇게 좋대!",
                    "일일 퀘스트 놓치지 마!",
                    "5콤보부터 피버 타임이 열린대!",
                    "핫타임 낚시터로 가볼까?",
                    "펫·홈에서 귀여운 펫을 만나볼까?",
                    "칭호 모으면 능력치도 올라간다던데!",
                  ].filter((s) => s !== xs.current);
                  return lines[Math.floor(Math.random() * lines.length)];
                })();
            ((xs.current = B), m(B, 5000), O());
          }, X);
        };
      return (
        O(),
        () => {
          ((M = !1), window.clearTimeout(v));
        }
      );
    }, [n, l]),
      /* 결과 카드는 자동으로 닫지 않음: 카드를 터치하거나 다시 던지면 닫힘 */
      0);
    let Or = (v, M) => {
        Er.current.push(window.setTimeout(M, v));
      },
      _d = () => {
        (window.FSound?.stopTick(),
          Er.current.forEach(clearTimeout),
          (Er.current = []));
      },
      Sd = H.useRef({});
    H.useEffect(() => {
      if (!e) return;
      let v = Sd.current;
      if (v.char && (v.char !== e.char || v.zone !== e.zone))
        (_d(), i("idle"), Tr(null), vs(null), ys(0), T(null));
      Sd.current = { char: e.char, zone: e.zone };
    }, [e?.char, e?.zone]);
    /* 사운드: 낚시터별 배경음악, 보스전 음악 */
    bossHpRef.current = cd;
    let isBoss = n === "boss";
    H.useEffect(() => {
      if (!e) return;
      window.FSound?.bgm(isBoss ? "boss" : e.zone);
    }, [e?.zone, isBoss, !!e]);
    /* 사운드: 저장 값 변화로 레벨업·구매·퀘스트 보상 소리 */
    let sndPrev = H.useRef(null),
      [lvPop, setLvPop] = H.useState(null);
    H.useEffect(() => {
      if (!lvPop) return;
      let v = window.setTimeout(() => setLvPop(null), 3200);
      return () => window.clearTimeout(v);
    }, [lvPop]);
    H.useEffect(() => {
      if (!e) return;
      let p = sndPrev.current,
        cur = {
          lv: e.lv,
          coins: e.coins,
          claimed: e.quest?.claimed?.length ?? 0,
          allClaimed: !!e.quest?.allClaimed,
        };
      sndPrev.current = cur;
      if (!p) return;
      if (cur.lv > p.lv)
        (window.setTimeout(() => Snd("levelup"), 700),
          window.setTimeout(() => setLvPop({ lv: cur.lv, from: p.lv, nonce: Date.now() }), 650));
      else if (cur.claimed > p.claimed || (cur.allClaimed && !p.allClaimed))
        Snd("reward");
      else if (cur.coins < p.coins) Snd("buy");
    }, [e?.lv, e?.coins, e?.quest?.claimed?.length, e?.quest?.allClaimed]);
    let Nd = H.useRef(null),
      viTimerRef = H.useRef(null);
    Nd.current = un;
    let Vi = () => {
        let v = Nd.current;
        if (!v) return;
        window.clearTimeout(viTimerRef.current);
        (vs({ from: v, start: performance.now() }),
          (viTimerRef.current = window.setTimeout(() => {
            if (kd.current.phase === "idle") (vs(null), Tr(null), ys(0));
          }, 580)));
      },
      kd = H.useRef({ phase: n, castTarget: un, returning: Cr, line: A });
    kd.current = { phase: n, castTarget: un, returning: Cr, line: A };
    let jr = H.useRef({});
    ((jr.current = {
      trail: on(e?.fxEquip?.[e.char]?.trail),
      line: on(e?.fxEquip?.[e.char]?.line),
    }),
      H.useEffect(() => {
        let v = 0,
          M = () => {
            v = requestAnimationFrame(M);
            let { phase: O, castTarget: X, returning: B, line: K } = kd.current,
              yt = hd.current,
              Ji = pd.current;
            if (!K || !yt || !Ji) return;
            let ce = performance.now(),
              ue = { x: K.x1, y: K.y1 },
              Z = {
                x: ue.x + 2 + Math.sin(ce / 900) * 3,
                y: ue.y + 16 + Math.sin(ce / 720) * 1.2,
              },
              Ne = X ? { x: (X.x / 100) * K.w, y: (X.y / 100) * K.h } : null,
              hn = X
                ? 0.82 + Math.min(1, Math.max(0, (X.y - 49) / 15)) * 0.1
                : 1,
              kt = Z,
              Qn = 1,
              Ln = 5;
            if (B) {
              let mt = Math.min(1, (ce - B.start) / 520),
                Ge = 1 - (1 - mt) * (1 - mt),
                Xe = { x: (B.from.x / 100) * K.w, y: (B.from.y / 100) * K.h };
              ((kt = {
                x: Xe.x + (Z.x - Xe.x) * Ge,
                y: Xe.y + (Z.y - Xe.y) * Ge - Math.sin(mt * Math.PI) * 56,
              }),
                (Qn = hn + (1 - hn) * Ge),
                (Ln = 16 * (1 - mt) + 5));
            } else if (O === "casting" && Ne) {
              let mt = Math.min(1, (ce - dd.current) / 620);
              ((kt = {
                x: Z.x + (Ne.x - Z.x) * mt,
                y: Z.y + (Ne.y - Z.y) * mt - Math.sin(mt * Math.PI) * 96,
              }),
                (Qn = 1 + (hn - 1) * mt),
                (Ln = 26 * mt));
            } else if (
              Ne &&
              (O === "waiting" || O === "bite" || O === "reel")
            ) {
              ((kt = { ...Ne }), (Qn = hn));
              let mt = Math.hypot(Ne.x - ue.x, Ne.y - ue.y);
              if (O === "waiting") {
                ((kt.y += Math.sin(ce / 650) * 2.2),
                  (Ln = Math.min(26, mt * 0.1)));
                /* 가짜 입질: 찌가 톡 하고 살짝 잠겼다 올라온다 */
                for (let nt of waitPlan.current.nibbles) {
                  let dt = ce - nt;
                  if (dt >= 0 && dt < 420) kt.y += Math.sin((dt / 420) * Math.PI) * 6;
                }
              } else if (O === "bite") {
                /* 진짜 입질: 찌가 쑥 잠기고 부르르 떤다 */
                ((kt.y += 9 + Math.sin(ce / 55) * 2.6),
                  (kt.x += Math.sin(ce / 37) * 1.4),
                  (Ln = Math.min(14, mt * 0.06)));
              }
              else
                ((kt.x += (Z.x - kt.x) * 0.16 + Math.sin(ce / 45) * 0.7),
                  (kt.y += (Z.y - kt.y) * 0.1 + Math.sin(ce / 70) * 0.6),
                  (Ln = Math.min(4, mt * 0.015)));
            }
            yt.style.transform = `translate(${kt.x}px, ${kt.y}px) translate(-50%, -62%) scale(${Qn})`;
            let qd = (ue.x + kt.x) / 2,
              Ad = (ue.y + kt.y) / 2 + Ln,
              Rd = `M ${ue.x} ${ue.y} Q ${qd} ${Ad} ${kt.x} ${kt.y - 10 * Qn}`;
            (Ji.setAttribute("d", Rd), md.current?.setAttribute("d", Rd));
            let Gn = jr.current.trail,
              Dd = gd.current;
            if (Gn && Dd && O === "casting" && ce - yd.current > 26) {
              yd.current = ce;
              let mt = document.createElement("img");
              ((mt.src = Gn.particle), (mt.alt = ""));
              let Ge = 13 + Math.random() * 9,
                Xe = (Math.random() * 2 - 1) * 7,
                Ht = (Math.random() * 2 - 1) * 5,
                Ur = (Math.random() * 2 - 1) * 70;
              ((mt.style.cssText = `position:absolute;left:0;top:0;width:${Ge}px;max-width:none;pointer-events:none;filter:drop-shadow(0 0 2px ${Gn.color});${Gn.id === "fx_trail_star" || Gn.id === "fx_trail_flame" || Gn.id === "fx_trail_rainbow" ? "mix-blend-mode:screen;" : ""}`),
                Dd.appendChild(mt));
              let Br = mt.animate(
                [
                  {
                    transform: `translate(${kt.x + Xe}px, ${kt.y + Ht}px) translate(-50%,-50%) rotate(0deg) scale(1)`,
                    opacity: 0.95,
                  },
                  {
                    transform: `translate(${kt.x + Xe * 2.4}px, ${kt.y + Ht + 13}px) translate(-50%,-50%) rotate(${Ur}deg) scale(0.35)`,
                    opacity: 0,
                  },
                ],
                { duration: 480, easing: "ease-out" },
              );
              Br.onfinish = () => mt.remove();
            }
            let Hd = jr.current.line,
              Ms = bd.current;
            if (Hd && Ms) {
              let mt = { x: kt.x, y: kt.y - 10 * Qn },
                lineLen = Math.hypot(mt.x - ue.x, mt.y - ue.y),
                showLineFx =
                  (O === "casting" || O === "waiting" || O === "bite" || O === "reel") &&
                  lineLen > 45;
              for (let Ge = 0; Ge < Ms.children.length; Ge++) {
                let Xe = Ms.children[Ge];
                if (!showLineFx) {
                  Xe.style.opacity = "0";
                  continue;
                }
                let Ht = (ce / 2400 + Ge / Ms.children.length) % 1,
                  Ur =
                    (1 - Ht) * (1 - Ht) * ue.x +
                    2 * (1 - Ht) * Ht * qd +
                    Ht * Ht * mt.x,
                  Br =
                    (1 - Ht) * (1 - Ht) * ue.y +
                    2 * (1 - Ht) * Ht * Ad +
                    Ht * Ht * mt.y,
                  ub =
                    /* 모든 줄 장식: 줄에 꿰인 채로 위아래 2px만 살랑 (예전 하트는 14px 떠서 줄과 떨어져 보였음) */
                    Math.sin(ce / 260 + Ge * 1.7) * 2;
                ((Xe.style.transform = `translate(${Ur}px, ${Br - ub}px) translate(-50%,-50%) scale(${0.7 + Math.sin(Ht * Math.PI) * 0.5})`),
                  (Xe.style.opacity = `${Math.sin(Ht * Math.PI) * 0.95}`));
              }
            }
          };
        return ((v = requestAnimationFrame(M)), () => cancelAnimationFrame(v));
      }, []));
    let ws = e ? 14 + (upgLv("bagLv", e.bagLv) - 1) : 14,
      Zg = e
        ? ps.filter(
            (v) => v.get(e.quest, e) >= v.goal && !e.quest.claimed.includes(v.id),
          ).length
        : 0,
      rankQ = Ys({
        queryKey: ["ranking", "lv"],
        queryFn: () => pr.getRanking({ sort: "lv" }),
        enabled: !!window.FOnline?.user,
        staleTime: 45000,
      }),
      curLvRank = rankQ.data?.players?.find((p) => p.is_me)?.rank ?? null,
      [rankChanged, setRankChanged] = H.useState(!1);
    H.useEffect(() => {
      if (!curLvRank) return;
      try {
        let seen = JSON.parse(window.localStorage.getItem("pisingeobce2-rank-seen-v1") || "{}"),
          prev = seen.lv;
        if (!prev) {
          seen.lv = curLvRank;
          window.localStorage.setItem("pisingeobce2-rank-seen-v1", JSON.stringify(seen));
        } else if (prev !== curLvRank) {
          setRankChanged(l !== "rank");
        } else {
          setRankChanged(!1);
        }
      } catch {}
      if (e) {
        let wk = currentRankWeek();
        if (e.rankLastWeek !== wk || e.rankLastLvPos !== curLvRank) {
          let settledWin = e.rankLastWeek != null && e.rankLastWeek < wk && e.rankLastLvPos >= 1 && e.rankLastLvPos <= 3,
            settledLose = e.rankLastWeek != null && e.rankLastWeek < wk && !(e.rankLastLvPos >= 1 && e.rankLastLvPos <= 3);
          Dt((Z) => {
            if (settledWin) {
              Z.rankCrown = !0;
              Z.rankCrownWeek = wk;
            } else if (settledLose) {
              Z.rankCrown = !1;
              if (Z.frame === "frame_crown") Z.frame = "frame_basic";
            }
            Z.rankLastWeek = wk;
            Z.rankLastLvPos = curLvRank;
            return Z;
          });
          if (settledWin) Se(`🏆 주간 레벨 랭킹 ${e.rankLastLvPos}위 정산! 랭킹 왕관 프레임 획득!`);
          if (settledLose && e.rankCrown) Se("👑 레벨 랭킹 4위 이하로 밀려 랭킹 왕관 프레임이 잠겼어요");
        }
      }
    }, [curLvRank, l, e?.lv]);
    let Kg = e ? Math.max(0, e.dex.length + e.junkDex.length - e.dexSeen) : 0,
      Vg =
        e &&
        [
          ["rod", "rod"],
          ["bobberLv", "bobberLv"],
          ["bagLv", "bagLv"],
        ].some(([k, b]) => e[k] < UPG_MAX[k] && e.coins >= upgCost(e[k], b))
          ? 1
          : 0,
      $g = e && e.house < UPG_MAX.house && e.coins >= upgCost(e.house, "house") ? 1 : 0,
      Jg = e && e.bossGauge >= 20 ? 1 : 0,
      Wg = e && baitHere(e) <= 0 ? 1 : 0,
      Fg = e && e.bag.length >= ws ? 1 : 0,
      /* 빨간 배지는 꼭 봐야 할 때만: 도감 새로 등록(숫자, 도감을 열면 사라짐), 미끼가 떨어졌을 때 상점.
         (받을 퀘스트 보상은 위 아이콘, 보스는 링 버튼) */
      Ig = { dex: Kg, shop: Wg },
      _s = H.useMemo(() => {
        let v = Li.filter(
          (M) => e?.pets.includes(M.id),
        );
        return {
          exp: v.reduce((M, O) => M + O.expBonus, 0),
          sell: v.reduce((M, O) => M + O.sellBonus, 0),
          rare: v.reduce((M, O) => M + O.rareBonus, 0),
        };
      }, [e?.pets, e?.char]);
    /* 타이밍 게이지 난이도
       - 레어 이상 물고기: 초록 칸이 좌우로 움직인다(등급이 높을수록 크게)
       - 보스: 체력이 줄수록 칸이 움직이고, 좁아지고, 바늘이 빨라진다 */
    let gaugeNeedleRef = H.useRef(null),
      gaugeYellowRef = H.useRef(null),
      gaugeGreenRef = H.useRef(null),
      gaugeShineRef = H.useRef(null),
      bossStage = (hp) => (hp > 66 ? 0 : hp > 33 ? 1 : 2),
      gaugeHalf = (g) =>
        g === "boss"
          ? Math.min(GAUGE_HALF_MAX, cn["에픽"].half + rodGauge(e?.rod)) * [1, 0.9, 0.78][bossStage(cd)]
          : fishHalf(g) * YELLOW_K,
      /* 물고기 게이지: 노란 칸(Good)은 예전의 80%로 좁힘, 초록 칸(Perfect) 너비는 그대로.
         판정과 화면이 같은 값을 쓰도록 칭호·콤보 보너스도 여기서 함께 계산 */
      /* 0.8 → 0.72: 기본 노란 칸을 10% 더 좁힘(초록 칸은 greenK 로 그대로) */
      YELLOW_K = FISH_YELLOW_K,
      fishHalf = (g) =>
        Math.min(
          GAUGE_HALF_MAX / YELLOW_K,
          (cn[g] ?? cn["일반"]).half + rodGauge(e?.rod) + (titleBonus?.gauge ?? 0) + ((e?.combo ?? 0) >= 5 ? 3 : 0),
        ) * (e?.zone === 7 ? 0.55 : e?.zone === 6 ? 0.62 : e?.zone === 5 ? 0.7 : 1) /* 우주 30%·유령 38%·토이 45% 좁게 */,
      greenK = (g) => (g === "boss" ? 0.28 : 0.28 / YELLOW_K),
      gaugeCenter = (g) => {
        let A =
          g === "boss"
            ? [0, 14, 22][bossStage(cd)]
            : ({ 레어: 10, 에픽: 16, 전설: 20, 신화: 24 }[g] ?? (e?.zone >= 5 && e?.zone <= 7 ? { 일반: 6, 고급: 8 }[g] ?? 0 : 0)) /* 우주·유령·토이는 일반·고급 칸도 살짝 움직임 */;
        if (!A) return 50;
        let h = gaugeHalf(g),
          c = 50 + A * Math.sin(((performance.now() - kr.current) / (e?.zone === 7 ? 1650 : e?.zone === 6 ? 1800 : e?.zone === 5 ? 2000 : 2400)) * 2 * Math.PI) /* 우주·유령·토이 단계별 빠르게 */;
        return Math.min(99 - h, Math.max(1 + h, c));
      };
    H.useEffect(() => {
      if (n !== "reel" && n !== "boss") return;
      let raf = 0,
        loop = () => {
          let g = n === "boss" ? "boss" : (Mr.current.fish?.grade ?? "일반"),
            h = gaugeHalf(g),
            c = gaugeCenter(g),
            y = gaugeYellowRef.current,
            gr = gaugeGreenRef.current,
            sh = gaugeShineRef.current,
            nd = gaugeNeedleRef.current;
          if (y) ((y.style.left = `${c - h}%`), (y.style.width = `${h * 2}%`));
          if (sh) ((sh.style.left = `${c - h + 1.5}%`), (sh.style.width = `${h * 2 - 3}%`));
          if (gr) ((gr.style.left = `${c - h * greenK(g)}%`), (gr.style.width = `${h * 2 * greenK(g)}%`));
          if (nd) nd.style.left = `${Md(n === "boss" ? "에픽" : g)}%`;
          raf = requestAnimationFrame(loop);
        };
      loop();
      return () => cancelAnimationFrame(raf);
    }, [n, cd]);
    /* 자동 낚시 보조(autoAssist 계정만): 입질 → 0.35초 뒤 당기기, 게이지 → 바늘이 초록 칸 가운데 오면 멈추기.
       화면 그리기(requestAnimationFrame)가 아니라 판정과 같은 계산으로 보므로 탭이 가려져 있어도 맞게 누른다. */
    let autoFns = H.useRef(null);
    autoFns.current = { lb, Od };
    H.useEffect(() => {
      if (!autoAssist() || (n !== "bite" && n !== "reel" && n !== "boss")) return;
      if (n === "bite") {
        let t = window.setTimeout(() => autoFns.current.lb(), 350);
        return () => window.clearTimeout(t);
      }
      let last = 0,
        iv = window.setInterval(() => {
          if (performance.now() - last < 700) return;
          let g = n === "boss" ? "boss" : (Mr.current.fish?.grade ?? "일반"),
            d = Math.abs(Md(n === "boss" ? "에픽" : g) - gaugeCenter(g));
          if (d <= gaugeHalf(g) * greenK(g) * 0.4) ((last = performance.now()), autoFns.current.Od());
        }, 16);
      return () => window.clearInterval(iv);
    }, [n, cd]);
    function Md(v) {
      let M =
          (cn[v] ?? cn["일반"]).period *
          (n === "boss" ? [1, 0.85, 0.72][bossStage(cd)] * (1 - (effZone(e) - 1) * 0.04) : e.zone === 7 ? 0.74 : e.zone === 6 ? 0.8 : e.zone === 5 ? 0.87 : 1) /* 우주 15%·유령 20%·토이 26% 빠르게 */,
        O = ((performance.now() - kr.current) % M) / M;
      return O < 0.5 ? O * 200 : 200 - O * 200;
    }
    if (!e)
      return r.jsxs("div", {
        className:
          "flex h-dvh flex-col items-center justify-center gap-3 bg-[#0b2a52] text-white font-black text-lg",
        children: [
          r.jsx("img", {
            src: "assets/logo_loading.png",
            alt: "피싱업체",
            style: { width: 290, maxWidth: "82vw", height: "auto" },
          }),
          r.jsx("span", { children: "불러오는 중…" }),
        ],
      });
    let Ss = zt.find((v) => v.key === e.char) ?? zt[1],
      qr = zoneInfo(e.zone),
      /* 칭호는 조건 달성으로 얻은 것만. 레벨 기본 칭호는 없앰(고르지 않았으면 "칭호 없음") */
      /* 예전에 의상으로 받은 칭호(천사·악마·마법사 등)는 표시하지 않음 */
      Pg = e.titleOverride && !isCostumeTitle(e.titleOverride) ? e.titleOverride : null,
      tb = Math.min(100, (e.exp / gr(e.lv)) * 100),
      eb = e.equip[e.char],
      fn = e.coordiEquip[e.char],
      Ed = fn ? Ta(fn.id, e.char, fn.hat) : void 0,
      Td = e.suitEquip?.[e.char] ?? null,
      Cd = Td ? Hn[Td]?.[e.char] : void 0,
      Ns = e.fxEquip?.[e.char] ?? {},
      $i = on(Ns.trail),
      dn = on(Ns.bobber),
      la = on(Ns.line),
      /* 산타마을에서는 내 배경 이펙트를 끄고 동글동글한 눈(SantaSnow)이 내림 */
      zd = e.zone === SANTA_Z ? null : on(Ns.ambiance),
      Ar = dn?.bobberImg ?? E3,
      /* 그림 찌(상점 찌 스킨): 높이 30px로 통일하고 그림 비율대로 폭을 정한다. 꼭지(tipX)가 줄 끝에 오게 옆으로 맞추고,
         그림이 커진 만큼 물결·비침을 bobD만큼 아래로 내린다 */
      bobCfg = dn?.bobberImg ? { h: 30, ar: dn.bobberAspect ?? 1, tx: dn.bobberTipX ?? 0.5 } : null,
      bobW = bobCfg ? Math.round(bobCfg.h * bobCfg.ar) : 24,
      bobD = bobCfg ? 8 : 0,
      Rr = Dg[e.zone] ?? Dg[1],
      Dr = ((A?.h ?? 738) * Rr.bottomPct) / 100 - 26,
      /* 펫·펫 말풍선·선물상자 높이를 캐릭터 키(머리 위치)에 맞춤. 하영 기준, 화면 높이 % 만큼 위(-)/아래(+)로 */
      headH = (k) => (we[k] ? we[k].boxH * (1 - we[k].headTop / 100) : 23.6),
      petShift = +(headH("hayoung") - headH(e.char)).toFixed(2),
      Hr =
        Li.find((v) => v.id === e.activePet),
      titleBonus = calcTitleBonus(e);
    function Yr(v, M) {
      v.exp += Math.round(M * (1 + _s.exp + titleBonus.exp));
      while (v.exp >= gr(v.lv)) ((v.exp -= gr(v.lv)), (v.lv += 1));
    }
    function getHotZone() {
      /* 핫타임: 20분 주기로 15분 쉬고 5분 열림. 열릴 때마다 낚시터가 차례로 바뀌고(내가 연 마을 안에서만 돎),
         4번(80분)마다 대어·판매 종류가 번갈아 온다. 쉬는 동안 zone = 0 (어디에도 효과 없음) */
      let now = Date.now(),
        cyc = Math.floor(now / 1200000),
        pos = now % 1200000,
        on = pos >= 900000,
        open = zoneUnlocked() ? os.length : topZone(e.lv),
        zone = 1 + (cyc % open),
        type = Math.floor(cyc / 4) % 2 === 0 ? "rare" : "sell";
      return {
        on,
        zone: on ? zone : 0,
        nextZone: zone,
        type,
        leftMin: Math.ceil((1200000 - pos) / 60000),
        waitMin: Math.ceil((900000 - pos) / 60000),
      };
    }
    let hotZone = getHotZone();
    /* 물고기 고르기: 먼저 등급을 뽑고(아래 표, %), 그 등급 안에서 물고기 w 비율로 고름.
       신화는 늘 조금씩 나오고, 낚시터마다 정해진 조건을 맞추면 훨씬 잘 나옴:
       햇살 거북(c16) 특수 미끼 · 최재용(j16) 10콤보 · 하용이(h16) 5콤보 · 최예리(f19) 특수 미끼 + 5콤보 · 꿀떡이(s30) 특수 미끼 + 10콤보 · 고스트플래티(g30) 특수 미끼 + 15콤보 */
    const GRADE_ODDS = {
      /* 신화 하향: 기본 0.3 · 콤보 0.5 · 특수 2 · 조건+특수 6 (조건만은 아래에서 2) */
      base: [45, 22, 13, 6, 3, 0.3],
      combo: [40, 21, 16, 8, 4, 0.5],
      special: [18, 18, 34, 18, 9, 3],
      condSpecial: [20, 20, 25, 13, 7, 6],
    };
    function mythCond(id, v, M) {
      if (id === "c16") return M;
      if (id === "j16") return v.combo >= 10;
      if (id === "h16") return v.combo >= 5;
      if (id === "f19") return M && v.combo >= 5;
      if (id === "s30") return M && v.combo >= 10;
      if (id === "g30" || id === "t30") return M && v.combo >= 15;
      return !1;
    }
    function ab(v, M) {
      /* 산타마을: 해금된 모든 마을의 물고기가 섞여 나옴 (신화 조건 보너스는 없음) */
      let O = v.zone === SANTA_Z ? rs.filter((K) => K.zone <= topZone(v.lv)) : rs.filter((K) => K.zone === v.zone),
        myth = v.zone === SANTA_Z ? null : O.find((K) => K.grade === "신화"),
        cond = myth ? mythCond(myth.id, v, M) : !1,
        odds = (cond && M ? GRADE_ODDS.condSpecial : M ? GRADE_ODDS.special : v.combo >= 5 ? GRADE_ODDS.combo : GRADE_ODDS.base).slice();
      /* 조건만 맞추고 특수 미끼는 없을 때: 신화 2%, 나머지는 비율대로 줄임 */
      if (cond && !M) {
        let rest = odds.slice(0, 5).reduce((a, b) => a + b, 0),
          total = rest + odds[5];
        odds = odds.slice(0, 5).map((x) => (x * (total - 2)) / rest).concat(2);
      }
      /* 펫·칭호·찌 강화·핫타임 보너스는 레어 이상 등급을 더 키움 */
      let bonus =
        _s.rare +
        titleBonus.rare +
        bobberRare(v.bobberLv) +
        (v.zone === hotZone.zone && hotZone.type === "rare" ? 1.0 : 0);
      /* 신화(gi 5)에는 보너스를 곱하지 않음 */
      odds = odds.map((x, gi) => (gi >= 2 && gi < 5 ? x * (1 + bonus) : x));
      /* 이 낚시터에 없는 등급은 빼고 다시 나눔 */
      let G = Xf.map((g, gi) => ({ list: O.filter((K) => K.grade === g), w: odds[gi] })).filter((x) => x.list.length),
        B = Math.random() * G.reduce((a, x) => a + x.w, 0),
        pick = G[G.length - 1];
      for (let x of G) if (((B -= x.w), B <= 0)) { pick = x; break; }
      let L = pick.list,
        C = Math.random() * L.reduce((a, K) => a + K.w, 0);
      for (let K of L) if (((C -= K.w), C <= 0)) return K;
      return L[0];
    }
    function nb() {
      if (n !== "idle" && n !== "result") return;
      if (e.bag.length >= ws) {
        (Se("가방이 가득 찼어요! 전체 팔기를 눌러주세요."), s("bag"));
        return;
      }
      /* 특수 미끼를 켜고 있으면 일반 미끼가 0개여도 던질 수 있음 */
      if (baitHere(e) <= 0 && !(z && e.specialBait > 0)) {
        /* 이 마을 미끼가 없을 때: 코인이 있으면 그 자리에서 바로 사게 묻고, 없으면 상점 미끼 칸으로 */
        if (e.coins >= baitPack(e).price) setBaitAsk(!0);
        else (Se("미끼가 다 떨어졌어요! 코인이 부족해요."), c("bait"), s("shop"));
        return;
      }
      let v = z && e.specialBait > 0;
      (Dt((M) => {
        /* 특수 미끼를 쓰면 특수 미끼만 1개 (일반 미끼는 그대로) */
        if (v) M.specialBait -= 1;
        /* 초보마을 Lv.4 이하는 새싹 미끼부터 씀 */
        else if (starterOk(M) && (M.starterBait ?? 0) > 0) M.starterBait -= 1;
        else M.baits[M.zone] = (M.baits[M.zone] ?? 0) - 1;
        return M;
      }),
        window.clearTimeout(viTimerRef.current),
        T(null),
        vs(null),
        ys(0),
        Tr(R3(e.zone)),
        (dd.current = performance.now()),
        i("casting"),
        Snd("cast"),
        m("낚싯줄이 날아갑니다…"),
        Or(640, () => {
          (Snd("splash"),
            ys(Date.now()),
            i("waiting"),
            m("찌를 던졌어요… 입질을 기다리는 중…"),
            (() => {
              let now = performance.now(),
                W = 2200 + Math.random() * 3300,
                nibs = [];
              /* 가짜 입질 1~2번 (입질 0.9초 전까지) */
              let cnt = W > 3200 ? 1 + (Math.random() < 0.5 ? 1 : 0) : Math.random() < 0.6 ? 1 : 0;
              for (let k = 0; k < cnt; k++) nibs.push(now + 500 + Math.random() * (W - 1400));
              nibs.sort((a, b) => a - b);
              waitPlan.current = { start: now, biteAt: now + W, nibbles: nibs };
              nibs.forEach((t) => window.setTimeout(() => { vib(18); Snd("nibble"); }, t - now));
              return W;
            })() &&
            Or(waitPlan.current.biteAt - performance.now(), () => {
              /* 특수 미끼를 쓰면 잡동사니가 안 걸림 */
              let M = !v && Math.random() < 0.1;
              ((Mr.current = {
                fish: M ? null : ab(e, v),
                junkId: M ? ib() : null,
                special: v,
              }),
                i("bite"),
                Snd("bite"),
                vib([90, 60, 90]),
                window.FSound?.startTick(e.zone === 6 || e.zone === 7 ? 3 : e.zone === 5 ? 4 : 5),
                m("입질! 당기세요!"),
                /* 우주마을 4초 · 유령마을 3.5초 · 토이마을 3초 안에 당겨야 함 */
                Or(e.zone === 7 ? 3000 : e.zone === 6 ? 3500 : e.zone === 5 ? 4000 : 5000, () => {
                  (Snd("escape"),
                    vib([25, 30, 25]),
                    bs("놓쳤어요!", "miss", `너무 늦었어요 · ${Mr.current?.special ? "특수 미끼" : "미끼"} -1`),
                    Vi(),
                    i("idle"),
                    Dt((O) => ((O.combo = 0), O)));
                }));
            }));
        }));
    }
    function ib() {
      let v = Math.random() * Dn.reduce((M, O) => M + O.w, 0);
      for (let M of Dn) if (((v -= M.w), v <= 0)) return M.id;
      return Dn[0].id;
    }
    function lb() {
      if (n !== "bite") return;
      (_d(),
        window.FSound?.stopTick(),
        Snd("reel"),
        (kr.current = performance.now()),
        i("reel"),
        m("초록 칸에서 터치!"));
    }
    function Od() {
      if (n === "boss") return rb();
      if (n !== "reel") return;
      let { fish: v, junkId: M } = Mr.current,
        O = v?.grade ?? "일반",
        X = gaugeHalf(O),
        B = Math.abs(Md(O) - gaugeCenter(O));
      if (B > X) {
        (bs("Miss", "miss", `물고기가 도망갔어요 · ${Mr.current?.special ? "특수 미끼" : "미끼"} -1`),
          Snd("miss"),
          vib([25, 30, 25]),
          window.setTimeout(() => Snd("escape"), 250),
          v && (v.grade === "전설" || v.grade === "신화") && setRetryFish({ fish: v, special: Mr.current.special, combo: e.combo }),
          Vi(),
          i("idle"),
          Dt((Z) => ((Z.combo = 0), Z)));
        return;
      }
      let K = B <= X * greenK(O);
      vib(K ? [45, 25, 65] : 35);
      if ((bs(K ? "Perfect!" : "Good!", K ? "perfect" : "good"),
        Snd(K ? "perfect" : "good"),
        M))
        return (Vi(), sb(M, K));
      if (!v) return;
      if (v.id === "h16" && !K) {
        (Snd("escape"),
          bs("놓쳤어요!", "miss", "하용이는 Perfect로만 잡혀요"),
          setRetryFish({ fish: v, special: Mr.current.special, combo: e.combo }),
          Vi(),
          i("idle"),
          Dt((Z) => ((Z.combo = 0), Z)));
        return;
      }
      /* 산타 선물상자: 2%(Perfect 3%), 60마리째에는 확정 (25개를 1시간 만에 다 모아서 낮춤) */
      let santaHere = e.zone === SANTA_Z && santaInfo().on,
        gotBox = santaHere && (Math.random() < (K ? 0.08 : 0.05) || santaPity(e) + 1 >= SANTA_PITY),
        boxN = santaBoxes(e) + (gotBox ? 1 : 0);
      let yt =
          Math.round((v.minCm + Math.random() * (v.maxCm - v.minCm)) * 10) / 10,
        Ji = 0.7 + 0.6 * ((yt - v.minCm) / Math.max(1, v.maxCm - v.minCm)),
        /* 판매가: 레어 이상은 0.35배 (돈이 너무 빨리 모여서 줄임) */
        ce = Math.round(v.price * 0.7 * (Xf.indexOf(v.grade) >= 2 ? 0.35 : 1) * Ji * (K ? 1.3 : 1)),
        ue = !e.dex.includes(v.id),
        /* 크기 기록: 이 물고기 내 최고 길이를 넘으면 신기록, 크기 범위 상위 10%면 월척 */
        prevCm = e.fishStats[v.id]?.maxCm ?? 0,
        isRecord = !ue && yt > prevCm,
        isBig = yt >= v.minCm + (v.maxCm - v.minCm) * 0.9;
      (Dt((Z) => {
        Z.bag.push({ fishId: v.id, cm: yt, price: ce, by: Z.char });
        let Ne = Z.fishStats[v.id] ?? { count: 0, maxCm: 0 };
        if (
          ((Ne.count += 1),
          (Ne.maxCm = Math.max(Ne.maxCm, yt)),
          (Z.fishStats[v.id] = Ne),
          ue)
        ) {
          Z.dex.push(v.id);
          if (!(Z.dexNew ?? []).includes(v.id)) Z.dexNew = [...(Z.dexNew ?? []), v.id];
        }
        /* 콤보는 Perfect 연속일 때만 쌓이고, Good 이면 끊김. 자동 보조 계정(autoAssist)은 콤보를 세지 않음 */
        if (K && !autoAssist()) ((Z.combo += 1), (Z.bestCombo = Math.max(Z.bestCombo, Z.combo)));
        else Z.combo = 0;
        /* 콤보 보너스: 5연속마다 코인 (연속 수 × 10, 최대 300) */
        if (K && Z.combo % 5 === 0) Z.coins += Math.min(300, Z.combo * 10);
        let hn = Xf.indexOf(v.grade);
        if (
          ((Z.bossGauge = Math.min(20, Z.bossGauge + (hn >= 2 ? 2 : 1))),
          (Z.perChar[Z.char].catches += 1),
          (Z.perChar[Z.char].bestCombo = Math.max(
            Z.perChar[Z.char].bestCombo ?? 0,
            Z.combo,
          )),
          (Z.quest.catches += 1),
          hn >= 2)
        )
          Z.quest.rare += 1;
        if (K) Z.quest.perfect += 1;
        if (v.grade === "에픽") Z.quest.epic = (Z.quest.epic ?? 0) + 1;
        if (v.id === Z.quest.target) Z.quest.targetCaught = 1;
        /* 산타마을 이벤트: 선물상자·확정 카운트 */
        if (santaHere) {
          let yr = santaInfo().year;
          if (Z.santaYear !== yr) ((Z.santaYear = yr), (Z.santaBoxes = 0), (Z.santaPity = 0));
          if (gotBox) ((Z.santaBoxes = (Z.santaBoxes ?? 0) + 1), (Z.santaPity = 0));
          else Z.santaPity = (Z.santaPity ?? 0) + 1;
        }
        return (Yr(Z, v.exp), Z);
      }),
        T({
          icon: r.jsx("img", {
            src: xr[v.id],
            alt: v.name,
            className: "object-contain",
            /* 물고기 모양(가로/세로 비율)에 맞춰 상자 안에 잘리지 않게 최대한 크게 */
            style: fishFit(v.id, 220, 112, yt),
          }),
          grade: v.grade,
          title: `${isBig ? "월척! " : ""}${v.name} 잡았어요!`,
          /* 신기록 카드는 조금 더 오래 보여줌 */
          record: isRecord,
          lines: [
            `${v.grade} · ${yt}cm`,
            `🎒 가방에 담았어요 · 팔면 ${Rt(ce)}코인`,
            ue && "도감에 새로 등록!",
            isRecord && `🏆 신기록! 이전 최고 ${prevCm}cm`,
            K &&
              e.combo + 1 >= 2 &&
              `콤보 ${e.combo + 1}연속!${(e.combo + 1) % 5 === 0 ? ` 보너스 +${Math.min(300, (e.combo + 1) * 10)}코인` : ""}`,
            Mr.current.special && "✨ 특수 미끼 효과 (레어 확률↑ · 신화 등장↑)",
            gotBox && `🎁 산타 선물상자 +1 (${boxN}/${XMAS_GOAL})`,
            `경험치 +${Math.round(v.exp * (1 + _s.exp))}`,
          ].filter(Boolean),
        }),
        Vi(),
        window.setTimeout(() => {
          let gi = Xf.indexOf(v.grade);
          Snd(gi >= 4 ? "catchLegend" : gi >= 2 ? "catchRare" : "catch");
        }, 220),
        S(!1),
        rollPetGift(),
        gotBox && window.setTimeout(() => setGiftPop({ n: boxN }), 600),
        at({ kind: K ? "perfect" : "catch", nonce: Date.now() }),
        i("result"));
    }
    /* 펫 선물: 데려온 펫이 있으면 낚을 때마다 확률로 선물(좋은 펫일수록 자주). 받기 전엔 새로 안 생김 */
    function rollPetGift() {
      /* 펫 선물 확률: 하양이 10% · 주황이 8% · 빨강이 6%. 받은 뒤 3분은 선물 없음 */
      if (!Hr || petGift || Date.now() - petGiftAt.current < 180000) return;
      let chance = Hr.id === "platy_white" ? 0.1 : Hr.id === "platy_orange" ? 0.08 : 0.06;
      if (Math.random() >= chance) return;
      let x = Math.random(),
        g =
          x < 0.04
            ? { kind: "pieces", n: 1, label: "의상 조각 +1" }
            : x < 0.1
              ? { kind: "specialBait", n: 1, label: "특수 미끼 +1" }
              : x < 0.4
                ? { kind: "bait", n: 3 + Math.floor(Math.random() * 3) }
                : { kind: "coins", n: Math.round((40 + effZone(e) * 40) * (1 + Math.random() * 1.5)) };
      if (g.kind === "bait") g.label = `${BAIT[e.zone].name} +${g.n}`;
      if (g.kind === "coins") g.label = `코인 +${Rt(g.n)}`;
      window.setTimeout(() => setPetGift({ ...g, nonce: Date.now() }), 900);
    }
    function takePetGift() {
      let g = petGift;
      if (!g) return;
      setPetGift(null);
      petGiftAt.current = Date.now();
      Dt((y) => (g.kind === "bait" ? (y.baits[y.zone] = baitOf(y, y.zone) + g.n) : (y[g.kind] = (y[g.kind] ?? 0) + g.n), y));
      Snd("coins");
      vib(30);
      Se(`${(Hr?.name ?? "펫").split(" (")[0]}가 물어온 선물! ${g.label}`);
    }
    /* 보물상자 미니게임: 상자를 건지면 결과 카드 대신 상자 3개가 뜨고 하나를 골라 보상을 받음 */
    function chestPrize() {
      let x = Math.random();
      if (x < 0.06) return { kind: "pieces", n: 1, icon: "🧵", label: "의상 조각 +1", good: 3 };
      if (x < 0.16) return { kind: "specialBait", n: 1, icon: "✨", label: "특수 미끼 +1", good: 2 };
      if (x < 0.4) return { kind: "bait", n: 5, icon: "🪱", label: `${BAIT[e.zone].name} +5`, good: 1 };
      if (x < 0.78) {
        let n = Math.round((120 + effZone(e) * 80) * (1 + Math.random()));
        return { kind: "coins", n, icon: "🪙", label: `코인 +${Rt(n)}`, good: 1 };
      }
      return { kind: "coins", n: 20, icon: "💨", label: "꽝! 코인 +20", good: 0 };
    }
    function startChestGame() {
      setChestGame({ prizes: [chestPrize(), chestPrize(), chestPrize()], pick: null, nonce: Date.now() });
    }
    function pickChest(k) {
      if (!chestGame || chestGame.pick !== null) return;
      let g = chestGame.prizes[k];
      setChestGame({ ...chestGame, pick: k });
      Dt((y) => (g.kind === "bait" ? (y.baits[y.zone] = baitOf(y, y.zone) + g.n) : (y[g.kind] = (y[g.kind] ?? 0) + g.n), y));
      Snd(g.good >= 2 ? "catchRare" : g.good ? "coins" : "junk");
      vib(g.good ? [40, 30, 60] : 30);
    }
    function sb(v, perf) {
      let M = Dn.find((B) => B.id === v) ?? Dn[0],
        O = Math.round(M.min + Math.random() * (M.max - M.min)),
        X = [`코인 +${Rt(O)}`];
      if (
        (Dt((B) => {
          if (((B.coins += O), !B.junkDex.includes(M.id))) B.junkDex.push(M.id);
          if (
            /* 잡동사니도 Perfect 일 때만 콤보 (자동 보조 계정은 세지 않음) */
            ((perf && !autoAssist()
              ? ((B.combo += 1),
                (B.bestCombo = Math.max(B.bestCombo, B.combo)),
                B.combo % 5 === 0 && (B.coins += Math.min(300, B.combo * 10)))
              : (B.combo = 0)),
            (B.quest.catches += 1),
            M.id === "junk_chest")
          )
            /* 보물상자는 상자 고르기 미니게임에서 보상 */
            B.coins -= O;
          if (M.id === "junk_gold" && Math.random() < 0.4)
            ((B.specialBait += 1), X.push("희귀 보상 · 특수 미끼 +1"));
          return (Yr(B, 8), B);
        }),
        M.id === "junk_bottle")
      )
        X.push(Zf[Math.floor(Math.random() * Zf.length)]);
      if (M.id === "junk_chest") {
        (startChestGame(),
          window.setTimeout(() => Snd("chest"), 220),
          m("보물상자다! 하나를 골라봐"),
          i("idle"));
        return;
      }
      (T({
        icon: r.jsx("img", {
          src: Yg[M.id],
          alt: M.name,
          className: "h-[72px] w-[72px] object-contain",
        }),
        junk: !0,
        title: `${jo(M.name, "을", "를")} 건졌어요!`,
        lines: [
          ...X,
          perf &&
            e.combo + 1 >= 2 &&
            `콤보 ${e.combo + 1}연속!${(e.combo + 1) % 5 === 0 ? ` 보너스 +${Math.min(300, (e.combo + 1) * 10)}코인` : ""}`,
        ].filter(Boolean),
      }),
        window.setTimeout(
          () =>
            Snd(M.id === "junk_chest" || M.id === "junk_gold" ? "chest" : "junk"),
          220,
        ),
        S(!1),
        i("result"));
    }
    function ob() {
      if (e.bossGauge < 20) {
        Se("물고기 20마리를 낚으면 보스를 소환할 수 있어요!");
        return;
      }
      (ud(100),
        d("angry"),
        s(null),
        T(null),
        (bossEndRef.current = performance.now() + BOSS_TIME * 1000),
        setBossLeft(BOSS_TIME),
        setBossHearts(BOSS_HEARTS),
        (kr.current = performance.now()),
        i("boss"),
        Snd("bossAppear"),
        m(e.combo >= 5 ? `보스 출현! ${Gi}! (피버 공격력 +5 적용)` : `보스 출현! ${Gi}!`));
    }
    function rb() {
      let v = gaugeHalf("boss"),
        M = Math.abs(Md("에픽") - gaugeCenter("boss"));
      if (M > v) {
        /* 빗나감: 하트 1개 차감 + 화면 빨갛게 번쩍. 하트를 다 쓰면 시간 초과와 똑같이 도망(게이지 절반 남김) */
        let left = bossHearts - 1;
        setBossHearts(left);
        bs("Miss", "miss");
        vib([25, 30, 25]);
        setBossFlash("miss");
        window.setTimeout(() => setBossFlash(null), 420);
        if (left <= 0) {
          Dt((yt) => ((yt.bossGauge = 10), yt));
          Snd("escape");
          bs("기회를 다 썼어요!", "miss", `보스 체력 ${Math.max(1, Math.round(cd))}% 남기고 도망갔어요`, !0);
          i("idle");
          return;
        }
        (Snd("miss"), m(`빗나감! 남은 기회 ${left}번`));
        return;
      }
      let O = M <= v * 0.28;
      vib(O ? [60, 30, 80] : 45);
      bs(O ? "Perfect!" : "Good!", O ? "perfect" : "good");
      setBossFlash(O ? "crit" : "hit");
      window.setTimeout(() => setBossFlash(null), 240);
      /* 체력 단계(움직이는 칸·빨라지는 바늘)를 겪도록 Perfect 4번 / Good 6번 (피버 시 +5 보너스) */
      let X = (O ? 25 : 18) + (e.combo >= 5 ? 5 : 0),
        B = cd - X;
      if (B > 0) {
        (ud(B),
          Snd(O ? "bossCritical" : "bossHit"),
          d("hit"),
          window.setTimeout(() => d("angry"), 650),
          m(
            bossStage(B) > bossStage(cd)
              ? bossStage(B) === 2
                ? "보스가 폭주해요! 칸이 좁고 빨라졌어요"
                : "보스가 화났어요! 초록 칸이 움직여요"
              : O
                ? `치명타! -${X}`
                : `공격! -${X}`,
          ));
        return;
      }
      let K = 800 + e.lv * 70;
      (Dt(
        (yt) => (
          (yt.bossGauge = 0),
          (yt.bossKills = (yt.bossKills ?? 0) + 1),
          (yt.coins += K),
          (yt.specialBait += 1),
          (yt.pieces += 1),
          Yr(yt, 300),
          yt
        ),
      ),
        T({
          icon: r.jsx("img", {
            src: v3,
            alt: Gi,
            className: "object-contain",
            /* 결과 카드에서는 좌우 반전, 그림 칸(높이 132) 꽉 차게 */
            style: { width: 136, height: 132, maxWidth: "none", transform: "scaleX(-1)" },
          }),
          grade: "전설",
          /* 색은 전설과 같게, 글씨는 BOSS */
          gradeLabel: "BOSS",
          /* 보스 처치 카드는 자동으로 닫히지 않음(눌러서 닫기) */
          boss: !0,
          title: `${Gi} 처치!`,
          lines: [
            `코인 +${Rt(K)}`,
            "특수 미끼 +1 · 의상 조각 +1",
            "경험치 +300",
          ],
        }),
        Snd("bossDefeat"),
        S(!1),
        i("result"));
    }
    /* 판매 배율: 펫·칭호·집 + 핫타임 판매 +20%(핫타임 마을에서 팔 때, 그 마을 어종에만 붙음 — 다른 마을에서 잡아 온 물고기는 제외) */
    function sellMult() {
      let base = 1 + _s.sell + titleBonus.sell + houseSell(e.house),
        hotSell = e.zone === hotZone.zone && hotZone.type === "sell";
      return (B) => base + (hotSell && rs.find((f) => f.id === B.fishId)?.zone === hotZone.zone ? 0.2 : 0);
    }
    function cb(quiet) {
      if (!e.bag.length) return;
      let v = sellMult(),
        M = Math.round(e.bag.reduce((X, B) => X + B.price * v(B), 0)),
        O = e.bag.length;
      (Dt((X) => {
        ((X.coins += M), (X.quest.sold += M));
        for (let B of X.bag) X.perChar[B.by].coins += Math.round(B.price * v(B));
        return ((X.bag = []), X);
      }),
        Snd("coins"),
        quiet || Se(`${O}마리 판매! +${Rt(M)}코인`));
      return `${O}마리 판매! +${Rt(M)}코인`;
    }
    let jd = n === "boss" ? "에픽" : (Mr.current.fish?.grade ?? "일반"),
      ks =
        n === "boss"
          ? gaugeHalf("boss")
          : gaugeHalf(jd);
    return r.jsxs("div", {
      className:
        "mx-auto flex w-full max-w-[430px] flex-col bg-[#0a2a52] font-display select-none",
      style: { height: "100%", minHeight: "100%" },
      children: [
        (window.navigator.standalone ||
          window.matchMedia?.("(display-mode: standalone)").matches) &&
          r.jsx("div", {
            "aria-hidden": !0,
            style: {
              height: "calc(env(safe-area-inset-top) + 22px)",
              background: "#0d2a50",
              flexShrink: 0,
            },
          }),
        r.jsxs("div", {
          ref: N,
          className: "relative min-h-0 flex-1 overflow-hidden",
          style: bossFlash
            ? { animation: "bossShake 0.22s ease-in-out" }
            : void 0,
          children: [
            r.jsx("img", {
              src: od[e.zone],
              alt: `${qr.name} 낚시터 배경`,
              className:
                "absolute inset-0 h-full w-full object-cover object-bottom saturate-[0.8] brightness-[1.03]",
              style: void 0,
            }),
            r.jsx("div", {
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0",
              style: {
                background:
                  "radial-gradient(ellipse 62% 46% at 34% 78%, rgba(255,255,255,0.20), rgba(0,30,70,0) 55%), radial-gradient(ellipse 120% 90% at 50% 45%, rgba(0,0,0,0) 62%, rgba(0,25,60,0.20) 100%)",
              },
            }),
            n === "boss" &&
              r.jsx("div", {
                "aria-hidden": !0,
                className: "pointer-events-none absolute inset-0",
                style: {
                  zIndex: 7,
                  transition: "background 0.12s ease-out",
                  background:
                    bossFlash === "miss"
                      ? "radial-gradient(ellipse 85% 75% at 50% 50%, rgba(230,30,30,0.18) 0%, rgba(210,0,0,0.42) 70%, rgba(170,0,0,0.6) 100%)"
                      : bossFlash === "crit"
                      ? "radial-gradient(circle at 60% 42%, rgba(255,245,175,0.42) 0%, rgba(255,195,60,0.22) 38%, rgba(255,140,30,0) 72%)"
                      : bossFlash === "hit"
                        ? "radial-gradient(circle at 60% 42%, rgba(255,250,210,0.26) 0%, rgba(255,215,110,0.12) 35%, rgba(255,200,80,0) 68%)"
                        : "radial-gradient(ellipse 110% 85% at 50% 48%, rgba(0,0,0,0) 60%, rgba(45,10,55,0.26) 100%)",
                },
              }),
            zd && r.jsx(_g, { item: zd, night: e.zone >= 3 && e.zone !== SANTA_Z }),
            e.zone === SANTA_Z && r.jsx(SantaSnow, {}),
            r.jsxs("div", {
              className: "hud-top absolute inset-x-0 top-0 z-[8]",
              children: [
                /* 상단 바: 얼굴(레벨 배지) · 닉네임+경험치 · 미끼 · 코인 */
                r.jsxs("div", {
                  className: "text-white",
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    margin: "8px 10px 0",
                    padding: "4px 10px 4px 4px",
                    borderRadius: 999,
                    background: "rgba(8,40,95,.62)",
                    border: "1px solid rgba(255,255,255,.14)",
                  },
                  children: [
                    r.jsxs("div", {
                      /* 얼굴을 누르면 프로필 프레임 고르기 */
                      role: "button",
                      tabIndex: 0,
                      "aria-label": "프로필 프레임 바꾸기",
                      onClick: () => (Snd("tap"), s("frame")),
                      onKeyDown: (ev) => (ev.key === "Enter" || ev.key === " ") && (Snd("tap"), s("frame")),
                      style: { position: "relative", flexShrink: 0, cursor: "pointer" },
                      children: [
                        r.jsx(FrameAvatar, {
                          frame: getFrames(e).find((f) => f.id === e.frame && f.ok && !f.soon)?.id ?? "frame_basic",
                          size: 52,
                          /* 링 바깥 66px > 상단 바 높이 62px → 바의 남색 둥근 끝이 링 밖으로 안 비침 */
                          grow: 1.06,
                          children: r.jsx(FaceImg, { char: e.char }),
                        }),
                        r.jsx("span", {
                          className: "font-sans",
                          style: {
                            position: "absolute",
                            right: -6,
                            bottom: -4,
                            zIndex: 10,
                            minWidth: 22,
                            height: 22,
                            padding: "0 4px",
                            borderRadius: 999,
                            background: "#2f7fd0",
                            border: "2px solid #fff",
                            color: "#fff",
                            fontSize: 12,
                            fontWeight: 800,
                            lineHeight: "18px",
                            textAlign: "center",
                          },
                          children: e.lv,
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      style: { flex: 1, minWidth: 0, paddingLeft: 4 },
                      children: [
                        r.jsxs("div", {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            minWidth: 0,
                            whiteSpace: "nowrap",
                          },
                          children: [
                            /* 닉네임: 길면 … 으로 줄임 */
                            r.jsx("span", {
                              className: "min-w-0 truncate",
                              style: { fontSize: 14, fontWeight: 700, lineHeight: 1.2 },
                              children:
                                window.FOnline?.profile?.nickname ?? Ss.name,
                            }),
                            window.FOnline?.isGuest &&
                              r.jsx("button", {
                                "aria-label": "기록 저장 및 회원가입",
                                onClick: () => window.FOnline?.promptAuth("signup"),
                                className: "font-sans",
                                style: {
                                  flexShrink: 0,
                                  padding: "2px 7px",
                                  borderRadius: 999,
                                  background: "linear-gradient(180deg,#fde68a 0%,#f59e0b 100%)",
                                  color: "#451a03",
                                  fontSize: 10,
                                  fontWeight: 900,
                                  border: "1px solid rgba(255,255,255,.7)",
                                  minHeight: 0,
                                },
                                children: "💾 저장",
                              }),
                            isAdmin() &&
                              r.jsx("span", {
                                className: "font-sans",
                                "aria-label": "마스터",
                                style: {
                                  flexShrink: 0,
                                  width: 16,
                                  height: 16,
                                  borderRadius: 999,
                                  background: "#d93a2b",
                                  fontSize: 10,
                                  fontWeight: 900,
                                  lineHeight: "16px",
                                  textAlign: "center",
                                },
                                children: "M",
                              }),
                          ],
                        }),
                        r.jsx("div", {
                          style: {
                            marginTop: 4,
                            height: 5,
                            maxWidth: 96,
                            borderRadius: 999,
                            overflow: "hidden",
                            background: "rgba(0,15,40,.55)",
                          },
                          children: r.jsx("div", {
                            className: "transition-all",
                            style: {
                              width: `${tb}%`,
                              height: "100%",
                              borderRadius: 999,
                              background: "#5ec8f5",
                            },
                          }),
                        }),
                        r.jsxs("div", {
                          style: {
                            marginTop: 4,
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            position: "relative",
                            zIndex: 2,
                          },
                          children: [
                            r.jsx("button", {
                              type: "button",
                              onClick: (ev) => {
                                ev.stopPropagation();
                                Snd("tap");
                                s("titles");
                              },
                              className: "font-sans",
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 3,
                                height: 21,
                                minHeight: 0,
                                padding: "0 9px",
                                borderRadius: 999,
                                background: "rgba(255,215,100,.22)",
                                border: "1px solid rgba(255,224,125,.55)",
                                color: "#ffec99",
                                fontSize: 11,
                                fontWeight: 800,
                                lineHeight: 1,
                                cursor: "pointer",
                              },
                              children: Pg ? `${titleIcon(Pg)} ${Pg} ▾` : "칭호 없음 ▾",
                            }),
                          ],
                        }),
                      ],
                    }),
                      r.jsxs("button", {
                        "aria-label": "미끼 사기",
                        onClick: () => {
                          (c("bait"), s("shop"));
                        },
                        style: {
                          position: "relative",
                          display: "flex",
                          alignItems: "center",
                          height: 28,
                          minHeight: 0,
                          minWidth: 58,
                          paddingLeft: 30,
                          paddingRight: 10,
                          borderRadius: 999,
                          background: "rgba(5,25,60,.6)",
                          color: "#fff",
                        },
                        children: [
                          /* 미끼 개수 옆 아이콘: 찌가 아니라 지렁이(특수 미끼 버튼과 같은 그림) */
                          r.jsx("span", {
                            style: {
                              position: "absolute",
                              left: -4,
                              top: "50%",
                              width: 32,
                              height: 32,
                              transform: "translateY(-50%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              filter: "drop-shadow(0 1px 1px rgba(0,0,0,.35))",
                            },
                            children: r.jsx(rg, { size: 30, zone: starterOk(e) && (e.starterBait ?? 0) > 0 ? 0 : e.zone }),
                          }),
                          r.jsx("span", {
                            "aria-hidden": !0,
                            style: {
                              position: "absolute",
                              left: 16,
                              bottom: -3,
                              width: 14,
                              height: 14,
                              borderRadius: 999,
                              background: "#3cc552",
                              border: "1.5px solid #fff",
                              /* 글꼴 '+'는 기기마다 아래로 쏠려서, 선 두 개로 그려 정가운데 맞춤 */
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: r.jsx("svg", {
                              width: 8,
                              height: 8,
                              viewBox: "0 0 8 8",
                              style: { display: "block" },
                              children: r.jsx("path", { d: "M4 0.8v6.4M0.8 4h6.4", stroke: "#fff", strokeWidth: 1.9, strokeLinecap: "round" }),
                            }),
                          }),
                          r.jsx("span", {
                            className: "font-sans",
                            style: {
                              flex: 1,
                              textAlign: "right",
                              fontSize: 13,
                              fontWeight: 800,
                            },
                            children: baitHere(e) > 99 ? "99+" : baitHere(e),
                          }),
                        ],
                      }),
                      r.jsxs("button", {
                        "aria-label": "상점 열기",
                        onClick: () => s("shop"),
                        style: {
                          position: "relative",
                          display: "flex",
                          alignItems: "center",
                          height: 28,
                          minHeight: 0,
                          minWidth: 74,
                          paddingLeft: 30,
                          paddingRight: 10,
                          borderRadius: 999,
                          background: "rgba(5,25,60,.6)",
                          color: "#fff",
                        },
                        children: [
                          r.jsx("img", {
                            src: Ot.coin,
                            alt: "",
                            /* 지렁이 아이콘과 크기 맞춤(32 → 27) */
                            style: {
                              position: "absolute",
                              left: -1,
                              top: "50%",
                              width: 27,
                              height: 27,
                              transform: "translateY(-50%)",
                              objectFit: "contain",
                              
                            },
                          }),
                          r.jsx("span", {
                            "aria-hidden": !0,
                            style: {
                              position: "absolute",
                              left: 16,
                              bottom: -3,
                              width: 14,
                              height: 14,
                              borderRadius: 999,
                              background: "#3cc552",
                              border: "1.5px solid #fff",
                              /* 글꼴 '+'는 기기마다 아래로 쏠려서, 선 두 개로 그려 정가운데 맞춤 */
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: r.jsx("svg", {
                              width: 8,
                              height: 8,
                              viewBox: "0 0 8 8",
                              style: { display: "block" },
                              children: r.jsx("path", { d: "M4 0.8v6.4M0.8 4h6.4", stroke: "#fff", strokeWidth: 1.9, strokeLinecap: "round" }),
                            }),
                          }),
                          r.jsx("span", {
                            className: "font-sans",
                            style: {
                              flex: 1,
                              textAlign: "right",
                              fontSize: 13,
                              fontWeight: 800,
                            },
                            children: Rt(e.coins),
                          }),
                        ],
                      }),
                  ],
                }),
                r.jsxs("div", {
                  className:
                    "hud-spot relative mt-2.5 flex items-start justify-between gap-2",
                  children: [
                    /* 왼쪽: 낚시터 칩 (보스 게이지는 낚시하기 버튼 왼쪽 링으로 옮김) */
                    r.jsxs("div", {
                      className: `ml-2.5 flex min-w-0 max-w-[140px] flex-col items-start transition-opacity duration-200 ${n === "reel" || n === "boss" ? "pointer-events-none opacity-0" : "opacity-100"}`,
                      style: { position: "relative", zIndex: 10, gap: 2 },
                      children: [
                        r.jsxs("button", {
                          "aria-label": "낚시터 이동",
                          onClick: () => s("spot"),
                          className:
                            "flex min-h-0 items-center gap-1.5 rounded-full py-1.5 pr-3 pl-2 text-left text-white",
                          style: { ...na },
                          children: [
                            r.jsxs("svg", {
                              viewBox: "0 0 24 24",
                              "aria-hidden": !0,
                              className: "h-4 w-4 shrink-0",
                              children: [
                                r.jsx("path", {
                                  d: "M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5C19.5 5.36 16.14 2 12 2Z",
                                  fill: "#00a6ff",
                                }),
                                r.jsx("circle", { cx: "12", cy: "9.5", r: "2.9", fill: "#0b2a52" }),
                              ],
                            }),
                            r.jsx("span", {
                              className:
                                "min-w-0 flex-1 truncate text-[15px] font-bold",
                              /* Jua 글꼴은 위로 떠 보여서 살짝 내림 */
                              style: { lineHeight: 1, paddingTop: 3 },
                              children: qr.name,
                            }),
                            r.jsx("span", {
                              className: "shrink-0 font-sans text-[10px] font-bold",
                              children: "▼",
                            }),
                          ],
                        }),
                        e.zone !== hotZone.zone &&
                          r.jsx("button", {
                            type: "button",
                            "aria-label": hotZone.on ? "핫타임 낚시터 보기" : "다음 핫타임 보기",
                            onClick: () => s("spot"),
                            className: "font-sans",
                            style: {
                              alignSelf: "flex-start",
                              display: "inline-flex",
                              alignItems: "center",
                              width: "max-content",
                              whiteSpace: "nowrap",
                              height: 22,
                              minHeight: 0,
                              padding: "0 10px",
                              borderRadius: 999,
                              background: "rgba(13,42,80,.82)",
                              border: `1px solid ${!hotZone.on ? "rgba(203,213,225,.5)" : hotZone.type === "rare" ? "rgba(253,186,116,.75)" : "rgba(110,231,183,.75)"}`,
                              boxShadow: hotZone.on
                                ? hotZone.type === "rare"
                                  ? "0 0 10px rgba(251,146,60,.55)"
                                  : "0 0 10px rgba(52,211,153,.55)"
                                : void 0,
                              animation: hotZone.on ? "hotPulse 1.1s ease-in-out infinite" : void 0,
                              color: !hotZone.on ? "#cbd5e1" : hotZone.type === "rare" ? "#fed7aa" : "#a7f3d0",
                              fontSize: 11,
                              fontWeight: 900,
                              lineHeight: 1,
                            },
                            children: hotZone.on
                              ? `${hotZone.type === "rare" ? "🔥" : "💰"} 핫타임: ${os.find((z) => z.id === hotZone.zone)?.name ?? ""} (${hotZone.leftMin}분) ›`
                              : `⏰ 다음 핫타임 ${hotZone.waitMin}분 뒤 · ${os.find((z) => z.id === hotZone.nextZone)?.name ?? ""} ›`,
                          }),
                        e.zone === hotZone.zone &&
                          r.jsx("div", {
                            className: "font-sans",
                            style: {
                              animation: "hotPulse 1.1s ease-in-out infinite",
                              alignSelf: "flex-start",
                              marginLeft: 0,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "flex-start",
                              width: "max-content",
                              whiteSpace: "nowrap",
                              height: 22,
                              padding: "0 10px",
                              borderRadius: 999,
                              background:
                                hotZone.type === "rare"
                                  ? "rgba(249,115,22,.94)"
                                  : "rgba(16,185,129,.94)",
                              border: "1px solid rgba(255,255,255,.32)",
                              boxShadow: "0 2px 6px rgba(0,0,0,.22)",
                              color: "#fff",
                              fontSize: 11,
                              fontWeight: 900,
                              lineHeight: 1,
                            },
                            children:
                              hotZone.type === "rare"
                                ? `🔥 핫타임 대어 2배 · ${hotZone.leftMin}분`
                                : `💰 핫타임 판매+20% · ${hotZone.leftMin}분`,
                          }),
                      ],
                    }),
                    /* 오른쪽: 우편함·가방·일일 퀘스트·랭킹·설정 아이콘 가로 줄(우측 정렬) */
                    r.jsxs("div", {
                      className: `relative mr-2.5 flex shrink-0 items-start transition-opacity duration-200 ${n === "reel" || n === "boss" ? "pointer-events-none opacity-0" : "opacity-100"}`,
                      style: { zIndex: 5, gap: "clamp(3px, 1.3vw, 6px)" },
                      children: [
                        /* 산타마을 이벤트 버튼: 설정 아이콘 아래 고정, 깜빡임 */
                        santaInfo().on &&
                          r.jsxs("button", {
                            type: "button",
                            "aria-label": e.zone === SANTA_Z ? "산타마을 이벤트" : "산타마을로 가기",
                            /* 산타마을 밖: 바로 이동 / 산타마을 안: 이벤트 창 */
                            onClick: () => (e.zone === SANTA_Z ? setSantaPop(!0) : goSanta()),
                            className: "absolute flex flex-col items-center",
                            /* 너비는 글씨에 맞추고 오른쪽 끝을 설정 아이콘과 맞춤 */
                            /* 깜빡임(확대)은 안쪽 그림·글씨에만: 버튼 자체를 움직이면 아이폰 사파리(화면 zoom)에서 누른 자리가 어긋나 설정이 눌림 */
                            style: { right: 0, top: 58, zIndex: 5, minHeight: 0, padding: 0, background: "none", border: 0 },
                            children: [
                              r.jsx("img", { src: "assets/santa_gift.webp?v=2", alt: "", style: { width: 40, height: 40, objectFit: "contain", pointerEvents: "none", animation: e.xmasFrame ? "none" : "santaBlink 1.1s ease-in-out infinite" } }),
                              r.jsx("span", {
                                className: "font-sans",
                                style: { marginTop: -4, padding: "1px 6px", borderRadius: 999, background: "#e0283a", border: "1.5px solid #fff", color: "#fff", fontSize: 10, fontWeight: 900, lineHeight: "14px", whiteSpace: "nowrap", pointerEvents: "none", transformOrigin: "right center", animation: e.xmasFrame ? "none" : "santaBlink 1.1s ease-in-out infinite" },
                                children: e.xmasFrame ? "🎁 완료" : e.zone === SANTA_Z ? `🎁 ${santaBoxes(e)}/${XMAS_GOAL}` : "산타마을 GO",
                              }),
                            ],
                          }),
                        r.jsxs("button", {
                          "aria-label": "우편함",
                          onClick: () => s("mail"),
                          className:
                            "relative flex h-10 w-10 min-h-0 items-center justify-center rounded-full",
                          style: ln,
                          children: [
                            r.jsxs("svg", {
                              viewBox: "0 0 64 64",
                              style: { width: 20, height: 20 },
                              "aria-hidden": !0,
                              children: [
                                r.jsx("rect", { x: "8", y: "14", width: "48", height: "36", rx: "7", fill: "#fff3cc", stroke: "#1d3a5f", strokeWidth: 2.6, strokeLinejoin: "round" }),
                                r.jsx("path", { d: "M10 18 L32 35 L54 18", fill: "#ffe49e", stroke: "#1d3a5f", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" }),
                                r.jsx("circle", { cx: "32", cy: "34", r: "4.5", fill: "#e0283a", stroke: "#1d3a5f", strokeWidth: 2 }),
                              ],
                            }),
                            r.jsx(ld, { count: unclaimedMailCount(e) }),
                          ],
                        }),
                        r.jsxs("button", {
                          "aria-label": `가방 ${e.bag.length}/${ws}`,
                          onClick: () => s("bag"),
                          className:
                            "relative flex h-10 w-10 min-h-0 items-center justify-center rounded-full",
                          style: ln,
                          children: [
                            r.jsx("img", {
                              src: Ot.bag,
                              alt: "",
                              className: "h-6 w-6 object-contain",
                            }),
                            r.jsx("span", {
                              className:
                                "absolute top-[37px] left-1/2 -translate-x-1/2 rounded-full bg-[#0d2a50] px-1.5 font-sans text-[10px] leading-[14px] font-bold whitespace-nowrap text-white",
                              children: `${e.bag.length}/${ws}`,
                            }),
                            r.jsx(ld, { count: Fg }),
                          ],
                        }),
                        r.jsxs("button", {
                          "aria-label": "일일 퀘스트",
                          onClick: () => s("quest"),
                          className:
                            "relative flex h-10 w-10 min-h-0 items-center justify-center rounded-full",
                          style: ln,
                          children: [
                            r.jsx(cg, { size: 20 }),
                            r.jsx(ld, { count: Zg }),
                          ],
                        }),
                        r.jsxs("button", {
                          "aria-label": "랭킹",
                          onClick: () => (setRankChanged(!1), s("rank")),
                          className:
                            "relative flex h-10 w-10 min-h-0 items-center justify-center rounded-full",
                          style: ln,
                          children: [
                            r.jsx(Vf, { size: 20 }),
                            r.jsx(ld, { count: rankChanged ? 1 : 0 }),
                          ],
                        }),
                        r.jsx("button", {
                          "aria-label": "설정",
                          onClick: () => s("settings"),
                          className:
                            "flex h-10 w-10 min-h-0 items-center justify-center rounded-full",
                          style: ln,
                          children: r.jsx("img", {
                            src: Ot.cog,
                            alt: "",
                            className: "h-6 w-6",
                          }),
                        }),
                      ],
                    }),
                    /* 콤보 피버 배지 (5콤보 이상) */
                    e.combo >= 5 &&
                      r.jsxs("div", {
                        className: "pointer-events-none absolute z-[6]",
                        style: {
                          right: 12,
                          /* 산타 이벤트 중엔 우상단 선물상자 버튼 아래 */
                          top: santaInfo().on ? 122 : 62,
                          padding: "4px 12px",
                          borderRadius: 999,
                          background: "linear-gradient(180deg,#ff8c28 0%,#e03a1e 100%)",
                          border: "2px solid #ffe680",
                          boxShadow: "0 3px 10px rgba(255,100,30,.5)",
                          color: "#ffffff",
                          fontSize: 12,
                          fontWeight: 900,
                          whiteSpace: "nowrap",
                        },
                        children: ["🔥 FEVER ", e.combo, "콤보 · 희귀↑"],
                      }),
                    /* 타이밍 게이지 — 금테 남색 패널 + 4귀퉁이 금리벳 + 산호색 리본 + 선명한 눈금 + 발광 초록 칸 + 카툰 금핀 */
                    (n === "reel" || n === "boss") &&
                      r.jsxs("div", {
                        className:
                          "absolute z-[6] animate-[fadeIn_.2s_ease-out]",
                        style: {
                          left: 12,
                          right: 12,
                          top: "24dvh",
                          padding: "28px 14px 16px",
                          borderRadius: 24,
                          background:
                            "linear-gradient(180deg,#445d8c 0%,#2b3e63 52%,#1d2b48 100%)",
                          border: "2.5px solid #f0cb78",
                          boxShadow:
                            "inset 0 2px 0 rgba(255,255,255,.28), inset 0 -3px 8px rgba(0,0,0,.35), 0 0 0 2px #5c3e10, 0 8px 18px rgba(8,15,40,.5)",
                        },
                        children: [
                          /* 4귀퉁이 금색 리벳 장식 */
                          [
                            { left: 10, top: 10 },
                            { right: 10, top: 10 },
                            { left: 10, bottom: 10 },
                            { right: 10, bottom: 10 },
                          ].map((pos, idx) =>
                            r.jsx(
                              "span",
                              {
                                "aria-hidden": !0,
                                style: {
                                  position: "absolute",
                                  ...pos,
                                  width: 7,
                                  height: 7,
                                  borderRadius: 999,
                                  background: "radial-gradient(circle at 35% 30%, #fff4c2, #e5aa3b 70%, #8f5c10)",
                                  boxShadow: "0 1px 1px rgba(0,0,0,.5)",
                                },
                              },
                              idx,
                            ),
                          ),
                          r.jsx("div", {
                            className: "leading-none whitespace-nowrap",
                            style: {
                              position: "absolute",
                              top: -18,
                              left: "50%",
                              transform: "translateX(-50%)",
                              height: 36,
                              display: "flex",
                              alignItems: "center",
                              padding: "3px 24px 0",
                              borderRadius: 999,
                              background:
                                n === "boss"
                                  ? "linear-gradient(180deg,#ff8b7b 0%,#ee5244 48%,#cc2e22 100%)"
                                  : "linear-gradient(180deg,#ffab82 0%,#f2794e 48%,#db562d 100%)",
                              border: "2.5px solid #f9e2b4",
                              boxShadow:
                                "inset 0 2px 0 rgba(255,255,255,.45), 0 0 0 1.5px #6f3510, 0 4px 8px rgba(40,15,5,.4)",
                              fontSize: 17,
                              ...RIB_TXT,
                            },
                            children:
                              n === "boss"
                                ? "초록 칸에서 공격!"
                                : "초록 칸에서 멈추기!",
                          }),
                          /* 보스전 남은 기회(하트 BOSS_HEARTS개): "초록 칸에서 공격!" 리본 위 (캐릭터 머리 위는 펫과 겹쳐서 옮김) */
                          n === "boss" &&
                            r.jsx("div", {
                              "aria-label": `남은 기회 ${bossHearts}번`,
                              style: {
                                position: "absolute",
                                left: "50%",
                                bottom: "calc(100% + 22px)",
                                transform: "translateX(-50%)",
                                display: "flex",
                                alignItems: "center",
                                whiteSpace: "nowrap",
                                gap: 2,
                                padding: "4px 9px",
                                borderRadius: 999,
                                background: "rgba(13,47,99,.6)",
                                border: "1.5px solid rgba(255,255,255,.5)",
                                boxShadow: "0 2px 6px rgba(0,0,0,.3)",
                                pointerEvents: "none",
                              },
                              children: [
                                r.jsx("span", { className: "font-sans", style: { marginRight: 4, color: "#fff", fontSize: 12, fontWeight: 900 }, children: "기회" }, "l"),
                                ...Array.from({ length: BOSS_HEARTS }, (_, k) =>
                                  r.jsx(
                                    BossHeart,
                                    { on: k < bossHearts, size: 15, lose: k === bossHearts && bossFlash === "miss" },
                                    k,
                                  ),
                                ),
                                r.jsx("span", { className: "font-sans", style: { marginLeft: 4, color: bossHearts <= 1 ? "#ffb4a8" : "#fff", fontSize: 12, fontWeight: 900 }, children: `${bossHearts}/${BOSS_HEARTS}` }, "n"),
                              ],
                            }),
                          r.jsxs("div", {
                            style: { position: "relative", height: 36 },
                            children: [
                              /* 트랙: 금테 베젤 + 진한 남색 홈 + 선명한 눈금 */
                              r.jsxs("div", {
                                style: {
                                  position: "absolute",
                                  inset: 0,
                                  borderRadius: 999,
                                  overflow: "hidden",
                                  background: "linear-gradient(180deg,#0f1a30 0%,#1a2c4d 60%,#223860 100%)",
                                  border: "2.5px solid #f0cb78",
                                  boxShadow: "inset 0 4px 7px rgba(0,0,0,.7), 0 0 0 1.5px #5c3e10",
                                },
                                children: [
                                  ["top", "bottom"].map((side) =>
                                    r.jsx(
                                      "div",
                                      {
                                        style: {
                                          position: "absolute",
                                          left: "5%",
                                          right: "5%",
                                          [side]: 0,
                                          height: 10,
                                          backgroundImage:
                                            "repeating-linear-gradient(90deg, rgba(210,228,255,.48) 0 1.5px, transparent 1.5px 100%), repeating-linear-gradient(90deg, rgba(180,205,245,.28) 0 1.5px, transparent 1.5px 100%)",
                                          backgroundSize: "7.14% 100%, 3.57% 55%",
                                          backgroundRepeat: "repeat-x",
                                          backgroundPosition:
                                            side === "top" ? "0 0, 0 0" : "0 100%, 0 100%",
                                        },
                                      },
                                      side,
                                    ),
                                  ),
                                  r.jsx("div", {
                                    ref: gaugeYellowRef,
                                    style: {
                                      position: "absolute",
                                      top: 0,
                                      bottom: 0,
                                      left: `${50 - ks}%`,
                                      width: `${ks * 2}%`,
                                      borderStyle: "solid",
                                      borderWidth: 0,
                                      borderImageSource: "url(assets/design/gauge_yellow.png)",
                                      borderImageSlice: "0 40 0 40 fill",
                                      borderImageWidth: "0 22px 0 22px",
                                      borderImageRepeat: "stretch",
                                    },
                                  }),
                                  r.jsx("div", {
                                    ref: gaugeGreenRef,
                                    style: {
                                      position: "absolute",
                                      top: 5,
                                      bottom: 5,
                                      left: `${50 - ks * greenK(jd)}%`,
                                      width: `${ks * 2 * greenK(jd)}%`,
                                      borderStyle: "solid",
                                      borderWidth: 0,
                                      borderImageSource: "url(assets/design/gauge_green.png)",
                                      borderImageSlice: "0 40 0 40 fill",
                                      borderImageWidth: "0 18px 0 18px",
                                      borderImageRepeat: "stretch",
                                      filter: "drop-shadow(0 0 6px rgba(60,200,110,.45))",
                                    },
                                  }),
                                  r.jsx("div", {
                                    ref: gaugeShineRef,
                                    style: {
                                      display: "none",
                                    },
                                  }),
                                ],
                              }),
                              /* 바늘: 굵은 카툰 금색 핀 */
                              r.jsx("div", {
                                ref: gaugeNeedleRef,
                                style: {
                                  position: "absolute",
                                  top: -11,
                                  left: "0%",
                                  width: 0,
                                  height: 58,
                                },
                                children: r.jsxs("svg", {
                                  width: 20,
                                  height: 58,
                                  viewBox: "0 0 20 58",
                                  style: {
                                    position: "absolute",
                                    left: -10,
                                    top: 0,
                                    overflow: "visible",
                                    filter: "drop-shadow(0 2px 3px rgba(0,0,0,.55))",
                                  },
                                  children: [
                                    r.jsx("path", {
                                      d: "M7.2 10 L12.8 10 L11.8 51 L10 56.5 L8.2 51 Z",
                                      fill: "#fff0c4",
                                      stroke: "#6f440e",
                                      strokeWidth: 1.6,
                                      strokeLinejoin: "round",
                                    }),
                                    r.jsx("path", {
                                      d: "M9 12 L9.5 49",
                                      stroke: "#ffffff",
                                      strokeWidth: 1.3,
                                      strokeLinecap: "round",
                                    }),
                                    r.jsx("path", {
                                      d: "M2 2 L18 2 L10 13 Z",
                                      fill: "#ffe082",
                                      stroke: "#6f440e",
                                      strokeWidth: 1.6,
                                      strokeLinejoin: "round",
                                    }),
                                    r.jsx("path", {
                                      d: "M10 3 L10 11.5 L16 3 Z",
                                      fill: "#e09f2d",
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
            /* 보스: 선착장 오른쪽 물(찌 자리)에서 솟아오름. 수면 아래는 잘리고 물속에 비친 모습 + 물결 */
            n === "boss" &&
              r.jsxs("div", {
                className: "pointer-events-none absolute text-center",
                style: {
                  zIndex: 3,
                  left: "70%",
                  top: "calc(77% - 158px)",
                  width: 150,
                  transform: "translateX(-50%)",
                },
                children: [
                  r.jsxs("div", {
                    style: { width: 140, margin: "0 auto 4px" },
                    children: [
                      r.jsx("div", {
                        className:
                          "rounded-full px-2 py-0.5 text-[13px] font-bold text-white",
                        style: na,
                        children: Gi,
                      }),
                      r.jsx("div", {
                        className:
                          "mt-1 h-3 overflow-hidden rounded-full border-2 border-white bg-red-900",
                        children: r.jsx("div", {
                          className: "h-full bg-[#e0483e] transition-all",
                          style: { width: `${cd}%` },
                        }),
                      }),
                      /* 보스 체력 숫자: 막대만으로는 얼마 남았는지 헷갈려서 */
                      r.jsx("div", {
                        className: "font-sans",
                        style: { marginTop: 2, color: "#fff", fontSize: 12, fontWeight: 900, textShadow: "0 1px 2px rgba(0,0,0,.6)" },
                        children: `체력 ${Math.max(0, Math.round(cd))}%`,
                      }),
                      /* 남은 시간 */
                      r.jsxs("div", {
                        className: bossLeft <= 5 ? "animate-pulse" : "",
                        style: {
                          margin: "5px auto 0",
                          width: "fit-content",
                          padding: "3px 14px 1px",
                          borderRadius: 999,
                          background: bossLeft <= 5 ? "#c62828" : bossLeft <= 10 ? "#e07a12" : "rgba(13,47,99,.85)",
                          color: "#fff",
                          fontSize: bossLeft <= 5 ? 20 : 17,
                          fontWeight: 900,
                          boxShadow: bossLeft <= 5 ? "0 0 12px rgba(255,80,80,.8)" : "0 2px 4px rgba(0,0,0,.25)",
                          border: "1.5px solid rgba(255,255,255,.8)",
                        },
                        children: ["⏱ ", bossLeft, "초"],
                      }),
                    ],
                  }),
                  /* 보스: 몸 아래쪽이 물결 경계로 물에 잠김 — SVG clipPath 물결 + 다층 포말 + 수면 반사 + 물방울 */
                  r.jsxs("div", {
                    style: { position: "relative", height: 154 },
                    children: [
                      r.jsx("svg", {
                        width: 0,
                        height: 0,
                        style: { position: "absolute" },
                        "aria-hidden": !0,
                        children: r.jsx("defs", {
                          children: r.jsx("clipPath", {
                            id: "bossWaterClip",
                            clipPathUnits: "objectBoundingBox",
                            children: r.jsx("path", {
                              d: "M 0 0 L 1 0 L 1 0.85 Q 0.75 0.87 0.5 0.85 T 0 0.85 Z",
                            }),
                          }),
                        }),
                      }),
                      /* 물속에 비친 몸 (옅고 푸르게, 아래로 갈수록 사라짐) */
                      r.jsx("div", {
                        "aria-hidden": !0,
                        style: {
                          position: "absolute", left: 0, right: 0, top: 120, height: 32, overflow: "hidden",
                          opacity: 0.34,
                          WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,.9), transparent)",
                          maskImage: "linear-gradient(180deg, rgba(0,0,0,.9), transparent)",
                        },
                        children: r.jsx("div", {
                          style: {
                            position: "absolute",
                            left: 0,
                            top: -116,
                            width: 150,
                            transform: "scale(-1, -0.5)",
                            transformOrigin: "50% 85%",
                          },
                          children: r.jsx("div", {
                            className: "boss-rise",
                            children: r.jsx("img", {
                              src: u === "hit" ? y3 : b3,
                              alt: "",
                              className: "animate-[bob_2.2s_ease-in-out_infinite]",
                              style: {
                                display: "block",
                                width: 150,
                                maxWidth: "none",
                                filter: "sepia(.4) hue-rotate(165deg) saturate(1.3) brightness(.72) blur(0.6px)",
                              },
                            }),
                          }),
                        }),
                      }),
                      /* 수면 위 몸 (물결 모양 clipPath로 선명하게 잠김) */
                      r.jsx("div", {
                        style: {
                          position: "absolute",
                          left: 0,
                          right: 0,
                          top: 0,
                          height: 150,
                          clipPath: "url(#bossWaterClip)",
                        },
                        children: r.jsx("div", {
                          style: {
                            position: "absolute",
                            left: 0,
                            top: 4,
                            width: 150,
                            transform: "scaleX(-1)",
                          },
                          children: r.jsx("div", {
                            className: "boss-rise",
                            children: r.jsx("img", {
                              src: u === "hit" ? y3 : b3,
                              alt: Gi,
                              className: "animate-[bob_2.2s_ease-in-out_infinite]",
                              style: {
                                display: "block",
                                width: 150,
                                maxWidth: "none",
                                filter: u === "hit"
                                  ? "drop-shadow(0 0 10px rgba(255,90,60,.85)) brightness(1.12)"
                                  : "drop-shadow(0 3px 6px rgba(10,35,70,.3))",
                              },
                            }),
                          }),
                        }),
                      }),
                      /* 두 번째 시안 스타일: 달팽이 밑단 굴곡을 빈틈없이 감싸는 물보라 포말 + 물방울 + 아래쪽 물결 호 */
                      r.jsxs("svg", {
                        "aria-hidden": !0,
                        viewBox: "0 0 160 36",
                        style: { position: "absolute", left: "50%", top: 114, width: 160, height: 36, transform: "translateX(-50%)", overflow: "visible" },
                        children: [
                          /* 뒤쪽 옅은 물결 호 (반사 아래를 감싸는 얇은 윤슬) */
                          r.jsx("path", {
                            d: "M16 21 Q48 30 80 28 Q114 29 144 20",
                            fill: "none",
                            stroke: "rgba(210,245,255,0.5)",
                            strokeWidth: 1.5,
                            strokeLinecap: "round",
                          }),
                          r.jsx("path", {
                            d: "M36 28 Q64 34 90 33 Q116 32 134 26",
                            fill: "none",
                            stroke: "rgba(235,252,255,0.45)",
                            strokeWidth: 1.2,
                            strokeLinecap: "round",
                          }),
                          /* 몸과 빈틈없이 맞닿는 선명한 흰 물보라 띠 (20..140 범위로 몸 윤곽에 밀착) */
                          r.jsx("path", {
                            d: "M20 12 Q26 7 34 11 Q42 6 51 11 Q60 7 70 11 Q80 6 90 11 Q100 7 110 11 Q120 6 129 11 Q136 8 140 12 Q134 17 120 16 Q104 19 88 16 Q72 19 56 16 Q38 18 26 15 Q20 16 20 12 Z",
                            fill: "rgba(240,251,255,0.92)",
                            stroke: "rgba(135,205,240,0.65)",
                            strokeWidth: 0.9,
                            strokeLinejoin: "round",
                          }),
                          /* 작은 튀는 물방울들 */
                          ...[
                            [17, 9, 1.4], [24, 5, 1.7], [38, 6, 1.2], [62, 7, 1.3],
                            [96, 6, 1.4], [118, 5, 1.7], [131, 7, 1.3], [143, 9, 1.5],
                          ].map(([cx, cy, rad], idx) =>
                            r.jsx("circle", {
                              cx, cy, r: rad,
                              fill: "rgba(245,253,255,0.92)",
                            }, "sp" + idx),
                          ),
                        ],
                      }),
                      ...[-50, -28, -8, 12, 32, 52].map((dx, k) =>
                        r.jsx("span", {
                          "aria-hidden": !0,
                          className: "boss-drop",
                          style: { left: `calc(50% + ${dx}px)`, bottom: 26, "--dx": `${dx * 0.72}px`, "--dy": `${-52 - (k % 3) * 18}px`, animationDelay: `${(k % 2) * 0.05}s` },
                        }, k),
                      ),
                    ],
                  }),
                ],
              }),
            r.jsx("div", {
              ref: C,
              className: "absolute z-[2]",
              style: {
                left: `${Rr.x}%`,
                bottom: `${Rr.bottomPct}%`,
                height: `${we[e.char].boxH}%`,
                aspectRatio: `${we[e.char].aspect}`,
                transform: `translateX(-${we[e.char].bodyCx}%)`,
              },
              children: [
                /* 발밑 그림자 — 하나의 두툼한 흐린 타원. 높이가 다른 두 발이 모두 안에 들어가게 살짝 위로 */
                r.jsx("div", {
                  "aria-hidden": !0,
                  style: {
                    position: "absolute",
                    left: `${we[e.char].bodyCx}%`,
                    bottom: 0,
                    width: "52%",
                    height: "9%",
                    transform: "translate(-50%, 28%)",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(ellipse at 50% 55%, rgba(25,15,5,.5) 0%, rgba(25,15,5,.32) 45%, rgba(25,15,5,0) 72%)",
                    filter: "blur(2px)",
                    pointerEvents: "none",
                  },
                }),
                r.jsx("div", {
                className: `relative h-full ${n === "casting" ? "origin-bottom animate-[cast_.5s_ease-in-out]" : n === "bite" ? "origin-bottom animate-[wiggle_.3s_ease-in-out_infinite]" : ""}`,
                children: [
                /* 낚싯대 끝 표시점 — 캐릭터 애니메이션과 같이 움직임 */
                r.jsx("div", {
                  ref: rodTipRef,
                  "aria-hidden": !0,
                  style: {
                    position: "absolute",
                    left: `${we[e.char].tipX * 100}%`,
                    top: `${we[e.char].tipY * 100}%`,
                    width: 0,
                    height: 0,
                    pointerEvents: "none",
                  },
                }),
                r.jsx("div", {
                  className: "relative z-[2] h-full",
                  children: r.jsx(sn, {
                    char: e.char,
                    equip: eb,
                    alt: `${Ss.role} ${Ss.name}`,
                    coordi: Cd
                      ? { img: Cd, hat: !0 }
                      : fn && Ed
                        ? {
                            img: Ed,
                            hat: fn.hat,
                            pad: Yn(fn.id, e.char, fn.hat),
                          }
                        : void 0,
                  }),
                }),
                ],
              }),
              ],
            }),
            Hr &&
              petGift &&
              n !== "reel" &&
              n !== "boss" &&
              r.jsx("button", {
                /* 펫 선물 상자: 펫 오른쪽에서 통통 튐. 누르면 받기 */
                "aria-label": "펫이 물어온 선물 받기",
                onClick: takePetGift,
                className: "absolute z-[6]",
                style: { animation: "pop .4s ease-out",
                  left: 84,
                  /* 하양이(펫)와 세로 가운데 맞춤 */
                  top: `calc(69% + ${petShift}% + ${18 - Dr - 56}px)`,
                  width: 44,
                  height: 44,
                  border: "none",
                  background: "transparent",
                  padding: 0,
                },
                children: r.jsxs("span", {
                  style: { position: "relative", display: "block", filter: "drop-shadow(0 2px 3px rgba(0,0,0,.35))", animation: "petGiftBob 1.1s ease-in-out infinite" },
                  children: [
                    r.jsx("span", {
                      /* Tailwind는 미리 컴파일돼 새 animate-[] 클래스가 무시됨 → 인라인 animation */
                      style: { display: "block", transformOrigin: "50% 85%", animation: "petGiftShake 1.4s ease-in-out infinite" },
                      children: r.jsx(PetGiftBox, { size: 44 }),
                    }),
                    r.jsx("span", {
                      style: {
                        position: "absolute",
                        right: -4,
                        top: -2,
                        minWidth: 18,
                        height: 18,
                        borderRadius: 999,
                        background: "#e0483e",
                        color: "#fff",
                        fontSize: 12,
                        fontWeight: 900,
                        lineHeight: "18px",
                        border: "2px solid #fff",
                      },
                      children: "!",
                    }),
                  ],
                }),
              }),
            Hr &&
              r.jsx("div", {
                /* 펫: 캐릭터 머리 위 왼쪽(얼굴과 안 겹치게), 말풍선 바로 아래 */
                className: "pet-wrap absolute left-2.5 z-[5] w-[80px]",
                style: { top: `calc(69% + ${petShift}% + ${18 - Dr - 58}px)` },
                children: r.jsx(ed, {
                  src: td[Hr.id] ?? "",
                  name: Hr.name,
                  signal: q,
                  flip: !0,
                  speaking: g && n !== "reel" && n !== "boss",
                  speechNonce: k,
                }),
              }),
            r.jsx("div", {
              ref: gd,
              "aria-hidden": !0,
              className: "pointer-events-none absolute inset-0 z-[1]",
            }),
            A &&
              n !== "boss" &&
              r.jsxs("svg", {
                className: "pointer-events-none absolute inset-0",
                style: { zIndex: 4 },
                width: A.w,
                height: A.h,
                viewBox: `0 0 ${A.w} ${A.h}`,
                "aria-hidden": !0,
                children: [
                  la &&
                    r.jsx("path", {
                      ref: md,
                      d: "",
                      fill: "none",
                      stroke: la.color,
                      /* 효과 줄도 기본 줄처럼 가늘게: 번짐 폭·빛 번짐을 줄임 (예전 2.4 + 그림자 3px 은 굵어 보였음) */
                      strokeWidth: "1.3",
                      strokeLinecap: "round",
                      opacity: "0.16",
                      style: { mixBlendMode: "screen" },
                    }),
                  r.jsx("path", {
                    ref: pd,
                    d: "",
                    fill: "none",
                    stroke: la?.lineColor ?? "rgba(255,255,255,0.45)",
                    strokeWidth: "0.75",
                    strokeLinecap: "round",
                    className:
                      la?.id === "fx_line_rainbow"
                        ? "animate-[fxHue_3.2s_linear_infinite]"
                        : void 0,
                    style: la
                      ? { filter: `drop-shadow(0 0 1px ${la.color})`, opacity: 0.9 }
                      : void 0,
                  }),
                  /* 낚싯대 끝 흰 점은 뺌(거슬림) */
                ],
              }),
            la &&
              n !== "boss" &&
              r.jsx("div", {
                ref: bd,
                "aria-hidden": !0,
                className: "pointer-events-none absolute inset-0",
                style: { zIndex: 4 },
                children: [0, 1, 2, 3, 4].map((v) =>
                  r.jsx(
                    "img",
                    {
                      src: la.particle,
                      alt: "",
                      draggable: !1,
                      className:
                        "absolute top-0 left-0 w-[13px] select-none will-change-transform",
                      style: {
                        maxWidth: "none",
                        opacity: 0,
                        filter: `drop-shadow(0 0 5px ${la.color})`,
                      },
                    },
                    v,
                  ),
                ),
              }),
            /* 물그림자: 입질 1.5초 전부터 물고기 그림자가 찌 쪽으로 다가온다 */
            fd > 0 &&
              un &&
              n === "waiting" &&
              r.jsx(
                "div",
                {
                  "aria-hidden": !0,
                  className: "pointer-events-none absolute z-[1]",
                  style: { left: `${un.x}%`, top: `${un.y}%` },
                  children: r.jsx("span", {
                    className: "fish-shadow",
                    style: {
                      animationDelay: `${Math.max(0, waitPlan.current.biteAt - waitPlan.current.start - 1500)}ms`,
                    },
                  }),
                },
                `shadow-${fd}`,
              ),
            fd > 0 &&
              un &&
              n === "waiting" &&
              r.jsxs(
                "div",
                {
                  "aria-hidden": !0,
                  className: "pointer-events-none absolute z-[1]",
                  style: { left: `${un.x}%`, top: `${un.y}%` },
                  children: [
                    $i?.splash &&
                      r.jsx("img", {
                        src: $i.splash,
                        alt: "",
                        draggable: !1,
                        className:
                          "absolute top-0 left-0 animate-[fxSplash_.95s_ease-out_forwards] select-none",
                        /* 착수 고리 그림(투명 배경, 384x240). 고리가 가장자리에 있어서 가장자리 흐림 마스크는 뺌 */
                        style: {
                          width: 104,
                          maxWidth: "none",
                        },
                      }),
                    r.jsx("span", {
                      className:
                        "absolute top-0 left-0 h-5 w-14 animate-[splashRing_.9s_ease-out_forwards]",
                      /* 가운데 맞춤은 애니메이션(translate -50%)이 한다. 클래스로 또 옮기면 왼쪽 위로 밀림 */
                      style: {
                        borderRadius: "50%",
                        background: $i
                          ? `radial-gradient(ellipse at 50% 50%, transparent 38%, ${$i.color}66 64%, transparent 82%)`
                          : "radial-gradient(ellipse at 50% 50%, transparent 38%, rgba(200,242,255,.72) 64%, transparent 82%)",
                      },
                    }),
                    r.jsx("span", {
                      className:
                        "absolute top-0 left-0 h-5 w-14 animate-[splashRing_.9s_ease-out_.18s_forwards] opacity-0",
                      style: {
                        borderRadius: "50%",
                        background:
                          "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(235,250,255,.55) 68%, transparent 85%)",
                      },
                    }),
                    [-16, -6, 5, 15].map((v, M) =>
                      r.jsx(
                        "span",
                        {
                          className:
                            "absolute h-1.5 w-1.5 animate-[splashDrop_.55s_ease-out_forwards] rounded-full bg-white shadow",
                          style: {
                            left: v,
                            top: -4,
                            animationDelay: `${M * 0.05}s`,
                          },
                        },
                        M,
                      ),
                    ),
                  ],
                },
                fd,
              ),
            n !== "boss" &&
              r.jsxs("div", {
                ref: hd,
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute top-0 left-0 h-[18px] w-[18px] will-change-transform",
                style: { transform: "translate(-100px, -100px)", zIndex: 6 },
                children: r.jsx("div", {
                  /* 입질 "!" 때는 화면 전체 대신 찌와 "!"만 살짝 흔듦 (바깥 상자는 위치 이동에 transform을 써서 안쪽 상자를 흔듦) */
                  className: "absolute inset-0",
                  style: n === "bite" ? { animation: "biteShake 0.3s ease-in-out 2" } : void 0,
                  children: [
                  n === "bite" &&
                    r.jsx("div", {
                      className:
                        "absolute left-1/2 flex -translate-x-1/2 animate-bounce items-center justify-center rounded-full",
                      style: {
                        top: -54,
                        width: 44,
                        height: 44,
                        border: "3px solid #ffffff",
                        background:
                          "linear-gradient(180deg, #ffe95a 0%, #ff9d1c 100%)",
                        boxShadow:
                          "0 4px 10px rgba(10,15,40,0.45), 0 0 16px rgba(255,220,70,0.9)",
                      },
                      children: r.jsxs("svg", {
                        viewBox: "0 0 24 24",
                        style: { width: 26, height: 26 },
                        children: [
                          r.jsx("rect", {
                            x: "9.5",
                            y: "3",
                            width: "5",
                            height: "12",
                            rx: "2.5",
                            fill: "#6b1508",
                          }),
                          r.jsx("circle", {
                            cx: "12",
                            cy: "19",
                            r: "2.6",
                            fill: "#6b1508",
                          }),
                        ],
                      }),
                    }),
                  (n === "waiting" || n === "bite" || n === "reel") && un && !Cr
                    ? r.jsxs(r.Fragment, {
                        children: [
                          /* 찌 반사 (수면 아래 흐린 비침) */
                          r.jsx("span", {
                            "aria-hidden": !0,
                            className:
                              "absolute left-1/2 block -translate-x-1/2 overflow-hidden",
                            style: {
                              top: 11 + bobD,
                              width: bobCfg ? bobW : 22,
                              height: bobCfg ? 13 : 11,
                              opacity: 0.24,
                              filter: "blur(0.6px)",
                            },
                            children: r.jsx("img", {
                              src: Ar,
                              alt: "",
                              className: "block -scale-y-100 object-contain",
                              style: {
                                width: bobCfg ? bobW : 22,
                                height: bobCfg ? bobCfg.h : 22,
                                WebkitMaskImage:
                                  "linear-gradient(to bottom, #000 0%, transparent 75%)",
                                maskImage:
                                  "linear-gradient(to bottom, #000 0%, transparent 75%)",
                                maxWidth: "none",
                              },
                            }),
                          }),
                          /* 수면 파문 (얇은 선 대신 부드러운 수면 빛 퍼짐) */
                          r.jsx("span", {
                            className:
                              "absolute left-1/2 block animate-[ripplePulse_1.6s_ease-out_infinite] rounded-[50%]",
                            style: {
                              top: 12 + bobD,
                              width: bobCfg ? Math.max(44, bobW + 14) : 38,
                              height: 11,
                              background: dn
                                ? `radial-gradient(ellipse at 50% 50%, ${dn.color}55 0%, ${dn.color}18 55%, transparent 78%)`
                                : "radial-gradient(ellipse at 50% 50%, rgba(175,235,255,0.42) 0%, rgba(110,195,255,0.14) 55%, transparent 78%)",
                            },
                          }),
                          r.jsx("span", {
                            className:
                              "absolute left-1/2 block animate-[ripplePulse_1.6s_ease-out_.5s_infinite] rounded-[50%]",
                            style: {
                              top: 12 + bobD,
                              width: bobCfg ? Math.max(30, bobW) : 26,
                              height: 7,
                              background:
                                "radial-gradient(ellipse at 50% 50%, rgba(220,248,255,0.48) 0%, transparent 74%)",
                            },
                          }),
                          /* 찌 본체 (기존 18px 대비 약 20% 확대): 아래쪽이 물속으로 부드럽게 잠기도록 마스크 처리 */
                          r.jsx("span", {
                            className: bobCfg ? "absolute left-1/2 block" : "absolute left-1/2 block -translate-x-1/2",
                            style: bobCfg
                              ? { top: -1, width: bobW, height: bobCfg.h, transform: `translateX(-${bobCfg.tx * 100}%)` }
                              : { top: -3, width: 24, height: 22 },
                            children: r.jsx("img", {
                              src: Ar,
                              alt: "",
                              /* 입질 흔들림은 찌 전체(줄 끝 포함)를 움직이는 쪽에서 한다 — 그림만 따로 움직이면 줄과 떨어져 보임 */
                              className: "block h-full w-full object-contain",
                              style: {
                                WebkitMaskImage:
                                  "linear-gradient(to bottom, #000 0%, #000 54%, rgba(0,0,0,0.42) 68%, transparent 84%)",
                                maskImage:
                                  "linear-gradient(to bottom, #000 0%, #000 54%, rgba(0,0,0,0.42) 68%, transparent 84%)",
                                maxWidth: "none",
                              },
                            }),
                          }),
                          /* 은은한 수면 윤슬 (딱딱한 원형띠 대신 부드러운 반짝임 호) */
                          r.jsx("span", {
                            "aria-hidden": !0,
                            className:
                              "absolute left-1/2 block -translate-x-1/2 rounded-[50%]",
                            style: {
                              top: 10 + bobD,
                              width: bobCfg ? Math.max(30, bobW) : 24,
                              height: 5,
                              background:
                                "radial-gradient(ellipse at 50% 80%, rgba(220,248,255,0.55) 0%, transparent 72%)",
                              filter: "blur(0.4px)",
                            },
                          }),
                        ],
                      })
                    : r.jsx("img", {
                        src: Ar,
                        alt: "",
                        className: "block object-contain",
                        style: {
                          width: bobCfg ? 26 : 22,
                          height: bobCfg ? 26 : 22,
                          transform: bobCfg ? "translate(-4px, -2px)" : "translate(-2px, -2px)",
                          maxWidth: "none",
                          filter: dn
                            ? `drop-shadow(0 0 5px ${dn.color})`
                            : void 0,
                        },
                      }),
                ],
                }),
              }),
            !1 /* 콤보 배지는 화면에서 뺌 — 물고기 카드에만 표시 */ &&
              r.jsx("div", {
                className: "absolute left-2.5 z-[6]",
                style: { top: `calc(54% - ${Dr}px)` },
                children: r.jsxs("span", {
                  className:
                    "rounded-full bg-[#f07300] px-3 py-1 text-[14px] font-bold text-white",
                  style: { boxShadow: "0 2px 6px rgba(10,30,60,.18)" },
                  children: [e.combo, "콤보!"],
                }),
              }),
            /* Perfect/Good/Miss 글씨 — 물고기 카드 바로 위에 붙어서 뜬다 */
            jt &&
              r.jsx(
                "div",
                {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute inset-x-4 text-center leading-none font-display",
                  /* 판정 글씨: 보스전은 게이지 바로 아래, 낚시는 물고기 카드 바로 위.
                     굵은 Jua + 등급색 채움 + 진한 외곽선(글자 뒤) + 아래 두께 그림자 */
                  style: { zIndex: 13,
                    top: n === "boss" ? "calc(24dvh + 160px)" : "calc(38% - 56px)",
                    zIndex: 13,
                    animation: `reelPop ${jt.long ? 3.2 : jt.sub ? 1.9 : 0.95}s ease-out forwards`,
                    /* 판정 글씨: 쿠키런 Bold (Perfect!·Good!·Miss 글자만 담은 웹폰트) */
                    fontFamily: '"CookieRunJudge", "Jua", sans-serif',
                    fontSize: jt.kind === "perfect" ? 42 : 36,
                    fontWeight: 700,
                    letterSpacing: 0.5,
                    paintOrder: "stroke fill",
                    /* Perfect = 초록, Good = 노랑, Miss = 빨강 */
                    color: jt.kind === "perfect" ? "#8dffb0" : jt.kind === "good" ? "#ffe066" : "#ff9a9a",
                    WebkitTextStroke: `6px ${jt.kind === "perfect" ? "#0f5e33" : jt.kind === "good" ? "#9a4a06" : "#7a1c1c"}`,
                    textShadow:
                      jt.kind === "perfect"
                        ? "0 4px 0 #0a4223, 0 0 18px rgba(120,255,170,.7)"
                        : jt.kind === "good"
                          ? "0 4px 0 #6b3204, 0 0 14px rgba(255,214,90,.55)"
                          : "0 4px 0 #551212",
                  },
                  children: jt.sub
                    ? [
                        jt.text,
                        /* 놓친 이유 한 줄: 흰 알약 */
                        r.jsx("div", {
                          className: "mx-auto mt-2 w-max font-sans",
                          style: {
                            fontSize: 14,
                            fontWeight: 800,
                            padding: "5px 12px",
                            borderRadius: 999,
                            color: "#7a1c1c",
                            background: "rgba(255,255,255,.92)",
                            WebkitTextStroke: 0,
                            textShadow: "none",
                            letterSpacing: 0,
                            boxShadow: "0 2px 6px rgba(20,30,50,.25)",
                          },
                          children: jt.sub,
                        }, "sub"),
                      ]
                    : jt.text,
                },
                jt.nonce,
              ),
            n === "result" &&
              R &&
              r.jsx("div", {
                className:
                  "absolute inset-x-0 z-[12] flex justify-center px-6",
                /* 하단 정렬: 낚시하기 버튼 바로 위에 카드 아래쪽을 붙임. 기록·콤보 줄이 늘면 위로 커져서 버튼을 가리지 않음 */
                style: { bottom: 96 },
                children: r.jsxs("button", {
                  "aria-label": "결과 카드 닫기",
                  onClick: () => {
                    (T(null), i("idle"));
                  },
                  className:
                    "relative w-full animate-[pop_.35s_ease-out] rounded-[26px] text-center",
                  style: { maxWidth: 264,
                    padding: "16px 14px 12px",
                    background: "linear-gradient(180deg, #fffdf8 0%, #f5ebd4 100%)",
                    /* 테두리 색 = 도감 카드와 같은 등급색(ss). 잡동사니는 회색, 그 밖의 보상은 기본 금색. 에픽 이상은 같은 색 바깥 빛 */
                    border: `3px solid ${R.grade ? ss[R.grade] : R.junk ? "#94a3b8" : "#f0cb78"}`,
                    boxShadow: `inset 0 2px 0 rgba(255,255,255,.9), 0 0 0 2px ${R.grade || R.junk ? "rgba(20,30,50,.55)" : "#6b4714"}, 0 8px 20px rgba(10,25,55,.35)${["에픽", "전설", "신화"].includes(R.grade) ? `, 0 0 18px ${ss[R.grade]}99` : ""}`,
                  },
                  children: [
                    /* 상단 등급/결과 리본 */
                    r.jsx("span", {
                      className: "leading-none whitespace-nowrap",
                      style: {
                        position: "absolute",
                        top: -13,
                        left: "50%",
                        transform: "translateX(-50%)",
                        height: 26,
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "2px 14px 0",
                        borderRadius: 999,
                        background: R.grade
                          ? ss[R.grade]
                          : "linear-gradient(180deg,#f7a07a 0%,#e2633c 100%)",
                        border: "2px solid #fff3d6",
                        boxShadow: "0 2px 0 rgba(0,0,0,.25)",
                        fontSize: 13,
                        color: "#fff",
                        fontWeight: 900,
                        WebkitTextStroke: "2px rgba(25,20,15,.65)",
                        paintOrder: "stroke fill",
                      },
                      children: R.gradeLabel ?? R.grade ?? "낚시 결과",
                    }),
                    /* 물고기/보상 아이콘 + 수면 광채 배경 */
                    r.jsxs("div", {
                      className: "relative mx-auto flex items-center justify-center overflow-hidden rounded-2xl",
                      style: {
                        width: "100%",
                        height: 132,
                        background:
                          "radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(190,230,250,.75) 65%, rgba(155,212,245,.55) 100%)",
                        border: "1.5px solid #c5e1f2",
                        boxShadow: "inset 0 2px 5px rgba(255,255,255,.8)",
                      },
                      children: [
                        R.icon,
                      ],
                    }),
                    r.jsx("div", {
                      className: "mt-1.5 text-[18px] leading-tight font-black",
                      style: { color: "#1d3252" },
                      children: R.title,
                    }),
                    r.jsx("div", {
                      className: "mt-1 flex flex-col gap-0.5",
                      children: R.lines.map((v, M) =>
                        r.jsx(
                          "div",
                          /^🏆 /.test(v)
                            ? {
                                /* 신기록 뱃지: 금색. 콤보 뱃지와 겹치지 않게 위아래 여백 */
                                className: "my-1.5 flex justify-center",
                                children: r.jsx("span", {
                                  className: "font-sans font-bold",
                                  style: { animation: "pop .45s ease-out",
                                    fontSize: 13,
                                    padding: "3px 12px",
                                    borderRadius: 999,
                                    color: "#5c3a00",
                                    background: "linear-gradient(180deg,#fff2a8,#f5c542)",
                                    border: "1.5px solid #c8901a",
                                    boxShadow: "0 2px 0 #b07a10",
                                  },
                                  children: v,
                                }),
                              }
                            : /^🎒 /.test(v)
                            ? {
                                /* 판매 안내: 코인은 가방에서 팔아야 들어옴 */
                                className: "my-1 flex justify-center",
                                children: r.jsx("span", {
                                  className: "font-sans font-bold",
                                  style: {
                                    fontSize: 12.5,
                                    padding: "3px 11px",
                                    borderRadius: 999,
                                    color: "#6b4714",
                                    background: "#fff4d6",
                                    border: "1.5px solid #f0cb78",
                                  },
                                  children: v,
                                }),
                              }
                            : /^콤보 /.test(v)
                            ? {
                                /* 콤보: 안내 글씨(버튼처럼 보이지 않게 배경·테두리 없이 파란 굵은 글씨) */
                                className: "font-sans font-black",
                                style: { fontSize: 13, color: "#1f74d8" },
                                children: `🔥 ${v}`,
                              }
                            : {
                                className:
                                  "font-sans text-[12px] font-bold text-slate-600",
                                children: v,
                              },
                          M,
                        ),
                      ),
                    }),
                    r.jsx("div", {
                      className: "mt-1.5 font-sans text-[10px] font-bold text-amber-700/70",
                      children: "터치해서 닫기",
                    }),
                  ],
                }),
              }),
            g &&
              n !== "reel" &&
              n !== "boss" &&
              n !== "result" &&
              !jt &&
              r.jsx(
                "div",
                {
                  className: "pet-bubble absolute z-[6]",
                  style: Hr
                    ? {
                        left: 12,
                        width: "max-content",
                        maxWidth: 210,
                        bottom: `min(calc(31% - ${petShift}% + ${Dr + 64}px), calc(100% - 210px))`,
                      }
                    : {
                        left: `max(${Math.max(30, Rr.x)}%, 108px)` /* 좁은 폰에서 말풍선이 왼쪽 밖으로 잘리지 않게 */,
                        transform: "translateX(-50%)",
                        width: "max-content",
                        maxWidth: 196,
                        bottom: `calc(${Rr.bottomPct}% + 22%)`,
                      },
                  children: r.jsxs("div", {
                    className: "relative animate-[pop_.25s_ease-out]",
                    style: {
                      filter: "drop-shadow(0 2px 8px rgba(10,30,60,.12))",
                      opacity: 0.94,
                    },
                    children: [
                      r.jsx("div", {
                        className:
                          "rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug font-bold",
                        style: {
                          color: Le,
                          background: "#fff",
                          whiteSpace: "normal",
                          wordBreak: "keep-all",
                        },
                        children: b,
                      }),
                      r.jsx("span", {
                        "aria-hidden": !0,
                        className: "absolute -bottom-[6px] h-[11px] w-[13px]",
                        style: Hr
                          ? {
                              left: 18,
                              clipPath: "polygon(0 0, 100% 0, 30% 100%)",
                              background: "#fff",
                            }
                          : {
                              left: "50%",
                              transform: "translateX(-50%)",
                              clipPath: "polygon(0 0, 100% 0, 45% 100%)",
                              background: "#fff",
                            },
                      }),
                    ],
                  }),
                },
                k,
              ),
            r.jsxs("div", {
              /* 낚시하기 버튼: 화면 가운데 아래. 왼쪽 보스 링, 오른쪽 특수 미끼 */
              className: "absolute bottom-2.5 z-[8] flex items-center",
              style: {
                width: "92%",
                maxWidth: 390,
                left: "50%",
                transform: "translateX(-50%)",
                gap: 10,
              },
              children: (() => {
                let side = n === "idle" || n === "result" || n === "casting" || n === "waiting",
                  full = e.bossGauge >= 20,
                  pct = full ? 1 : Math.min(1, e.bossGauge / 20),
                  ring = (c, deg) =>
                    `conic-gradient(${c} ${deg}deg, rgba(255,255,255,.18) ${deg}deg 360deg)`,
                  round = {
                    position: "relative",
                    width: 56,
                    height: 56,
                    flexShrink: 0,
                    borderRadius: 999,
                    marginBottom: 11,
                  },
                  hole = (bg, bd) => ({
                    position: "absolute",
                    inset: 4,
                    borderRadius: 999,
                    background: bg,
                    border: bd,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }),
                  badge = (txt, bg) =>
                    r.jsx("span", {
                      className: "font-sans font-bold text-white",
                      style: {
                        position: "absolute",
                        right: -4,
                        top: -4,
                        minWidth: 20,
                        height: 20,
                        padding: "0 5px",
                        borderRadius: 999,
                        background: bg,
                        border: "2px solid #fff",
                        fontSize: 11,
                        lineHeight: "16px",
                        textAlign: "center",
                      },
                      children: txt,
                    }),
                  spacer = r.jsx("div", { style: { ...round, visibility: "hidden" } }),
                  bossBtn = side
                    ? r.jsxs("button", {
                        "aria-label": "보스전",
                        onClick: () => (n === "idle" || n === "result") && ob(),
                        className: full ? "boss-ready" : void 0,
                        style: {
                          ...round,
                          background: ring(full ? "#ffd23e" : "#f5b301", pct * 360),
                          boxShadow: full
                            ? "0 0 14px rgba(255,210,62,.9), 0 3px 0 #082248"
                            : "0 3px 0 #082248, 0 4px 8px rgba(0,20,50,.3)",
                        },
                        children: [
                          r.jsx("div", {
                            style: hole("linear-gradient(180deg,#1d4f8f,#0d2f63)", "2px solid #f3dfc0"),
                            children: r.jsx("img", {
                              src: b3,
                              alt: "",
                              draggable: !1,
                              style: { width: "118%", maxWidth: "none", marginTop: 8, filter: full ? void 0 : "saturate(.75)" },
                            }),
                          }),
                          badge(full ? "!" : `${e.bossGauge}`, full ? "#e0483e" : "#0d2f63"),
                        ],
                      })
                    : spacer,
                  baitBtn =
                    /* 특수 미끼가 0개여도 버튼은 항상 보임(0으로 표기). 0개면 켤 수 없고 안내만 */
                    side
                      ? r.jsxs("button", {
                          "aria-label": `특수 미끼 ${z ? "끄기" : "켜기"} (${e.specialBait}개)`,
                          "aria-pressed": !!z,
                          onClick: () =>
                            e.specialBait > 0 || z ? G(!z) : (Snd("tap"), c("bait"), s("shop")),
                          style: {
                            ...round,
                            background: z ? "conic-gradient(#e879f9, #a855f7, #e879f9)" : "#f3dfc0",
                            boxShadow: z
                              ? "0 0 14px rgba(217,70,239,.85), 0 3px 0 #082248"
                              : "0 3px 0 #082248, 0 4px 8px rgba(0,20,50,.3)",
                          },
                          children: [
                            r.jsx("div", {
                              style: hole(
                                z ? "linear-gradient(180deg,#7e22ce,#4c1d95)" : "linear-gradient(180deg,#1d4f8f,#0d2f63)",
                                void 0,
                              ),
                              children: [
                                r.jsx("span", {
                                  style: { display: "block", marginTop: 8, filter: e.specialBait > 0 ? void 0 : "grayscale(.7) opacity(.6)" },
                                  children: r.jsx(rg, { size: 40, purple: !0 }),
                                }),
                                /* 버튼 안 작은 글씨 */
                                r.jsx("span", {
                                  className: "font-sans",
                                  style: {
                                    position: "absolute",
                                    top: 8,
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    fontSize: 9,
                                    fontWeight: 900,
                                    color: "#fff",
                                    WebkitTextStroke: "2px rgba(20,10,40,.7)",
                                    paintOrder: "stroke fill",
                                    whiteSpace: "nowrap",
                                    lineHeight: 1,
                                    pointerEvents: "none",
                                  },
                                  children: "특수",
                                }),
                              ],
                            }),
                            badge(e.specialBait > 99 ? "99+" : `${e.specialBait}`, z ? "#a21caf" : "#0d2f63"),
                            r.jsx("span", {
                              className: "font-sans font-bold",
                              style: {
                                position: "absolute",
                                left: "50%",
                                bottom: -8,
                                transform: "translateX(-50%)",
                                padding: "1px 6px",
                                borderRadius: 999,
                                fontSize: 10,
                                color: "#fff",
                                background: z ? "#a21caf" : "#0d2f63",
                                whiteSpace: "nowrap",
                              },
                              children: z ? "ON" : "OFF",
                            }),
                          ],
                        })
                      : spacer;
                return [
                  bossBtn,
                  r.jsx("div", {
                    style: { flex: 1, minWidth: 0 },
                    children:
                      n === "bite"
                        ? r.jsx($f, { label: "당기기!", onClick: lb, tone: "red" })
                        : n === "reel"
                          ? r.jsx($f, { label: "멈추기!", onClick: Od, tone: "green" })
                          : n === "boss"
                            ? r.jsx($f, { label: "공격!", onClick: Od, tone: "red" })
                            : r.jsx($f, {
                                label:
                                  n === "waiting"
                                    ? "기다리는 중…"
                                    : n === "casting"
                                      ? "던지는 중…"
                                      : "낚시하기",
                                onClick: nb,
                                disabled: n === "casting" || n === "waiting",
                              }),
                  }),
                  baitBtn,
                ].map((el, i) => r.jsx(r.Fragment, { children: el }, i));
              })(),
            }),
            /* 레벨업 팝업 — 눌러서 닫거나 3초 뒤 자동으로 닫힘 */
            /* 미끼 0개: 바로 사기 */
            chestGame &&
              r.jsx("div", {
                className: "flex flex-col items-center justify-center animate-[fadeIn_.2s_ease-out]",
                /* 보물상자 창: 미끼 팝업처럼 맨 위 층(캐릭터·펫·말풍선 위) */
                style: { position: "absolute", inset: 0, zIndex: 30, background: "rgba(8,20,45,.62)", padding: "0 14px" },
                children: r.jsxs("div", {
                  style: {
                    width: "100%",
                    maxWidth: 330,
                    padding: "30px 14px 16px",
                    borderRadius: 26,
                    position: "relative",
                    background: "linear-gradient(180deg,#fffdf8 0%,#f5ebd4 100%)",
                    border: "3px solid #f0cb78",
                    boxShadow: "inset 0 2px 0 rgba(255,255,255,.9), 0 0 0 2px #6b4714, 0 10px 26px rgba(5,15,40,.5)",
                    textAlign: "center",
                  },
                  children: [
                    r.jsx("div", {
                      className: "leading-none whitespace-nowrap",
                      style: {
                        position: "absolute",
                        top: -18,
                        left: "50%",
                        transform: "translateX(-50%)",
                        height: 36,
                        display: "flex",
                        alignItems: "center",
                        padding: "3px 22px 0",
                        borderRadius: 999,
                        background: "linear-gradient(180deg,#ffd36e 0%,#f2a92b 55%,#d98410 100%)",
                        border: "2.5px solid #fff1c8",
                        boxShadow: "inset 0 2px 0 rgba(255,255,255,.5), 0 0 0 1.5px #6f3510, 0 4px 8px rgba(40,15,5,.4)",
                        fontSize: 17,
                        ...RIB_TXT,
                      },
                      children: chestGame.pick === null ? "보물상자 하나를 골라요!" : "상자를 열었어요!",
                    }),
                    r.jsx("div", {
                      style: { display: "flex", justifyContent: "space-around", gap: 6 },
                      children: chestGame.prizes.map((g, k) => {
                        let done = chestGame.pick !== null,
                          mine = chestGame.pick === k;
                        return r.jsxs(
                          "button",
                          {
                            "aria-label": done ? `${k + 1}번 상자: ${g.label}` : `${k + 1}번 상자 고르기`,
                            onClick: () => pickChest(k),
                            disabled: done,
                            style: {
                              flex: 1,
                              border: "none",
                              background: "transparent",
                              padding: "4px 0",
                              opacity: done && !mine ? 0.55 : 1,
                              transform: mine ? "scale(1.12)" : void 0,
                              transition: "transform .25s, opacity .25s",
                            },
                            children: [
                              r.jsxs("div", {
                                style: { position: "relative", height: 78 },
                                children: [
                                  r.jsx("img", {
                                    src: N3,
                                    alt: "",
                                    draggable: !1,
                                    style: {
                                      animation: done ? void 0 : "petGiftBob 1.2s ease-in-out infinite",
                                      width: 76,
                                      height: 76,
                                      objectFit: "contain",
                                      margin: "0 auto",
                                      animationDelay: `${-k * 0.35}s`,
                                      filter: mine ? "drop-shadow(0 0 10px rgba(255,200,60,.95))" : "drop-shadow(0 3px 3px rgba(0,0,0,.25))",
                                    },
                                  }),
                                  done &&
                                    r.jsx("span", {
                                      style: {
                                        position: "absolute",
                                        left: "50%",
                                        top: -6,
                                        transform: "translateX(-50%)",
                                        fontSize: mine ? 34 : 26,
                                        lineHeight: 1,
                                        filter: "drop-shadow(0 2px 2px rgba(0,0,0,.3))",
                                      },
                                      children: g.icon,
                                    }),
                                ],
                              }),
                              r.jsx("div", {
                                className: "font-sans",
                                style: {
                                  marginTop: 4,
                                  minHeight: 30,
                                  fontSize: 11.5,
                                  fontWeight: 900,
                                  lineHeight: 1.25,
                                  color: mine ? (g.good ? "#a05a00" : "#64748b") : "#94a3b8",
                                  wordBreak: "keep-all",
                                },
                                children: done ? g.label : "?",
                              }),
                            ],
                          },
                          k,
                        );
                      }),
                    }),
                    chestGame.pick !== null &&
                      /* 다른 화면과 같은 공용 버튼(Qt) */
                      r.jsx(Qt, {
                        ariaLabel: "보물상자 닫기",
                        className: "mt-3 py-2.5 text-[15px]",
                        /* 가로 길이는 예전 받기 버튼과 같게 */
                        style: { paddingLeft: 30, paddingRight: 30 },
                        onClick: () => setChestGame(null),
                        children: chestGame.prizes[chestGame.pick].good ? "받기!" : "아쉽다! 닫기",
                      }),
                  ],
                }),
              }),
            baitAsk &&
              r.jsx("div", {
                style: {
                  position: "absolute",
                  inset: 0,
                  zIndex: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 32px",
                  background: "rgba(5,20,45,.45)",
                },
                onClick: () => setBaitAsk(!1),
                children: r.jsxs("div", {
                  className: "animate-[pop_.25s_ease-out] text-center",
                  onClick: (ev) => ev.stopPropagation(),
                  style: {
                    width: "100%",
                    maxWidth: 280,
                    borderRadius: 24,
                    padding: "18px 16px 14px",
                    background: "linear-gradient(180deg, #fffdf8 0%, #f5ebd4 100%)",
                    border: "3px solid #f0cb78",
                    boxShadow: "0 0 0 2px #6b4714, 0 8px 20px rgba(10,25,55,.35)",
                  },
                  children: [
                    r.jsx("div", { className: "text-[18px] font-black", style: { color: "#1d3252" }, children: starterOk(e) ? "미끼가 다 떨어졌어요" : `${BAIT[e.zone].name}가 다 떨어졌어요` }),
                    r.jsx("div", {
                      className: "mt-1 font-sans text-[12px] font-bold text-slate-500",
                      children: `보유 코인 ${e.coins.toLocaleString()}`,
                    }),
                    r.jsx(Qt, {
                      ariaLabel: `${baitPack(e).name} 20개 사기`,
                      className: "mt-3 w-full py-2.5 text-[15px]",
                      disabled: e.coins < baitPack(e).price,
                      onClick: () => {
                        let pk = baitPack(e);
                        Dt((y) => (y.coins < pk.price ? y : ((y.coins -= pk.price), buyPack(y, pk.key), y)));
                        Snd("coins");
                        setBaitAsk(!1);
                        Se(`${pk.name} 20개 구매! 바로 던져 보세요`);
                      },
                      children: `${baitPack(e).key === 0 ? "스타터팩 " : ""}20개 사기 (${baitPack(e).price.toLocaleString()}코인)`,
                    }),
                    r.jsx("button", {
                      type: "button",
                      className: "mt-2 font-sans text-[12px] font-bold text-slate-500 underline",
                      style: { minHeight: 0 },
                      onClick: () => {
                        setBaitAsk(!1);
                        if (e.zone === SANTA_Z) return setSantaPop(!0);
                        c("bait");
                        s("shop");
                      },
                      children: e.zone === SANTA_Z ? "이벤트 창에서 보기" : "상점에서 보기",
                    }),
                  ],
                }),
              }),
            /* 산타 선물상자 획득 팝업 */
            giftPop &&
              (n === "idle" || n === "result") &&
              r.jsx("div", {
                className: "fixed inset-0 flex items-center justify-center p-6 font-sans",
                style: { zIndex: 41, background: "rgba(5,15,35,.5)" },
                onClick: () => setGiftPop(null),
                children: r.jsxs("div", {
                  role: "dialog",
                  "aria-label": "산타 선물상자 획득",
                  onClick: (ev) => ev.stopPropagation(),
                  className: "relative w-full animate-[pop_.35s_ease-out] rounded-[26px] text-center",
                  style: {
                    maxWidth: 290,
                    padding: "26px 16px 16px",
                    background: "linear-gradient(180deg,#fffafa 0%,#ffe1e1 100%)",
                    border: "3px solid #e0283a",
                    boxShadow: "inset 0 2px 0 rgba(255,255,255,.9), 0 0 0 2px #7a1020, 0 10px 26px rgba(10,20,50,.45)",
                    color: "#1d3252",
                  },
                  children: [
                    r.jsx("span", {
                      className: "leading-none whitespace-nowrap",
                      style: {
                        position: "absolute",
                        top: -14,
                        left: "50%",
                        transform: "translateX(-50%)",
                        padding: "6px 16px 5px",
                        borderRadius: 999,
                        background: "linear-gradient(180deg,#ff6b7a 0%,#e0283a 100%)",
                        border: "2px solid #fff",
                        boxShadow: "0 2px 0 rgba(0,0,0,.25)",
                        fontSize: 13,
                        fontWeight: 900,
                        color: "#fff",
                      },
                      children: "🎁 산타 선물상자 획득!",
                    }),
                    r.jsx("img", { src: "assets/santa_gift.webp?v=2", alt: "", className: "mx-auto", style: { width: 96, height: 96, objectFit: "contain" } }),
                    r.jsxs("div", {
                      className: "mt-1 font-black",
                      style: { fontSize: 18 },
                      children: ["모은 선물상자 ", r.jsx("span", { style: { color: "#e0283a", fontSize: 22 }, children: Math.min(giftPop.n, 999) }), ` / ${XMAS_GOAL}`],
                    }),
                    r.jsx("div", {
                      className: "mx-auto mt-2 overflow-hidden rounded-full",
                      style: { height: 8, width: "80%", background: "#fde2e2" },
                      children: r.jsx("div", { style: { width: `${Math.min(100, (giftPop.n / XMAS_GOAL) * 100)}%`, height: "100%", background: "linear-gradient(90deg,#f87171,#e0283a)" } }),
                    }),
                    r.jsx("div", {
                      className: "mt-2 text-[12px] font-bold text-slate-500",
                      children: giftPop.n >= XMAS_GOAL && !e.xmasFrame ? `${XMAS_GOAL}개 모았어요! 프레임으로 바꿀 수 있어요` : `프레임까지 ${Math.max(0, XMAS_GOAL - giftPop.n)}개 남았어요`,
                    }),
                    r.jsxs("div", {
                      className: "mt-4 flex gap-2",
                      children: [
                        giftPop.n >= XMAS_GOAL &&
                          !e.xmasFrame &&
                          r.jsx("button", {
                            onClick: () => {
                              Snd("tap");
                              setGiftPop(null);
                              setSantaPop(!0);
                            },
                            className: "flex-1 rounded-2xl py-2.5 text-[15px] font-black text-white",
                            style: { background: "linear-gradient(180deg,#ff6b7a,#e0283a)", boxShadow: "0 3px 0 #9b1626" },
                            children: "프레임 교환",
                          }),
                        r.jsx("button", {
                          onClick: () => {
                            Snd("tap");
                            setGiftPop(null);
                          },
                          className: "flex-1 rounded-2xl py-2.5 text-[15px] font-black text-white",
                          style: { background: "linear-gradient(180deg,#4fb3ff,#1f7fe0)", boxShadow: "0 3px 0 #1660b0" },
                          children: "확인",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            santaPop &&
              r.jsx(SantaEvent, {
                s: e,
                update: Dt,
                say: Se,
                close: () => setSantaPop(!1),
                hideToday: () => {
                  Dt((v) => ((v.santaPopDay = santaInfo().day), v));
                  setSantaPop(!1);
                },
                go: goSanta,
              }),
            titlePop &&
              (n === "idle" || n === "result") &&
              r.jsx("div", {
                className: "fixed inset-0 flex items-center justify-center p-6 font-sans",
                style: { zIndex: 40, background: "rgba(5,15,35,.5)" },
                onClick: () => setTitlePop(null),
                children: r.jsxs("div", {
                  role: "dialog",
                  "aria-label": "새 칭호 획득",
                  onClick: (ev) => ev.stopPropagation(),
                  className: "relative w-full animate-[pop_.35s_ease-out] rounded-[26px] text-center",
                  style: { maxWidth: 290,
                    padding: "26px 16px 16px",
                    background: "linear-gradient(180deg, #fffdf4 0%, #fcebb8 100%)",
                    border: "3px solid #e6a825",
                    boxShadow: "inset 0 2px 0 rgba(255,255,255,.9), 0 0 0 2px #6b4714, 0 10px 26px rgba(10,20,50,.45), 0 0 22px rgba(245,197,66,.55)",
                    color: "#4a2a04",
                  },
                  children: [
                    r.jsx("span", {
                      className: "leading-none whitespace-nowrap",
                      style: {
                        position: "absolute",
                        top: -14,
                        left: "50%",
                        transform: "translateX(-50%)",
                        padding: "6px 16px 5px",
                        borderRadius: 999,
                        background: "linear-gradient(180deg,#ffd76a 0%,#f0a81c 100%)",
                        border: "2px solid #fff3d6",
                        boxShadow: "0 2px 0 rgba(0,0,0,.25)",
                        fontSize: 13,
                        fontWeight: 900,
                        color: "#fff",
                        WebkitTextStroke: "2px rgba(110,60,5,.75)",
                        paintOrder: "stroke fill",
                      },
                      children: titlePop.kind === "frame" ? "🎄 새 프레임 획득!" : "✨ 새 칭호 획득!",
                    }),
                    titlePop.kind === "frame"
                      ? r.jsx("div", {
                          className: "flex justify-center",
                          children: r.jsx(FrameAvatar, { frame: titlePop.id, size: 76, children: r.jsx(FaceImg, { char: e.char }) }),
                        })
                      : r.jsx("div", { style: { fontSize: 46, lineHeight: 1.1 }, children: titleIcon(titlePop.id) }),
                    r.jsx("div", { className: "mt-1 font-black", style: { fontSize: 20, color: "#1d3252" }, children: titlePop.name ?? titlePop.id }),
                    r.jsx("div", { className: "mt-0.5 text-[12px] font-bold text-slate-500", children: titlePop.cond }),
                    titlePop.label &&
                      r.jsx("div", {
                        className: "mx-auto mt-2 w-max rounded-full px-3 py-1 text-[13px] font-black",
                        style: { background: "#e0f2fe", color: "#0369a1" },
                        children: `보유 효과 · ${titlePop.label}`,
                      }),
                    r.jsxs("div", {
                      className: "mt-4 flex gap-2",
                      children: [
                        r.jsx("button", {
                          onClick: () => {
                            Snd("tap");
                            titlePop.kind === "frame"
                              ? (Dt((o) => ({ ...o, frame: titlePop.id })), Se(`${titlePop.name} 착용!`))
                              : (Dt((o) => ({ ...o, titleOverride: titlePop.id })), Se(`칭호 [${titlePop.id}] 장착!`));
                            setTitlePop(null);
                          },
                          className: "flex-1 rounded-2xl py-2.5 text-[15px] font-black text-white",
                          style: { background: "linear-gradient(180deg,#4fb3ff,#1f7fe0)", boxShadow: "0 3px 0 #1660b0" },
                          children: "착용하기",
                        }),
                        r.jsx("button", {
                          onClick: () => setTitlePop(null),
                          className: "flex-1 rounded-2xl bg-slate-200 py-2.5 text-[15px] font-black text-slate-600",
                          style: { boxShadow: "0 3px 0 #b8c2cf" },
                          children: "닫기",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            guestAsk &&
              r.jsx("div", {
                className:
                  "fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-5 font-sans",
                children: r.jsxs("div", {
                  className:
                    "w-full max-w-[320px] rounded-3xl bg-[#eef6fc] p-5 text-center shadow-2xl border-2 border-white",
                  children: [
                    r.jsx("div", {
                      className: "leading-none",
                      style: { fontSize: 34 },
                      children: "🎣",
                    }),
                    r.jsxs("div", {
                      className: "mt-2 text-[18px] font-black text-slate-800",
                      children: ["벌써 ", e?.catches ?? 2, "마리나 잡았어요!"],
                    }),
                    r.jsx("p", {
                      className: "mt-1.5 text-[13px] font-bold text-slate-600 leading-snug",
                      children:
                        "지금 회원가입하면 모은 코인·물고기·도감 기록이 안전하게 저장되고 랭킹에도 올라가요.",
                    }),
                    r.jsx(Qt, {
                      ariaLabel: "회원가입하고 기록 저장하기",
                      className: "mt-4 w-full py-2.5 text-[14px]",
                      onClick: () => {
                        setGuestAsk(!1);
                        window.FOnline?.promptAuth("signup");
                      },
                      children: "💾 회원가입하고 저장하기",
                    }),
                    r.jsx("button", {
                      type: "button",
                      onClick: () => setGuestAsk(!1),
                      className:
                        "mt-2.5 text-[13px] font-bold text-slate-500 underline",
                      children: "조금 더 체험하기",
                    }),
                  ],
                }),
              }),
            retryFish &&
              n === "idle" &&
              /* 재도전 창 — 새 칭호 팝업과 같은 모양, 테두리·리본만 빨강 */
              r.jsx("div", {
                className: "fixed inset-0 flex items-center justify-center p-6 font-sans",
                style: { zIndex: 9999, background: "rgba(5,15,35,.5)" },
                children: r.jsxs("div", {
                  role: "dialog",
                  "aria-label": "전설 이상 물고기 재도전",
                  className: "relative w-full animate-[pop_.35s_ease-out] rounded-[26px] text-center",
                  style: {
                    maxWidth: 290,
                    padding: "28px 16px 16px",
                    background: "linear-gradient(180deg, #fffdf4 0%, #fde3d8 100%)",
                    border: "3px solid #e2453c",
                    boxShadow: "inset 0 2px 0 rgba(255,255,255,.9), 0 0 0 2px #7a1a14, 0 10px 26px rgba(10,20,50,.45), 0 0 22px rgba(240,80,60,.5)",
                    color: "#4a1206",
                  },
                  children: [
                    r.jsx("span", {
                      className: "leading-none whitespace-nowrap",
                      style: {
                        position: "absolute",
                        top: -14,
                        left: "50%",
                        transform: "translateX(-50%)",
                        padding: "6px 16px 5px",
                        borderRadius: 999,
                        background: "linear-gradient(180deg,#ff8a7a 0%,#e2453c 100%)",
                        border: "2px solid #ffe1d9",
                        boxShadow: "0 2px 0 rgba(0,0,0,.25)",
                        fontSize: 13,
                        fontWeight: 900,
                        color: "#fff",
                        WebkitTextStroke: "2px rgba(110,15,5,.75)",
                        paintOrder: "stroke fill",
                      },
                      children: "😱 놓쳤어요!",
                    }),
                    /* 어떤 물고기였는지는 보여주지 않음 — 등급만 안내 */
                    r.jsx("div", {
                      className: "font-black",
                      style: { fontSize: 19, color: "#1d3252" },
                      children: "전설 이상 등급 재도전",
                    }),
                    r.jsx("div", {
                      className: "mt-2 text-[13px] font-bold leading-snug text-slate-500",
                      style: { wordBreak: "keep-all" },
                      /* 재도전은 코인만 냄 — 특수 미끼로 낚던 물고기여도 특미는 안 씀, 횟수 제한 없음 */
                      children: "50,000코인을 내면 놓친 물고기에 바로 다시 도전할 수 있어요",
                    }),
                    r.jsxs("div", {
                      className: "mt-4 flex gap-2",
                      children: [
                        r.jsx(Qt, {
                          ariaLabel: "50,000코인으로 재도전",
                          disabled: e.coins < 50000,
                          className: "flex-1 py-2.5 text-[15px]",
                          onClick: () => {
                            if (e.coins < 50000) return;
                            Snd("buy");
                            Dt((Z) => {
                              Z.coins -= 50000;
                              Z.combo = retryFish.combo;
                              return Z;
                            });
                            Mr.current = { fish: retryFish.fish, junkId: null, special: retryFish.special };
                            kr.current = performance.now();
                            setRetryFish(null);
                            i("reel");
                            m("재도전! 초록 칸에서 터치!");
                          },
                          children: e.coins >= 50000 ? "재도전" : "코인 부족",
                        }),
                        r.jsx(Qt, {
                          tone: "light",
                          ariaLabel: "재도전 포기하기",
                          className: "flex-1 py-2.5 text-[15px]",
                          onClick: () => setRetryFish(null),
                          children: "포기하기",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            lvPop &&
              r.jsx(
                "button",
                {
                  "aria-label": `레벨 ${lvPop.lv} 달성! 눌러서 닫기`,
                  onClick: () => setLvPop(null),
                  className: "absolute inset-0 flex items-center justify-center",
                  style: { zIndex: 20, background: "rgba(8,12,35,.45)" },
                  children: r.jsxs("div", {
                    className: "relative animate-[pop_.35s_ease-out] text-center",
                    style: {
                      width: 250,
                      padding: "34px 18px 18px",
                      borderRadius: 24,
                      background: "linear-gradient(180deg,#3b5078 0%,#2a3c5e 60%,#22324f 100%)",
                      border: "2.5px solid #e8c88a",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,.22), 0 0 0 1px rgba(120,80,20,.35), 0 0 40px rgba(255,210,100,.45), 0 10px 24px rgba(0,0,0,.45)",
                    },
                    children: [
                      r.jsx("div", {
                        className: "font-display leading-none whitespace-nowrap",
                        style: {
                          position: "absolute",
                          top: -20,
                          left: "50%",
                          transform: "translateX(-50%)",
                          height: 40,
                          display: "flex",
                          alignItems: "center",
                          padding: "3px 24px 0",
                          borderRadius: 999,
                          background: "linear-gradient(180deg,#f7a07a 0%,#ef7d55 48%,#e2633c 100%)",
                          border: "2px solid #f4d9a8",
                          boxShadow: "inset 0 2px 0 rgba(255,255,255,.35), 0 3px 6px rgba(60,20,10,.35)",
                          fontSize: 20,
                          ...RIB_TXT,
                        },
                        children: "레벨 업!",
                      }),
                      r.jsxs("div", {
                        className: "font-display leading-none",
                        style: {
                          fontSize: 52,
                          color: "#ffd76a",
                          textShadow: "0 3px 0 #8a5a10, 0 0 18px rgba(255,210,100,.6)",
                        },
                        children: ["Lv.", lvPop.lv],
                      }),
                      (() => {
                        let z = os.find((v) => v.minLv > lvPop.from && v.minLv <= lvPop.lv);
                        return r.jsx("div", {
                          className: "mt-3 font-sans text-[13px] font-bold",
                          style: { color: "#f3e6cc" },
                          children: [
                            z ? `새 낚시터 열림: ${z.name}` : "더 큰 물고기가 기다려요!",
                            /* Lv.5가 되는 순간 남은 새싹 미끼 안내 */
                            lvPop.from <= STARTER_MAX_LV && lvPop.lv > STARTER_MAX_LV && (e.starterBait ?? 0) > 0 &&
                              r.jsx("div", { className: "mt-1.5", style: { color: "#ffb4a2", fontSize: 12 }, children: `남은 새싹 미끼 ${e.starterBait}개는 Lv.5부터 쓸 수 없어요` }, "sb"),
                          ],
                        });
                      })(),
                    ],
                  }),
                },
                lvPop.nonce,
              ),
            w &&
              r.jsx("div", {
                className:
                  "absolute inset-x-0 top-[45%] z-[12] flex justify-center px-6",
                children: r.jsx("div", {
                  className:
                    "rounded-2xl px-4 py-2 text-center font-sans text-[14px] font-bold text-white",
                  style: na,
                  children: w,
                }),
              }),
          ],
        }),
        !e.onboarded &&
          !window.FOnline?.profile &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-30 flex items-center justify-center bg-black/55 px-5",
            children: r.jsxs("div", {
              className:
                "w-full max-w-[360px] rounded-[28px] bg-[#eef6fc] p-5 text-center font-sans",
              style: { boxShadow: "0 8px 28px rgba(10,30,60,.35)" },
              children: [
                r.jsx("div", {
                  className: "font-display text-[24px] font-bold",
                  style: { color: Le },
                  children: "피싱업체",
                }),
                r.jsxs("p", {
                  className: "mt-1 text-[13px] font-bold text-slate-500",
                  children: [
                    "내 캐릭터를 골라 낚시를 시작해요.",
                    r.jsx("br", {}),
                    "캐릭터는 언제든 바꿀 수 있어요.",
                  ],
                }),
                r.jsx("div", {
                  className: "mt-4 flex justify-center gap-2",
                  children: zt.map((v) =>
                    r.jsxs(
                      "button",
                      {
                        "aria-label": `${v.name} 캐릭터로 시작하기`,
                        onClick: () => {
                          (Dt((M) => ((M.char = v.key), (M.onboarded = !0), M)),
                            Se(`${v.name} 차례! 기록을 올려봐요`));
                        },
                        className:
                          "flex w-[96px] flex-col items-center rounded-2xl bg-white px-2 pt-3 pb-2.5 ds-card",
                        children: [
                          r.jsx("img", {
                            src: Nr[v.key],
                            alt: "",
                            className:
                              "h-14 w-14 rounded-full bg-sky-100 object-cover object-top",
                          }),
                          r.jsx("span", {
                            className: "mt-1.5 text-[16px] font-black",
                            style: { color: Le },
                            children: v.name,
                          }),
                          r.jsx("span", {
                            className: "text-[11px] font-bold text-slate-400",
                            children: v.role,
                          }),
                        ],
                      },
                      v.key,
                    ),
                  ),
                }),
              ],
            }),
          }),
        r.jsx("nav", {
          className:
            "game-nav grid grid-cols-5 bg-[#0d2a50] pb-safe text-white",
          style:
            window.navigator.standalone ||
            window.matchMedia?.("(display-mode: standalone)").matches
              ? { paddingBottom: 14 }
              : void 0,
          children: [
            ["dex", "도감", Ot.dex],
            ["gear", "강화", Ot.gear],
            ["pet", "펫·홈", Ot.pet],
            ["spot", "낚시터", Ot.spot],
            ["shop", "상점", Ot.shop],
          ].map(([v, M, O]) =>
            r.jsxs(
              "button",
              {
                "aria-label": M,
                "aria-pressed": l === v,
                onClick: () => {
                  let X = l === v ? null : v;
                  if ((s(X), X === "dex"))
                    Dt(
                      (B) => ((B.dexSeen = B.dex.length + B.junkDex.length), B),
                    );
                },
                className: "relative flex flex-col items-center gap-1 py-2.5",
                style: l === v ? { background: "#1f7fc4" } : void 0,
                children: [
                  r.jsxs("span", {
                    className: "relative",
                    children: [
                      r.jsx("img", {
                        src: O,
                        alt: "",
                        className: "h-9 w-9 object-contain",
                      }),
                      r.jsx(ld, { count: Ig[v] ?? 0 }),
                    ],
                  }),
                  r.jsx("span", {
                    className: "text-[14px] leading-none font-bold",
                    children: M,
                  }),
                ],
              },
              M,
            ),
          ),
        }),
        l &&
          l !== "design" &&
          l !== "coordi" &&
          r.jsxs(H3, {
            title: D3(l),
            onClose: () => s(null),
            children: [
              l === "dex" &&
                r.jsx(Y3, {
                  s: e,
                  update: Dt,
                  say: Se,
                  onClaimZone: (zoneId) => {
                    if ((e.dexRewards ?? []).includes(zoneId)) return;
                    Snd("reward");
                    /* 빠르게 두 번 눌러도 한 번만: 지급하는 순간의 최신 상태로 다시 확인 */
                    Dt((v) =>
                      (v.dexRewards ?? []).includes(zoneId)
                        ? v
                        : {
                            ...v,
                            coins: v.coins + 500,
                            pieces: v.pieces + 2,
                            dexRewards: [...(v.dexRewards ?? []), zoneId],
                          },
                    );
                    Se("도감 100% 완성 보상! +500코인 · 의상 조각 +2");
                  },
                }),
              l === "gear" && r.jsx(U3, { s: e, update: Dt, say: Se }),
              l === "pet" && r.jsx(B3, { s: e, update: Dt, say: Se }),
              l === "spot" &&
                r.jsx(Q3, { s: e, hot: hotZone, update: Dt, say: Se, close: () => s(null) }),
              l === "titles" && r.jsx(TitleModal, { s: e, update: Dt, say: Se }),
              l === "frame" && r.jsx(FrameModal, { s: e, update: Dt, say: Se }),
              l === "shop" &&
                r.jsx(L3, { s: e, update: Dt, say: Se, tab: o, setTab: c }),
              l === "bag" && r.jsx(G3, { s: e, bagCap: ws, sellAll: () => cb(!0), quote: (() => { let v = sellMult(); return Math.round(e.bag.reduce((X, B) => X + B.price * v(B), 0)); })() }),
              l === "mail" && r.jsx(MailModal, { s: e, update: Dt, say: Se }),
              l === "quest" && r.jsx(X3, { s: e, update: Dt, say: Se }),
              l === "rank" && r.jsx(Z3, { s: e }),
              l === "settings" &&
                r.jsx(K3, {
                  update: Dt,
                  char: e.char,
                  say: Se,
                  close: () => s(null),
                  openDesign: () => s("design"),
                  openCoordi: () => s("coordi"),
                }),
            ],
          }),
        l === "design" && r.jsx(Cg, { onClose: () => s("settings") }),
        l === "coordi" && r.jsx(Rg, { onClose: () => s("settings") }),
        r.jsx("style", {
          children: `
        .ds-card { box-shadow: 0 3px 0 #d9be8c, 0 4px 10px rgba(13,42,80,.08); border: 1.5px solid #e2cba0; }
        @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes wiggle { 0%,100%{transform:rotate(-1deg)} 50%{transform:rotate(1deg)} }
        @keyframes cast { 0%{transform:rotate(-5deg) translateY(2px)} 55%{transform:rotate(3deg) translateY(-1px)} 100%{transform:rotate(0)} }
        @keyframes needle { from{left:0%} to{left:100%} }
        @keyframes pop { 0%{transform:scale(.7);opacity:0} 100%{transform:scale(1);opacity:1} }
        @keyframes petGiftBob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        /* 펫 선물상자: 잠깐 쉬었다가 좌우로 덜덜 흔들림 */
        @keyframes petGiftShake { 0%,55%,100%{transform:translateX(0) rotate(0)} 61%{transform:translateX(-3px) rotate(-14deg)} 68%{transform:translateX(3px) rotate(12deg)} 75%{transform:translateX(-3px) rotate(-10deg)} 82%{transform:translateX(2px) rotate(8deg)} 89%{transform:translateX(-1px) rotate(-4deg)} }
        @keyframes heartLose { 0%{transform:scale(1.35)} 40%{transform:scale(.8) rotate(-12deg)} 100%{transform:scale(1)} }
        @keyframes biteShake { 0%,100%{transform:translate(0,0) rotate(0)} 25%{transform:translate(-3px,1px) rotate(-6deg)} 50%{transform:translate(3px,-1px) rotate(6deg)} 75%{transform:translate(-2px,0) rotate(-3deg)} }
        @keyframes bossShake { 0%,100%{transform:translate(0,0)} 20%{transform:translate(-5px,3px)} 45%{transform:translate(5px,-3px)} 70%{transform:translate(-3px,-2px)} }
        @keyframes petFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        @keyframes petTilt { 0%,100%{transform:rotate(-4deg)} 50%{transform:rotate(4deg)} }
        @keyframes droplet { 0%{transform:translateY(0) scale(1);opacity:1} 60%{transform:translateY(-16px) scale(1);opacity:1} 100%{transform:translateY(-4px) scale(.6);opacity:0} }
        @keyframes heartUp { 0%{transform:translateY(0) scale(.7);opacity:0} 25%{opacity:1} 100%{transform:translateY(-34px) scale(1.15);opacity:0} }
        @keyframes sparklePop { 0%{transform:translateY(0) scale(.4) rotate(0deg);opacity:0} 30%{opacity:1} 100%{transform:translateY(-30px) scale(1.1) rotate(70deg);opacity:0} }
        @keyframes fxFlap { 0%,100%{transform:scaleY(1) rotate(0deg)} 50%{transform:scaleY(.93) rotate(-1.2deg) translateY(1.5%)} }
        @keyframes fxPulse { 0%,100%{opacity:.88} 50%{opacity:1} }
        @keyframes fxGlow { 0%,100%{opacity:.92} 50%{opacity:1} }
        @keyframes fxRise { 0%{transform:translateY(0);opacity:0} 18%{opacity:.95} 78%{opacity:.8} 100%{transform:translateY(-150px);opacity:0} }
        @keyframes fxSparkle { 0%,100%{transform:scale(.35) rotate(0deg);opacity:0} 45%{transform:scale(1.1) rotate(35deg);opacity:1} 70%{transform:scale(.6) rotate(55deg);opacity:.4} }
        @keyframes fxSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes fxSpinRev { from{transform:rotate(360deg)} to{transform:rotate(0deg)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes bobDip { 0%,100%{transform:translateY(0)} 35%{transform:translateY(7px)} 60%{transform:translateY(1px)} 82%{transform:translateY(8px)} }
        @keyframes ripplePulse { 0%{transform:translateX(-50%) scale(.72);opacity:.9} 100%{transform:translateX(-50%) scale(1.25);opacity:0} }
        @keyframes santaBlink { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.55;transform:scale(1.1)} }
        @keyframes hotPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.22;transform:scale(.97)} }
        @keyframes reelPop { 0%{transform:translateY(8px) scale(.7);opacity:0} 25%{transform:translateY(0) scale(1.15);opacity:1} 45%{transform:translateY(-6px) scale(1);opacity:1} 100%{transform:translateY(-38px) scale(1);opacity:0} }
        @keyframes splashRing { 0%{transform:translate(-50%,-50%) scale(.25);opacity:.95} 100%{transform:translate(-50%,-50%) scale(1.9);opacity:0} }
        @keyframes splashDrop { 0%{transform:translateY(0);opacity:1} 55%{transform:translateY(-17px);opacity:1} 100%{transform:translateY(2px);opacity:0} }
        @keyframes fxSplash { 0%{transform:translate(-50%,-46%) scale(.35);opacity:0} 22%{opacity:1} 100%{transform:translate(-50%,-46%) scale(1.25);opacity:0} }
        @keyframes fxHue { from{filter:hue-rotate(0deg)} to{filter:hue-rotate(360deg)} }
        @keyframes fxAmbFall { 0%{transform:translate(0,-6vh) rotate(0deg);opacity:0} 10%{opacity:.85} 50%{transform:translate(var(--sway,16px),48vh) rotate(150deg);opacity:.75} 90%{opacity:.6} 100%{transform:translate(calc(var(--sway,16px) * -0.6),104vh) rotate(320deg);opacity:0} }
        @keyframes fxAmbRise { 0%{transform:translate(0,104vh) rotate(0deg);opacity:0} 12%{opacity:.9} 50%{transform:translate(var(--sway,16px),52vh) rotate(24deg);opacity:.8} 88%{opacity:.55} 100%{transform:translate(calc(var(--sway,16px) * -0.6),-6vh) rotate(-18deg);opacity:0} }
        @keyframes fxTrailPreview { 0%{transform:translate(2px,44px) scale(.6) rotate(0deg);opacity:0} 25%{opacity:1} 70%{transform:translate(38px,12px) scale(1) rotate(50deg);opacity:1} 100%{transform:translate(56px,34px) scale(.5) rotate(90deg);opacity:0} }
        @keyframes fxSplashPreview { 0%,55%{transform:scale(.5);opacity:0} 75%{transform:scale(1.05);opacity:1} 100%{transform:scale(1.2);opacity:0} }
        @keyframes popBobSway { 0%,100%{transform:rotate(-5deg)} 50%{transform:rotate(5deg)} }
        @keyframes popPetBob { 0%,100%{transform:scaleX(-1) translateY(0)} 50%{transform:scaleX(-1) translateY(-4px)} }
        @keyframes popAmbRise { 0%{transform:translate(0,0) rotate(0deg);opacity:0} 12%{opacity:.9} 50%{transform:translate(var(--sway,12px),-110px) rotate(20deg);opacity:.85} 88%{opacity:.5} 100%{transform:translate(calc(var(--sway,12px) * -0.6),-224px) rotate(-16deg);opacity:0} }
        @keyframes popAmbFall { 0%{transform:translate(0,0) rotate(0deg);opacity:0} 10%{opacity:.85} 50%{transform:translate(var(--sway,12px),110px) rotate(150deg);opacity:.75} 90%{opacity:.6} 100%{transform:translate(calc(var(--sway,12px) * -0.6),224px) rotate(320deg);opacity:0} }
        @keyframes fxTwinkle { 0%,100%{transform:translate(0,0) scale(.3);opacity:0} 40%{opacity:1} 50%{transform:translate(2px,-6px) scale(1);opacity:1} 90%{opacity:0} }
        @keyframes fxLinePreview { 0%{transform:translate(0,2px) scale(.7);opacity:0} 20%{opacity:1} 55%{transform:translate(30px,24px) scale(1);opacity:1} 100%{transform:translate(58px,50px) scale(.7);opacity:0} }
        @keyframes fxAmbFallPreview { 0%{transform:translate(0,-18px) rotate(0deg);opacity:0} 20%{opacity:.95} 100%{transform:translate(10px,78px) rotate(240deg);opacity:0} }
        @keyframes fxAmbRisePreview { 0%{transform:translate(0,78px) rotate(0deg);opacity:0} 20%{opacity:.95} 100%{transform:translate(-8px,-18px) rotate(-30deg);opacity:0} }
        @media (prefers-reduced-motion: reduce) {
          [class*="animate-[fx"] { animation: none !important; }
        }
      `,
        }),
      ],
    });
  }
  function D3(t) {
    return {
      dex: "물고기 도감",
      gear: "낚시 장비 강화",
      pet: "펫·홈",
      spot: "낚시터 이동",
      shop: "상점",
      mail: "우편함",
      bag: "가방",
      quest: "일일 퀘스트",
      rank: "랭킹",
      settings: "설정",
      titles: "업적 칭호",
      frame: "프로필 프레임",
      design: "디자인 시트",
      coordi: "착용 테스트",
    }[t ?? "dex"];
  }
  function H3({ title: t, onClose: e, children: a }) {
    return r.jsx("div", {
      className: "fixed inset-0 z-20 flex items-end justify-center bg-black/45",
      onClick: e,
      children: r.jsxs("div", {
        /* 창: 금테 남색 머리띠 + 크림색 본문 (낚시 화면 게이지와 같은 계열) */
        className:
          "sheet-panel flex max-h-[82dvh] w-full max-w-[430px] flex-col overflow-hidden font-sans",
        style: {
          borderRadius: "26px 26px 0 0",
          background: "#f8f0df",
          border: "2px solid #e8c88a",
          borderBottom: "none",
          boxShadow: "0 -4px 20px rgba(10,15,45,.35)",
        },
        onClick: (n) => n.stopPropagation(),
        children: [
          r.jsxs("div", {
            className: "flex items-center justify-between px-4",
            style: {
              paddingTop: 12,
              paddingBottom: 10,
              marginBottom: 10,
              background: "linear-gradient(180deg,#3b5078 0%,#2a3c5e 100%)",
              borderBottom: "2px solid #e8c88a",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,.2)",
            },
            children: [
              r.jsx("h2", {
                className: "font-display text-[22px] font-bold",
                style: { color: "#fff4e2", textShadow: "0 2px 0 rgba(10,15,40,.5)" },
                children: t,
              }),
              r.jsx("button", {
                "aria-label": "닫기",
                onClick: e,
                className:
                  "flex h-9 w-9 items-center justify-center rounded-full font-bold",
                style: {
                  background: "linear-gradient(180deg,#fffaf0,#f3e6cc)",
                  border: "1.5px solid #e8c88a",
                  boxShadow: "0 2px 0 #b8955a",
                  color: "#2a3c5e",
                },
                children: "✕",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "overflow-y-auto px-4 pb-safe",
            children: [a, r.jsx("div", { className: "h-4" })],
          }),
        ],
      }),
    });
  }

  /* ============================================================
   * 도감 화면
   * ============================================================ */
  function Y3({ s: t, update: upd, onClaimZone, say }) {
    /* 마스터 계정도 실제로 잡은 것만 도감에 */
    let [e, a] = H.useState("fish"),
      /* 마을별 도감 접기/펼치기: 처음엔 지금 있는 마을만 펼침 */
      [openZ, setOpenZ] = H.useState(() => ({ [t.zone ?? 1]: !0 })),
      newSet = new Set(t.dexNew ?? []),
      seenZonesRef = H.useRef(new Set([t.zone ?? 1])),
      adm = !1;
    H.useEffect(
      () => () => {
        if (!upd) return;
        let viewed = seenZonesRef.current,
          clearIds = new Set(rs.filter((f) => viewed.has(f.zone)).map((f) => f.id));
        upd((v) =>
          (v.dexNew ?? []).some((id) => clearIds.has(id))
            ? { ...v, dexNew: (v.dexNew ?? []).filter((id) => !clearIds.has(id)) }
            : v,
        );
      },
      [],
    );
    return r.jsxs("div", {
      style: { minHeight: "calc(82dvh - 86px)" },
      children: [
        r.jsxs("div", {
          className: "mb-2 flex items-center gap-2",
          children: [
            r.jsxs(yr, {
              selected: e === "fish",
              onClick: () => a("fish"),
              children: ["물고기 (", adm ? rs.length : t.dex.length, "/", rs.length, ")"],
            }),
            r.jsxs(yr, {
              selected: e === "junk",
              onClick: () => a("junk"),
              children: ["잡동사니 (", adm ? 6 : t.junkDex.length, "/6)"],
            }),
          ],
        }),
        e === "fish"
          ? r.jsxs(r.Fragment, {
              children: [
                r.jsx("p", {
                  className: "mb-2 text-[12px] font-bold text-slate-500",
                  children: "미보유 칸은 실루엣과 출현 지역으로 표시돼요",
                }),
                os.map((n) => {
                  let i = rs.filter((s) => s.zone === n.id),
                    l = adm ? i.length : i.filter((s) => t.dex.includes(s.id)).length,
                    newCnt = i.filter((s) => newSet.has(s.id)).length,
                    claimed = (t.dexRewards ?? []).includes(n.id);
                  return r.jsxs(
                    "div",
                    {
                      className: "mb-3",
                      children: [
                        r.jsxs("div", {
                          role: "button",
                          "aria-expanded": !!openZ[n.id],
                          onClick: () =>
                            setOpenZ((z) => {
                              let nxt = !z[n.id];
                              if (nxt) seenZonesRef.current.add(n.id);
                              return { ...z, [n.id]: nxt };
                            }),
                          className: "mb-1 flex cursor-pointer select-none items-center gap-2 rounded-xl bg-white/70 px-1.5 py-1 font-black",
                          style: { color: Le },
                          children: [
                            r.jsx("img", {
                              src: od[n.id],
                              alt: "",
                              className: "h-8 w-8 rounded-lg object-cover",
                            }),
                            " ",
                            n.name,
                            " ",
                            r.jsxs("span", {
                              style: { color: "#1f7fc4" },
                              children: [l, "/", i.length, "종"],
                            }),
                            !openZ[n.id] &&
                              newCnt > 0 &&
                              r.jsx("span", {
                                style: {
                                  background: "#ef4444",
                                  color: "#fff",
                                  fontSize: 10,
                                  fontWeight: 900,
                                  borderRadius: 999,
                                  padding: "1px 6px",
                                  lineHeight: "15px",
                                },
                                children: newCnt,
                              }),
                            l >= i.length &&
                              (claimed
                                ? r.jsx("span", {
                                    className:
                                      "rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black text-emerald-700",
                                    style: { marginLeft: "auto" },
                                    children: "완성 보상 완료",
                                  })
                                : r.jsx("button", {
                                    onClick: (ev) => (ev.stopPropagation(), onClaimZone?.(n.id)),
                                    className:
                                      "rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-black text-amber-950 shadow-sm",
                                    style: { marginLeft: "auto" },
                                    children: "보상 받기 (+500코인 · 조각+2)",
                                  })),
                            r.jsx("span", {
                              "aria-hidden": !0,
                              className: "shrink-0 text-[14px] text-slate-500",
                              style: {
                                marginLeft: l >= i.length ? 4 : "auto",
                                transform: openZ[n.id] ? "rotate(180deg)" : "none",
                                transition: "transform .2s",
                              },
                              children: "▼",
                            }),
                          ],
                        }),
                        openZ[n.id] && r.jsx("div", {
                          className: "grid grid-cols-4 gap-1.5",
                          children: i.map((s) => {
                            let o = adm || t.dex.includes(s.id),
                              canHint = o && !!s.hint;
                            return r.jsxs(
                              "div",
                              {
                                  className:
                                    `relative rounded-xl bg-white p-1.5 text-center ds-card${canHint ? " cursor-pointer active:scale-95" : ""}`,
                                  style: {
                                    outline: `2px solid ${o ? ss[s.grade] : "#e2e8f0"}`,
                                  },
                                  onClick: canHint ? () => (Snd("tap"), say?.(`✨ ${s.name} 획득 조건: ${s.hint}`)) : void 0,
                                  children: [
                                    o &&
                                      newSet.has(s.id) &&
                                      r.jsx("span", {
                                        style: {
                                          position: "absolute",
                                          top: 3,
                                          left: 5,
                                          fontSize: 9,
                                          fontWeight: 900,
                                          color: "#ef4444",
                                          lineHeight: 1,
                                        },
                                        children: "NEW",
                                      }),
                                  r.jsx("img", {
                                    src: xr[s.id],
                                    alt: o ? s.name : "미발견 물고기",
                                    className:
                                      "mx-auto h-14 w-14 object-contain",
                                    style: o
                                      ? void 0
                                      : {
                                          filter: "brightness(0)",
                                          opacity: 0.32,
                                        },
                                  }),
                                  r.jsx("div", {
                                    className:
                                      "truncate text-[11px] font-black text-slate-700",
                                    children: o ? s.name : "???",
                                  }),
                                  r.jsx("div", {
                                    className: "text-[10px] font-bold",
                                    style: { color: ss[s.grade] },
                                    children: o ? s.grade : `??? · ${s.grade}`,
                                  }),
                                  o &&
                                    t.fishStats[s.id] &&
                                    r.jsxs("div", {
                                      className:
                                        "text-[9px] font-bold whitespace-nowrap text-slate-400",
                                      children: [
                                        t.fishStats[s.id].count,
                                        "마리 · 최대 ",
                                        t.fishStats[s.id].maxCm,
                                        "cm",
                                      ],
                                    }),
                                  !o &&
                                    s.hint &&
                                    r.jsx("div", {
                                      className:
                                        "text-[9px] leading-tight font-bold text-fuchsia-500",
                                      children: s.hint,
                                    }),
                                ],
                              },
                              s.id,
                            );
                          }),
                        }),
                      ],
                    },
                    n.id,
                  );
                }),
              ],
            })
          : r.jsx("div", {
              className: "grid grid-cols-3 gap-1.5",
              children: Dn.map((n) => {
                let i = adm || t.junkDex.includes(n.id);
                return r.jsxs(
                  "div",
                  {
                    className: "rounded-xl bg-white p-2 text-center ds-card",
                    children: [
                      r.jsx("div", {
                        className: `flex justify-center rounded-lg bg-[#f7f2e7] py-1 ${i ? "" : "opacity-35 grayscale"}`,
                        children: r.jsx("img", {
                          src: Yg[n.id],
                          alt: i ? n.name : "미발견 잡동사니",
                          className: "h-14 w-14 object-contain",
                        }),
                      }),
                      r.jsx("div", {
                        className: "text-[12px] font-black text-slate-700",
                        children: i ? n.name : "???",
                      }),
                      r.jsx("div", {
                        className: "text-[10px] font-bold text-slate-400",
                        children: i ? n.desc : "아직 미발견",
                      }),
                    ],
                  },
                  n.id,
                );
              }),
            }),
      ],
    });
  }

  /* ---- 강화 한도·효과 곡선 (끝없는 강화로 밸런스가 무너지지 않게) ----
     10단계까지는 예전과 같은 효과·가격, 그 뒤로는 효과는 조금씩만 늘고 가격은 크게 오르며 최대 단계에서 멈춤 */
  const UPG_MAX = { rod: 20, bobberLv: 20, bagLv: 30, house: 20 };
  function upgLv(key, lv) {
    return Math.max(1, Math.min(UPG_MAX[key] ?? 99, lv ?? 1));
  }
  /* 강화 가격: 10단계까지 단계 × 기본값, 그 뒤로는 단계마다 35%씩 더 비싸짐 */
  /* 강화 비용 (lv = 지금 단계, 다음 단계로 올리는 값)
     초반: 낚싯대 1,000 + 단계당 800 · 황금 찌 800 + 단계당 600 · 가방 1,000 + 단계당 1,000 · 집 5,000부터
     후반: 10단계가 넘으면 가파르게 오르는 값(단계 × 기본값 × (1 + 넘은 단계 × 0.35)) 중 더 비싼 쪽 */
  const UPG_BASE = { rod: 350, bobberLv: 300, bagLv: 400, house: 1500 };
  function upgCost(lv, key) {
    let n = Math.max(1, lv) - 1,
      base = UPG_BASE[key] ?? 0,
      /* 11강부터 오르는 기울기: 가방 0.25 · 집 0.24 (11강 이후 약 20% 인하), 낚싯대·찌는 0.35 */
      steep = lv <= 10 ? lv * base : Math.round((lv * base * (1 + (lv - 10) * (key === "bagLv" ? 0.25 : key === "house" ? 0.24 : 0.35))) / 10) * 10,
      flat =
        key === "rod" ? 1000 + 800 * n
        : key === "bobberLv" ? 800 + 600 * n
        : key === "bagLv" ? 1000 + 1000 * n
        : key === "house" ? 5000 + Math.round((n * 5000) / 19 / 100) * 100
        : 0;
    return Math.max(flat, steep);
  }
  /* 낚싯대: 게이지 반폭 보너스. 10단계까지 +0.3씩, 그 뒤 +0.15씩 (20단계 최대 +4.2)
     (예전 +1.2씩은 20강에서 칸이 막대 대부분을 덮어 너무 쉬웠음) */
  function rodGauge(rod) {
    let r = upgLv("rod", rod);
    return r <= 10 ? (r - 1) * 0.3 : 2.7 + (r - 10) * 0.15;
  }
  /* 물고기 게이지 노란 칸 비율(게임 화면의 YELLOW_K 와 같은 값) */
  const FISH_YELLOW_K = 0.72;
  /* 강화 설명용: 낚싯대 보너스로 노란 칸이 막대에서 얼마나 넓어졌나(%) */
  function rodGaugePct(rod) {
    return Math.round(rodGauge(rod) * FISH_YELLOW_K * 2);
  }
  /* 황금 찌: 레어 이상 가중치 보너스. 10단계까지 +3%씩, 그 뒤 +1.5%씩 (20단계 최대 +42%) */
  function bobberRare(lv) {
    let b = upgLv("bobberLv", lv);
    return b <= 10 ? (b - 1) * 0.03 : 0.27 + (b - 10) * 0.015;
  }
  /* 수족관 하우스: 판매가 20단계 최대 +7% (판매 버프 최대: 칭호 15% + 펫 8% + 집 7% = 30%, 핫타임 별도) */
  function houseSell(lv) {
    return ((upgLv("house", lv) - 1) * 0.07) / 19;
  }
  /* 게이지 노란 칸 반폭 상한: 아무리 보너스가 쌓여도 막대의 70%까지만 */
  const GAUGE_HALF_MAX = 35;

  /* ============================================================
   * 강화 화면
   * ============================================================ */
  function U3({ s: t, update: e, say: a }) {
    let n = [
      {
        key: "rod",
        name: "낚싯대 강화",
        icon: r.jsx(ug, { size: 44 }),
        lv: t.rod,
        cost: upgCost(t.rod, "rod"),
        desc: `성공(초록·노랑) 칸 +${rodGaugePct(t.rod)}%${t.rod < UPG_MAX.rod ? ` → +${rodGaugePct(t.rod + 1)}%` : ""} · 던지기 ${t.rod >= 7 ? "원거리" : t.rod >= 4 ? "중거리" : "근거리"}`,
      },
      {
        key: "bobberLv",
        name: "황금 찌 강화",
        icon: r.jsx("img", {
          src: Ot.bobber,
          alt: "",
          className: "h-11 w-11 object-contain",
        }),
        lv: t.bobberLv,
        cost: upgCost(t.bobberLv, "bobberLv"),
        desc: `레어 이상 등장 가중치 +${Math.round(bobberRare(t.bobberLv) * 100)}%${t.bobberLv < UPG_MAX.bobberLv ? ` → +${Math.round(bobberRare(t.bobberLv + 1) * 100)}%` : ""}`,
      },
      {
        key: "bagLv",
        name: "대용량 가방 강화",
        icon: r.jsx("img", {
          src: Ot.bag,
          alt: "",
          className: "h-11 w-11 object-contain",
        }),
        lv: t.bagLv,
        cost: upgCost(t.bagLv, "bagLv"),
        desc: t.bagLv >= UPG_MAX.bagLv ? `가방 칸 ${14 + t.bagLv - 1}` : `가방 칸 ${14 + t.bagLv - 1} → ${14 + t.bagLv}`,
      },
    ];
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        r.jsxs("div", {
          className: "flex items-center gap-1.5 font-black text-slate-600",
          children: [
            r.jsx("img", { src: Ot.coin, alt: "", className: "h-5 w-5" }),
            " ",
            Rt(t.coins),
          ],
        }),
        n.map((i) =>
          r.jsxs(
            "div",
            {
              className:
                "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
              children: [
                r.jsx("span", {
                  className:
                    "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e3f0fa]",
                  children: i.icon,
                }),
                r.jsxs("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    r.jsxs("div", {
                      className: "font-black text-slate-800",
                      children: [
                        i.name,
                        " ",
                        r.jsxs("span", {
                          className: "text-sky-600",
                          children: ["Lv.", i.lv],
                        }),
                      ],
                    }),
                    r.jsx("div", {
                      className: "text-[12px] font-bold text-slate-500",
                      children: i.desc,
                    }),
                  ],
                }),
                r.jsxs(Qt, {
                  ariaLabel: `${i.name} 하기`,
                  disabled: i.lv >= UPG_MAX[i.key] || t.coins < i.cost,
                  onClick: () => {
                    if (i.lv >= UPG_MAX[i.key]) return;
                    (e(
                      (l) => (
                        (l.coins -= i.cost),
                        (l[i.key] = Math.min(UPG_MAX[i.key], l[i.key] + 1)),
                        (l.quest.upgrade += 1),
                        l
                      ),
                    ),
                      a(`강화 성공! ${i.name} +1`));
                  },
                  children: i.lv >= UPG_MAX[i.key] ? ["최대 강화 (Lv.", UPG_MAX[i.key], ")"] : ["강화하기 ", Rt(i.cost), "코인"],
                }),
              ],
            },
            i.key,
          ),
        ),
      ],
    });
  }

  /* ============================================================
   * 펫·홈 화면
   * ============================================================ */
  function B3({ s: t, update: e, say: a }) {
    let n = upgCost(t.house, "house"),
      houseMax = t.house >= UPG_MAX.house;
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        r.jsxs("div", {
          className: "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
          children: [
            r.jsx("span", {
              className:
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e3f0fa]",
              children: r.jsx("img", {
                src: Ot.pet,
                alt: "",
                className: "h-10 w-10 object-contain",
              }),
            }),
            r.jsxs("div", {
              className: "flex-1",
              children: [
                r.jsxs("div", {
                  className: "font-black text-slate-800",
                  children: ["우리집 수족관 하우스 ", t.house, "단계"],
                }),
                r.jsxs("div", {
                  className: "text-[12px] font-bold text-slate-500",
                  children: [
                    /* 표시를 실제 효과(단계당 +2%)와 맞춤 */
                    "물고기 판매가 보너스 +",
                    Math.round(houseSell(t.house) * 1000) / 10,
                    "%",
                  ],
                }),
              ],
            }),
            r.jsxs(Qt, {
              ariaLabel: "수족관 하우스 증축",
              disabled: houseMax || t.coins < n,
              onClick: () => {
                if (houseMax) return;
                (e((i) => ((i.coins -= n), (i.house = Math.min(UPG_MAX.house, i.house + 1)), i)),
                  a(`마이홈 ${t.house + 1}단계 완성!`));
              },
              children: houseMax ? ["최대 증축 (", UPG_MAX.house, "단계)"] : ["증축 ", Rt(n), "코인"],
            }),
          ],
        }),
        r.jsxs("div", {
          className: "mt-1 font-black text-slate-700",
          children: [
            "동반자 펫 ",
            r.jsx("span", {
              className: "text-[12px] text-slate-400",
              children: "보유한 모든 펫 효과가 누적돼요",
            }),
          ],
        }),
        Li.map((i) => {
          let l = t.pets.includes(i.id),
            s = t.activePet === i.id;
          return r.jsxs(
            "div",
            {
              className:
                "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
              children: [
                r.jsx(ed, {
                  src: td[i.id] ?? "",
                  name: i.name,
                  size: 74,
                  variant: "home",
                  owned: l,
                }),
                r.jsxs("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    r.jsx("div", {
                      className: "font-black text-slate-800",
                      children: i.name,
                    }),
                    r.jsx("div", {
                      className: "text-[12px] font-bold text-slate-500",
                      children: i.bonus,
                    }),
                  ],
                }),
                l
                  ? r.jsx(Qt, {
                      ariaLabel: `${i.name} ${s ? "쉬게 하기" : "동행하기"}`,
                      tone: s ? "dark" : "light",
                      onClick: () =>
                        e((o) => ((o.activePet = s ? null : i.id), o)),
                      children: s ? "동행 중" : "동행하기",
                    })
                  : r.jsxs(Qt, {
                      ariaLabel: `${i.name} 입양`,
                      disabled: t.coins < i.cost,
                      onClick: () => {
                        (e(
                          (o) => (
                            (o.coins -= i.cost),
                            o.pets.push(i.id),
                            (o.activePet = i.id),
                            o
                          ),
                        ),
                          a(`${i.name.split(" ")[0]} 도착!`));
                      },
                      children: ["입양 ", Rt(i.cost), "코인"],
                    }),
              ],
            },
            i.id,
          );
        }),
      ],
    });
  }

  /* ============================================================
   * 업적 칭호 화면
   * ============================================================ */
  /* ---- 프로필 프레임: 얼굴 사진 둘레 테두리. 조건 달성으로 얻고, 랭킹에도 보임 ----
     soon: 그림(미드저니)을 준비 중인 프레임 — 목록에 "준비중"으로만 보이고 고를 수 없음 */
  /* 주간 랭킹 정산 주차 (매주 월요일 오전 09:00 KST 기준) */
  function currentRankWeek() {
    return Math.floor((Date.now() + 3 * 86400000) / 604800000);
  }
  /* 산타마을 이벤트(크리스마스 프레임): 한국 시간 12/17~12/31.
     산타마을(zone 9)에서 낚으면 5%(Perfect 8%) 확률로 산타 선물상자, 25마리 동안 안 나오면 다음 한 마리는 확정.
     선물상자 30개 = 크리스마스 프레임 교환 (약 350~400마리) */
  const XMAS_GOAL = 30,
    SANTA_Z = 9,
    SANTA_PITY = 25,
    SANTA_ZONE = { id: 9, name: "산타마을", desc: "눈 내리는 산타 부두", minLv: 1, emoji: "\uD83C\uDF85" };
  function santaInfo() {
    let d = new Date(Date.now() + 32400000).toISOString(),
      md = d.slice(5, 10);
    return { year: d.slice(0, 4), day: d.slice(0, 10), on: md >= "12-17" && md <= "12-31", before: md < "12-17" };
  }
  /* 이번 해 이벤트에서 모은 선물상자 수 */
  function santaBoxes(t) {
    return t?.santaYear === santaInfo().year ? (t.santaBoxes ?? 0) : 0;
  }
  function santaPity(t) {
    return t?.santaYear === santaInfo().year ? (t.santaPity ?? 0) : 0;
  }
  /* 산타 미끼 값 = 해금된 가장 높은 마을의 미끼 값 (예리 7,000 · 우주 11,000) */
  function santaBaitPrice(t) {
    return BAIT[topZone(t?.lv)]?.price ?? 1000;
  }
  /* 산타마을은 해금된 가장 높은 마을 기준으로 코인·보스 세기를 계산 */
  function effZone(t) {
    return t?.zone === SANTA_Z ? topZone(t?.lv) : (t?.zone ?? 1);
  }
  function zoneInfo(z) {
    return z === SANTA_Z ? SANTA_ZONE : (os.find((v) => v.id === z) ?? os[0]);
  }
  /* 산타마을 눈: 상점 '눈송이'(눈 결정 그림)와 다른, 부드러운 동그란 눈 */
  const SNOW_DOTS = Array.from({ length: 56 }, (t, i) => ({
    x: (i * 37.3) % 100,
    size: 4 + ((i * 7) % 6),
    dur: 7 + ((i * 13) % 7),
    delay: -((i * 1.7) % 12),
    sway: ((i % 2 ? 1 : -1) * (8 + ((i * 5) % 14))),
    blur: i % 3 === 0 ? 1 : 0,
  }));
  function SantaSnow() {
    return r.jsx("div", {
      "aria-hidden": !0,
      className: "pointer-events-none absolute inset-0 z-[1] overflow-hidden",
      children: SNOW_DOTS.map((d, i) =>
        r.jsx(
          "div",
          {
            style: {
              position: "absolute",
              left: `${d.x}%`,
              top: 0,
              width: d.size,
              height: d.size,
              borderRadius: 999,
              background: "#fff",
              boxShadow: "0 0 4px rgba(255,255,255,.8)",
              filter: d.blur ? "blur(1px)" : void 0,
              opacity: 0,
              animation: `fxAmbFall ${d.dur}s linear ${d.delay}s infinite`,
              ["--sway"]: `${d.sway}px`,
            },
          },
          i,
        ),
      ),
    });
  }
  /* 우편함 목록: 기간 내 모든 유저에게 노출, 수령 여부는 s.mailClaimed 로 관리 */
  const MAIL_LIST = [
    {
      id: "santa_open_1217",
      title: "🎅 산타마을 오픈 기념 선물!",
      desc: "12월 17일 산타마을 이벤트 오픈을 기념해\n선물을 보내드려요.",
      from: "12-17",
      until: "12-31",
      untilLabel: "12월 31일까지",
      coins: 10000,
      santaBait: 20,
    },
  ];
  function localMailKey() {
    return "fup_mail_claimed_" + (window.FOnline?.user?.id || "guest");
  }
  function readLocalClaimedMails() {
    try {
      let a = JSON.parse(localStorage.getItem(localMailKey()) || "[]");
      return Array.isArray(a) ? a : [];
    } catch {
      return [];
    }
  }
  function saveLocalClaimedMail(id) {
    try {
      let a = readLocalClaimedMails();
      if (!a.includes(id)) localStorage.setItem(localMailKey(), JSON.stringify([...a, id]));
    } catch {}
  }
  function activeMails() {
    let md = new Date(Date.now() + 32400000).toISOString().slice(5, 10);
    return MAIL_LIST.filter((m) => md >= m.from && md <= m.until);
  }
  function unclaimedMailCount(t) {
    let got = new Set([...(t?.mailClaimed ?? []), ...readLocalClaimedMails()]);
    return activeMails().filter((m) => !got.has(m.id)).length;
  }
  function MailModal({ s: t, update, say }) {
    let list = activeMails(),
      got = [...new Set([...(t?.mailClaimed ?? []), ...readLocalClaimedMails()])],
      unclaimed = list.filter((m) => !got.includes(m.id)).length,
      [picked, setPicked] = H.useState(null),
      pickedClaimed = picked ? got.includes(picked.id) : !1;
    return r.jsxs("div", {
      style: { minHeight: "46dvh", display: "flex", flexDirection: "column", gap: 8 },
      children: [
        r.jsxs("div", {
          className: "flex items-center justify-between text-[13px] font-black text-slate-600",
          children: [
            r.jsxs("span", { children: ["우편 목록 ", list.length, "통"] }),
            r.jsx("span", {
              style: { color: unclaimed > 0 ? "#e11d48" : "#64748b" },
              children: unclaimed > 0 ? `미수령 ${unclaimed}통` : "모두 수령함",
            }),
          ],
        }),
        !list.length &&
          r.jsx("div", {
            className: "rounded-2xl bg-white p-6 text-center text-[13px] font-bold text-slate-400 ds-card",
            children: "도착한 우편이 없어요.",
          }),
        list.map((m) => {
          let claimed = got.includes(m.id);
          return r.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setPicked(m),
              className: "flex w-full items-center gap-3 rounded-2xl bg-white px-3.5 py-3 text-left ds-card active:scale-[0.99]",
              style: { opacity: claimed ? 0.68 : 1 },
              children: [
                r.jsx("span", { className: "relative shrink-0 text-[24px] leading-none", children: claimed ? "📩" : "💌" }),
                r.jsxs("div", {
                  className: "min-w-0 flex-1",
                  children: [
                    r.jsx("div", { className: "truncate text-[14px] font-black text-slate-800", children: m.title }),
                    r.jsx("div", {
                      className: "mt-0.5 text-[11px] font-bold",
                      style: { color: claimed ? "#64748b" : "#e11d48" },
                      children: claimed ? "수령 완료 ✓" : `미수령 · ${m.untilLabel}`,
                    }),
                  ],
                }),
                !claimed &&
                  r.jsx("span", {
                    className: "shrink-0 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-black text-white",
                    children: "열기",
                  }),
              ],
            },
            m.id,
          );
        }),
        picked &&
          r.jsx("div", {
            className: "fixed inset-0 flex items-center justify-center p-5 font-sans",
            style: { zIndex: 9999, background: "rgba(5,15,35,.55)" },
            onClick: () => setPicked(null),
            children: r.jsxs("div", {
              role: "dialog",
              "aria-label": picked.title,
              onClick: (ev) => ev.stopPropagation(),
              className: "relative w-full animate-[pop_.25s_ease-out] rounded-3xl bg-[#eef6fc] p-5 text-center shadow-2xl border-2 border-white",
              style: { maxWidth: 320 },
              children: [
                r.jsx("button", {
                  type: "button",
                  "aria-label": "닫기",
                  onClick: () => setPicked(null),
                  className: "absolute font-black",
                  style: { top: 10, right: 12, width: 30, height: 30, minHeight: 0, borderRadius: 999, background: "#fff", border: "1.5px solid #cbd5e1", color: "#334155" },
                  children: "✕",
                }),
                r.jsx("div", { className: "text-[34px] leading-none", children: pickedClaimed ? "📩" : "💌" }),
                r.jsx("div", { className: "mt-2 text-[16px] font-black text-slate-800", style: { wordBreak: "keep-all" }, children: picked.title }),
                r.jsx("div", { className: "mt-1 inline-block rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-black text-rose-600", children: picked.untilLabel }),
                r.jsx("p", {
                  className: "mt-2.5 rounded-2xl bg-white p-3 text-[12.5px] font-bold text-slate-600 leading-relaxed",
                  style: { wordBreak: "keep-all", whiteSpace: "pre-line" },
                  children: picked.desc,
                }),
                r.jsxs("div", {
                  className: "mt-2.5 flex flex-wrap items-center justify-center gap-2 text-[12px] font-black",
                  children: [
                    picked.coins > 0 &&
                      r.jsxs("span", {
                        className: "inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-amber-800",
                        children: [
                          r.jsx("img", { src: Ot.coin, alt: "", className: "h-4 w-4 object-contain" }),
                          " ",
                          picked.coins.toLocaleString(),
                          "코인",
                        ],
                      }),
                    picked.santaBait > 0 &&
                      r.jsxs("span", {
                        className: "inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-red-700",
                        children: [
                          r.jsx(rg, { size: 18, zone: SANTA_Z }),
                          " 산타 미끼 ",
                          picked.santaBait,
                          "개",
                        ],
                      }),
                  ],
                }),
                r.jsx(Qt, {
                  ariaLabel: `${picked.title} 수령하기`,
                  disabled: pickedClaimed,
                  className: "mt-3.5 w-full py-2.5 text-[14px]",
                  onClick: () => {
                    if (pickedClaimed) return;
                    Snd("reward");
                    saveLocalClaimedMail(picked.id);
                    update((v) => {
                      if ((v.mailClaimed ?? []).includes(picked.id)) return v;
                      v.mailClaimed = [...(v.mailClaimed ?? []), picked.id];
                      if (picked.coins) v.coins = (v.coins ?? 0) + picked.coins;
                      if (picked.santaBait) {
                        if (!v.baits) v.baits = {};
                        v.baits[SANTA_Z] = baitOf(v, SANTA_Z) + picked.santaBait;
                      }
                      if (window.FOnline?.user) window.FOnline.putSave(JSON.stringify(v));
                      return v;
                    });
                    say("🎁 우편 선물을 받았어요! (+10,000코인 · 산타 미끼 20개)");
                    setPicked(null);
                  },
                  children: pickedClaimed ? "수령 완료 ✓" : "선물 받기",
                }),
              ],
            }),
          }),
      ],
    });
  }
  /* 산타마을 이벤트 창: 선물상자 수·프레임 교환·산타 미끼 구입·산타마을 바로가기 */
  function SantaEvent({ s: t, update, say, close, go, hideToday }) {
    let si = santaInfo(),
      n = santaBoxes(t),
      owned = !!t.xmasFrame,
      shownN = owned ? XMAS_GOAL : n,
      price = santaBaitPrice(t),
      here = t.zone === SANTA_Z,
      line = (txt) => r.jsx("div", { className: "font-sans text-[12px] font-bold", style: { color: "#1d3252", lineHeight: 1.45 }, children: txt });
    return r.jsx("div", {
      className: "fixed inset-0 flex items-center justify-center p-5 font-sans",
      style: { zIndex: 40, background: "rgba(5,15,35,.55)" },
      onClick: close,
      children: r.jsxs("div", {
        role: "dialog",
        "aria-label": "산타마을 이벤트",
        onClick: (ev) => ev.stopPropagation(),
        className: "relative w-full animate-[pop_.3s_ease-out] rounded-[26px] text-center",
        style: {
          maxWidth: 310,
          padding: "18px 16px 14px",
          background: "linear-gradient(180deg, #fffaf3 0%, #ffe4e4 100%)",
          border: "3px solid #e0283a",
          boxShadow: "inset 0 2px 0 rgba(255,255,255,.9), 0 0 0 2px #7a1020, 0 10px 26px rgba(10,20,50,.45)",
        },
        children: [
          r.jsx("button", {
            type: "button",
            "aria-label": "닫기",
            onClick: close,
            className: "absolute font-black",
            style: { top: 8, right: 10, width: 32, height: 32, minHeight: 0, borderRadius: 999, background: "#fff", border: "2px solid #e0283a", color: "#7a1020" },
            children: "✕",
          }),
          r.jsx("div", { className: "text-[20px] font-black", style: { color: "#b91c1c", fontFamily: "Jua, system-ui, sans-serif" }, children: "🎅 산타마을 이벤트" }),
          r.jsx("div", { className: "mt-0.5 text-[12px] font-bold text-slate-500", children: "12월 17일 ~ 12월 31일" }),
          r.jsxs("div", {
            className: "rounded-2xl px-3 py-2 text-left",
            style: { marginTop: 4, background: "rgba(255,255,255,.75)", border: "1px solid #fecaca" },
            children: [
              line("· 해금된 마을의 모든 물고기가 나와요"),
              line("· 낚을 때마다 산타 선물상자가 나올 수 있어요"),
              line(`· ${SANTA_PITY}마리 동안 안 나오면 다음 선물상자는 확정!`),
              line(`· 선물상자 ${XMAS_GOAL}개 = 크리스마스 프레임`),
            ],
          }),
          r.jsxs("div", {
            className: "rounded-2xl px-3 py-2",
            style: { marginTop: 4, background: "#fff", border: "2px solid #fecaca" },
            children: [
              r.jsxs("div", {
                className: "flex items-center gap-3",
                children: [
              r.jsx("img", { src: "assets/santa_gift.webp?v=2", alt: "산타 선물상자", style: { width: 54, height: 54, objectFit: "contain", flexShrink: 0 } }),
              r.jsxs("div", {
                className: "min-w-0 flex-1 text-left",
                children: [
                  r.jsxs("div", { className: "text-[13px] font-black", style: { color: "#7a1020" }, children: ["모은 선물상자 ", r.jsx("span", { style: { fontSize: 18, color: "#e0283a" }, children: Math.min(shownN, 999) }), ` / ${XMAS_GOAL}`, owned && " ✓"] }),
                  r.jsx("div", {
                    className: "mt-1 overflow-hidden rounded-full",
                    style: { height: 8, background: "#fde2e2" },
                    children: r.jsx("div", { style: { width: `${Math.min(100, (shownN / XMAS_GOAL) * 100)}%`, height: "100%", background: "linear-gradient(90deg,#f87171,#e0283a)" } }),
                  }),
                  r.jsx("div", { className: "mt-1 text-[11px] font-bold text-slate-500", children: owned ? "크리스마스 프레임 획득 완료!" : here ? `확정까지 ${Math.max(1, SANTA_PITY - santaPity(t))}마리` : "산타마을에서 낚을 때만 나와요" }),
                ],
              }),
                ],
              }),
          r.jsx(Qt, {
            ariaLabel: "크리스마스 프레임 교환",
            className: "mt-2 w-full py-2 text-[14px]",
            disabled: owned || n < XMAS_GOAL || !si.on,
            onClick: () => {
              update((v) => (santaBoxes(v) < XMAS_GOAL || v.xmasFrame ? v : ((v.santaBoxes -= XMAS_GOAL), (v.xmasFrame = !0), v)));
            },
            children: owned ? "크리스마스 프레임 받음 ✓" : n >= XMAS_GOAL ? `선물상자 ${XMAS_GOAL}개로 프레임 교환` : `프레임 교환 (${n}/${XMAS_GOAL})`,
          }),
            ],
          }),
          r.jsxs("div", {
            className: "flex items-center gap-2 rounded-2xl px-3 py-2",
            style: { marginTop: 4, background: "#fff", border: "2px solid #fecaca" },
            children: [
              r.jsx(rg, { size: 34, zone: SANTA_Z }),
              r.jsxs("div", {
                className: "min-w-0 flex-1 text-left",
                children: [
                  r.jsx("div", { className: "text-[13px] font-black", style: { color: "#7a1020" }, children: "산타 미끼 20개" }),
                  r.jsx("div", { className: "text-[11px] font-bold text-slate-500", children: `보유 ${baitOf(t, SANTA_Z)}개 · 산타마을 전용` }),
                ],
              }),
              r.jsx(Qt, {
                ariaLabel: "산타 미끼 20개 사기",
                className: "shrink-0 px-3 py-1.5 text-[13px]",
                disabled: t.coins < price || !si.on,
                onClick: () => {
                  update((v) => (v.coins < price ? v : ((v.coins -= price), buyPack(v, SANTA_Z), v)));
                  Snd("coins");
                  say("산타 미끼 20개 구매!");
                },
                children: `${price.toLocaleString()}코인`,
              }),
            ],
          }),
          r.jsx(Qt, {
            ariaLabel: "산타마을로 가기",
            className: "w-full py-2.5 text-[15px]",
            style: { marginTop: 18 },
            disabled: here || !si.on,
            onClick: go,
            children: here ? "지금 산타마을에 있어요" : "🎅 산타마을로 가기",
          }),
          r.jsx("button", {
            type: "button",
            className: "mt-2 font-sans text-[12px] font-bold text-slate-500 underline",
            style: { minHeight: 0 },
            onClick: hideToday,
            children: "오늘 하루 열지 않기",
          }),
        ],
      }),
    });
  }
  function getFrames(t) {
    /* 마스터 계정도 조건 달성한 프레임만 */
    let adm = !1,
      lv = t?.lv ?? 1,
      dex = t?.dex?.length ?? 0,
      combo = t?.bestCombo ?? 0,
      boss = t?.bossKills ?? 0,
      myth = rs.filter((f) => f.grade === "신화" && (t?.dex ?? []).includes(f.id)).length,
      pc = Object.values(t?.perChar ?? {}),
      totalCatch = pc.reduce((a, c) => a + (c?.catches ?? 0), 0),
      totalSold = pc.reduce((a, c) => a + (c?.coins ?? 0), 0),
      dexClear = t?.dexRewards?.length ?? 0;
    return [
      { id: "frame_basic", name: "기본 나무", cond: "처음부터", ok: !0 },
      { id: "frame_wave", name: "파도", cond: "물고기 누적 250마리", ok: adm || totalCatch >= 250, prog: [Math.min(totalCatch, 250), 250] },
      { id: "frame_silver", name: "은빛 비늘", cond: "도감 160종 이상", ok: adm || dex >= 160, prog: [Math.min(dex, 160), 160] },
      { id: "frame_combo", name: "불꽃 콤보", cond: "최고 콤보 40 이상", ok: adm || combo >= 40, prog: [Math.min(combo, 40), 40] },
      { id: "frame_boss", name: "보스 헌터", cond: "보스 60번 처치", ok: adm || boss >= 60, prog: [Math.min(boss, 60), 60] },
      { id: "frame_gold", name: "황금", cond: "누적 판매 50만 코인", ok: adm || totalSold >= 500000, prog: [Math.min(totalSold, 500000), 500000] },
      { id: "frame_rainbow", name: "무지개", cond: "마을 5곳 이상 도감 100% 완성", ok: adm || dexClear >= 5, prog: [Math.min(dexClear, 5), 5] },
      { id: "frame_myth", name: "신화의 산호", cond: "신화 물고기 6종 이상 획득", ok: adm || myth >= 6, prog: [Math.min(myth, 6), 6] },
      { id: "frame_space", name: "우주의 별", cond: "우주마을 신화 꿀떡이 낚기", ok: adm || (t?.dex ?? []).includes("s30"), prog: [(t?.dex ?? []).includes("s30") ? 1 : 0, 1] },
      { id: "frame_ghost", name: "유령의 등불", cond: "유령마을 신화 고스트플래티 낚기", ok: adm || (t?.dex ?? []).includes("g30"), prog: [(t?.dex ?? []).includes("g30") ? 1 : 0, 1] },
      { id: "frame_toy", name: "브릭 마스터", cond: "토이마을 신화 레고등어 낚기", ok: adm || (t?.dex ?? []).includes("t30"), prog: [(t?.dex ?? []).includes("t30") ? 1 : 0, 1] },
      { id: "frame_crown", name: "랭킹 왕관", cond: "매주 월 9시 정산 · 레벨 1~3위", ok: adm || (!!t?.rankCrown && t?.rankCrownWeek === currentRankWeek()) },
      (() => {
        let x = santaInfo(),
          n = santaBoxes(t);
        return {
          id: "frame_xmas",
          name: "크리스마스",
          cond: x.on ? `🎅 산타마을 이벤트 · 선물상자 ${XMAS_GOAL}개 교환` : x.before ? "🎅 12/17~12/31 산타마을 이벤트" : "이벤트 종료",
          ok: adm || !!t?.xmasFrame,
          prog: x.on ? [t?.xmasFrame ? XMAS_GOAL : Math.min(n, XMAS_GOAL), XMAS_GOAL] : void 0,
        };
      })(),
    ];
  }
  /* 프레임 색: ring = 테두리 배경(그라데이션), glow = 바깥 빛 */
  function frameLook(id) {
    return (
      {
        frame_wave: { ring: "linear-gradient(135deg,#d6f6ff 0%,#38bdf8 45%,#0369a1 100%)", glow: "0 0 0 1.5px #e0f7ff" },
        frame_silver: {
          ring: "linear-gradient(135deg,#ffffff 0%,#cbd5e1 30%,#8a99ad 55%,#f8fafc 75%,#64748b 100%)",
          glow: "0 0 0 1.5px #fff, 0 0 6px rgba(203,213,225,.85)",
        },
        frame_combo: {
          ring: "conic-gradient(from 200deg,#ff3d00,#ff9100,#ffd54f,#ff9100,#ff3d00)",
          glow: "0 0 0 1.5px #fff1d6, 0 0 9px rgba(255,120,0,.75)",
        },
        frame_boss: {
          ring: "linear-gradient(135deg,#f5d36b 0%,#7c3aed 40%,#3b0764 70%,#f5d36b 100%)",
          glow: "0 0 0 1.5px #f5d36b, 0 0 8px rgba(124,58,237,.6)",
        },
        frame_gold: {
          ring: "linear-gradient(135deg,#fff6c4 0%,#f5c542 30%,#b7791f 55%,#ffe58a 75%,#a16207 100%)",
          glow: "0 0 0 1.5px #fff3c4, 0 0 10px rgba(245,197,66,.8)",
        },
        frame_xmas: {
          ring: "repeating-linear-gradient(45deg,#e53935 0 5px,#fff8f0 5px 10px,#2e9e57 10px 15px,#fff8f0 15px 20px)",
          glow: "0 0 0 1.5px #ffe7a3, 0 0 9px rgba(46,158,87,.65)",
        },
        frame_rainbow: {
          ring: "conic-gradient(#ff5f6d,#ffc371,#fff176,#7cf29a,#5ec8f5,#a78bfa,#ff5f6d)",
          glow: "0 0 0 1.5px #fff, 0 0 9px rgba(255,255,255,.75)",
        },
        frame_ghost: {
          ring: "linear-gradient(135deg,#e9e6ff 0%,#7c3aed 45%,#2dd4bf 100%)",
          glow: "0 0 0 1.5px #a7f3d0, 0 0 9px rgba(124,58,237,.7)",
        },
      }[id] ?? { ring: "#9a6a3c", glow: "0 0 0 2px #f3dfc0" }
    );
  }
  /* 프레임 그림 10종 (512px 투명 webp). cx·cy = 그림 속 구멍 중심(%), scale = 얼굴 원 대비 그림 크기(구멍이 얼굴의 97%) */
  /* scale: 링 바깥 지름(위로 튀어나온 장식 제외, 둘레 중앙값)이 모든 프레임에서 얼굴 칸의 1.2배로 같게 */
  var FRAME_IMG = {
    frame_basic: { src: "assets/frame/frame_basic.webp?v=117", cx: 49.9, cy: 49.9, scale: 1.55, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_wave: { src: "assets/frame/frame_wave.webp?v=117", cx: 50.74, cy: 49.19, scale: 1.535, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_silver: { src: "assets/frame/frame_silver.webp?v=117", cx: 49.9, cy: 50.16, scale: 1.422, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_combo: { src: "assets/frame/frame_combo.webp?v=117", cx: 49.89, cy: 53.3, scale: 1.543, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_boss: { src: "assets/frame/frame_boss.webp?v=117", cx: 49.89, cy: 49.9, scale: 1.422, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_gold: { src: "assets/frame/frame_gold.webp?v=117", cx: 49.9, cy: 49.73, scale: 1.528, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_rainbow: { src: "assets/frame/frame_rainbow.webp?v=117", cx: 49.9, cy: 50.04, scale: 1.535, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_myth: { src: "assets/frame/frame_myth.webp?v=117", cx: 49.87, cy: 48.2, scale: 1.422, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_space: { src: "assets/frame/frame_space_v2.png", cx: 49.8, cy: 49.71, scale: 1.422, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_ghost: { src: "assets/frame/frame_ghost.png", cx: 49.8, cy: 51.76, scale: 1.422, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_toy: { src: "assets/frame/frame_toy.png", cx: 49.87, cy: 49.74, scale: 1.603, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_crown: { src: "assets/frame/frame_crown.webp?v=117", cx: 49.89, cy: 52.95, scale: 1.595, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
    frame_xmas: { src: "assets/frame/frame_xmas.webp?v=117", cx: 49.9, cy: 50.87, scale: 1.422, glow: "drop-shadow(0 1px 2px rgba(0,0,0,.28))" },
  };
  /* 프레임 씌운 동그란 얼굴. size = 바깥 지름(px) */
  /* grow: 얼굴은 그대로 두고 프레임 그림만 더 크게 (상단 바 남색 테두리 덮기용) */
  function FrameAvatar({ frame, size, grow = 1, children }) {
    /* 프레임을 한 번도 안 고른 사람(값 없음)도 기본 나무 그림으로 */
    let fi = FRAME_IMG[frame] ?? FRAME_IMG.frame_basic;
    if (fi) {
      let innerD = size * 0.88,
        imgSz = innerD * fi.scale * grow,
        left = size * 0.5 - imgSz * (fi.cx / 100),
        top = size * 0.5 - imgSz * (fi.cy / 100);
      return r.jsxs("div", {
        /* 얼굴은 상자 전체에 넉넉하게 깔고(padding 0), 프레임 그림이 가장자리를 덮음 → 얼굴 가장자리가 안 보임 */
        style: { position: "relative", flexShrink: 0, width: size, height: size, borderRadius: 999, padding: 0, background: "transparent" },
        children: [
          r.jsx("div", {
            /* 얼굴 그림이 덜 덮는 곳은 흰색 대신 연한 하늘색으로 메꿈 */
            style: { position: "relative", width: "100%", height: "100%", borderRadius: 999, overflow: "hidden", background: "#e6f4fb" },
            children,
          }),
          r.jsx("img", {
            src: fi.src,
            alt: "",
            draggable: !1,
            className: "pointer-events-none select-none",
            style: {
              position: "absolute",
              left,
              top,
              width: imgSz,
              height: imgSz,
              maxWidth: "none",
              zIndex: 4,
              filter: fi.glow,
            },
          }),
        ],
      });
    }
    let f = frameLook(frame),
      w = Math.max(3, Math.round(size * 0.09));
    return r.jsx("div", {
      style: {
        position: "relative",
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: 999,
        padding: w,
        background: f.ring,
        boxShadow: `${f.glow}, inset 0 1.5px 2px rgba(255,255,255,.75), inset 0 -1.5px 2px rgba(0,0,0,.28)`,
      },
      children: r.jsx("div", {
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 999,
          overflow: "hidden",
          background: "#fff",
          boxShadow: "0 0 0 1px rgba(255,255,255,.65), inset 0 1px 3px rgba(0,0,0,.2)",
        },
        children,
      }),
    });
  }
  /* 프로필 원 얼굴: 세 캐릭터 얼굴 크기를 눈 위치 기준으로 맞춰 정사각형으로 잘라 둔 그림 (assets/face) */
  const FACE_CROP = { jaeyong: "assets/face/jaeyong.webp?v=104", hayoung: "assets/face/hayoung.webp?v=104", yeri: "assets/face/yeri.webp?v=104" };
  function FaceImg({ char }) {
    return r.jsx("img", {
      src: FACE_CROP[char] ?? FACE_CROP.hayoung,
      alt: "",
      draggable: !1,
      style: { position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "cover" },
    });
  }
  function FrameModal({ s: t, update: e, say: a }) {
    let list = getFrames(t),
      cur = list.find((f) => f.id === t.frame && f.ok && !f.soon)?.id ?? "frame_basic";
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        r.jsx("div", {
          className: "rounded-2xl bg-white p-3 text-[12px] font-bold text-slate-500 ds-card",
          children: "고른 프레임은 상단 프로필과 랭킹에 보여요. 조건을 달성하면 새 프레임이 열려요.",
        }),
        r.jsx("div", {
          className: "grid grid-cols-3 gap-2",
          children: list.map((f) => {
            let on = cur === f.id,
              can = f.ok && !f.soon;
            return r.jsxs(
              "button",
              {
                "aria-label": `${f.name} 프레임${f.soon ? " (준비중)" : can ? "" : " (잠김)"}`,
                "aria-pressed": on,
                disabled: !can,
                onClick: () => {
                  if (!can || on) return;
                  Snd("tap");
                  e((o) => ({ ...o, frame: f.id }));
                  a(`${f.name} 프레임으로 바꿨어요`);
                },
                className: "flex flex-col items-center rounded-2xl bg-white px-1 pb-2 pt-3 text-center ds-card",
                style: { border: on ? "2.5px solid #f7c948" : "2.5px solid transparent", opacity: can ? 1 : 0.85 },
                children: [
                  f.soon
                    ? r.jsx("div", {
                        style: {
                          width: 60,
                          height: 60,
                          borderRadius: 999,
                          border: "3px dashed #cbd5e1",
                          background: "#f1f5f9",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 22,
                        },
                        children: "🎨",
                      })
                    : r.jsxs("div", {
                        style: { position: "relative", filter: can ? "none" : "grayscale(1)", opacity: can ? 1 : 0.55 },
                        children: [
                          /* 잠긴 프레임은 얼굴 없이 회색 테두리 + 자물쇠만 */
                          r.jsx(FrameAvatar, { frame: f.id, size: 60, children: can ? r.jsx(FaceImg, { char: t.char }) : r.jsx("div", { style: { position: "absolute", inset: 0, background: "#eef2f6" } }) }),
                          !can &&
                            r.jsx("span", {
                              style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 },
                              children: "🔒",
                            }),
                        ],
                      }),
                  r.jsx("div", { className: "mt-1.5 text-[13px] font-black text-slate-800", children: f.name }),
                  r.jsx("div", {
                    className: "text-[10px] font-bold leading-tight",
                    style: { color: f.soon ? "#94a3b8" : can ? (on ? "#b7791f" : "#0369a1") : "#94a3b8" },
                    children: f.soon ? "준비중" : on ? "착용 중" : can ? "고르기" : f.cond,
                  }),
                  !can &&
                    !f.soon &&
                    f.prog &&
                    r.jsx("div", {
                      style: { width: 64, height: 5, marginTop: 4, borderRadius: 999, background: "#e2e8f0", overflow: "hidden" },
                      children: r.jsx("div", {
                        style: {
                          width: `${Math.min(100, (f.prog[0] / f.prog[1]) * 100)}%`,
                          height: "100%",
                          background: "linear-gradient(90deg,#fbbf24,#f59e0b)",
                        },
                      }),
                    }),
                  f.soon && r.jsx("div", { className: "text-[9px] font-bold text-slate-400", children: f.cond }),
                ],
              },
              f.id,
            );
          }),
        }),
      ],
    });
  }
  function TitleModal({ s: t, update: e, say: a }) {
    let list = getTitles(t),
      bonus = calcTitleBonus(t),
      cur = t.titleOverride && !isCostumeTitle(t.titleOverride) ? t.titleOverride : null,
      parts = [];
    if (bonus.exp) parts.push(`경험치 +${Math.round(bonus.exp * 100)}%`);
    if (bonus.rare) parts.push(`대어 +${Math.round(bonus.rare * 100)}%`);
    if (bonus.sell) parts.push(`판매가 +${Math.round(bonus.sell * 100)}%`);
    if (bonus.gauge) parts.push(`초록칸 +${bonus.gauge}`);
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        r.jsxs("div", {
          className: "flex items-center justify-between rounded-2xl bg-white p-3 ds-card",
          children: [
            r.jsxs("div", {
              children: [
                r.jsx("div", { className: "text-[11px] font-bold text-slate-400", children: "현재 장착 칭호 · 해금된 모든 칭호는 보유 효과 적용" }),
                r.jsx("div", { className: "text-[15px] font-black text-slate-800", children: cur ? `${titleIcon(cur)} ${cur}` : "칭호 없음 · 아래에서 해금한 칭호를 골라요" }),
                parts.length > 0 &&
                  r.jsxs("div", {
                    className: "mt-1 text-[11px] font-bold",
                    style: { color: "#1f74b8" },
                    children: ["보유 효과 합계: ", parts.join(" · ")],
                  }),
              ],
            }),
            cur &&
              r.jsx(yr, {
                onClick: () => {
                  Snd("tap");
                  e((o) => ({ ...o, titleOverride: null }));
                  a("칭호를 뺐어요");
                },
                children: "칭호 빼기",
              }),
          ],
        }),
        list.map((it) => {
          let eq = cur === it.id;
          return r.jsxs(
            "div",
            {
              className: "flex items-center justify-between gap-2 rounded-2xl bg-white p-3 ds-card",
              style: { opacity: it.ok ? 1 : 0.6 },
              children: [
                r.jsxs("div", {
                  children: [
                    r.jsxs("div", {
                      className: "flex flex-wrap items-center gap-1.5 text-[14px] font-black text-slate-800",
                      children: [
                        `${titleIcon(it.id)} ${it.id}`,
                        r.jsx("span", {
                          className: "rounded-md px-1.5 py-0.5 text-[10px] font-black",
                          style: {
                            background: it.ok ? "#e0f2fe" : "#f1f5f9",
                            color: it.ok ? "#0369a1" : "#64748b",
                          },
                          children: it.label,
                        }),
                      ],
                    }),
                    r.jsx("div", { className: "text-[11px] font-bold text-slate-400", children: it.cond }),
                    !it.ok &&
                      it.prog &&
                      r.jsxs("div", {
                        style: { display: "flex", alignItems: "center", gap: 6, marginTop: 4 },
                        children: [
                          r.jsx("div", {
                            style: { width: 110, height: 6, borderRadius: 999, background: "#e2e8f0", overflow: "hidden" },
                            children: r.jsx("div", {
                              style: {
                                width: `${Math.min(100, (it.prog[0] / it.prog[1]) * 100)}%`,
                                height: "100%",
                                borderRadius: 999,
                                background: "linear-gradient(90deg,#fbbf24,#f59e0b)",
                              },
                            }),
                          }),
                          r.jsx("span", {
                            style: { fontSize: 10, fontWeight: 800, color: "#94a3b8" },
                            children: `${Rt(Math.min(it.prog[0], it.prog[1]))}/${Rt(it.prog[1])}`,
                          }),
                        ],
                      }),
                  ],
                  style: { minWidth: 0 },
                }),
                it.ok
                  ? r.jsx(yr, {
                      selected: eq,
                      onClick: () => {
                        Snd("tap");
                        e((o) => ({ ...o, titleOverride: it.id }));
                        a(`칭호 [${it.id}] 장착!`);
                      },
                      children: eq ? "장착중" : "장착",
                    })
                  : r.jsx("span", {
                      className: "rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-400",
                      children: "미해금",
                    }),
              ],
            },
            it.id,
          );
        }),
      ],
    });
  }

  /* ============================================================
   * 낚시터 이동 화면
   * ============================================================ */
  function Q3({ s: t, hot: h, update: e, say: a, close: n }) {
    return r.jsx("div", {
      className: "flex flex-col gap-2",
      children: os.map((i) => {
        let l = t.lv < i.minLv && !zoneUnlocked(),
          isHot = h && h.zone === i.id,
          s = rs
            .filter((o) => o.zone === i.id)
            .map((o) => o.name)
            .join(" · ");
        return r.jsxs(
          "div",
          {
            className:
              "flex items-center gap-3 rounded-2xl bg-white p-2.5 ds-card",
            style: {
              border:
                t.zone === i.id
                  ? "2.5px solid #f7c948"
                  : "2.5px solid transparent",
            },
            children: [
              r.jsx("img", {
                src: od[i.id],
                alt: `${i.name} 배경`,
                className: "h-14 w-14 shrink-0 rounded-xl object-cover object-center",
              }),
              r.jsxs("div", {
                className: "min-w-0 flex-1",
                children: [
                  r.jsxs("div", {
                    className: "flex flex-wrap items-center gap-1.5 font-black text-slate-800",
                    children: [
                      i.name,
                      r.jsxs("span", {
                        className: "text-[12px] text-slate-400",
                        children: ["(Lv.", i.minLv, "+)"],
                      }),
                      isHot &&
                        r.jsx("span", {
                          className:
                            "rounded-md px-2 py-0.5 text-[10px] font-black text-white",
                          style: {
                            borderRadius: 6,
                            background: h.type === "rare" ? "#f97316" : "#10b981",
                          },
                          children:
                            h.type === "rare"
                              ? `🔥 핫타임 · 대어2배 (${h.leftMin}분)`
                              : `💰 핫타임 · 이 마을 어종 판매+20% (${h.leftMin}분)`,
                        }),
                    ],
                  }),
                  r.jsx("div", {
                    className: "text-[12px] font-bold text-slate-500",
                    children: i.desc,
                  }),
                  /* 출현 어종 목록은 도감에서 보므로 낚시터 카드에서는 뺌 (칸 절약) */
                ],
              }),
              r.jsx(Qt, {
                ariaLabel: `${jo(i.name, "으로", "로")} 이동`,
                disabled: l || t.zone === i.id,
                onClick: () => {
                  (e((o) => ((o.zone = i.id), o)), a(`${i.name} 도착!`), n());
                },
                children:
                  t.zone === i.id
                    ? "현재 위치"
                    : l
                      ? `Lv.${i.minLv} 필요`
                      : "이동",
              }),
            ],
          },
          i.id,
        );
      }),
    });
  }

  /* ============================================================
   * 상점 화면 — 코디 / 이펙트 / 미끼 / 교환 탭
   * ============================================================ */
  function L3({ s: t, update: e, say: a, tab: n, setTab: i }) {
    let [otherBaits, setOtherBaits] = H.useState(!1);
    let l = [
        ["coordi", "코디"],
        ["fx_fish", "낚시효과"],
        ["fx_bg", "배경효과"],
        ["bait", "미끼"],
        ["piece", "교환"],
      ],
      s = t.equip[t.char],
      o = zt.find((y) => y.key === t.char)?.name,
      /* 마스터 계정도 실제로 산 것만 보유 (c 는 관리자 표시용으로만 남김) */
      c = !1,
      u = (y) => c || t.owned.includes(y),
      d = t.coordiEquip[t.char],
      b = t.suitEquip?.[t.char] ?? null,
      p = b ? Hn[b]?.[t.char] : void 0,
      g = (y) =>
        c ||
        t.owned.includes(y.id) ||
        (y.legacyId ? t.owned.includes(y.legacyId) : !1),
      [S, k] = H.useState({}),
      j = (y) =>
        c ||
        t.coordiOwned.includes(y.id) ||
        y.items.some((z) => t.owned.includes(z));
    function h(y, z, G) {
      if (z === "wing") delete y.aura;
      y[z] = G;
    }
    let f = t.fxEquip?.[t.char] ?? {};
    function m(y) {
      if (!y.ready) return;
      let z = u(y.id),
        G = f[y.cat] === y.id;
      if (!z && t.coins < y.cost) {
        a(`코인이 ${Rt(y.cost - t.coins)}개 더 필요해요`);
        return;
      }
      (e((q) => {
        if (!q.fxEquip) q.fxEquip = { jaeyong: {}, hayoung: {}, yeri: {} };
        if (!z) {
          if (((q.coins -= y.cost), !q.owned.includes(y.id)))
            q.owned.push(y.id);
        }
        /* 분위기 효과(반딧불이·눈송이 등)는 낚시터 전체 효과라 세 캐릭터가 같이 쓴다. 찌·줄·궤적은 캐릭터마다 따로 */
        let who = y.cat === "ambiance" ? ["jaeyong", "hayoung", "yeri"] : [q.char];
        for (let k of who) {
          if (!q.fxEquip[k]) q.fxEquip[k] = {};
          if (G) delete q.fxEquip[k][y.cat];
          else q.fxEquip[k][y.cat] = y.id;
        }
        return q;
      }),
        a(
          z
            ? `${y.name} ${G ? "벗기 완료" : "착용 완료!"}`
            : `${y.name} 구매 & 착용 완료!`,
        ));
    }
    function w(y, z) {
      let G = j(y),
        q = nd(y);
      if (!G && t.coins < q) {
        a(`코인이 ${Rt(q - t.coins)}개 더 필요해요`);
        return;
      }
      (e((at) => {
        if (!G) {
          if (((at.coins -= q), !at.coordiOwned.includes(y.id)))
            at.coordiOwned.push(y.id);
          for (let jt of y.items) if (!at.owned.includes(jt)) at.owned.push(jt);
        }
        return (
          (at.coordiEquip[at.char] = { id: y.id, hat: z }),
          (at.suitEquip[at.char] = null),
          delete at.equip[at.char].hat,
          delete at.equip[at.char].top,
          delete at.equip[at.char].bottom,
          delete at.equip[at.char].body,
          /* 의상으로는 칭호를 주지 않음(칭호는 조건 달성 시에만) */
          at
        );
      }),
        a(
          G
            ? `${y.name} 코디 착용 완료!`
            : `${y.name} 코디 구매 & 착용 완료!`,
        ));
    }
    function E(y) {
      (e((z) => ((z.coordiEquip[z.char] = null), z)),
        a(`${y.name} 코디 벗기 완료`));
    }
    function R(y, z) {
      if ((k((G) => ({ ...G, [y.id]: z })), d?.id === y.id))
        e((G) => ((G.coordiEquip[G.char] = { id: y.id, hat: z }), G));
    }
    function T(y) {
      let z = u(y.id),
        G = s.wing === y.id;
      if (!z && t.pieces < y.pieces) {
        a(`의상 조각이 ${y.pieces - t.pieces}개 더 필요해요`);
        return;
      }
      (e((q) => {
        if (!z) {
          if (((q.pieces -= y.pieces), !q.owned.includes(y.id)))
            q.owned.push(y.id);
        }
        if (G) delete q.equip[q.char].wing;
        else h(q.equip[q.char], "wing", y.id);
        return q;
      }),
        a(
          z
            ? `${y.name} ${G ? "벗기 완료" : "착용 완료!"}`
            : `${y.name} 교환 완료!`,
        ));
    }
    function N(y) {
      let z = g(y),
        G = b === y.id;
      if (!z && t.pieces < y.pieces) {
        a(`의상 조각이 ${y.pieces - t.pieces}개 더 필요해요`);
        return;
      }
      (e((q) => {
        if (!z) {
          if (((q.pieces -= y.pieces), !q.owned.includes(y.id)))
            q.owned.push(y.id);
        }
        return ((q.suitEquip[q.char] = G ? null : y.id), q);
      }),
        a(
          z
            ? `${y.name} ${G ? "벗기 완료" : "착용 완료!"}`
            : `${y.name} 교환 완료!`,
        ));
    }
    let C = d ? Ta(d.id, t.char, d.hat) : void 0,
      A = d ? Mg(d.id) : void 0;
    return r.jsxs("div", {
      style: { minHeight: "calc(82dvh - 86px)" },
      children: [
        r.jsxs("div", {
          className: "mb-2 flex flex-wrap items-center gap-1.5",
          children: [
            r.jsxs("span", {
              className: "flex items-center gap-1.5 font-black text-slate-600",
              children: [
                r.jsx("img", { src: Ot.coin, alt: "", className: "h-5 w-5" }),
                " ",
                Rt(t.coins),
                " · 의상 조각 ",
                t.pieces,
                "개",
              ],
            }),
            c &&
              r.jsx("span", {
                className:
                  "rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-black text-amber-900",
                children: "마스터 계정 · 전 아이템 보유",
              }),
          ],
        }),
        r.jsx("div", {
          className: "mb-2 flex gap-1",
          children: l.map(([y, z]) =>
            r.jsx(
              yr,
              { selected: n === y, onClick: () => i(y), compact: !0, children: z },
              y,
            ),
          ),
        }),
        /* 내 캐릭터·착용 아이템 미리보기: 미끼 탭에선 안 보임 */
        n !== "bait" &&
        r.jsxs("div", {
          className:
            "mb-2 flex items-stretch gap-2.5 rounded-2xl bg-white p-2.5 ds-card",
          children: [
            /* 착용 미리보기: 캐릭터를 칸 가운데에 두고, 오른쪽 아래에 지금 쓰는 찌를 함께 보여 줌 */
            r.jsxs("div", {
              className: "relative shrink-0",
              style: { width: 104, height: 142 },
              children: [
                /* 코디·슈트만 입었으면(날개·오라 없음) 상점 썸네일과 같은 방식으로 얼굴 가운데 맞춤 */
                (p || (d && C)) && !s?.wing && !s?.aura
                  ? r.jsx(ShopThumb, {
                      src: p ?? C,
                      w: 104,
                      h: 142,
                      label: `${o} 착용 미리보기`,
                    })
                  : r.jsx("div", {
                      className:
                        "relative h-full w-full overflow-hidden rounded-xl bg-[#bfe3f5]",
                      /* 그림 가운데가 아니라 캐릭터 몸 가운데(bodyCx)를 칸 가운데에 맞춤 */
                      children: r.jsx("div", {
                        className: "absolute",
                        style: {
                          height: 124,
                          aspectRatio: `${we[t.char].aspect}`,
                          left: "50%",
                          bottom: 4,
                          transform: `translateX(-${we[t.char].bodyCx}%)`,
                        },
                        children: r.jsx(sn, {
                          char: t.char,
                          equip: s,
                          alt: `${o} 착용 미리보기`,
                          coordi: p
                            ? { img: p, hat: !0 }
                            : d && C
                              ? { img: C, hat: d.hat, pad: Yn(d.id, t.char, d.hat) }
                              : void 0,
                        }),
                      }),
                    }),
                r.jsx("img", {
                  src: on(f.bobber)?.bobberImg ?? _r,
                  alt: "착용 중인 찌",
                  draggable: !1,
                  className: "pointer-events-none absolute select-none object-contain",
                  style: {
                    right: 4,
                    bottom: 6,
                    width: 30,
                    height: 30,
                    filter: "drop-shadow(0 2px 2px rgba(0,40,80,0.35))",
                  },
                }),
              ],
            }),
            r.jsxs("div", {
              className: "min-w-0 flex-1",
              children: [
                r.jsxs("div", {
                  className: "text-[12px] font-black text-slate-700",
                  children: [
                    o,
                    " 현재 착용",
                  ],
                }),
                r.jsxs("div", {
                  className: "flex flex-wrap gap-1",
                  children: [
                    b &&
                      Jf(b) &&
                      r.jsx("span", {
                        className:
                          "rounded-full bg-amber-100 px-2 py-1 text-[11px] font-black text-amber-800",
                        children: Jf(b).name,
                      }),
                    !b &&
                      A &&
                      r.jsxs("span", {
                        className:
                          "rounded-full bg-amber-100 px-2 py-1 text-[11px] font-black text-amber-800",
                        children: [
                          A.name,
                          " 코디",
                          d?.hat && A.hatName ? ` + ${A.hatName}` : "",
                        ],
                      }),
                    ["hat", "wing", "body"].map((y) => {
                      if (b && (y === "hat" || y === "body")) return null;
                      let z = s[y] ? mr(s[y]) : void 0;
                      return z
                        ? r.jsxs(
                            "span",
                            {
                              className:
                                "flex items-center gap-1 rounded-full bg-sky-100 py-0.5 pr-2 pl-0.5 text-[11px] font-black text-slate-700",
                              children: [
                                r.jsx("img", {
                                  src: He[z.id],
                                  alt: "",
                                  className: "h-6 w-6 object-contain",
                                }),
                                z.name,
                              ],
                            },
                            y,
                          )
                        : null;
                    }),
                    If.map(({ key: y }) => {
                      let z = on(f[y]);
                      return z
                        ? r.jsxs(
                            "span",
                            {
                              className:
                                "flex items-center gap-1 rounded-full bg-violet-100 py-0.5 pr-2 pl-0.5 text-[11px] font-black text-slate-700",
                              children: [
                                r.jsx("img", {
                                  src: z.bobberImg ?? z.particle,
                                  alt: "",
                                  className: "h-6 w-6 object-contain",
                                }),
                                z.name,
                              ],
                            },
                            y,
                          )
                        : null;
                    }),
                    !b &&
                      !A &&
                      !Object.keys(s).length &&
                      !Object.keys(f).length &&
                      r.jsx("span", {
                        className: "text-[11px] font-bold text-slate-400",
                        children: "아직 착용한 아이템이 없어요",
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
        n === "bait" &&
          r.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [
              /* 스타터팩(새싹 미끼): Lv.4 이하만 살 수 있음. Lv.5 이상인데 남은 게 있으면 못 쓴다고 안내 */
              (t.lv <= STARTER_MAX_LV || (t.starterBait ?? 0) > 0) &&
                r.jsxs("div", {
                  className: "flex items-center gap-2 rounded-2xl bg-white p-3 ds-card",
                  style: {
                    ...(starterOk(t) ? { boxShadow: "0 0 0 2.5px #9bd77a" } : {}),
                    ...(t.lv > STARTER_MAX_LV ? { opacity: 0.6 } : {}),
                  },
                  children: [
                    r.jsx(rg, { size: 34, zone: 0 }),
                    r.jsxs("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        r.jsxs("div", {
                          className: "font-black text-slate-800",
                          style: { fontSize: 14 },
                          children: ["새싹 미끼", r.jsx("span", { className: "ml-1 whitespace-nowrap text-[11px] font-bold", style: { color: "#3f8f2a" }, children: "스타터팩" })],
                        }),
                        r.jsx("div", {
                          className: "text-[12px] font-bold leading-snug text-slate-500",
                          style: { wordBreak: "keep-all" },
                          children:
                            t.lv > STARTER_MAX_LV
                              ? `남은 ${t.starterBait}개는 Lv.5부터 쓸 수 없어요`
                              : `Lv.4 이하만 구매 · 초보마을 전용 · Lv.5부터 사용 불가 · 보유 ${t.starterBait ?? 0}개`,
                        }),
                      ],
                    }),
                    r.jsx(Qt, {
                      ariaLabel: "스타터팩 새싹 미끼 20개 사기",
                      disabled: t.lv > STARTER_MAX_LV || t.coins < BAIT[0].price,
                      className: "py-2 text-[13px]",
                      onClick: () => {
                        if (t.lv > STARTER_MAX_LV || t.coins < BAIT[0].price) return;
                        (e((y) => ((y.coins -= BAIT[0].price), buyPack(y, 0), y)),
                          a(`새싹 미끼 20개 구매! (보유 ${(t.starterBait ?? 0) + 20}개)`));
                      },
                      children: t.lv > STARTER_MAX_LV ? "판매 끝" : `20개 ${BAIT[0].price.toLocaleString()}`,
                    }),
                  ],
                }),
              /* 현재 마을 미끼만 상단에 강조 노출 (산타마을일 때는 산타 미끼), 나머지 마을 미끼는 토글로 펼쳐서 구매 */
              ...(() => {
                let allZones = [1, 2, 3, 4, 5, 6, 7],
                  inSanta = t.zone === SANTA_Z && santaInfo().on,
                  curZone = inSanta ? SANTA_Z : allZones.includes(t.zone) ? t.zone : topZone(t.lv),
                  restZones = allZones.filter((z) => z !== curZone),
                  renderBaitCard = (z) => {
                    let isSanta = z === SANTA_Z,
                      b = isSanta ? { ...BAIT[SANTA_Z], price: santaBaitPrice(t) } : BAIT[z],
                      zn = isSanta ? SANTA_ZONE : os.find((o) => o.id === z),
                      locked = !isSanta && t.lv < (zn?.minLv ?? 1) && !zoneUnlocked(),
                      here = z === t.zone && !(z === 1 && starterOk(t) && (t.starterBait ?? 0) > 0);
                    return r.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-2 rounded-2xl bg-white p-3 ds-card",
                        style: { ...(here ? { boxShadow: `0 0 0 2.5px ${isSanta ? "#e8445c" : b.c.fill}` } : {}), ...(locked ? { opacity: 0.55 } : {}) },
                        children: [
                          r.jsx(rg, { size: 34, zone: z }),
                          r.jsxs("div", {
                            className: "min-w-0 flex-1",
                            children: [
                              r.jsxs("div", {
                                className: "font-black text-slate-800",
                                style: { fontSize: 14 },
                                children: [b.name, here && r.jsx("span", { className: "ml-1 text-[11px] font-bold", style: { color: b.c.seg }, children: "지금 마을" })],
                              }),
                              r.jsx("div", {
                                className: "text-[12px] font-bold text-slate-500",
                                children: locked ? `🔒 Lv.${zn?.minLv} ${zn?.name} 열리면 살 수 있어요` : `${zn?.name} 전용 · 보유 ${baitOf(t, z)}개`,
                              }),
                            ],
                          }),
                          r.jsx(Qt, {
                            ariaLabel: `${b.name} 20개 사기`,
                            disabled: locked || t.coins < b.price,
                            className: "py-2 text-[13px]",
                            onClick: () => {
                              if (locked || t.coins < b.price) return;
                              (e((y) => ((y.coins -= b.price), (y.baits[z] = baitOf(y, z) + 20), y)),
                                a(`${b.name} 20개 구매! (보유 ${baitOf(t, z) + 20}개)`));
                            },
                            children: locked ? "잠김" : `20개 ${b.price.toLocaleString()}`,
                          }),
                        ],
                      },
                      "bait" + z,
                    );
                  };
                return [
                  renderBaitCard(curZone),
                  r.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setOtherBaits((v) => !v),
                      className: "flex items-center justify-between rounded-2xl bg-white/80 px-3.5 py-2.5 text-[12px] font-black text-slate-600 ds-card active:scale-[0.99]",
                      children: [
                        r.jsx("span", { children: `다른 마을 미끼 보기 (${restZones.length}종)` }),
                        r.jsx("span", { className: "text-[11px] text-slate-400", children: otherBaits ? "접기 ▲" : "펼치기 ▼" }),
                      ],
                    },
                    "bait-toggle",
                  ),
                  ...(otherBaits ? restZones.map(renderBaitCard) : []),
                ];
              })(),
              /* 상점 무료 미끼는 뺌: 출석 퀘스트(초보 미끼 +5)와 겹침 */
              /* 특수 미끼 판매: 2개 = 10,000코인. 보너스를 다 쌓고 4번 낚시터에서 조건까지 맞춰도 한 번에 더 버는 코인이 약 4,900이라,
                 사서 쓰면 코인은 늘 손해(신화 확률을 사는 아이템) */
              r.jsxs("div", {
                className: "rounded-2xl bg-white p-3 ds-card",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-2 font-black text-slate-800",
                    children: [r.jsx(rg, { size: 30, purple: !0 }), " 특수 미끼 2개 = 10,000코인"],
                  }),
                  r.jsx("div", {
                    className: "text-[12px] font-bold text-slate-500",
                    children: "레어 확률↑ · 신화 물고기 등장↑",
                  }),
                  r.jsx(Qt, {
                    ariaLabel: "특수 미끼 2개 사기",
                    disabled: t.coins < 10000,
                    className: "mt-2 w-full py-2.5 text-[14px]",
                    onClick: () => {
                      if (t.coins < 10000) return;
                      (e((y) => ((y.coins -= 10000), (y.specialBait = (y.specialBait ?? 0) + 2), y)),
                        a(`특수 미끼 2개 구매! (보유 ${(t.specialBait ?? 0) + 2}개)`));
                    },
                    children: "특수 미끼 2개 사기 (10,000코인)",
                  }),
                ],
              }),
            ],
          }),
        n === "coordi" &&
          r.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [
              /* 싼 것부터 (준비 중은 맨 뒤) */
              [...ds].sort((a, b) => !a.ready - !b.ready || nd(a) - nd(b)).map((y) => {
                let z = j(y),
                  G = d?.id === y.id,
                  /* 모자 있는 코디는 항상 모자까지 같이 착용 (모자 쓰기 토글 없음) */
                  q = !!y.hatName,
                  at = y.ready ? Ta(y.id, t.char, q) : void 0,
                  jt = nd(y);
                return r.jsxs(
                  "div",
                  {
                    className:
                      "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
                    children: [
                      at
                        ? r.jsx(ShopThumb, {
                            src: at,
                            w: 76,
                            h: 104,
                            label: `${y.name} 코디 착용 미리보기`,
                          })
                        : r.jsx("div", {
                            className:
                              "flex h-[104px] w-[76px] shrink-0 items-center justify-center rounded-xl bg-[#bfe3f5] text-[12px] font-black text-slate-400",
                            children: "준비 중",
                          }),
                      r.jsxs("div", {
                        className: "min-w-0 flex-1",
                        children: [
                          r.jsxs("div", {
                            className: "font-black text-slate-800",
                            children: [
                              y.name,
                              " 코디",
                              " ",
                              y.ready &&
                                z &&
                                r.jsx("span", {
                                  className:
                                    "rounded-full bg-emerald-100 px-1.5 py-px align-middle text-[10px] font-black text-emerald-700",
                                  style: { display: "inline-block", whiteSpace: "nowrap" },
                                  children: "보유",
                                }),
                            ],
                          }),
                          /* 설명 대신 가격만 크게 */
                          y.ready &&
                            !z &&
                            r.jsxs("div", {
                              className:
                                "mt-1 flex items-center gap-1 text-[14px] font-black",
                              style: { color: "#8a5a10" },
                              children: [
                                r.jsx("img", { src: Ot.coin, alt: "", className: "h-5 w-5" }),
                                Rt(jt),
                              ],
                            }),
                        ],
                      }),
                      !y.ready
                        ? r.jsx(Qt, {
                            ariaLabel: `${y.name} 코디 준비 중`,
                            disabled: !0,
                            tone: "light",
                            children: "준비 중",
                          })
                        : G
                          ? r.jsx(Qt, {
                              ariaLabel: `${y.name} 코디 벗기`,
                              tone: "dark",
                              onClick: () => E(y),
                              children: "착용 중 · 벗기",
                            })
                          : r.jsx(Qt, {
                              ariaLabel: `${y.name} 코디 착용`,
                              disabled: !z && t.coins < jt,
                              onClick: () => w(y, q),
                              children: z ? "착용" : `구매 ${Rt(jt)}코인`,
                            }),
                    ],
                  },
                  y.id,
                );
              }),
            ],
          }),
        (n === "fx_fish" || n === "fx_bg") &&
          r.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [
              If.filter(({ key: y }) =>
                n === "fx_fish" ? y !== "ambiance" : y === "ambiance",
              ).map(({ key: y, label: z, hint: G }) =>
                r.jsxs(
                  "div",
                  {
                    className: "flex flex-col gap-2",
                    children: [
                      r.jsxs("div", {
                        className: "mt-1",
                        children: [
                          r.jsx("h3", {
                            className: "text-[15px] font-black text-slate-700",
                            children: z,
                          }),
                        ],
                      }),
                      Pf.filter((q) => q.cat === y)
                        /* 싼 것부터 (준비 중은 맨 뒤) */
                        .sort((a, b) => !a.ready - !b.ready || (a.cost ?? 0) - (b.cost ?? 0))
                        .map((q) => {
                        let at = q.ready && u(q.id),
                          jt = f[q.cat] === q.id;
                        return r.jsxs(
                          "div",
                          {
                            className:
                              "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
                            children: [
                              r.jsx("span", {
                                className: jt
                                  ? "rounded-2xl ring-2 ring-[#1f7fc4]"
                                  : void 0,
                                children: r.jsx(Sg, { item: q }),
                              }),
                              r.jsxs("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                  r.jsxs("div", {
                                    className: "font-black text-slate-800",
                                    children: [
                                      q.name,
                                      " ",
                                      at &&
                                        r.jsx("span", {
                                          className:
                                            "rounded-full bg-emerald-100 px-1.5 py-px align-middle text-[10px] font-black text-emerald-700",
                                          style: { display: "inline-block", whiteSpace: "nowrap" },
                                          children: "보유",
                                        }),
                                      " ",
                                      q.pair &&
                                        r.jsxs("span", {
                                          className:
                                            "rounded-full bg-violet-100 px-1.5 py-px align-middle text-[10px] font-black text-violet-700",
                                          /* 칩이 두 줄로 꺾이지 않게 — 자리가 모자라면 칩째 다음 줄로 */
                                          style: { display: "inline-block", whiteSpace: "nowrap" },
                                          children: [jo(q.pair, "과", "와"), " 세트"],
                                        }),
                                    ],
                                  }),
                                  q.ready &&
                                    !at &&
                                    r.jsxs("div", {
                                      className:
                                        "mt-1 flex items-center gap-1 text-[14px] font-black",
                                      style: { color: "#8a5a10" },
                                      children: [
                                        r.jsx("img", { src: Ot.coin, alt: "", className: "h-5 w-5" }),
                                        Rt(q.cost),
                                      ],
                                    }),
                                ],
                              }),
                              !q.ready
                                ? r.jsx(Qt, {
                                    ariaLabel: `${q.name} 준비 중`,
                                    disabled: !0,
                                    tone: "light",
                                    children: "준비 중",
                                  })
                                : r.jsx(Qt, {
                                    ariaLabel: `${q.name} ${at ? (jt ? "벗기" : "착용하기") : "구매"}`,
                                    disabled: !at && t.coins < q.cost,
                                    tone: jt ? "dark" : "blue",
                                    onClick: () => m(q),
                                    children: jt
                                      ? "착용 중 · 벗기"
                                      : at
                                        ? "착용하기"
                                        : `구매 ${Rt(q.cost)}코인`,
                                  }),
                            ],
                          },
                          q.id,
                        );
                      }),
                    ],
                  },
                  y,
                ),
              ),
            ],
          }),
        n === "piece" &&
          r.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [
              r.jsxs("p", {
                className: "text-[12px] font-bold text-slate-500",
                children: ["의상 조각 ", t.pieces, "개 보유 · 퀘스트 전부 완료·보스 처치로 모아요"],
              }),
              r.jsx("h3", {
                className: "mt-1 text-[15px] font-black text-slate-700",
                children: "날개",
              }),
              fs.map((y) => {
                let soon = !1,
                  z = !soon && u(y.id),
                  G = !soon && s.wing === y.id;
                return r.jsxs(
                  "div",
                  {
                    className:
                      "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
                    style: soon ? { opacity: 0.65 } : void 0,
                    children: [
                      soon
                        ? r.jsxs("div", {
                            className:
                              "flex shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-400",
                            style: { width: 118, height: 104 },
                            children: [
                              r.jsx("span", {
                                className: "text-[22px] leading-none",
                                children: "🔒",
                              }),
                              r.jsx("span", {
                                className: "mt-1 text-[11px] font-black",
                                children: "준비중",
                              }),
                            ],
                          })
                        : r.jsx(id, {
                            char: t.char,
                            w: 118,
                            h: 104,
                            label: `${y.name} 착용 미리보기`,
                            children: r.jsx(sn, {
                              char: t.char,
                              equip: { wing: y.id },
                              alt: `${o} ${y.name} 미리보기`,
                              coordi: p
                                ? { img: p, hat: !0 }
                                : d && C
                                  ? {
                                      img: C,
                                      hat: d.hat,
                                      pad: Yn(d.id, t.char, d.hat),
                                    }
                                  : void 0,
                            }),
                          }),
                      r.jsxs("div", {
                        className: "relative min-w-0 flex-1",
                        children: [
                          r.jsxs("div", {
                            className: "font-black text-slate-800",
                            children: [
                              y.name,
                              " ",
                              z &&
                                r.jsx("span", {
                                  className:
                                    "rounded-full bg-emerald-100 px-1.5 py-px align-middle text-[10px] font-black text-emerald-700",
                                  style: { display: "inline-block", whiteSpace: "nowrap" },
                                  children: "보유",
                                }),
                            ],
                          }),
                          !z &&
                            r.jsxs("div", {
                              className: "mt-1 text-[14px] font-black",
                              style: { color: "#8a5a10" },
                              children: ["조각 ", y.pieces, "개"],
                            }),
                        ],
                      }),
                      r.jsx(Qt, {
                        ariaLabel: soon
                          ? `${y.name} 준비중`
                          : z
                            ? `${y.name} ${G ? "벗기" : "착용"}`
                            : `${y.name} 교환`,
                        disabled: soon || (!z && t.pieces < y.pieces),
                        tone: G ? "dark" : "blue",
                        onClick: () => !soon && T(y),
                        children: soon
                          ? "준비중"
                          : G
                            ? "착용 중 · 벗기"
                            : z
                              ? "착용"
                              : `조각 ${y.pieces}개로 교환`,
                      }),
                    ],
                  },
                  y.id,
                );
              }),
              r.jsx("h3", {
                className: "mt-2 text-[15px] font-black text-slate-700",
                children: "전신슈트",
              }),
              us.map((y) => {
                let z = g(y),
                  G = b === y.id,
                  q = Hn[y.id]?.[t.char];
                return r.jsxs(
                  "div",
                  {
                    className:
                      "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
                    children: [
                      q &&
                        r.jsx(ShopThumb, {
                          src: q,
                          w: 76,
                          h: 104,
                          label: `${y.name} 착용 미리보기`,
                        }),
                      r.jsxs("div", {
                        className: "relative min-w-0 flex-1",
                        children: [
                          r.jsxs("div", {
                            className: "font-black text-slate-800",
                            children: [
                              y.name,
                              " ",
                              z &&
                                r.jsx("span", {
                                  className:
                                    "rounded-full bg-emerald-100 px-1.5 py-px align-middle text-[10px] font-black text-emerald-700",
                                  style: { display: "inline-block", whiteSpace: "nowrap" },
                                  children: "보유",
                                }),
                            ],
                          }),
                          !z &&
                            r.jsxs("div", {
                              className: "mt-1 text-[14px] font-black",
                              style: { color: "#8a5a10" },
                              children: ["조각 ", y.pieces, "개"],
                            }),
                        ],
                      }),
                      r.jsx(Qt, {
                        ariaLabel: z
                          ? `${y.name} ${G ? "벗기" : "착용"}`
                          : `${y.name} 교환`,
                        disabled: !z && t.pieces < y.pieces,
                        tone: G ? "dark" : "blue",
                        onClick: () => N(y),
                        children: G
                          ? "착용 중 · 벗기"
                          : z
                            ? "착용"
                            : `조각 ${y.pieces}개로 교환`,
                      }),
                    ],
                  },
                  y.id,
                );
              }),
            ],
          }),
      ],
    });
  }

  /* ============================================================
   * 가방 화면
   * ============================================================ */
  function G3({ s: t, bagCap: e, sellAll: a, quote }) {
    let n = t.bag.reduce((i, l) => i + l.price, 0),
      /* 실제로 받는 금액(버프 포함)과 그중 버프로 더 받는 금액 */
      q = quote ?? n,
      [sellMsg, setSellMsg] = H.useState("");
    H.useEffect(() => {
      if (!sellMsg) return;
      let v = window.setTimeout(() => setSellMsg(""), 2600);
      return () => window.clearTimeout(v);
    }, [sellMsg]);
    /* 비워도 창 높이 유지 — 창이 바닥으로 쪼그라들어 말풍선이 잘리지 않게 */
    return r.jsxs("div", {
      style: { minHeight: "46dvh", display: "flex", flexDirection: "column" },
      children: [
        r.jsxs("div", {
          className: "relative mb-2 flex items-center justify-between",
          children: [
            r.jsxs("span", {
              className: "flex items-center gap-1.5 font-black text-slate-700",
              children: [
                r.jsx("img", {
                  src: Ot.bag,
                  alt: "",
                  className: "h-6 w-6 object-contain",
                }),
                " ",
                t.bag.length,
                "/",
                e,
                " ",
              ],
            }),
            r.jsxs(Qt, {
              ariaLabel: "전체 팔기",
              disabled: !t.bag.length,
              onClick: () => {
                let m = a();
                m && setSellMsg(m);
              },
              children: [
                "전체 팔기 ",
                Rt(q),
                q > n &&
                  r.jsxs("span", {
                    style: { fontSize: "0.8em", opacity: 0.85 },
                    children: [" (버프 +", Rt(q - n), ")"],
                  }),
              ],
            }),
            /* 판매 결과 — 전체 팔기 버튼 바로 아래 말풍선 */
            sellMsg &&
              r.jsxs("div", {
                role: "status",
                className:
                  "absolute right-0 z-10 animate-[pop_.25s_ease-out] rounded-2xl px-3 py-2 font-sans text-[13px] font-bold whitespace-nowrap text-white",
                style: {
                  top: "calc(100% + 8px)",
                  background: "#0d2f63",
                  boxShadow: "0 4px 12px rgba(10,30,60,.3)",
                },
                children: [
                  r.jsx("span", {
                    "aria-hidden": !0,
                    style: {
                      position: "absolute",
                      right: 28,
                      top: -6,
                      width: 0,
                      height: 0,
                      borderLeft: "6px solid transparent",
                      borderRight: "6px solid transparent",
                      borderBottom: "7px solid #0d2f63",
                    },
                  }),
                  sellMsg,
                ],
              }),
          ],
        }),
        !t.bag.length &&
          r.jsxs("div", {
            style: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, color: "#8a7350", fontWeight: 800, fontSize: 15 },
            children: [
              r.jsx("img", { src: Ot.bag, alt: "", style: { width: 64, height: 64, objectFit: "contain", opacity: 0.55 } }),
              "가방이 비어 있어요",
            ],
          }),
        r.jsx("div", {
          className: "flex flex-col gap-1.5",
          children: [...t.bag].reverse().map((i, l) => {
            let s = rs.find((o) => o.id === i.fishId);
            if (!s) return null;
            return r.jsxs(
              "div",
              {
                className:
                  "flex items-center gap-3 rounded-2xl bg-white p-2.5 ds-card",
                children: [
                  r.jsx("img", {
                    src: xr[s.id],
                    alt: s.name,
                    className: "h-14 w-14 shrink-0 object-contain",
                  }),
                  r.jsxs("div", {
                    className: "flex-1",
                    children: [
                      r.jsx("span", {
                        className: "font-black text-slate-800",
                        children: s.name,
                      }),
                      " ",
                      r.jsx("span", {
                        className: "text-[12px] font-black",
                        style: { color: ss[s.grade] },
                        children: s.grade,
                      }),
                      r.jsxs("div", {
                        className: "text-[12px] font-bold text-slate-500",
                        children: [
                          i.cm,
                          "cm",
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("span", {
                    className:
                      "flex items-center gap-1 font-black text-amber-600",
                    children: [
                      r.jsx("img", {
                        src: Ot.coin,
                        alt: "",
                        className: "h-[18px] w-[18px]",
                      }),
                      Rt(i.price),
                    ],
                  }),
                ],
              },
              l,
            );
          }),
        }),
      ],
    });
  }

  /* ============================================================
   * 일일 퀘스트 데이터와 화면
   * ============================================================ */
  /* 열린 마을(레벨 기준)의 에픽 이하 어종 중 하나를 고름 (전설·신화 제외) */
  function pickQuestFish(lv) {
    let top = topZone(lv),
      l = rs.filter((f) => f.zone <= top && f.grade !== "신화" && f.grade !== "전설");
    return l[Math.floor(Math.random() * l.length)]?.id ?? null;
  }
  /* 목표 물고기 퀘스트의 마을 (목표가 없으면 열린 가장 높은 마을) */
  function questZone(s) {
    return rs.find((f) => f.id === s?.quest?.target)?.zone ?? topZone(s?.lv);
  }
  function isAllMaxUpg(s) {
    return !!(s && s.rod >= UPG_MAX.rod && s.bobberLv >= UPG_MAX.bobberLv && s.bagLv >= UPG_MAX.bagLv && s.house >= UPG_MAX.house);
  }
  var ps = [
    {
      id: "login",
      name: "오늘 접속하기",
      goal: 1,
      reward: "초보 미끼 +5",
      get: () => 1,
    },
    {
      id: "catch5",
      name: "물고기 5마리 낚기",
      goal: 5,
      reward: "코인 +1,000",
      get: (t) => t.catches,
    },
    {
      id: "rare1",
      name: "레어 이상 1마리",
      goal: 1,
      reward: "특수 미끼 +1",
      get: (t) => t.rare,
    },
    {
      id: "perfect3",
      name: "Perfect 판정 3회",
      goal: 3,
      reward: "코인 +2,000",
      get: (t) => t.perfect,
    },
    {
      id: "upgrade1",
      /* 모두: 오늘의 목표 물고기(열린 마을의 에픽 이하 랜덤 어종) 1마리. 예전 '장비 강화 1회'는 뺌 (id는 그날 받은 기록 때문에 그대로) */
      name: (s) => {
        let f = rs.find((x) => x.id === s?.quest?.target);
        return f ? `${f.name} 1마리 낚기 (${os.find((z) => z.id === f.zone)?.name ?? ""})` : "에픽 물고기 1마리 낚기";
      },
      goal: 1,
      /* 보상은 목표 물고기가 사는 마을의 미끼 +5 */
      reward: (s) => `${BAIT[questZone(s)].name} +5`,
      get: (t) => (t.target ? (t.targetCaught ?? 0) : (t.epic ?? 0)),
    },
  ];
  function X3({ s: t, update: e, say: a }) {
    let n = t.quest,
      i = ps.filter((s) => n.claimed.includes(s.id)).length;
    function l(s) {
      (e((o) => {
        /* 출석 미끼는 초보 미끼. 목표 물고기 퀘스트 미끼는 그 물고기가 사는 마을 미끼 */
        if ((o.quest.claimed.push(s), s === "login")) o.baits[1] = baitOf(o, 1) + 5;
        if (s === "catch5") o.coins += 1000;
        if (s === "rare1") o.specialBait += 1;
        if (s === "perfect3") o.coins += 2000;
        if (s === "upgrade1") o.baits[questZone(o)] = baitOf(o, questZone(o)) + 5;
        if (o.quest.claimed.length >= ps.length && !o.quest.allClaimed)
          ((o.quest.allClaimed = !0), (o.pieces += 1));
        return o;
      }),
        a(
          i + 1 >= ps.length
            ? "오늘의 퀘스트 전부 완료 · 의상 조각 1개 획득!"
            : "보상 수령!",
        ));
    }
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        r.jsxs("p", {
          className: "text-[12px] font-bold text-slate-500",
          children: [
            "매일 00:00 초기화 · 5개 완료하면 의상 조각 +1 (",
            i,
            "/5)",
          ],
        }),
        ps.map((s) => {
          let o = Math.min(s.get(n, t), s.goal),
            c = n.claimed.includes(s.id),
            u = o >= s.goal,
            nm = typeof s.name === "function" ? s.name(t) : s.name;
          return r.jsxs(
            "div",
            {
              className:
                "flex items-center gap-3 rounded-2xl bg-white p-3 ds-card",
              children: [
                r.jsxs("div", {
                  className: "flex-1",
                  children: [
                    r.jsx("div", {
                      className: "font-black text-slate-800",
                      children: nm,
                    }),
                    r.jsxs("div", {
                      className: "text-[12px] font-bold text-slate-500",
                      children: [o, "/", s.goal, " · 보상 ", typeof s.reward === "function" ? s.reward(t) : s.reward],
                    }),
                  ],
                }),
                r.jsx(Qt, {
                  ariaLabel: `${nm} 보상 받기`,
                  disabled: !u || c,
                  onClick: () => l(s.id),
                  children: c ? "수령 완료" : u ? "보상 받기" : "진행 중",
                }),
              ],
            },
            s.id,
          );
        }),
      ],
    });
  }

  /* ============================================================
   * 온라인 랭킹 화면 — 모든 유저 비교 (DB 함수 get_ranking)
   * ============================================================ */
  var RANK_TABS = [
    ["lv", "레벨"],
    ["catches", "물고기"],
    ["combo", "최고 콤보"],
    ["dex", "도감"],
  ];
  /* 랭킹에서 다른 플레이어를 누르면 뜨는 정보 팝업: 지금 코디한 모습 + 기본 기록 */
  /* 그림에서 낚싯대 끝 고리(오른쪽 위 첫 불투명 픽셀) 찾기 — 게임 화면과 같은 계산 */
  function popFindTip(im) {
    let cache = window.__popTipCache || (window.__popTipCache = {}),
      src = im.currentSrc || im.src;
    if (src in cache) return cache[src];
    if (!im.complete || !im.naturalWidth) return null;
    let res = null;
    try {
      let w = im.naturalWidth,
        h = im.naturalHeight,
        c = document.createElement("canvas");
      ((c.width = w), (c.height = h));
      let g = c.getContext("2d");
      g.drawImage(im, 0, 0);
      let x0 = Math.floor(w * 0.7),
        cw = w - x0,
        D = g.getImageData(x0, 0, cw, Math.floor(h * 0.5)).data;
      for (let yy = 0; yy < Math.floor(h * 0.5) && !res; yy++)
        for (let xx = 0; xx < cw; xx++)
          if (D[(yy * cw + xx) * 4 + 3] > 180) {
            res = [(x0 + xx + 0.5) / w, Math.min(h - 1, yy + 1.5) / h];
            break;
          }
    } catch {}
    return ((cache[src] = res), res);
  }
  function rankTitleOk(p) {
    let t = p?.title;
    if (!t || isCostumeTitle(t)) return null;
    let lv = p.lv ?? 1, cb = p.best_combo ?? 0, dx = p.dex ?? 0, ct = p.catches ?? 0;
    let rules = {
      "초보 낚시꾼": lv >= 5,
      "타점의 달인": cb >= 25,
      "숙련 낚시꾼": lv >= 12,
      "베테랑 낚시꾼": lv >= 18,
      "피버 마스터": cb >= 30,
      "물고기 박사": dx >= 70,
      "전설의 강태공": lv >= 25,
      "천 마리 낚시꾼": ct >= 1000,
      "신화의 어신": lv >= 30,
    };
    if (t in rules && !rules[t]) return null;
    return t;
  }
  function rankFrameOk(p) {
    let f = p?.look?.frame;
    if (!f || f === "frame_basic") return "frame_basic";
    let dx = p.dex ?? 0, cb = p.best_combo ?? 0, ct = p.catches ?? 0;
    let rules = {
      frame_wave: ct >= 250,
      frame_silver: dx >= 160,
      frame_combo: cb >= 40,
    };
    if (f in rules && !rules[f]) return "frame_basic";
    return f;
  }
  function PlayerCard({ p, onClose }) {
    let stageRef = H.useRef(null),
      charRef = H.useRef(null),
      [realTip, setRealTip] = H.useState(null);
    H.useEffect(() => {
      /* 그림이 뜨면 실제 낚싯대 끝 위치(무대 아래 가운데 기준 CSS px)를 잰다. 코디 그림이 늦게 뜰 수 있어 몇 번 더 잰다 */
      let alive = !0,
        tries = 0,
        measure = () => {
          let st = stageRef.current,
            box = charRef.current;
          if (!alive || !st || !box) return;
          let S = st.getBoundingClientRect(),
            zf = st.offsetWidth > 0 ? S.width / st.offsetWidth || 1 : 1,
            best = null;
          for (let im of box.querySelectorAll("img")) {
            if (/\/(wing|fx|design)\//.test(im.getAttribute("src") || "")) continue;
            let t = popFindTip(im);
            if (!t || !im.offsetWidth) continue;
            let R = im.getBoundingClientRect(),
              px = (R.left - S.left + t[0] * R.width) / zf,
              py = (R.top - S.top + t[1] * R.height) / zf;
            if (!best || px - py > best[0] - best[1]) best = [px, py];
          }
          if (best) setRealTip({ x: best[0] - st.offsetWidth / 2, y: best[1] - st.offsetHeight });
          else if (tries++ < 20) window.setTimeout(measure, 120);
        };
      measure();
      let t2 = window.setTimeout(measure, 600),
        t3 = window.setTimeout(measure, 1500);
      return () => {
        ((alive = !1), window.clearTimeout(t2), window.clearTimeout(t3));
      };
    }, [p]);
    let ch = we[p.char] ? p.char : "hayoung",
      lk = p.look ?? {},
      eq = lk.equip && typeof lk.equip === "object" ? lk.equip : {},
      suitImg = lk.suit ? Hn[lk.suit]?.[ch] : void 0,
      co = lk.coordi && lk.coordi.id ? lk.coordi : null,
      /* 예전에 모자를 벗고 저장한 사람도 모자 있는 코디는 모자 쓴 그림(그 크기)으로 */
      coHat = co ? !!(co.hat || Mg(co.id)?.hatName) : !1,
      coImg = co ? Ta(co.id, ch, coHat) : void 0,
      pet = lk.pet ? Li.find((v) => v.id === lk.pet) : void 0,
      /* 낀 찌·줄 스킨 (없으면 기본 찌·흰 줄) */
      fxx = lk.fx && typeof lk.fx === "object" ? lk.fx : {},
      bobFx = on(fxx.bobber),
      lineFx = on(fxx.line),
      /* 배경효과(반딧불이·눈송이·벚꽃 등). 밤 낚시터(하영이네·예리마을)는 게임처럼 더 밝게 */
      ambFx = on(fxx.ambiance),
      ambNight = (lk.zone >= 3 && lk.zone !== SANTA_Z) || (!lk.zone && (ch === "hayoung" || ch === "yeri")),
      ambRise = ambFx && (ambFx.id === "fx_amb_bubble" || ambFx.id === "fx_amb_firefly"),
      bobSrc = bobFx?.bobberImg ?? E3,
      bobW2 = bobFx?.bobberImg ? Math.round(26 * (bobFx.bobberAspect ?? 1)) : 20,
      bobH2 = bobFx?.bobberImg ? 26 : 20,
      /* 찌 자리 (무대 아래 가운데를 (0,0)으로 한 px): 줄 없이 낚싯대 끝 고리에 찌 꼭지를 바로 매단다.
         잰 값이 없으면 캐릭터 기본 비율로 */
      boxW = 166 * we[ch].aspect,
      bobX = realTip ? realTip.x : boxW * (we[ch].tipX - we[ch].bodyCx / 100),
      bobY = realTip ? realTip.y : -(16 + 166 * (1 - we[ch].tipY)),
      coordi = suitImg
        ? { img: suitImg, hat: !0 }
        : co && coImg
          ? { img: coImg, hat: coHat, pad: Yn(co.id, ch, coHat) }
          : void 0,
      stat = (k, v) =>
        r.jsxs("div", {
          className: "flex flex-col items-center rounded-xl bg-white py-1.5 ds-card",
          children: [
            r.jsx("span", { className: "text-[10px] font-bold text-slate-400", children: k }),
            r.jsx("span", { className: "text-[14px] font-black", style: { color: "#1f74b8" }, children: v }),
          ],
        });
    return r.jsx("div", {
      className: "fixed inset-0 z-30 flex items-center justify-center bg-black/45 px-6",
      onClick: (n) => (n.stopPropagation(), onClose()),
      children: r.jsxs("div", {
        role: "dialog",
        "aria-label": `${p.nickname} 정보`,
        className: "relative w-full animate-[pop_.35s_ease-out] p-4 font-sans",
        style: {
          maxWidth: 300,
          borderRadius: 24,
          background: "linear-gradient(180deg,#fffdf8 0%,#f5ebd4 100%)",
          border: "3px solid #f0cb78",
          boxShadow: "0 0 0 2px #6b4714, 0 8px 20px rgba(10,25,55,.35)",
        },
        onClick: (n) => n.stopPropagation(),
        children: [
          r.jsx("button", {
            "aria-label": "닫기",
            onClick: onClose,
            className: "absolute flex h-8 w-8 items-center justify-center rounded-full font-bold",
            style: { top: 8, right: 8, zIndex: 2, background: "linear-gradient(180deg,#fffaf0,#f3e6cc)", border: "1.5px solid #e8c88a", color: "#2a3c5e" },
            children: "✕",
          }),
          r.jsxs("div", {
            /* 배경: 그 캐릭터네 게임 배경(선착장 부분) + 발밑 그림자 */
            ref: stageRef,
            className: "relative mx-auto flex items-end justify-center overflow-hidden rounded-2xl",
            /* 발이 프레임 안에 들어오게 아래 여백 */
            style: {
              height: 200,
              paddingBottom: 16,
              border: "2px solid #fff",
              boxShadow: "inset 0 0 18px rgba(10,40,80,.25), 0 2px 0 #e8c88a",
            },
            children: [
              /* 게임 배경 그림을 잘라 씀: 게임에서 캐릭터가 서는 자리(가로 28%, 세로 78%)가
                 팝업의 발 위치(가운데, 아래 16px)에 오도록 크게 키워 맞춤 → 선착장 위에 서 있게 */
              /* 배경: 게임 배경 그림을 470px 로 줄여(줌아웃) 선착장 위 발 자리(x 27.9%, y 78%)가 캐릭터 발(가운데, 아래 16px)에 오게 놓음.
                 470px 이 왼쪽 빈틈 없이 줄일 수 있는 최소 크기 */
              r.jsx("div", {
                "aria-hidden": !0,
                style: {
                  position: "absolute",
                  left: "calc(50% - 131px)",
                  bottom: -168,
                  width: 470,
                  height: 836,
                  /* 그 사람이 지금 있는 낚시터 그림 (정보 없으면 캐릭터네 배경) */
                  backgroundImage: `url(${od[lk.zone] ?? `assets/bg-${ch}.webp`})`,
                  backgroundSize: "100% 100%",
                },
              }),
              r.jsx("div", {
                "aria-hidden": !0,
                style: {
                  position: "absolute",
                  left: "50%",
                  bottom: 8,
                  width: 120,
                  height: 22,
                  transform: "translateX(-50%)",
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse at center, rgba(60,30,10,.4) 0%, rgba(60,30,10,.18) 45%, rgba(60,30,10,0) 72%)",
                },
              }),
              r.jsx("div", {
                ref: charRef,
                /* 캐릭터 몸 중심(bodyCx)이 상자 가운데 오게 옆으로 옮김 (낚싯대 때문에 그림이 오른쪽으로 넓음) */
                style: { position: "relative", height: 166, aspectRatio: `${we[ch].aspect}`, transform: `translateX(${50 - we[ch].bodyCx}%)` },
                children: r.jsx(sn, { char: ch, equip: eq, alt: `${p.nickname} 코디`, coordi }),
              }),
              /* 배경효과: 무대 안에서 게임처럼 떠오르거나(반딧불이·물방울) 내려옴(눈·꽃잎) */
              ambFx &&
                r.jsx("div", {
                  "aria-hidden": !0,
                  style: { position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 },
                  children: [8, 22, 38, 54, 70, 86, 14, 46, 62, 94].map((x, k) =>
                    r.jsx(
                      "img",
                      {
                        src: ambFx.particle,
                        alt: "",
                        draggable: !1,
                        className: "select-none",
                        style: {
                          position: "absolute",
                          left: `${x}%`,
                          top: ambRise ? "100%" : -12,
                          width: 10 + (k % 3) * 4,
                          maxWidth: "none",
                          opacity: 0,
                          mixBlendMode: ambFx.id === "fx_amb_firefly" ? "screen" : void 0,
                          filter: `drop-shadow(0 0 ${ambNight ? 8 : 5}px ${ambFx.color}) brightness(${ambNight ? 1.25 : 1})`,
                          animation: `${ambRise ? "popAmbRise" : "popAmbFall"} ${5 + (k % 4) * 1.3}s linear ${-(k * 0.9)}s infinite`,
                          ["--sway"]: `${10 + (k % 3) * 8}px`,
                        },
                      },
                      `amb${k}`,
                    ),
                  ),
                }),
              /* 줄·찌 효과 반짝이: 낀 효과의 입자 그림이 찌 둘레에서 번갈아 반짝임 */
              (lineFx || bobFx) &&
                [0, 1, 2, 3].map((k) => {
                  let fx = (k % 2 ? bobFx : lineFx) ?? lineFx ?? bobFx,
                    px = bobX + [-14, 14, 8, -10][k],
                    py = bobY + [-2, 4, 20, 18][k];
                  return r.jsx(
                    "img",
                    {
                      src: fx.particle,
                      alt: "",
                      "aria-hidden": !0,
                      draggable: !1,
                      className: "pointer-events-none select-none",
                      style: {
                        position: "absolute",
                        left: `calc(50% + ${px - 6}px)`,
                        bottom: -py - 6,
                        width: 12,
                        maxWidth: "none",
                        opacity: 0,
                        /* 미리 컴파일된 CSS 에 없는 클래스라 인라인으로 */
                        animation: `fxTwinkle 1.8s ease-in-out ${k * 0.45}s infinite`,
                        filter: `drop-shadow(0 0 4px ${fx.color})`,
                      },
                    },
                    `tw${k}`,
                  );
                }),
              /* 찌: 낚싯대 끝에 매달려 꼭지를 축으로 살짝 흔들림 */
              r.jsx("img", {
                src: bobSrc,
                alt: "",
                draggable: !1,
                className: "select-none",
                style: {
                  animation: "popBobSway 1.8s ease-in-out infinite",
                  transformOrigin: `${(bobFx?.bobberTipX ?? 0.5) * 100}% 0`,
                  position: "absolute",
                  left: `calc(50% + ${bobX - bobW2 * (bobFx?.bobberTipX ?? 0.5)}px)`,
                  bottom: -bobY - bobH2,
                  width: bobW2,
                  height: bobH2,
                  maxWidth: "none",
                  objectFit: "contain",
                  /* 효과 찌는 인게임처럼 자기 색으로 빛남 */
                  filter: bobFx ? `drop-shadow(0 0 5px ${bobFx.color})` : "drop-shadow(0 2px 2px rgba(0,30,60,.35))",
                },
              }),
              /* 데려온 펫: 캐릭터 앞 왼쪽 아래, 다리에 일부 포개지게 */
              pet &&
                td[pet.id] &&
                r.jsx("img", {
                  src: td[pet.id],
                  alt: pet.name.split(" (")[0],
                  style: { animation: "popPetBob 1.6s ease-in-out infinite", position: "absolute", left: "calc(50% - 62px)", bottom: 10, width: 58, zIndex: 2, transform: "scaleX(-1)", filter: "drop-shadow(0 3px 3px rgba(0,40,80,.3))" },
                }),
            ],
          }),
          r.jsxs("div", {
            className: "mt-2 text-center",
            children: [
              r.jsx("div", {
                className: "flex items-center justify-center gap-2",
                children: [
                  r.jsx(FrameAvatar, { frame: rankFrameOk(p), size: 34, children: r.jsx(FaceImg, { char: p.char }) }),
                  r.jsx("div", { className: "text-[17px] font-black text-slate-800", children: p.nickname }),
                ],
              }),
              r.jsx("div", {
                className: "text-[12px] font-bold text-slate-500",
                children: (() => {
                  let tt = rankTitleOk(p);
                  return tt ? `${titleIcon(tt)} ${tt}` : "칭호 없음";
                })(),
              }),
            ],
          }),
          r.jsxs("div", {
            className: "mt-2 grid grid-cols-4 gap-1.5",
            children: [
              stat("레벨", `Lv.${p.lv}`),
              stat("물고기", Rt(p.catches)),
              stat("콤보", p.best_combo),
              stat("도감", p.dex),
            ],
          }),
        ],
      }),
    });
  }
  function Z3({ s: t }) {
    let isGuest = !!window.FOnline?.isGuest,
      [sort, setSort] = H.useState("lv"),
      [pick, setPick] = H.useState(null),
      [rankDelta, setRankDelta] = H.useState({}),
      q = Ys({
        queryKey: ["ranking", sort],
        queryFn: () => pr.getRanking({ sort }),
        enabled: !isGuest,
        staleTime: 30000,
        retry: 1,
      }),
      list = q.data?.players ?? [],
      top = list.filter((p) => p.rank <= 50),
      me = list.find((p) => p.is_me);
    H.useEffect(() => {
      if (!me?.rank) return;
      try {
        let seen = JSON.parse(window.localStorage.getItem("pisingeobce2-rank-seen-v1") || "{}"),
          prev = seen[sort];
        if (prev && prev !== me.rank) {
          setRankDelta((d) => ({ ...d, [sort]: prev - me.rank }));
        }
        seen[sort] = me.rank;
        window.localStorage.setItem("pisingeobce2-rank-seen-v1", JSON.stringify(seen));
      } catch {}
    }, [me?.rank, sort]);
    let delta = rankDelta[sort] ?? 0,
      value = (p) =>
        sort === "catches"
          ? `${Rt(p.catches)}마리`
          : sort === "combo"
            ? `${p.best_combo}콤보`
            : sort === "dex"
              ? `${p.dex}종`
              : `Lv.${p.lv}`,
      row = (p, pinned) =>
        r.jsxs(
          "div",
          {
            role: "button",
            tabIndex: 0,
            "aria-label": `${p.nickname} 정보 보기`,
            onClick: () => setPick(p),
            onKeyDown: (n) => (n.key === "Enter" || n.key === " ") && setPick(p),
            className:
              "flex cursor-pointer items-center gap-3 rounded-2xl bg-white px-3 py-2.5 ds-card",
            style: {
              border: p.is_me
                ? "2.5px solid #f7c948"
                : "2.5px solid transparent",
            },
            children: [
              r.jsx("span", {
                className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[15px] ${p.rank <= 3 ? "text-white shadow " + ["bg-amber-400", "bg-slate-400", "bg-amber-700"][p.rank - 1] : "text-slate-500"}`,
                children: p.rank,
              }),
              r.jsx(FrameAvatar, {
                frame: rankFrameOk(p),
                size: 42,
                children: r.jsx(FaceImg, { char: p.char }),
              }),
              r.jsxs("div", {
                className: "min-w-0 flex-1",
                children: [
                  r.jsxs("div", {
                    className: "truncate font-black text-slate-800",
                    children: [
                      p.nickname,
                      p.is_me &&
                        r.jsx("span", {
                          className:
                            "ml-1 rounded-full bg-sky-100 px-1.5 py-px align-middle font-sans text-[9px] font-black text-sky-700",
                          children: "나",
                        }),
                      p.is_me &&
                        delta !== 0 &&
                        r.jsx("span", {
                          className: `ml-1 rounded-full px-1.5 py-px align-middle font-sans text-[9px] font-black ${delta > 0 ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`,
                          children: delta > 0 ? `▲${delta}` : `▼${-delta}`,
                        }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "truncate text-[11px] font-bold text-slate-400",
                    /* 아랫줄은 칭호만(탭의 숫자는 오른쪽에 크게 나옴). 칭호가 없으면 "칭호 없음" (레벨 기본 칭호는 없앰) */
                    children: (() => {
                      let tt = rankTitleOk(p);
                      return tt ? `${titleIcon(tt)} ${tt}` : "칭호 없음";
                    })(),
                  }),
                ],
              }),
              r.jsx("span", {
                className: "shrink-0 font-black",
                style: { color: "#1f74b8" },
                children: value(p),
              }),
            ],
          },
          (pinned ? "me-" : "") + p.rank,
        );
    if (isGuest) {
      return r.jsxs("div", {
        className: "flex flex-col items-center rounded-2xl bg-white text-center ds-card",
        style: { padding: "28px 20px", gap: 10 },
        children: [
          r.jsx("div", { style: { fontSize: 36, lineHeight: 1 }, children: "🏆" }),
          r.jsx("p", {
            className: "font-black text-slate-800",
            style: { fontSize: 16, marginTop: 4, wordBreak: "keep-all" },
            children: "회원가입하고 랭킹을 확인하세요",
          }),
          r.jsx("p", {
            className: "font-bold text-slate-500",
            style: { fontSize: 12.5, lineHeight: 1.55, wordBreak: "keep-all", whiteSpace: "pre-line" },
            children: "게스트 모드에서는 랭킹을 불러올 수 없어요.\n가입하면 지금 기록이 그대로 이어집니다!",
          }),
          r.jsx("button", {
            onClick: () => window.FOnline?.promptAuth("signup"),
            className: "rounded-full bg-[#2f8fd0] font-black text-white shadow active:scale-95",
            style: { marginTop: 8, padding: "11px 22px", fontSize: 14 },
            children: "💾 회원가입하고 랭킹 보기",
          }),
        ],
      });
    }
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        pick && r.jsx(PlayerCard, { p: pick, onClose: () => setPick(null) }),
        r.jsx("div", {
          className: "flex gap-1.5",
          role: "group",
          "aria-label": "랭킹 기준",
          children: RANK_TABS.map(([k, label]) =>
            r.jsx(
              "button",
              {
                "aria-pressed": sort === k,
                onClick: () => setSort(k),
                className: `flex-1 rounded-full py-2 text-[13px] font-black ${sort === k ? "bg-[#2f8fd0] text-white" : "bg-white text-slate-500 ds-card"}`,
                children: label,
              },
              k,
            ),
          ),
        }),
        q.isPending &&
          r.jsx("p", {
            className: "py-6 text-center text-[13px] font-bold text-slate-400",
            children: "랭킹 불러오는 중…",
          }),
        q.isError &&
          r.jsx("p", {
            className: "py-6 text-center text-[13px] font-bold text-red-500",
            children: "랭킹을 불러오지 못했어요. 잠시 후 다시 열어주세요.",
          }),
        !q.isPending &&
          !q.isError &&
          !top.length &&
          r.jsx("p", {
            className: "py-6 text-center text-[13px] font-bold text-slate-400",
            children: "아직 랭킹이 없어요.",
          }),
        me &&
          me.rank > 50 &&
          r.jsxs("div", {
            className: "flex flex-col gap-1",
            children: [
              r.jsx("p", {
                className: "text-[12px] font-bold text-slate-500",
                children: "내 순위",
              }),
              row(me, !0),
            ],
          }),
        ...top.map((p) => row(p, !1)),
      ],
    });
  }

  /* ============================================================
   * 설정 화면 — 디자인 시트·착용 테스트·초기화 진입
   * ============================================================ */
  /* 설정: 효과음·배경음악 켜기/끄기 (js/sound.js 설정에 저장) */
  function SoundToggles() {
    let readVibe = () => {
        try {
          return window.localStorage.getItem("pisingeobce2-vibe-v1") !== "off";
        } catch {
          return !0;
        }
      },
      [st, setSt] = H.useState(() => ({
        ...(window.FSound?.settings() ?? { sfx: !0, bgm: !0 }),
        vibe: readVibe(),
      }));
    let row = (label, key, set) =>
      r.jsxs("button", {
        "aria-label": `${label} ${st[key] ? "끄기" : "켜기"}`,
        onClick: () => {
          (set(!st[key]),
            setSt({ ...(window.FSound?.settings() ?? st), vibe: readVibe() }));
        },
        className:
          "flex min-w-0 items-center justify-between gap-1 rounded-2xl bg-white py-3 font-black whitespace-nowrap text-slate-700 ds-card",
        style: { paddingLeft: 10, paddingRight: 8, fontSize: 14 },
        children: [
          label,
          r.jsx("span", {
            className: `rounded-full px-2.5 py-1 text-[12px] text-white ${st[key] ? "bg-[#2f8fd0]" : "bg-slate-400"}`,
            children: st[key] ? "켜짐" : "꺼짐",
          }),
        ],
      });
    return window.FSound
      ? r.jsxs("div", {
          style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 },
          children: [
            row("효과음", "sfx", (v) => window.FSound.setSfx(v)),
            row("배경음악", "bgm", (v) => window.FSound.setBgm(v)),
            /* 진동: 안드로이드 등 지원 기기만 (아이폰은 진동 기능 없음) */
            row("진동", "vibe", (v) => {
              try {
                window.localStorage.setItem("pisingeobce2-vibe-v1", v ? "on" : "off");
              } catch {}
              v && vib(40);
            }),
          ],
        })
      : null;
  }
  /* 설정: 내 계정 — 닉네임, 캐릭터 외형 변경, 로그아웃 */
  function AccountBox({ char, update, say }) {
    let fo = window.FOnline,
      [busy, setBusy] = H.useState(!1),
      /* 닉네임 바꾸기: null = 닫힘, 문자열 = 입력 중 */
      [nickEdit, setNickEdit] = H.useState(null),
      [nickErr, setNickErr] = H.useState("");
    if (!fo?.profile) return null;
    let saveNick = async () => {
      if (busy || nickEdit == null) return;
      setBusy(!0);
      setNickErr("");
      try {
        await fo.setNickname(nickEdit);
        setNickEdit(null);
        update((q) => q);
        say("닉네임을 바꿨어요");
      } catch (err) {
        setNickErr(err?.message || "바꾸지 못했어요. 잠시 후 다시 해주세요");
      }
      setBusy(!1);
    };
    let change = async (key) => {
      if (busy || key === char) return;
      setBusy(!0);
      try {
        (await fo.setChar(key),
          update((q) => ((q.char = key), q)),
          say("캐릭터 외형을 바꿨어요. 진행은 그대로예요"));
      } catch (err) {
        say("바꾸지 못했어요. 잠시 후 다시 해주세요");
      }
      setBusy(!1);
    };
    return r.jsxs("div", {
      className: "rounded-2xl bg-white p-3 ds-card",
      children: [
        r.jsxs("div", {
          className: "flex items-center justify-between",
          children: [
            r.jsxs("div", {
              className: "font-black text-slate-800",
              children: [
                fo.profile.nickname,
                fo.isAdmin &&
                  r.jsx("span", {
                    className:
                      "ml-1.5 rounded-full bg-amber-400 px-1.5 py-px align-middle font-sans text-[10px] font-black text-amber-900",
                    children: "마스터",
                  }),
              ],
            }),
            fo.isGuest
              ? r.jsx("button", {
                  "aria-label": "회원가입하고 기록 저장",
                  onClick: () => fo.promptAuth("signup"),
                  className:
                    "rounded-full bg-amber-400 px-3 py-1.5 text-[12px] font-black text-amber-950",
                  children: "💾 기록 저장·가입",
                })
              : r.jsxs("div", {
                  className: "flex shrink-0 gap-1.5",
                  children: [
                    /* 닉네임 변경: 로그아웃과 같은 크기의 버튼. 누르면 입력칸 열림/닫힘 */
                    fo.setNickname &&
                      r.jsx("button", {
                        "aria-label": "닉네임 변경",
                        "aria-pressed": nickEdit != null,
                        onClick: () =>
                          nickEdit == null
                            ? (setNickErr(""), setNickEdit(fo.profile.nickname))
                            : (setNickEdit(null), setNickErr("")),
                        className: "rounded-full px-3 py-1.5 text-[12px] font-black text-white",
                        style: { background: "linear-gradient(180deg,#4fb3ff,#1f7fe0)", boxShadow: "0 2px 0 #1660b0" },
                        children: "닉네임 변경",
                      }),
                    r.jsx("button", {
                      "aria-label": "로그아웃",
                      onClick: () => fo.signOut(),
                      className:
                        "rounded-full bg-slate-200 px-3 py-1.5 text-[12px] font-black text-slate-600",
                      style: { boxShadow: "0 2px 0 #b8c2cf" },
                      children: "로그아웃",
                    }),
                  ],
                }),
          ],
        }),
        nickEdit != null &&
          r.jsxs("form", {
            className: "mt-2",
            noValidate: !0,
            onSubmit: (ev) => (ev.preventDefault(), saveNick()),
            children: [
              r.jsxs("div", {
                className: "flex gap-1.5",
                children: [
                  r.jsx("input", {
                    "aria-label": "새 닉네임",
                    value: nickEdit,
                    maxLength: 10,
                    autoFocus: !0,
                    autoComplete: "off",
                    placeholder: "닉네임 (2~10자)",
                    onChange: (ev) => setNickEdit(ev.target.value),
                    className:
                      "min-w-0 flex-1 rounded-xl border-2 border-sky-200 bg-sky-50 px-3 py-1.5 text-[14px] font-bold text-slate-800 outline-none",
                  }),
                  r.jsx("button", {
                    type: "submit",
                    disabled: busy,
                    className: "rounded-xl px-3 text-[13px] font-black text-white",
                    style: { background: "linear-gradient(180deg,#4fb3ff,#1f7fe0)", opacity: busy ? 0.6 : 1 },
                    children: "저장",
                  }),
                  r.jsx("button", {
                    type: "button",
                    onClick: () => (setNickEdit(null), setNickErr("")),
                    className: "rounded-xl bg-slate-200 px-3 text-[13px] font-black text-slate-600",
                    children: "취소",
                  }),
                ],
              }),
              nickErr &&
                r.jsx("p", {
                  role: "alert",
                  className: "mt-1 text-[12px] font-bold text-red-600",
                  children: nickErr,
                }),
            ],
          }),
        r.jsx("p", {
          className: "mt-2 text-[12px] font-bold text-slate-500",
          children: "캐릭터 외형 바꾸기 (레벨·코인·도감은 그대로)",
        }),
        r.jsx("div", {
          className: "mt-1.5 flex gap-2",
          children: zt.map((v) =>
            r.jsxs(
              "button",
              {
                "aria-label": `${v.name} 외형으로 바꾸기`,
                "aria-pressed": char === v.key,
                disabled: busy,
                onClick: () => change(v.key),
                className:
                  "flex flex-1 flex-col items-center rounded-xl bg-sky-50 py-2 text-[13px] font-black text-slate-700",
                style: {
                  border:
                    char === v.key
                      ? "2.5px solid #f7c948"
                      : "2.5px solid transparent",
                },
                children: [
                  r.jsx("img", {
                    src: Nr[v.key],
                    alt: "",
                    className: "mb-1 h-10 w-10 rounded-full bg-sky-100 object-cover",
                    style: { objectPosition: "50% 12%" },
                  }),
                  v.name,
                ],
              },
              v.key,
            ),
          ),
        }),
      ],
    });
  }
  function K3({
    update: t,
    say: e,
    close: a,
    openDesign: n,
    openCoordi: i,
    char: ch,
  }) {
    /* "처음부터 다시 시작"(저장 초기화)은 실수로 누르면 되돌릴 수 없어서 뺌 */
    return r.jsxs("div", {
      className: "flex flex-col gap-2",
      children: [
        r.jsx(AccountBox, { char: ch, update: t, say: e }),
        r.jsx(SoundToggles, {}),
        /* 버전 표시: index.html 의 app.js?v=N 을 100으로 나눠 v1.88 처럼 보여 줌 */
        r.jsx("p", {
          className: "font-sans",
          style: { margin: "4px 0 -10px", textAlign: "center", fontSize: 11, lineHeight: "14px", color: "#8a7f73" },
          children: (() => {
            let v = +(document.querySelector('script[src*="app.js?v="]')?.getAttribute("src")?.match(/v=(\d+)/)?.[1] ?? 0);
            return v ? `v${(v / 100).toFixed(2)}` : "";
          })(),
        }),
      ],
    });
  }
  var gs = P(_t()),
    V3 = new Fr(),
    Gg = document.querySelector("[data-generated-space-root]");
  if (!Gg) throw Error("missing root element");
  /* 로그인·캐릭터 만들기(js/online.js)가 끝난 뒤 게임을 그린다 */
  (window.FOnline?.ready ?? Promise.resolve())
    .catch((err) => {
      (console.error(err),
        (document.body.innerHTML =
          '<p style="padding:24px;font-family:sans-serif;color:#fff">서버에 연결하지 못했어요. 새로고침해 주세요.<br><small style="opacity:.7">' +
          String(err?.message ?? err).replace(/</g, "&lt;") +
          "</small></p>"));
      throw err;
    })
    .then(() => Lg.createRoot(Gg).render(
    gs.jsx(Qg.StrictMode, {
      children: gs.jsx(sc, {
        client: V3,
        children: gs.jsx("div", {
          className: "hatch-space-root",
          "data-generated-space-root": !0,
          children: gs.jsx(Bg, {}),
        }),
      }),
    }),
  ));
})();
