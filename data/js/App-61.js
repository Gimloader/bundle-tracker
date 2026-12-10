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
    f = u.lazy(() => i(() => import(`./App-82.js`), __vite__mapDeps([]))),
    p = .3,
    m = l(e => (c(Phaser.Input.Keyboard.KeyCodes.ESC, e.close, []), (0, d.jsx)(h, {
        children: (0, d.jsx)(g, {
            initial: {
                background: `rgba(0,0,0,0)`
            },
            animate: {
                background: `rgba(0,0,0,0.4)`
            },
            exit: {
                background: `rgba(0,0,0,0)`
            },
            transition: {
                duration: p
            },
            onClick: e.close,
            children: (0, d.jsx)(_, {
                initial: {
                    x: `125%`
                },
                animate: {
                    x: `0%`
                },
                exit: {
                    x: `125%`
                },
                transition: {
                    duration: p,
                    ease: `easeOut`
                },
                onClick: e => e.stopPropagation(),
                children: (0, d.jsx)(u.Suspense, {
                    fallback: (0, d.jsx)(`div`, {}),
                    children: (0, d.jsx)(f, {
                        status: e.status,
                        style: e.style,
                        tableGroup: e.tableGroup,
                        craft: e.craft,
                        collect: e.collect,
                        item: e.item,
                        itemAmount: e.itemAmount,
                        craftingDurationMs: e.craftingDurationMs,
                        itemFinishesCraftingAt: e.itemFinishesCraftingAt,
                        itemDisposalMs: e.itemDisposalMs,
                        itemDisposedAt: e.itemDisposedAt,
                        itemCrafterCharacterId: e.itemCrafterCharacterId,
                        useCrafterCollectionAdvantage: e.useCrafterCollectionAdvantage,
                        close: e.close
                    })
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
    })`
  position: relative;
`,
    _ = a(o.div)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 70%;
  max-width: 420px;
  box-shadow: -13px 2px 54px 1px rgba(0, 0, 0, 0.41);
  overflow: hidden;
`;
export {
    m as
    default
};