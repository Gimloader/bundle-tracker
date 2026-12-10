const __vite__mapDeps = () => [];
import {
    o as e
} from "./rolldown-runtime.js";
import {
    t
} from "./react-1.js";
import {
    a as n
} from "./modal-1.js";
import {
    t as r
} from "./jsx-runtime.js";
import {
    h as i
} from "./_index.js";
var a = e(t()),
    o = r(),
    s = a.lazy(() => i(() => import(`./NotionContent.js`), __vite__mapDeps([]))),
    c = e => {
        let t = e.hideSkeleton ? (0, o.jsx)(`div`, {
            className: `maxWidth`
        }) : (0, o.jsx)(`div`, {
            className: `maxWidth`,
            children: (0, o.jsx)(n, {
                active: !0,
                title: !1,
                paragraph: {
                    rows: 9
                }
            })
        });
        return (0, o.jsx)(a.Suspense, {
            fallback: t,
            children: (0, o.jsx)(s, {
                ...e
            })
        })
    };
export {
    c as t
};