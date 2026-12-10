const __vite__mapDeps = () => [];
import {
    o as e
} from "./rolldown-runtime.js";
import {
    C as t,
    m as n,
    t as r
} from "./utils.js";
import {
    t as i
} from "./react-1.js";
import "./Paths.js";
import {
    t as a
} from "./jsx-runtime.js";
import {
    h as o,
    l as s
} from "./_index.js";
import {
    t as c
} from "./QuizTypes.js";
import {
    t as l
} from "./TutorialConsts.js";
var u = e(i()),
    d = {
        background: `#673ab7`
    },
    f = a(),
    p = u.lazy(() => o(() => import(`./host.js`).then(e => e.t), __vite__mapDeps([]))),
    m = u.lazy(() => o(() => import(`./App-42.js`), __vite__mapDeps([]))),
    h = () => {
        let [e, i] = u.useState(!0), [a, o] = u.useState(), s = n(`id`);
        if (u.useEffect(() => {
                s ? s === l.mapId ? (o(c.map), i(!1)) : t({
                    url: `/api/matchmaker/intent/fetch-source/${s}`,
                    success: e => {
                        o(e), i(!1)
                    },
                    error: () => {
                        o(c.original), i(!1)
                    }
                }) : window.location.href = `/me`
            }, []), !e && a) {
            if (a === c.original) return (0, f.jsx)(u.Suspense, {
                fallback: (0, f.jsx)(g, {}),
                children: (0, f.jsx)(p, {})
            });
            if (a === c.map) return (0, f.jsx)(u.Suspense, {
                fallback: (0, f.jsx)(g, {}),
                children: (0, f.jsx)(m, {
                    createDetails: {
                        intentId: s
                    }
                })
            })
        }
        return (0, f.jsx)(g, {
            children: (0, f.jsx)(r, {
                title: `Host`
            })
        })
    },
    g = s.div`
  flex: 1;
  background: ${d.background};
`;
export {
    h as
    default
};