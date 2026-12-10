const __vite__mapDeps = () => [];
import {
    o as e
} from "./rolldown-runtime.js";
import {
    C as t,
    E as n
} from "./utils.js";
import {
    t as r
} from "./react-1.js";
import {
    t as i
} from "./message.js";
import {
    t as a
} from "./jsx-runtime.js";
import {
    h as o
} from "./_index.js";
var s = e(r()),
    c = a(),
    l = s.lazy(() => o(() => import(`./Overview.js`), __vite__mapDeps([]))),
    u = s.lazy(() => o(() => import(`./Requirements.js`), __vite__mapDeps([]))),
    d = s.lazy(() => o(() => import(`./Form-2.js`), __vite__mapDeps([]))),
    f = e => {
        let [r, a] = s.useState(`overview`);
        return (0, c.jsx)(s.Suspense, {
            fallback: null,
            children: r === `overview` ? (0, c.jsx)(l, {
                next: () => a(`requirements`)
            }) : r === `requirements` ? (0, c.jsx)(u, {
                requiresUsername: e.requiresUsername,
                refetch: e.refetch,
                publishRequirementError: e.publishRequirementError,
                next: () => a(`form`)
            }) : r === `form` ? (0, c.jsx)(d, {
                handleSubmit: r => new Promise((a, o) => {
                    t({
                        url: `/api/created-map/listing/create`,
                        data: {
                            name: r.name,
                            description: r.description,
                            imageUrl: r.imageUrl,
                            educationalRating: r.educationalRating,
                            map: window._mapId
                        },
                        success: () => {
                            i.success(`Map published!`), e.refetch(), a(null)
                        },
                        error: e => {
                            n({
                                e,
                                default: {
                                    title: `Error publishing map`,
                                    content: `Please try again.`
                                }
                            }), o(e)
                        }
                    })
                })
            }) : null
        })
    };
export {
    f as
    default
};