const __vite__mapDeps = () => [];
import {
    o as e
} from "./rolldown-runtime.js";
import {
    t
} from "./react-1.js";
import {
    r as n
} from "./SixteenByNineScaler.js";
import {
    t as r
} from "./jsx-runtime.js";
import {
    h as i,
    l as a
} from "./_index.js";
import {
    t as o
} from "./motion.js";
import {
    t as s
} from "./zIndex.js";
import {
    ot as c,
    z as l
} from "./App-42.js";
var u = e(t()),
    d = r(),
    f = u.lazy(() => i(() => import(`./Modal-2.js`), __vite__mapDeps([]))),
    p = .3,
    m = l(e => (c(Phaser.Input.Keyboard.KeyCodes.ESC, e.close, [e.close]), (0, d.jsx)(h, {
        children: (0, d.jsx)(g, {
            initial: {
                background: `rgba(0,0,0,0)`
            },
            animate: {
                background: `rgba(0,0,0,0.7)`
            },
            exit: {
                background: `rgba(0,0,0,0)`
            },
            transition: {
                duration: p
            },
            children: (0, d.jsx)(u.Suspense, {
                fallback: null,
                children: (0, d.jsx)(f, {
                    ...e
                })
            })
        })
    }))),
    h = a(n).attrs({
        className: `maxAll`
    })`
  overflow: hidden;
  z-index: ${s.primaryContent};
`,
    g = a(o.div).attrs({
        className: `maxAll`
    })``;
export {
    p as ANIMATION_DURATION, m as
    default
};