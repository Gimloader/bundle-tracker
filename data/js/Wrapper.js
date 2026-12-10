const __vite__mapDeps = () => [];
import {
    o as e
} from "./rolldown-runtime.js";
import {
    t
} from "./utils.js";
import {
    t as n
} from "./react-1.js";
import {
    t as r
} from "./jsx-runtime.js";
import {
    h as i
} from "./_index.js";
var a = e(n()),
    o = r(),
    s = a.lazy(() => i(() => import(`./App-50.js`), __vite__mapDeps([]))),
    c = () => (0, o.jsxs)(a.Suspense, {
        fallback: (0, o.jsx)(`div`, {}),
        children: [(0, o.jsx)(t, {
            title: `GiveKit`
        }), (0, o.jsx)(s, {})]
    });
export {
    c as
    default
};