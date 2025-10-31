module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/components/elements/CustomCursor.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CustomCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function CustomCursor() {
    const cursorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cursorRef2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const speed = 0.2;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const move = (e)=>{
            target.current.x = e.clientX;
            target.current.y = e.clientY;
        };
        const animate = ()=>{
            pos.current.x += (target.current.x - pos.current.x) * speed;
            pos.current.y += (target.current.y - pos.current.y) * speed;
            const x = pos.current.x;
            const y = pos.current.y;
            if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if (cursorRef2.current) cursorRef2.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            requestAnimationFrame(animate);
        };
        // Hover detection
        const addHover = ()=>{
            cursorRef.current?.classList.add("hover");
            cursorRef2.current?.classList.add("hover");
        };
        const removeHover = ()=>{
            cursorRef.current?.classList.remove("hover");
            cursorRef2.current?.classList.remove("hover");
        };
        // Add hover events for interactive elements
        const interactiveElements = document.querySelectorAll("a, button, [data-cursor='hover']");
        interactiveElements.forEach((el)=>{
            el.addEventListener("mouseenter", addHover);
            el.addEventListener("mouseleave", removeHover);
        });
        window.addEventListener("mousemove", move);
        animate();
        return ()=>{
            window.removeEventListener("mousemove", move);
            interactiveElements.forEach((el)=>{
                el.removeEventListener("mouseenter", addHover);
                el.removeEventListener("mouseleave", removeHover);
            });
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cursorRef,
                className: "custom-cursor__cursor"
            }, void 0, false, {
                fileName: "[project]/components/elements/CustomCursor.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cursorRef2,
                className: "custom-cursor__cursor-two"
            }, void 0, false, {
                fileName: "[project]/components/elements/CustomCursor.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/components/elements/WowInit.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WowInit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function WowInit() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let mounted = true;
        let instance = null;
        (async ()=>{
            if (!mounted) return;
            // Helper to instantiate and init the WOW constructor
            const initCtor = (Ctor)=>{
                try {
                    if (!Ctor) return null;
                    const RealCtor = typeof Ctor === "function" ? Ctor : Ctor.WOW || Ctor.default || Ctor;
                    if (typeof RealCtor !== "function") return null;
                    const wow = new RealCtor({
                        boxClass: "wow",
                        animateClass: "animate__animated",
                        offset: 100,
                        mobile: true,
                        live: true
                    });
                    wow.init();
                    return wow;
                } catch (err) {
                    console.error("WOW ctor init error:", err);
                    return null;
                }
            };
            // Try multiple import strategies
            const tryImports = async ()=>{
                const importCandidates = [
                    // some environments expose dist built file
                    "wowjs/dist/wow.js",
                    // main package entry
                    "wowjs"
                ];
                for (const path of importCandidates){
                    try {
                        // dynamic import
                        // eslint-disable-next-line @typescript-eslint/no-var-requires
                        const mod = await __turbopack_context__.f({
                            "wowjs/dist/wow.js": {
                                id: ()=>"[project]/node_modules/wowjs/dist/wow.js [app-ssr] (ecmascript, async loader)",
                                module: ()=>__turbopack_context__.A("[project]/node_modules/wowjs/dist/wow.js [app-ssr] (ecmascript, async loader)")
                            },
                            "wowjs": {
                                id: ()=>"[project]/node_modules/wowjs/dist/wow.js [app-ssr] (ecmascript, async loader)",
                                module: ()=>__turbopack_context__.A("[project]/node_modules/wowjs/dist/wow.js [app-ssr] (ecmascript, async loader)")
                            }
                        }).import(path);
                        // mod may be: { WOW }, or { default: { WOW } }, or default ctor, or function
                        // try several shapes
                        const possibleCtors = [
                            mod?.WOW,
                            mod?.default?.WOW,
                            mod?.default,
                            mod
                        ];
                        for (const c of possibleCtors){
                            const inst = initCtor(c);
                            if (inst) return inst;
                        }
                    } catch (err) {
                    // ignore and try next candidate
                    // console.debug(`Import ${path} failed:`, err);
                    }
                }
                return null;
            };
            try {
                // First attempt via imports
                instance = await tryImports();
                // If imports failed, try to use global window.WOW (maybe loaded by other scripts)
                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
                // Last resort: inject CDN script (official wow 1.1.2)
                if (!instance && typeof document !== "undefined") {
                    await new Promise((resolve, reject)=>{
                        // Avoid adding twice
                        if (document.querySelector('script[data-wow-cdn]')) {
                            // if already present wait a bit for it to load
                            setTimeout(()=>{
                                const W = window.WOW;
                                if (W) {
                                    instance = initCtor(W);
                                }
                                resolve();
                            }, 300);
                            return;
                        }
                        const s = document.createElement("script");
                        s.src = "https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js";
                        s.setAttribute("data-wow-cdn", "1");
                        s.async = true;
                        s.onload = ()=>{
                            // window.WOW should now exist
                            const W = window.WOW || window.wow;
                            instance = initCtor(W);
                            resolve();
                        };
                        s.onerror = (e)=>{
                            console.error("Failed to load WOW CDN script", e);
                            reject(e);
                        };
                        document.body.appendChild(s);
                    });
                }
            } catch (err) {
                console.error("Unexpected error initializing WOW:", err);
            }
        })();
        return ()=>{
            mounted = false;
            // optional: attempt to cleanup if WOW instance exposes something (usually not)
            try {
                if (instance && typeof instance.destroy === "function") {
                    instance.destroy();
                }
            } catch (e) {
            // ignore
            }
        };
    }, []);
    return null;
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__32a07a52._.js.map