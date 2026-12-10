const __vite__mapDeps = () => [];
import {
    o as e
} from "./rolldown-runtime.js";
import {
    t
} from "./react-1.js";
import {
    t as n
} from "./jsx-runtime.js";
import {
    h as r
} from "./_index.js";
var i = e(t()),
    a = n(),
    o = i.lazy(() => r(() => import(`./LatexRenderer.js`), __vite__mapDeps([]))),
    s = e => (0, a.jsx)(i.Suspense, {
        fallback: e.fallback || null,
        children: (0, a.jsx)(o, {
            latex: e.latex
        })
    });
export {
    s as t
};