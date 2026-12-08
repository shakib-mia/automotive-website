module.exports=[(()=>{"use strict";return["[project]/src/app/[locale]/layout.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LocaleLayout,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteFooter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/SiteFooter.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteHeader$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/SiteHeader.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$LocaleProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/LocaleProvider.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/params.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seo.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LOCALES"].map((locale)=>({
            locale
        }));
}
async function generateMetadata({ params }) {
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveLocale"])(params);
    const { site } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(locale);
    return {
        metadataBase: new URL(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].siteUrl),
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildMetadata"])({
            locale,
            path: "/",
            title: `${site.name} — ${site.tagline}`,
            description: site.description,
            absoluteTitle: true
        })
    };
}
async function LocaleLayout({ children, params }) {
    const locale = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$params$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resolveLocale"])(params);
    const { ui } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(locale);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: locale,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            className: "flex min-h-screen flex-col",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$LocaleProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LocaleProvider"], {
                locale: locale,
                ui: ui,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#main",
                        className: "sr-only z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4",
                        children: ui.skipToContent
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/layout.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteHeader$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SiteHeader"], {
                        locale: locale
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/layout.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        id: "main",
                        className: "flex-1",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/layout.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteFooter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SiteFooter"], {
                        locale: locale
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/layout.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/[locale]/layout.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/[locale]/layout.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/[locale]/layout.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/DesktopNavigation.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DesktopNavigation",
    ()=>DesktopNavigation,
    "isActivePath",
    ()=>isActivePath
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DesktopNavigation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DesktopNavigation() from the server but DesktopNavigation is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/layout/DesktopNavigation.tsx", "DesktopNavigation");
const isActivePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call isActivePath() from the server but isActivePath is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/layout/DesktopNavigation.tsx", "isActivePath");
}),"[project]/src/components/layout/DesktopNavigation.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$DesktopNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/layout/DesktopNavigation.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$DesktopNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/layout/LanguageSwitcher.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LanguageSwitcher",
    ()=>LanguageSwitcher
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const LanguageSwitcher = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call LanguageSwitcher() from the server but LanguageSwitcher is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/layout/LanguageSwitcher.tsx", "LanguageSwitcher");
}),"[project]/src/components/layout/LanguageSwitcher.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/layout/LanguageSwitcher.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/layout/MobileNavigation.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MobileNavigation",
    ()=>MobileNavigation
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const MobileNavigation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call MobileNavigation() from the server but MobileNavigation is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/layout/MobileNavigation.tsx", "MobileNavigation");
}),"[project]/src/components/layout/MobileNavigation.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$MobileNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/layout/MobileNavigation.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$MobileNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/layout/SiteFooter.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteFooter",
    ()=>SiteFooter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Container$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/Container.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/contact.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
function FooterTitle({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        className: "text-xs font-bold uppercase tracking-[0.18em] text-white/55",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/layout/SiteFooter.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
function SiteFooter({ locale }) {
    const { site, navigation } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(locale);
    const contact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getContactDetails"])(locale);
    const social = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].social.filter((item)=>item.url.trim().length > 0);
    const placeholderClass = (configured)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])(!configured && "italic text-white/55");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "on-dark bg-navy text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Container$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Container"], {
                className: "grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xl font-extrabold tracking-tight",
                                children: site.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm text-racing",
                                children: site.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-5 max-w-sm text-sm leading-relaxed text-white/70",
                                children: site.footer.blurb
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterTitle, {
                                children: site.footer.navigateTitle
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-5 space-y-3 text-sm",
                                children: navigation.footer.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, link.href),
                                            className: "text-white/80 hover:text-white hover:underline",
                                            children: link.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                            lineNumber: 33,
                                            columnNumber: 17
                                        }, this)
                                    }, link.href, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 32,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterTitle, {
                                children: site.footer.contactTitle
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-5 space-y-3 text-sm text-white/80",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: placeholderClass(contact.phone.configured),
                                        children: contact.phone.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: contact.phone.href,
                                            className: "hover:underline",
                                            children: contact.phone.text
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                            lineNumber: 46,
                                            columnNumber: 17
                                        }, this) : contact.phone.text
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 44,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: placeholderClass(contact.email.configured),
                                        children: contact.email.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: contact.email.href,
                                            className: "hover:underline",
                                            children: contact.email.text
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                            lineNumber: 55,
                                            columnNumber: 17
                                        }, this) : contact.email.text
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: placeholderClass(contact.address.configured),
                                        children: contact.address.lines.map((line)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block",
                                                children: line
                                            }, line, false, {
                                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                                lineNumber: 64,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            social.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterTitle, {
                                        children: site.footer.followTitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm",
                                        children: social.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: item.url,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "text-white/80 hover:text-white hover:underline",
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                                    lineNumber: 76,
                                                    columnNumber: 21
                                                }, this)
                                            }, item.platform, false, {
                                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                                lineNumber: 75,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterTitle, {
                                children: site.footer.legalTitle
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-5 space-y-3 text-sm",
                                children: navigation.legal.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, link.href),
                                            className: "text-white/80 hover:text-white hover:underline",
                                            children: link.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                            lineNumber: 96,
                                            columnNumber: 17
                                        }, this)
                                    }, link.href, false, {
                                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/SiteFooter.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-white/10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Container$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Container"], {
                    className: "flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "© ",
                                site.name,
                                ". ",
                                site.footer.rights
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/SiteFooter.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: site.footer.sampleNotice
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteFooter.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/SiteFooter.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/SiteFooter.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/SiteFooter.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/SiteHeader.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$DesktopNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/DesktopNavigation.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/LanguageSwitcher.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$MobileNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/MobileNavigation.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Container$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/Container.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Buttons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/Buttons.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
function SiteHeader({ locale }) {
    const { site, navigation } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(locale);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Container$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Container"], {
            className: "relative flex h-[72px] items-center justify-between gap-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, "/"),
                    className: "flex items-center gap-3",
                    "aria-label": site.name,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            className: "relative grid size-10 place-items-center rounded-md bg-navy text-sm font-extrabold tracking-wider text-white",
                            children: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].logo.mark,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute -bottom-0.5 left-2 right-2 h-0.5 bg-racing"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                    lineNumber: 23,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "leading-tight",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "block text-base font-extrabold tracking-tight text-navy",
                                    children: site.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                    lineNumber: 26,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden text-[11px] font-medium uppercase tracking-[0.14em] text-muted sm:block",
                                    children: site.tagline
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                    lineNumber: 27,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$DesktopNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DesktopNavigation"], {
                    links: navigation.main
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden lg:block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LanguageSwitcher"], {}, void 0, false, {
                                fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                lineNumber: 37,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, navigation.cta.href),
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$Buttons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buttonStyles"])("primary", "hidden px-5 py-2.5 lg:inline-flex"),
                            children: navigation.cta.label
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$MobileNavigation$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MobileNavigation"], {
                            links: navigation.main,
                            cta: navigation.cta
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/SiteHeader.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/SiteHeader.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/shared/Buttons.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PrimaryButton",
    ()=>PrimaryButton,
    "SecondaryButton",
    ()=>SecondaryButton,
    "buttonStyles",
    ()=>buttonStyles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const BASE = "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";
const VARIANTS = {
    primary: "bg-racing-dark text-white hover:bg-[#a82430]",
    secondary: "border border-navy text-navy hover:bg-navy hover:text-white",
    "secondary-dark": "border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy",
    ghost: "text-navy underline-offset-4 hover:text-racing-dark hover:underline px-0"
};
function buttonStyles(variant, className) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])(BASE, VARIANTS[variant], className);
}
function ButtonLink({ variant, locale, href, children, className, arrow }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, href),
        className: buttonStyles(variant, className),
        children: [
            children,
            arrow ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                "aria-hidden": "true",
                className: "size-4"
            }, void 0, false, {
                fileName: "[project]/src/components/shared/Buttons.tsx",
                lineNumber: 37,
                columnNumber: 16
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/shared/Buttons.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
function PrimaryButton(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonLink, {
        variant: "primary",
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/shared/Buttons.tsx",
        lineNumber: 43,
        columnNumber: 10
    }, this);
}
function SecondaryButton(props) {
    const { onDark, ...rest } = props;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonLink, {
        variant: onDark ? "secondary-dark" : "secondary",
        ...rest
    }, void 0, false, {
        fileName: "[project]/src/components/shared/Buttons.tsx",
        lineNumber: 48,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/shared/Container.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Container",
    ()=>Container
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
function Container({ children, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/shared/Container.tsx",
        lineNumber: 5,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/shared/LocaleProvider.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LocaleProvider",
    ()=>LocaleProvider,
    "useLocaleContext",
    ()=>useLocaleContext
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const LocaleProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call LocaleProvider() from the server but LocaleProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/shared/LocaleProvider.tsx", "LocaleProvider");
const useLocaleContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useLocaleContext() from the server but useLocaleContext is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/shared/LocaleProvider.tsx", "useLocaleContext");
}),"[project]/src/components/shared/LocaleProvider.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$LocaleProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/shared/LocaleProvider.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$LocaleProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/lib/contact.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getContactDetails",
    ()=>getContactDetails
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
function getContactDetails(locale) {
    const { site } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(locale);
    const { contact } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"];
    const hoursConfigured = site.hours.length > 0 && !site.hours.some((row)=>row.days.startsWith("["));
    return {
        phone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isConfigured"])(contact.phone) ? {
            text: contact.phone,
            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildTelHref"])(contact.phone),
            configured: true
        } : {
            text: site.placeholders.phone,
            href: null,
            configured: false
        },
        email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isConfigured"])(contact.email) ? {
            text: contact.email,
            href: `mailto:${contact.email}`,
            configured: true
        } : {
            text: site.placeholders.email,
            href: null,
            configured: false
        },
        address: contact.addressVerified ? {
            lines: site.address,
            configured: true
        } : {
            lines: [
                site.placeholders.address
            ],
            configured: false
        },
        hours: hoursConfigured ? {
            rows: site.hours,
            configured: true
        } : {
            rows: [
                {
                    days: site.placeholders.hours,
                    time: ""
                }
            ],
            configured: false
        },
        whatsappNumber: contact.whatsappNumber,
        whatsappConfigured: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isConfigured"])(contact.whatsappNumber)
    };
}
}),"[project]/src/lib/data.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getBrandStats",
    ()=>getBrandStats,
    "getDictionary",
    ()=>getDictionary,
    "getFeaturedVehicles",
    ()=>getFeaturedVehicles,
    "getRelatedVehicles",
    ()=>getRelatedVehicles,
    "getVehicleDetail",
    ()=>getVehicleDetail,
    "getVehicleRecord",
    ()=>getVehicleRecord,
    "getVehicleRecords",
    ()=>getVehicleRecords,
    "getVehicleSummaries",
    ()=>getVehicleSummaries,
    "siteConfig",
    ()=>siteConfig,
    "toVehicleSummary",
    ()=>toVehicleSummary
]);
/**
 * Centralized, typed access to all local JSON content.
 * Everything on the site is sourced from files in src/data — no database, no fetch.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$config$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/config.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vehicles$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vehicles.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$about$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/about.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$contact$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/contact.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$faq$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/faq.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$home$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/home.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$legal$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/legal.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$navigation$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/navigation.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$services$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/services.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$site$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/site.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$ui$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/ui.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$vehicles$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/en/vehicles.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$about$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/about.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$contact$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/contact.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$faq$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/faq.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$home$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/home.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$legal$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/legal.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$navigation$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/navigation.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$services$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/services.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$site$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/site.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$ui$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/ui.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$vehicles$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/bn/vehicles.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const siteConfig = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$config$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"];
const dictionaries = {
    en: {
        about: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$about$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        contact: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$contact$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faq: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$faq$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        home: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$home$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        legal: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$legal$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        navigation: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$navigation$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        services: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$services$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        site: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$site$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        ui: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$ui$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        vehicles: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$en$2f$vehicles$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    bn: {
        about: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$about$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        contact: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$contact$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faq: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$faq$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        home: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$home$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        legal: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$legal$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        navigation: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$navigation$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        services: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$services$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        site: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$site$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        ui: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$ui$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        vehicles: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$bn$2f$vehicles$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    }
};
function getDictionary(locale) {
    return dictionaries[locale];
}
/* ------------------------------------------------------------------ */ /* Vehicles                                                            */ /* ------------------------------------------------------------------ */ const vehicleRecords = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vehicles$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"];
(function assertUniqueSlugs() {
    const seen = new Set();
    for (const record of vehicleRecords){
        if (seen.has(record.slug)) {
            throw new Error(`Duplicate vehicle slug in src/data/vehicles.json: ${record.slug}`);
        }
        seen.add(record.slug);
    }
})();
function getVehicleRecords() {
    return vehicleRecords;
}
function getVehicleRecord(slug) {
    return vehicleRecords.find((record)=>record.slug === slug);
}
function brandLabel(record, locale) {
    return dictionaries[locale].vehicles.brands[record.brand] ?? record.brand;
}
function vehicleImageAlt(record, locale, index) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["template"])(dictionaries[locale].vehicles.detail.imageAlt, {
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pickLocalized"])(record.title, locale),
        number: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatNumber"])(index + 1, locale)
    });
}
function toVehicleSummary(record, locale) {
    const copy = dictionaries[locale].vehicles;
    const title = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pickLocalized"])(record.title, locale);
    const label = brandLabel(record, locale);
    return {
        id: record.id,
        slug: record.slug,
        brand: record.brand,
        brandLabel: label,
        model: record.model,
        title,
        image: record.images[0] ?? "",
        imageAlt: vehicleImageAlt(record, locale, 0),
        featured: record.featured,
        sample: record.sample,
        price: record.price,
        manufacturingYear: record.manufacturingYear,
        fuelType: record.fuelType,
        transmission: record.transmission,
        condition: record.condition,
        createdAt: record.createdAt,
        searchText: [
            record.brand,
            record.model,
            record.title.en,
            record.title.bn,
            label
        ].join(" ").toLowerCase(),
        priceLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatPrice"])(record.price, locale, siteConfig.currency.symbol),
        yearLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatYear"])(record.manufacturingYear, locale),
        mileageLabel: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatNumber"])(record.mileage, locale)} ${copy.card.km}`,
        fuelLabel: copy.enums.fuelType[record.fuelType],
        transmissionLabel: copy.enums.transmission[record.transmission],
        conditionLabel: copy.enums.condition[record.condition]
    };
}
function getVehicleSummaries(locale) {
    return vehicleRecords.map((record)=>toVehicleSummary(record, locale));
}
function getFeaturedVehicles(locale, count) {
    return getVehicleSummaries(locale).filter((vehicle)=>vehicle.featured).sort((a, b)=>b.createdAt.localeCompare(a.createdAt)).slice(0, count);
}
function getRelatedVehicles(slug, locale, count) {
    const base = getVehicleRecord(slug);
    if (!base) return [];
    return vehicleRecords.filter((record)=>record.slug !== slug).map((record)=>{
        let score = 0;
        if (record.brand === base.brand) score += 4;
        if (record.bodyType === base.bodyType) score += 3;
        if (record.fuelType === base.fuelType) score += 1;
        const ratio = record.price / base.price;
        if (ratio > 0.7 && ratio < 1.4) score += 2;
        return {
            record,
            score
        };
    }).sort((a, b)=>b.score - a.score || b.record.createdAt.localeCompare(a.record.createdAt)).slice(0, count).map(({ record })=>toVehicleSummary(record, locale));
}
function getVehicleDetail(slug, locale) {
    const record = getVehicleRecord(slug);
    if (!record) return undefined;
    const copy = dictionaries[locale].vehicles;
    const labels = copy.detail.labels;
    const summary = toVehicleSummary(record, locale);
    return {
        summary,
        description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pickLocalized"])(record.description, locale),
        priceLabel: summary.priceLabel,
        year: summary.yearLabel,
        facts: [
            {
                key: "manufacturingYear",
                label: labels.manufacturingYear,
                value: summary.yearLabel
            },
            {
                key: "modelYear",
                label: labels.modelYear,
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatYear"])(record.modelYear, locale)
            },
            {
                key: "mileage",
                label: labels.mileage,
                value: summary.mileageLabel
            },
            {
                key: "engineCapacity",
                label: labels.engineCapacity,
                value: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatNumber"])(record.engineCapacity, locale)} ${copy.card.cc}`
            },
            {
                key: "fuelType",
                label: labels.fuelType,
                value: summary.fuelLabel
            },
            {
                key: "transmission",
                label: labels.transmission,
                value: summary.transmissionLabel
            },
            {
                key: "condition",
                label: labels.condition,
                value: summary.conditionLabel
            },
            {
                key: "exteriorColor",
                label: labels.exteriorColor,
                value: copy.enums.color[record.exteriorColor]
            },
            {
                key: "bodyType",
                label: labels.bodyType,
                value: copy.enums.bodyType[record.bodyType]
            }
        ],
        specs: record.specifications.map((spec)=>({
                label: copy.specLabels[spec.key] ?? spec.key,
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localizeDigits"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pickLocalized"])(spec.value, locale), locale)
            })),
        features: record.features.map((key)=>copy.featureLabels[key] ?? key),
        images: record.images.map((src, index)=>({
                src,
                alt: vehicleImageAlt(record, locale, index)
            }))
    };
}
function getBrandStats(locale) {
    const stats = new Map();
    for (const record of vehicleRecords){
        const existing = stats.get(record.brand);
        if (existing) existing.count += 1;
        else stats.set(record.brand, {
            brand: record.brand,
            label: brandLabel(record, locale),
            count: 1
        });
    }
    return [
        ...stats.values()
    ].sort((a, b)=>b.count - a.count || a.brand.localeCompare(b.brand));
}
}),"[project]/src/lib/format.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatDate",
    ()=>formatDate,
    "formatNumber",
    ()=>formatNumber,
    "formatPrice",
    ()=>formatPrice,
    "formatYear",
    ()=>formatYear,
    "localizeDigits",
    ()=>localizeDigits,
    "toLatinDigits",
    ()=>toLatinDigits
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
;
const BN_DIGITS = [
    "০",
    "১",
    "২",
    "৩",
    "৪",
    "৫",
    "৬",
    "৭",
    "৮",
    "৯"
];
function localizeDigits(value, locale) {
    if (locale !== "bn") return value;
    return value.replace(/[0-9]/g, (digit)=>BN_DIGITS[Number(digit)]);
}
function toLatinDigits(value) {
    return value.replace(/[০-৯]/g, (digit)=>String(BN_DIGITS.indexOf(digit)));
}
function formatNumber(value, locale) {
    return new Intl.NumberFormat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTL_LOCALE"][locale]).format(value);
}
function formatYear(value, locale) {
    return new Intl.NumberFormat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTL_LOCALE"][locale], {
        useGrouping: false
    }).format(value);
}
function formatPrice(value, locale, symbol = "৳") {
    return `${symbol} ${formatNumber(value, locale)}`;
}
function formatDate(value, locale) {
    return new Intl.DateTimeFormat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTL_LOCALE"][locale], {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date(value));
}
}),"[project]/src/lib/locale.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_LOCALE",
    ()=>DEFAULT_LOCALE,
    "INTL_LOCALE",
    ()=>INTL_LOCALE,
    "LOCALES",
    ()=>LOCALES,
    "LOCALE_COOKIE",
    ()=>LOCALE_COOKIE,
    "isLocale",
    ()=>isLocale,
    "localePath",
    ()=>localePath,
    "pickLocalized",
    ()=>pickLocalized,
    "switchLocalePath",
    ()=>switchLocalePath,
    "template",
    ()=>template
]);
const LOCALES = [
    "en",
    "bn"
];
const DEFAULT_LOCALE = "en";
const LOCALE_COOKIE = "NEXT_LOCALE";
const INTL_LOCALE = {
    en: "en-BD",
    bn: "bn-BD"
};
function isLocale(value) {
    return value === "en" || value === "bn";
}
function localePath(locale, href) {
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
    const clean = href === "/" ? "" : href.startsWith("/") ? href : `/${href}`;
    return `/${locale}${clean}`;
}
function switchLocalePath(pathname, target) {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && isLocale(segments[0])) segments.shift();
    return `/${[
        target,
        ...segments
    ].join("/")}`;
}
function pickLocalized(text, locale) {
    return text[locale] ?? text[DEFAULT_LOCALE];
}
function template(source, values) {
    return source.replace(/\{(\w+)\}/g, (match, key)=>key in values ? String(values[key]) : match);
}
}),"[project]/src/lib/params.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "resolveLocale",
    ()=>resolveLocale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
;
;
async function resolveLocale(params) {
    const { locale } = await params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLocale"])(locale)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return locale;
}
}),"[project]/src/lib/seo.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildMetadata",
    ()=>buildMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
;
const OG_LOCALE = {
    en: "en_BD",
    bn: "bn_BD"
};
function buildMetadata({ locale, path, title, description, image, imageAlt, absoluteTitle }) {
    const site = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(locale).site;
    const fullTitle = absoluteTitle ? title : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["template"])(site.seo.titleTemplate, {
        title
    });
    const canonical = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(locale, path);
    const ogImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["absoluteUrl"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].siteUrl, image ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].ogImage);
    return {
        title: {
            absolute: fullTitle
        },
        description,
        alternates: {
            canonical,
            languages: {
                en: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])("en", path),
                bn: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])("bn", path),
                "x-default": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localePath"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].defaultLocale, path)
            }
        },
        openGraph: {
            title: fullTitle,
            description,
            url: canonical,
            siteName: site.name,
            locale: OG_LOCALE[locale],
            alternateLocale: OG_LOCALE[locale === "en" ? "bn" : "en"],
            type: "website",
            images: [
                {
                    url: ogImage,
                    alt: imageAlt ?? site.seo.ogImageAlt
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description
        }
    };
}
}),"[project]/src/lib/utils.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "absoluteUrl",
    ()=>absoluteUrl,
    "buildTelHref",
    ()=>buildTelHref,
    "buildWhatsappUrl",
    ()=>buildWhatsappUrl,
    "cn",
    ()=>cn,
    "isConfigured",
    ()=>isConfigured,
    "normalizeWhatsappNumber",
    ()=>normalizeWhatsappNumber
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
;
function cn(...parts) {
    return parts.filter(Boolean).join(" ");
}
function isConfigured(value) {
    return typeof value === "string" && value.trim().length > 0;
}
function normalizeWhatsappNumber(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toLatinDigits"])(value).replace(/\D/g, "");
}
function buildWhatsappUrl(number, message) {
    const digits = normalizeWhatsappNumber(number);
    if (digits.length < 8) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
function buildTelHref(phone) {
    return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
function absoluteUrl(base, path) {
    if (/^https?:\/\//i.test(path)) return path;
    return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
})]})(),"[project]/src/app/[locale]/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[locale]/layout.tsx [app-rsc] (ecmascript)"));
}),"[project]/src/data/bn/about.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "আমাদের সম্পর্কে",
        "title": "স্বচ্ছতাকে কেন্দ্র করে গড়া একটি অটোমোটিভ শোরুম।",
        "description": "আমরা কারা, কী বিশ্বাস করি, এবং আমাদের শোরুমে এসে — বা স্ক্রল করে — প্রতিটি ক্রেতা কেমন অনুভব করুক তা আমরা চাই।",
        "image": {
            "src": "https://images.pexels.com/photos/28380935/pexels-photo-28380935.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "আধুনিক শোরুমে পরিবেশগত আলোয় প্রদর্শিত একটি কালো বিলাসবহুল গাড়ি"
        }
    },
    "intro": {
        "title": "ভূমিকা",
        "paragraphs": [
            "[প্লেসহোল্ডার] এখানে ব্যবসার পরিচয় দিন: আপনারা কারা, কী ধরনের গাড়ি নিয়ে কাজ করেন এবং কোন গ্রাহকদের সেবা দেন।",
            "[প্লেসহোল্ডার] শোরুমের প্রকৃত গল্প জানা গেলে এখানে যোগ করুন। এই লেখা src/data/bn/about.json ফাইলে সম্পাদনা করা যায়।"
        ],
        "placeholderNote": "প্লেসহোল্ডার কনটেন্ট — নিশ্চিত ব্যবসায়িক তথ্য দিয়ে প্রতিস্থাপন করুন। এখানে কোনো কোম্পানির ইতিহাস, পুরস্কার বা অর্জনের দাবি করা হয়নি।"
    },
    "philosophy": {
        "eyebrow": "ব্র্যান্ড দর্শন",
        "title": "গাড়ির প্রাপ্য সৎ উপস্থাপনা।",
        "text": "ভালো ডিজাইন ভালো তথ্যকে সহজে দৃশ্যমান করে। আমরা চাই পরিচ্ছন্ন তালিকা, সহজ ভাষা এবং এমন ছবি যাতে গাড়ি নিজেই কথা বলে।",
        "image": {
            "src": "https://images.pexels.com/photos/10182840/pexels-photo-10182840.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "অল্প আলোর গ্যারেজে সারিবদ্ধ স্পোর্টস কার"
        }
    },
    "mission": {
        "title": "মিশন",
        "text": "গাড়ি খোঁজা ও অনুসন্ধান করাকে সহজ, স্বচ্ছ এবং ক্রেতার সময়ের প্রতি শ্রদ্ধাশীল করা। [সম্পাদনযোগ্য প্লেসহোল্ডার]"
    },
    "vision": {
        "title": "ভিশন",
        "text": "এমন একটি নির্ভরযোগ্য অটোমোটিভ গন্তব্য হওয়া যেখানে তথ্য স্পষ্ট এবং প্রতিটি কথোপকথন সরাসরি। [সম্পাদনযোগ্য প্লেসহোল্ডার]"
    },
    "values": {
        "title": "মূল মূল্যবোধ",
        "items": [
            {
                "icon": "scale",
                "title": "স্বচ্ছতা",
                "description": "স্পষ্ট বিবরণ ও সহজ ভাষা; নমুনা কনটেন্ট সবসময় চিহ্নিত।"
            },
            {
                "icon": "heart-handshake",
                "title": "শ্রদ্ধা",
                "description": "কোনো চাপ নেই — ক্রেতা নিজের গতিতে সিদ্ধান্ত নেন।"
            },
            {
                "icon": "badge-check",
                "title": "নির্ভুলতা",
                "description": "তথ্য নিশ্চিত হওয়ার পরই তা সত্য হিসেবে উপস্থাপন করা হয়।"
            },
            {
                "icon": "sparkles",
                "title": "কারুকাজ",
                "description": "ছবি থেকে শুরু করে পৃষ্ঠার খুঁটিনাটি পর্যন্ত যত্নশীল উপস্থাপনা।"
            }
        ]
    },
    "why": {
        "title": "কেন আমাদের বেছে নেবেন",
        "items": [
            "সহজে তুলনাযোগ্য একই ধাঁচের গাড়ির বিবরণ",
            "পুরো ইনভেন্টরিতে কার্যকর সার্চ ও ফিল্টার",
            "ইংরেজি ও বাংলায় পূর্ণ সহায়তা",
            "প্রশ্নের জন্য সরাসরি হোয়াটসঅ্যাপ লাইন"
        ]
    },
    "editorial": {
        "image": {
            "src": "https://images.pexels.com/photos/35113538/pexels-photo-35113538.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "উজ্জ্বল শোরুমের ভেতরে প্রদর্শিত একটি সাদা গাড়ি"
        },
        "caption": "শোরুমের ছবিগুলো উদাহরণস্বরূপ স্টক ফটোগ্রাফি।"
    },
    "cta": {
        "title": "আপনি কী খুঁজছেন আমাদের জানান",
        "description": "ইনভেন্টরি ঘুরে দেখুন বা আমাদের বার্তা পাঠান — সাহায্য করতে পেরে আমরা খুশি হব।",
        "primary": {
            "label": "গাড়ি দেখুন",
            "href": "/vehicles"
        },
        "secondary": {
            "label": "যোগাযোগ করুন",
            "href": "/contact"
        }
    }
};
}),"[project]/src/data/bn/contact.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "যোগাযোগ",
        "title": "আপনার পরবর্তী গাড়ি নিয়ে কথা বলি।",
        "description": "বার্তা পাঠান, আমরা সেটি হোয়াটসঅ্যাপের জন্য প্রস্তুত করব। নিচের ব্যবসায়িক যোগাযোগের তথ্য নিশ্চিত না হওয়া পর্যন্ত প্লেসহোল্ডার।"
    },
    "info": {
        "title": "যোগাযোগের তথ্য",
        "phone": "ফোন",
        "email": "ইমেইল",
        "address": "ঠিকানা",
        "hours": "ব্যবসার সময়",
        "notice": "যোগাযোগের তথ্য প্লেসহোল্ডার; src/data/config.json ও src/data/bn/site.json ফাইলে কনফিগার করলে এখানে দেখা যাবে।"
    },
    "form": {
        "title": "অনুসন্ধান পাঠান",
        "description": "ফর্মটি পূরণ করুন; আমরা আপনার বার্তাসহ হোয়াটসঅ্যাপ খুলে দেব। এই ওয়েবসাইটে কিছুই সংরক্ষিত হয় না।",
        "labels": {
            "name": "পুরো নাম",
            "phone": "ফোন নম্বর",
            "email": "ইমেইল ঠিকানা",
            "subject": "বিষয়",
            "message": "বার্তা"
        },
        "placeholders": {
            "name": "আপনার নাম",
            "phone": "যেমন ০১XXXXXXXXX",
            "email": "name@example.com",
            "subject": "কী বিষয়ে জানতে চান?",
            "message": "আপনি কী খুঁজছেন তা জানান…"
        },
        "optional": "ঐচ্ছিক",
        "submit": "হোয়াটসঅ্যাপে চালিয়ে যান",
        "submitting": "হোয়াটসঅ্যাপ খোলা হচ্ছে…",
        "errors": {
            "required": "এই ঘরটি পূরণ করা আবশ্যক।",
            "name": "অনুগ্রহ করে আপনার পুরো নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
            "phone": "সঠিক ফোন নম্বর দিন, যেমন ০১XXXXXXXXX বা +৮৮০১XXXXXXXXX।",
            "email": "সঠিক ইমেইল ঠিকানা দিন, যেমন name@example.com।",
            "message": "কমপক্ষে ১০ অক্ষরের একটি বার্তা লিখুন।"
        },
        "status": {
            "successTitle": "হোয়াটসঅ্যাপ খোলা হয়েছে",
            "successBody": "আপনার বার্তা হোয়াটসঅ্যাপে প্রস্তুত। পাঠাতে সেখানে সেন্ড চাপুন — বার্তাটি এখনো পাঠানো হয়নি।",
            "popupBlockedTitle": "আপনার ব্রাউজার হোয়াটসঅ্যাপ আটকে দিয়েছে",
            "popupBlockedBody": "আপনার বার্তা প্রস্তুত। নিচের লিংক দিয়ে নিজে হোয়াটসঅ্যাপ খুলুন।",
            "openManually": "হোয়াটসঅ্যাপ খুলুন",
            "notConfiguredTitle": "হোয়াটসঅ্যাপ নম্বর কনফিগার করা হয়নি",
            "notConfiguredBody": "এই ওয়েবসাইটে এখনো প্রকৃত হোয়াটসঅ্যাপ নম্বর নেই, তাই বার্তা পাঠানো যাচ্ছে না। src/data/config.json ফাইলে (contact.whatsappNumber) নম্বর যোগ করুন।",
            "invalid": "অনুগ্রহ করে চিহ্নিত ঘরগুলো সংশোধন করে আবার চেষ্টা করুন।"
        },
        "whatsapp": {
            "greeting": "আসসালামু আলাইকুম, আমি আপনাদের ওয়েবসাইট থেকে যোগাযোগ করছি।",
            "name": "নাম",
            "phone": "ফোন",
            "email": "ইমেইল",
            "subject": "বিষয়",
            "message": "বার্তা",
            "vehicle": "গাড়ি"
        },
        "defaultSubject": "সাধারণ অনুসন্ধান",
        "vehicleSubject": "{vehicle} সম্পর্কে অনুসন্ধান"
    },
    "whatsapp": {
        "title": "হোয়াটসঅ্যাপ পছন্দ করেন?",
        "description": "দ্রুত কথোপকথনের জন্য সরাসরি আমাদের বার্তা পাঠান।",
        "button": "হোয়াটসঅ্যাপে চ্যাট করুন",
        "message": "আসসালামু আলাইকুম, আপনাদের গাড়ি সম্পর্কে আরও জানতে চাই।"
    },
    "map": {
        "title": "আমাদের খুঁজে নিন",
        "unavailable": "শোরুমের প্রকৃত ঠিকানা নিশ্চিত ও কনফিগার করা হলে এখানে মানচিত্র দেখা যাবে।"
    }
};
}),"[project]/src/data/bn/faq.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "প্রশ্নোত্তর",
        "title": "প্রায়শই জিজ্ঞাসিত প্রশ্ন",
        "description": "ইনভেন্টরি দেখা, যোগাযোগ করা ও এই ওয়েবসাইট ব্যবহার সম্পর্কে উত্তর। src/data/bn/faq.json ফাইলে নির্দ্বিধায় সম্পাদনা করুন।"
    },
    "categories": [
        {
            "id": "inventory",
            "title": "ইনভেন্টরি",
            "items": [
                {
                    "question": "এই ওয়েবসাইটের গাড়িগুলো কি প্রকৃত স্টক?",
                    "answer": "না। বর্তমানে দেখানো গাড়ি, দাম, স্পেসিফিকেশন ও ছবি ওয়েবসাইট প্রদর্শনের জন্য নমুনা কনটেন্ট। নিশ্চিত হলে প্রকৃত ইনভেন্টরি এগুলোর স্থান নেবে।"
                },
                {
                    "question": "নির্দিষ্ট গাড়ি কীভাবে খুঁজব?",
                    "answer": "গাড়ি পৃষ্ঠায় গিয়ে ব্র্যান্ড বা মডেল দিয়ে খুঁজুন, তারপর দাম, সাল, জ্বালানির ধরন, ট্রান্সমিশন ও অবস্থা ফিল্টার দিয়ে ফলাফল ছোট করুন। নতুন বা দাম অনুযায়ী সাজাতেও পারবেন।"
                },
                {
                    "question": "আমার সার্চ কি অন্যের সাথে শেয়ার করা যায়?",
                    "answer": "হ্যাঁ। আপনার ফিল্টার পৃষ্ঠার ঠিকানায় সংরক্ষিত থাকে, তাই লিংকটি কপি করে যে কাউকে পাঠাতে পারেন।"
                }
            ]
        },
        {
            "id": "buying",
            "title": "অনুসন্ধান ও কেনা",
            "items": [
                {
                    "question": "কোনো গাড়ি সম্পর্কে কীভাবে জানতে চাইব?",
                    "answer": "গাড়ির পৃষ্ঠায় গিয়ে অনুসন্ধান বা হোয়াটসঅ্যাপ বোতাম ব্যবহার করুন। যোগাযোগ পৃষ্ঠা থেকেও বার্তা পাঠাতে পারেন।"
                },
                {
                    "question": "যোগাযোগ ফর্ম কীভাবে কাজ করে?",
                    "answer": "ফর্মটি একটি বার্তা তৈরি করে হোয়াটসঅ্যাপ খুলে দেয়, যাতে আপনি দেখে নিয়ে পাঠাতে পারেন। এই ওয়েবসাইটে কিছুই সংরক্ষিত হয় না।"
                },
                {
                    "question": "দামগুলো কি চূড়ান্ত?",
                    "answer": "দেখানো দাম নমুনা মান। চূড়ান্ত দাম, প্রাপ্যতা ও শর্ত ব্যবসা সরাসরি নিশ্চিত করবে।"
                }
            ]
        },
        {
            "id": "website",
            "title": "এই ওয়েবসাইট",
            "items": [
                {
                    "question": "আমি কি সাইটটি বাংলায় ব্যবহার করতে পারি?",
                    "answer": "হ্যাঁ। যেকোনো সময় হেডারের ভাষা পরিবর্তনকারী ব্যবহার করুন। আপনি একই পৃষ্ঠার অনুরূপ সংস্করণে থাকবেন এবং আপনার পছন্দ মনে রাখা হবে।"
                },
                {
                    "question": "আমার ব্যক্তিগত তথ্য কি সংরক্ষিত হয়?",
                    "answer": "এই ওয়েবসাইটে কোনো ডাটাবেস নেই, তাই ফর্মে লেখা তথ্য সংরক্ষিত হয় না। আরও জানতে গোপনীয়তা নীতির খসড়া পড়ুন।"
                }
            ]
        }
    ],
    "cta": {
        "title": "এখনো কোনো প্রশ্ন আছে?",
        "description": "আমাদের বার্তা পাঠান; আমরা উত্তর দেব।",
        "primary": {
            "label": "যোগাযোগ করুন",
            "href": "/contact"
        },
        "secondary": {
            "label": "গাড়ি দেখুন",
            "href": "/vehicles"
        }
    }
};
}),"[project]/src/data/bn/home.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "শোরুম এডিটোরিয়াল",
        "title": "আপনার চালানোর ধরনের সাথে মানানসই গাড়িটি খুঁজে নিন।",
        "description": "বাছাই করা ইনভেন্টরি ঘুরে দেখুন, গাড়ি তুলনা করুন এবং সরাসরি হোয়াটসঅ্যাপে কথা বলুন। স্পষ্ট তথ্য, কোনো চাপ নেই।",
        "primary": {
            "label": "গাড়ি দেখুন",
            "href": "/vehicles"
        },
        "secondary": {
            "label": "কথা বলুন",
            "href": "/contact"
        },
        "image": {
            "src": "https://images.pexels.com/photos/14696345/pexels-photo-14696345.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "অন্ধকার পটভূমিতে নরম স্টুডিও আলোয় আলোকিত একটি মসৃণ সেডান"
        },
        "badges": [
            "দ্বিভাষিক: English ও বাংলা",
            "ইনভেন্টরি খুঁজুন ও ফিল্টার করুন",
            "সরাসরি হোয়াটসঅ্যাপ অনুসন্ধান"
        ]
    },
    "featured": {
        "eyebrow": "০১ — বিশেষ",
        "title": "বিশেষ গাড়ি",
        "description": "আমাদের নমুনা ইনভেন্টরি থেকে বাছাই করা কিছু গাড়ি। তালিকাগুলো উদাহরণস্বরূপ, নিশ্চিত স্টক নয়।",
        "count": 4
    },
    "why": {
        "eyebrow": "০২ — কেন আমরা",
        "title": "গাড়ি কেনার আরও শান্ত একটি উপায়",
        "description": "আমরা এই শোরুম তৈরি করেছি স্বচ্ছতাকে কেন্দ্র করে: সৎ তথ্য, সহজ তুলনা এবং একজন প্রকৃত মানুষের সাথে সরাসরি যোগাযোগ।",
        "items": [
            {
                "icon": "eye",
                "title": "স্পষ্ট তথ্য",
                "description": "প্রতিটি তালিকায় সাল, মাইলেজ, ইঞ্জিন, জ্বালানি ও অবস্থা একই ধাঁচে দেখানো হয়।"
            },
            {
                "icon": "search",
                "title": "সহজ তুলনা",
                "description": "আপনার প্রয়োজন অনুযায়ী পুরো ইনভেন্টরি খুঁজুন, ফিল্টার করুন ও সাজান।"
            },
            {
                "icon": "message-circle",
                "title": "সরাসরি কথোপকথন",
                "description": "হোয়াটসঅ্যাপে প্রশ্ন করুন বা অনুসন্ধান পাঠান — ঝামেলাহীনভাবে।"
            },
            {
                "icon": "file-text",
                "title": "কাগজপত্রের দিকনির্দেশনা",
                "description": "নমুনা সেবা: গাড়ি কেনা বা বেচার সময় সাধারণত প্রয়োজনীয় কাগজপত্র নিয়ে দিকনির্দেশনা।"
            }
        ]
    },
    "services": {
        "eyebrow": "০৩ — সেবা",
        "title": "আমরা যেভাবে সাহায্য করতে পারি",
        "description": "নমুনা সেবার তালিকা। চূড়ান্ত সেবা ব্যবসা কর্তৃক নিশ্চিত করা হবে।",
        "count": 3
    },
    "brands": {
        "eyebrow": "০৪ — ব্র্যান্ড",
        "title": "আমাদের নমুনা ইনভেন্টরির ব্র্যান্ড",
        "description": "মিলে যাওয়া গাড়ি দেখতে একটি ব্র্যান্ড বেছে নিন।",
        "countLabel": "নমুনা ইনভেন্টরিতে {count}টি"
    },
    "trust": {
        "eyebrow": "০৫ — অভিজ্ঞতা",
        "title": "যোগাযোগ করলে যা আশা করতে পারেন",
        "description": "একটি সহজ ও স্বচ্ছ প্রক্রিয়া। অভিজ্ঞতাটি এভাবেই সাজানো হয়েছে।",
        "steps": [
            {
                "title": "ঘুরে দেখুন",
                "description": "নিজের গতিতে ইনভেন্টরি দেখুন এবং পছন্দের গাড়ির তালিকা করুন।"
            },
            {
                "title": "জিজ্ঞেস করুন",
                "description": "অনুসন্ধান পাঠান বা হোয়াটসঅ্যাপে আপনার প্রশ্ন জানান।"
            },
            {
                "title": "নিশ্চিত হোন",
                "description": "প্রাপ্যতা, দাম ও কাগজপত্র সম্পর্কে নিশ্চিত তথ্য জেনে নিন।"
            },
            {
                "title": "সিদ্ধান্ত নিন",
                "description": "প্রয়োজনীয় সময় নিন — কেনার কোনো বাধ্যবাধকতা নেই।"
            }
        ],
        "disclaimer": "এটি কাঙ্ক্ষিত অভিজ্ঞতার বর্ণনা। চালুর আগে ব্যবসায়িক প্রক্রিয়া নিশ্চিত করা হবে।"
    },
    "promo": {
        "eyebrow": "০৬ — এডিটোরিয়াল",
        "title": "খোঁজায় কম সময়, চালানোয় বেশি সময়।",
        "description": "বাজেট, সাল, জ্বালানির ধরন ও ট্রান্সমিশন অনুযায়ী ফিল্টার করুন এবং আপনার সার্চের লিংক পরিবারের সাথে শেয়ার করুন।",
        "cta": {
            "label": "ফিল্টার দিয়ে শুরু করুন",
            "href": "/vehicles"
        },
        "image": {
            "src": "https://images.pexels.com/photos/35113538/pexels-photo-35113538.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "উজ্জ্বল শোরুমে প্রদর্শিত একটি সাদা গাড়ি"
        },
        "points": [
            "দামের সীমা ফিল্টার",
            "উৎপাদন সাল ফিল্টার",
            "জ্বালানির ধরন ও ট্রান্সমিশন",
            "নতুন, ব্যবহৃত বা রিকন্ডিশন্ড"
        ]
    },
    "faq": {
        "eyebrow": "০৭ — প্রশ্নোত্তর",
        "title": "সাধারণ প্রশ্ন",
        "description": "ক্রেতারা যা সবচেয়ে বেশি জানতে চান, তার দ্রুত উত্তর।",
        "count": 4
    },
    "contactCta": {
        "title": "মনে কোনো গাড়ি আছে?",
        "description": "আপনি কী খুঁজছেন আমাদের জানান; আমরা নিশ্চিত তথ্যসহ আপনার সাথে যোগাযোগ করব।",
        "primary": {
            "label": "যোগাযোগ করুন",
            "href": "/contact"
        },
        "secondary": {
            "label": "গাড়ি দেখুন",
            "href": "/vehicles"
        }
    }
};
}),"[project]/src/data/bn/legal.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "draftBadge": "খসড়া — ব্যবসা ও আইনি পর্যালোচনার অপেক্ষায়",
    "privacy": {
        "title": "গোপনীয়তা নীতি",
        "description": "এই ওয়েবসাইট কীভাবে তথ্য পরিচালনা করে তার একটি খসড়া রূপরেখা। প্রকাশের আগে ব্যবসাকে এটি পর্যালোচনা ও সম্পূর্ণ করতে হবে।",
        "draftNotice": "এটি খসড়া প্লেসহোল্ডার কনটেন্ট। এটি নিশ্চিত ব্যবসায়িক চর্চার বর্ণনা নয়; ব্যবহারের আগে ব্যবসা ও একজন আইনি পেশাজীবীর পর্যালোচনা প্রয়োজন।",
        "updatedNote": "সর্বশেষ হালনাগাদ: [অনুমোদনের সময় তারিখ যোগ করা হবে]",
        "sections": [
            {
                "heading": "১. সংক্ষিপ্ত বিবরণ",
                "body": [
                    "[খসড়া] এই ওয়েবসাইট কে পরিচালনা করে এবং এই নীতির উদ্দেশ্য কী তা ব্যাখ্যা করুন। ব্যবসার নিশ্চিত তথ্য দিয়ে প্রতিস্থাপন করুন।"
                ]
            },
            {
                "heading": "২. আপনার দেওয়া তথ্য",
                "body": [
                    "এই ওয়েবসাইটের যোগাযোগ ফর্ম একটি বার্তা তৈরি করে যা হোয়াটসঅ্যাপে খোলে। এই ওয়েবসাইটে কোনো ডাটাবেস নেই এবং ফর্মের তথ্য সংরক্ষিত হয় না।",
                    "[খসড়া] নিশ্চিত হলে হোয়াটসঅ্যাপ, ফোন বা ইমেইলে পাওয়া বার্তা ব্যবসা কীভাবে পরিচালনা করে তা বর্ণনা করুন।"
                ]
            },
            {
                "heading": "৩. ভাষার পছন্দ",
                "body": [
                    "আপনার পরবর্তী ভিজিটে সাইটটি পছন্দের ভাষায় দেখাতে এই ওয়েবসাইট আপনার নির্বাচিত ভাষা ব্রাউজার কুকিতে সংরক্ষণ করে।"
                ]
            },
            {
                "heading": "৪. তৃতীয় পক্ষের সেবা",
                "body": [
                    "[খসড়া] ব্যবসা যেসব তৃতীয় পক্ষের সেবা ব্যবহার করে (যেমন হোয়াটসঅ্যাপ) তার তালিকা দিন এবং নিশ্চিত হলে তাদের নীতির লিংক যোগ করুন।"
                ]
            },
            {
                "heading": "৫. আপনার সিদ্ধান্ত",
                "body": [
                    "[খসড়া] ব্যবসার কাছে থাকা তথ্য জানতে, সংশোধন বা মুছে ফেলার অনুরোধ মানুষ কীভাবে করতে পারে তা ব্যাখ্যা করুন।"
                ]
            },
            {
                "heading": "৬. যোগাযোগ",
                "body": [
                    "[খসড়া] গোপনীয়তা বিষয়ক প্রশ্নের জন্য ব্যবসার নিশ্চিত যোগাযোগের তথ্য যোগ করুন।"
                ]
            }
        ]
    },
    "terms": {
        "title": "শর্তাবলী",
        "description": "এই ওয়েবসাইট ব্যবহারের শর্তের একটি খসড়া রূপরেখা। প্রকাশের আগে ব্যবসাকে এটি পর্যালোচনা ও সম্পূর্ণ করতে হবে।",
        "draftNotice": "এটি খসড়া প্লেসহোল্ডার কনটেন্ট। এটি নিশ্চিত ব্যবসায়িক শর্তের বর্ণনা নয়; ব্যবহারের আগে ব্যবসা ও একজন আইনি পেশাজীবীর পর্যালোচনা প্রয়োজন।",
        "updatedNote": "সর্বশেষ হালনাগাদ: [অনুমোদনের সময় তারিখ যোগ করা হবে]",
        "sections": [
            {
                "heading": "১. এই ওয়েবসাইটের ব্যবহার",
                "body": [
                    "[খসড়া] ওয়েবসাইটের গ্রহণযোগ্য ব্যবহার ও প্রবেশের শর্ত বর্ণনা করুন।"
                ]
            },
            {
                "heading": "২. নমুনা কনটেন্ট",
                "body": [
                    "বর্তমানে দেখানো গাড়ি, দাম, স্পেসিফিকেশন, সেবা ও ছবি উদাহরণস্বরূপ নমুনা। এগুলো কোনো প্রস্তাব, নিশ্চিত স্টক বা প্রাপ্যতার নিশ্চয়তা নয়।"
                ]
            },
            {
                "heading": "৩. দাম ও প্রাপ্যতা",
                "body": [
                    "[খসড়া] প্রকৃত ইনভেন্টরি প্রকাশের পর চূড়ান্ত দাম, প্রাপ্যতা ও পরিশোধের শর্ত কীভাবে নিশ্চিত করা হবে তা ব্যাখ্যা করুন।"
                ]
            },
            {
                "heading": "৪. অনুসন্ধান",
                "body": [
                    "অনুসন্ধান পাঠালে ক্রয়চুক্তি তৈরি হয় না। [খসড়া] অনুসন্ধানের উত্তর দেওয়ার ব্যবসার নিশ্চিত প্রক্রিয়া যোগ করুন।"
                ]
            },
            {
                "heading": "৫. মেধাস্বত্ব",
                "body": [
                    "[খসড়া] নিশ্চিত হলে সাইটের কনটেন্টের মালিকানা ও ছবির কৃতজ্ঞতা উল্লেখ করুন।"
                ]
            },
            {
                "heading": "৬. দায়ের সীমাবদ্ধতা",
                "body": [
                    "[খসড়া] আইনি পরামর্শ নিয়ে ব্যবসার লিখতে হবে।"
                ]
            },
            {
                "heading": "৭. শর্তাবলীর পরিবর্তন",
                "body": [
                    "[খসড়া] এই শর্তাবলীর হালনাগাদ কীভাবে জানানো হবে তা ব্যাখ্যা করুন।"
                ]
            }
        ]
    }
};
}),"[project]/src/data/bn/navigation.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "main": [
        {
            "label": "হোম",
            "href": "/"
        },
        {
            "label": "গাড়ি",
            "href": "/vehicles"
        },
        {
            "label": "সেবা",
            "href": "/services"
        },
        {
            "label": "আমাদের সম্পর্কে",
            "href": "/about"
        },
        {
            "label": "প্রশ্নোত্তর",
            "href": "/faq"
        },
        {
            "label": "যোগাযোগ",
            "href": "/contact"
        }
    ],
    "footer": [
        {
            "label": "গাড়ি",
            "href": "/vehicles"
        },
        {
            "label": "সেবা",
            "href": "/services"
        },
        {
            "label": "আমাদের সম্পর্কে",
            "href": "/about"
        },
        {
            "label": "প্রশ্নোত্তর",
            "href": "/faq"
        },
        {
            "label": "যোগাযোগ",
            "href": "/contact"
        }
    ],
    "legal": [
        {
            "label": "গোপনীয়তা নীতি",
            "href": "/privacy-policy"
        },
        {
            "label": "শর্তাবলী",
            "href": "/terms"
        }
    ],
    "cta": {
        "label": "অনুসন্ধান পাঠান",
        "href": "/contact"
    }
};
}),"[project]/src/data/bn/services.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "সেবা",
        "title": "যাত্রার প্রতিটি ধাপে সহায়তা।",
        "description": "গাড়ি বাছাই থেকে শুরু করে কেনার পরের সময় পর্যন্ত, আমরা যেভাবে সাহায্য করতে পারি।"
    },
    "notice": "এগুলো উদাহরণস্বরূপ নমুনা সেবা; নিশ্চিত ব্যবসায়িক সেবা নয়। src/data/bn/services.json ফাইলে সম্পাদনা করুন।",
    "items": [
        {
            "id": "buying",
            "icon": "key-round",
            "title": "গাড়ি কেনায় সহায়তা",
            "description": "আপনার বাজেট, প্রয়োজন ও পছন্দ অনুযায়ী গাড়ি বাছাই করতে সাহায্য।",
            "points": [
                "বাজেট ও প্রয়োজন নিয়ে আলোচনা",
                "উপযুক্ত গাড়ির তালিকা",
                "বিকল্পগুলোর তুলনা"
            ]
        },
        {
            "id": "selling",
            "icon": "handshake",
            "title": "গাড়ি বেচায় সহায়তা",
            "description": "আপনার গাড়ি বিক্রির জন্য উপস্থাপন ও তালিকাভুক্তিতে দিকনির্দেশনা।",
            "points": [
                "তালিকাভুক্তির দিকনির্দেশনা",
                "উপস্থাপনার পরামর্শ",
                "অনুসন্ধান সামলানো"
            ]
        },
        {
            "id": "inspection",
            "icon": "clipboard-check",
            "title": "গাড়ি পরিদর্শন",
            "description": "চেকলিস্টভিত্তিক কাঠামোবদ্ধ উপায়ে গাড়ির অবস্থা পর্যালোচনা।",
            "points": [
                "বাহ্যিক ও অভ্যন্তরীণ পরীক্ষা",
                "যান্ত্রিক পর্যালোচনা",
                "লিখিত সারসংক্ষেপ"
            ]
        },
        {
            "id": "documentation",
            "icon": "file-text",
            "title": "কাগজপত্র সহায়তা",
            "description": "গাড়ি হস্তান্তরে সাধারণত যে কাগজপত্র লাগে সে বিষয়ে দিকনির্দেশনা।",
            "points": [
                "কাগজপত্রের চেকলিস্ট",
                "প্রক্রিয়ার দিকনির্দেশনা",
                "প্রশ্নের উত্তর"
            ]
        },
        {
            "id": "consultation",
            "icon": "headset",
            "title": "গাড়ি পরামর্শ",
            "description": "দলের একজন সদস্যের সাথে বিকল্প, চলার খরচ ও উপযুক্ততা নিয়ে কথা বলুন।",
            "points": [
                "একের সাথে এক আলোচনা",
                "জ্বালানির ধরন ও বডি স্টাইল নিয়ে পরামর্শ",
                "মালিকানার বিবেচ্য বিষয়"
            ]
        },
        {
            "id": "after-sales",
            "icon": "wrench",
            "title": "বিক্রয়-পরবর্তী সহায়তা",
            "description": "কেনার পরেও ধারাবাহিক সহায়তা ও প্রশ্নের উত্তর।",
            "points": [
                "ফলো-আপ প্রশ্ন",
                "সার্ভিস নির্দেশনা",
                "সহায়তার জন্য যোগাযোগ"
            ]
        }
    ],
    "process": {
        "title": "যেভাবে কাজ করে",
        "steps": [
            {
                "title": "আপনার প্রয়োজন জানান",
                "description": "আপনার পরিস্থিতি জানিয়ে বার্তা বা অনুসন্ধান পাঠান।"
            },
            {
                "title": "আমরা সাড়া দিই",
                "description": "দলের একজন সদস্য পরবর্তী ধাপ জানিয়ে উত্তর দেন।"
            },
            {
                "title": "একসাথে এগিয়ে যাই",
                "description": "স্পষ্ট তথ্যসহ নিজের গতিতে এগিয়ে যান।"
            }
        ]
    },
    "cta": {
        "title": "কোন সেবা দরকার নিশ্চিত নন?",
        "description": "আপনার পরিস্থিতি জানান; আমরা সঠিক দিকনির্দেশনা দেব।",
        "primary": {
            "label": "যোগাযোগ করুন",
            "href": "/contact"
        },
        "secondary": {
            "label": "গাড়ি দেখুন",
            "href": "/vehicles"
        }
    }
};
}),"[project]/src/data/bn/site.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "name": "আপনার ব্র্যান্ড মোটরস",
    "tagline": "প্রিমিয়াম অটোমোটিভ শোরুম",
    "description": "বাংলাদেশের জন্য দ্বিভাষিক অটোমোটিভ শোরুম ওয়েবসাইট। এখানকার ব্যবসার নাম, যোগাযোগের তথ্য ও ইনভেন্টরি সম্পাদনযোগ্য প্লেসহোল্ডার।",
    "address": [
        "[শোরুমের ঠিকানা — যোগ করা হবে]",
        "[শহর, বাংলাদেশ]"
    ],
    "hours": [
        {
            "days": "[দিন — যোগ করা হবে]",
            "time": "[খোলার সময় — যোগ করা হবে]"
        }
    ],
    "placeholders": {
        "phone": "[ফোন নম্বর — যোগ করা হবে]",
        "email": "[ইমেইল ঠিকানা — যোগ করা হবে]",
        "address": "[শোরুমের ঠিকানা — যোগ করা হবে]",
        "whatsapp": "[হোয়াটসঅ্যাপ নম্বর — যোগ করা হবে]",
        "hours": "[ব্যবসার সময়সূচি — যোগ করা হবে]"
    },
    "footer": {
        "blurb": "একটি প্রিমিয়াম অটোমোটিভ শোরুম অভিজ্ঞতা। নিশ্চিত না হওয়া পর্যন্ত এই সাইটের সব ব্যবসায়িক তথ্য প্লেসহোল্ডার।",
        "sampleNotice": "গাড়ি, দাম ও ছবি ডেমোর জন্য নমুনা কনটেন্ট; এগুলো নিশ্চিত স্টক নয়।",
        "rights": "সর্বস্বত্ব সংরক্ষিত।",
        "navigateTitle": "ঘুরে দেখুন",
        "contactTitle": "যোগাযোগ",
        "followTitle": "অনুসরণ করুন",
        "legalTitle": "আইনি"
    },
    "seo": {
        "titleTemplate": "{title} | আপনার ব্র্যান্ড মোটরস",
        "ogImageAlt": "স্টুডিও আলোয় শোরুম মানের গাড়ি"
    }
};
}),"[project]/src/data/bn/ui.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "skipToContent": "মূল কনটেন্টে যান",
    "menu": {
        "open": "মেনু খুলুন",
        "close": "মেনু বন্ধ করুন",
        "label": "প্রধান নেভিগেশন"
    },
    "language": {
        "label": "ভাষা",
        "en": "English",
        "bn": "বাংলা",
        "switchTo": "ভাষা পরিবর্তন করে {language} করুন"
    },
    "breadcrumbs": {
        "label": "ব্রেডক্রাম্ব",
        "home": "হোম"
    },
    "cta": {
        "browseVehicles": "গাড়ি দেখুন",
        "contactUs": "যোগাযোগ করুন",
        "viewDetails": "বিস্তারিত দেখুন",
        "viewAllVehicles": "সব গাড়ি দেখুন",
        "viewAllFaq": "সব প্রশ্ন দেখুন",
        "viewAllServices": "সব সেবা",
        "sendInquiry": "অনুসন্ধান পাঠান",
        "whatsapp": "হোয়াটসঅ্যাপ",
        "callUs": "ফোন করুন",
        "returnHome": "হোমে ফিরুন",
        "backToVehicles": "গাড়ির তালিকায় ফিরুন"
    },
    "common": {
        "featured": "বিশেষ",
        "sample": "নমুনা",
        "illustrativeImage": "উদাহরণস্বরূপ ছবি",
        "placeholderTag": "প্লেসহোল্ডার",
        "draftTag": "খসড়া",
        "configNotice": "এখনো কনফিগার করা হয়নি। src/data/config.json ফাইলে প্রকৃত তথ্য যোগ করুন।"
    },
    "loading": {
        "title": "লোড হচ্ছে…"
    },
    "error": {
        "title": "কিছু একটা সমস্যা হয়েছে",
        "description": "এই পৃষ্ঠাটি লোড করা যায়নি। আবার চেষ্টা করুন, অথবা হোমপেজে ফিরে যান।",
        "retry": "আবার চেষ্টা করুন"
    },
    "notFound": {
        "code": "৪০৪",
        "title": "এই পৃষ্ঠাটি খুঁজে পাওয়া যায়নি",
        "description": "আপনি যে পৃষ্ঠাটি খুঁজছেন তা সরানো হয়ে থাকতে পারে, অথবা গাড়িটি আর তালিকায় নেই। হোমে ফিরুন বা গাড়ির তালিকা দেখুন।"
    },
    "imageFallback": "ছবি পাওয়া যায়নি"
};
}),"[project]/src/data/bn/vehicles.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "page": {
        "eyebrow": "ইনভেন্টরি",
        "title": "আমাদের গাড়ির তালিকা দেখুন",
        "description": "ব্র্যান্ড বা মডেল দিয়ে খুঁজুন, তারপর দাম, বছর, জ্বালানির ধরন, ট্রান্সমিশন ও অবস্থা অনুযায়ী তালিকা ছোট করুন।",
        "sampleNotice": "এখানে দেখানো সব গাড়ি নমুনা তালিকা; দাম, স্পেসিফিকেশন ও ছবি কাল্পনিক। এগুলো নিশ্চিত স্টক নয়।"
    },
    "filters": {
        "title": "ফিল্টার",
        "open": "ফিল্টার",
        "close": "ফিল্টার বন্ধ করুন",
        "searchLabel": "গাড়ি খুঁজুন",
        "searchPlaceholder": "ব্র্যান্ড বা মডেল দিয়ে খুঁজুন",
        "brand": "ব্র্যান্ড",
        "price": "দামের সীমা (৳)",
        "priceMin": "সর্বনিম্ন দাম",
        "priceMax": "সর্বোচ্চ দাম",
        "year": "উৎপাদন সাল",
        "yearFrom": "থেকে",
        "yearTo": "পর্যন্ত",
        "fuelType": "জ্বালানির ধরন",
        "transmission": "ট্রান্সমিশন",
        "condition": "অবস্থা",
        "any": "যেকোনো",
        "clear": "ফিল্টার মুছুন",
        "showResults": "{count}টি ফলাফল দেখুন",
        "sortLabel": "সাজান"
    },
    "sort": {
        "newest": "সর্বশেষ আগে",
        "priceAsc": "দাম: কম থেকে বেশি",
        "priceDesc": "দাম: বেশি থেকে কম"
    },
    "results": {
        "one": "{count}টি গাড়ি পাওয়া গেছে",
        "other": "{count}টি গাড়ি পাওয়া গেছে",
        "activeFilters": "{count}টি সক্রিয়"
    },
    "empty": {
        "title": "আপনার অনুসন্ধানের সাথে কোনো গাড়ি মেলেনি",
        "description": "একটি ফিল্টার সরিয়ে দেখুন, দামের সীমা বাড়ান, অথবা অন্য ব্র্যান্ড বা মডেল খুঁজুন।",
        "action": "সব ফিল্টার মুছুন"
    },
    "enums": {
        "fuelType": {
            "petrol": "পেট্রোল",
            "octane": "অকটেন",
            "diesel": "ডিজেল",
            "hybrid": "হাইব্রিড",
            "cng": "সিএনজি",
            "electric": "ইলেকট্রিক"
        },
        "transmission": {
            "automatic": "অটোমেটিক",
            "manual": "ম্যানুয়াল"
        },
        "condition": {
            "new": "নতুন",
            "used": "ব্যবহৃত",
            "reconditioned": "রিকন্ডিশন্ড"
        },
        "bodyType": {
            "sedan": "সেডান",
            "hatchback": "হ্যাচব্যাক",
            "suv": "এসইউভি",
            "pickup": "পিকআপ",
            "microbus": "মাইক্রোবাস"
        },
        "color": {
            "white": "সাদা",
            "black": "কালো",
            "silver": "রুপালি",
            "grey": "ধূসর",
            "blue": "নীল",
            "green": "সবুজ",
            "red": "লাল"
        }
    },
    "brands": {
        "Toyota": "টয়োটা",
        "Honda": "হোন্ডা",
        "Mitsubishi": "মিতসুবিশি",
        "Nissan": "নিসান",
        "Suzuki": "সুজুকি",
        "Kia": "কিয়া",
        "Hyundai": "হুন্ডাই",
        "Mercedes-Benz": "মার্সিডিজ-বেনজ"
    },
    "specLabels": {
        "power": "ক্ষমতা",
        "drivetrain": "ড্রাইভট্রেন",
        "seats": "আসন সংখ্যা",
        "fuelEconomy": "জ্বালানি সাশ্রয়"
    },
    "featureLabels": {
        "abs": "অ্যান্টি-লক ব্রেকিং (এবিএস)",
        "airbags": "এয়ারব্যাগ",
        "reverse-camera": "রিভার্স ক্যামেরা",
        "air-conditioning": "এয়ার কন্ডিশনিং",
        "power-windows": "পাওয়ার উইন্ডো",
        "keyless-entry": "কিলেস এন্ট্রি",
        "touchscreen": "টাচস্ক্রিন ইনফোটেইনমেন্ট",
        "cruise-control": "ক্রুজ কন্ট্রোল",
        "sunroof": "সানরুফ",
        "hybrid-system": "হাইব্রিড সিস্টেম",
        "led-headlights": "এলইডি হেডলাইট",
        "leather-seats": "লেদার সিট",
        "four-wheel-drive": "ফোর-হুইল ড্রাইভ"
    },
    "card": {
        "featured": "বিশেষ",
        "sample": "নমুনা",
        "km": "কি.মি.",
        "cc": "সিসি"
    },
    "detail": {
        "labels": {
            "price": "দাম",
            "manufacturingYear": "উৎপাদন সাল",
            "modelYear": "মডেল সাল",
            "mileage": "চলেছে",
            "engineCapacity": "ইঞ্জিন ক্ষমতা",
            "fuelType": "জ্বালানির ধরন",
            "transmission": "ট্রান্সমিশন",
            "condition": "অবস্থা",
            "exteriorColor": "বাহ্যিক রং",
            "bodyType": "বডি টাইপ"
        },
        "overview": "সংক্ষিপ্ত বিবরণ",
        "specifications": "প্রযুক্তিগত স্পেসিফিকেশন",
        "features": "ফিচার",
        "gallery": "গাড়ির ছবি",
        "galleryPrev": "আগের ছবি",
        "galleryNext": "পরের ছবি",
        "galleryThumb": "{number} নম্বর ছবি দেখুন",
        "related": "সংশ্লিষ্ট গাড়ি",
        "relatedDescription": "একই নমুনা ইনভেন্টরির অনুরূপ গাড়ি।",
        "imageNotice": "ছবিগুলো উদাহরণস্বরূপ স্টক ছবি; এই নির্দিষ্ট গাড়ির ছবি নাও হতে পারে।",
        "sampleNotice": "নমুনা তালিকা — দাম, স্পেসিফিকেশন ও প্রাপ্যতা কাল্পনিক এবং নিশ্চিত নয়।",
        "inquiry": {
            "title": "এই গাড়িটি নিয়ে আগ্রহী?",
            "description": "আমাদের কাছে অনুসন্ধান পাঠান; প্রকৃত স্টকের তথ্য থাকলে আমরা নিশ্চিত বিবরণসহ উত্তর দেব।",
            "button": "অনুসন্ধান পাঠান",
            "whatsapp": "হোয়াটসঅ্যাপে জানুন",
            "phone": "ফোন"
        },
        "whatsappMessage": "আসসালামু আলাইকুম, আমি {vehicle} ({year}) গাড়িটি সম্পর্কে জানতে চাই, যার তালিকাভুক্ত দাম {price}। লিংক: {url}",
        "imageAlt": "{title} — ছবি {number} (উদাহরণস্বরূপ)"
    }
};
}),"[project]/src/data/config.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "defaultLocale": "en",
    "locales": [
        "en",
        "bn"
    ],
    "siteUrl": "https://www.example.com",
    "logo": {
        "mark": "YB"
    },
    "contact": {
        "phone": "",
        "whatsappNumber": "",
        "email": "",
        "addressVerified": false,
        "mapEmbedUrl": ""
    },
    "social": [
        {
            "platform": "facebook",
            "label": "Facebook",
            "url": ""
        },
        {
            "platform": "instagram",
            "label": "Instagram",
            "url": ""
        },
        {
            "platform": "youtube",
            "label": "YouTube",
            "url": ""
        }
    ],
    "currency": {
        "code": "BDT",
        "symbol": "৳"
    },
    "ogImage": "https://images.pexels.com/photos/14696345/pexels-photo-14696345.jpeg?auto=compress&cs=tinysrgb&w=1600"
};
}),"[project]/src/data/en/about.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "About us",
        "title": "An automotive showroom built around clarity.",
        "description": "Who we are, what we believe, and how we want every buyer to feel when they walk — or scroll — into our showroom.",
        "image": {
            "src": "https://images.pexels.com/photos/28380935/pexels-photo-28380935.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "A black luxury car displayed in a modern showroom with ambient lighting"
        }
    },
    "intro": {
        "title": "Introduction",
        "paragraphs": [
            "[Placeholder] Introduce the business here: who you are, the kinds of vehicles you work with and the customers you serve.",
            "[Placeholder] Add the real story of the showroom when it is available. This text is editable in src/data/en/about.json."
        ],
        "placeholderNote": "Placeholder content — replace with confirmed business information. No company history, awards or achievements are claimed here."
    },
    "philosophy": {
        "eyebrow": "Brand philosophy",
        "title": "Cars deserve honest presentation.",
        "text": "Good design makes good information easy to see. We aim for clean listings, plain language and photography that lets the vehicle speak for itself.",
        "image": {
            "src": "https://images.pexels.com/photos/10182840/pexels-photo-10182840.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "Sports cars lined up in a dimly lit garage"
        }
    },
    "mission": {
        "title": "Mission",
        "text": "To make finding and enquiring about a vehicle simple, transparent and respectful of the buyer's time. [Editable placeholder]"
    },
    "vision": {
        "title": "Vision",
        "text": "To be a trusted automotive destination where information is clear and every conversation is direct. [Editable placeholder]"
    },
    "values": {
        "title": "Core values",
        "items": [
            {
                "icon": "scale",
                "title": "Transparency",
                "description": "Clear details and plain language, with sample content always labeled."
            },
            {
                "icon": "heart-handshake",
                "title": "Respect",
                "description": "No pressure — buyers decide at their own pace."
            },
            {
                "icon": "badge-check",
                "title": "Accuracy",
                "description": "Information is confirmed before it is presented as fact."
            },
            {
                "icon": "sparkles",
                "title": "Craft",
                "description": "Care in presentation, from photography to page detail."
            }
        ]
    },
    "why": {
        "title": "Why choose us",
        "items": [
            "A consistent, easy-to-compare vehicle layout",
            "Search and filters that work on the whole inventory",
            "Full support in English and বাংলা",
            "A direct WhatsApp line for questions"
        ]
    },
    "editorial": {
        "image": {
            "src": "https://images.pexels.com/photos/35113538/pexels-photo-35113538.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "A white car on display inside a bright showroom"
        },
        "caption": "Showroom imagery is illustrative stock photography."
    },
    "cta": {
        "title": "Let us know what you are looking for",
        "description": "Browse the inventory or send us a message — we are happy to help.",
        "primary": {
            "label": "Browse vehicles",
            "href": "/vehicles"
        },
        "secondary": {
            "label": "Contact us",
            "href": "/contact"
        }
    }
};
}),"[project]/src/data/en/contact.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "Contact",
        "title": "Let's talk about your next car.",
        "description": "Send a message and we will prepare it for WhatsApp. Business contact details below are placeholders until confirmed."
    },
    "info": {
        "title": "Contact details",
        "phone": "Phone",
        "email": "Email",
        "address": "Address",
        "hours": "Business hours",
        "notice": "Contact details are placeholders and will appear here once configured in src/data/config.json and src/data/en/site.json."
    },
    "form": {
        "title": "Send an inquiry",
        "description": "Fill in the form and we will open WhatsApp with your message ready to send. Nothing is stored on this website.",
        "labels": {
            "name": "Full name",
            "phone": "Phone number",
            "email": "Email address",
            "subject": "Subject",
            "message": "Message"
        },
        "placeholders": {
            "name": "Your name",
            "phone": "e.g. 01XXXXXXXXX",
            "email": "name@example.com",
            "subject": "What is this about?",
            "message": "Tell us what you are looking for…"
        },
        "optional": "optional",
        "submit": "Continue on WhatsApp",
        "submitting": "Opening WhatsApp…",
        "errors": {
            "required": "This field is required.",
            "name": "Please enter your full name (at least 2 characters).",
            "phone": "Enter a valid phone number, for example 01XXXXXXXXX or +8801XXXXXXXXX.",
            "email": "Enter a valid email address, for example name@example.com.",
            "message": "Please write a message of at least 10 characters."
        },
        "status": {
            "successTitle": "WhatsApp opened",
            "successBody": "Your message is ready in WhatsApp. Please press send there to deliver it — it has not been sent yet.",
            "popupBlockedTitle": "WhatsApp was blocked by your browser",
            "popupBlockedBody": "Your message is ready. Use the link below to open WhatsApp manually.",
            "openManually": "Open WhatsApp",
            "notConfiguredTitle": "WhatsApp number not configured",
            "notConfiguredBody": "This website does not have a real WhatsApp number yet, so the message cannot be sent. Add it in src/data/config.json (contact.whatsappNumber).",
            "invalid": "Please correct the highlighted fields and try again."
        },
        "whatsapp": {
            "greeting": "Hello, I am contacting you through your website.",
            "name": "Name",
            "phone": "Phone",
            "email": "Email",
            "subject": "Subject",
            "message": "Message",
            "vehicle": "Vehicle"
        },
        "defaultSubject": "General inquiry",
        "vehicleSubject": "Inquiry about {vehicle}"
    },
    "whatsapp": {
        "title": "Prefer WhatsApp?",
        "description": "Message us directly for a quick conversation.",
        "button": "Chat on WhatsApp",
        "message": "Hello, I would like to know more about your vehicles."
    },
    "map": {
        "title": "Find us",
        "unavailable": "A map will appear here once the showroom's real address is confirmed and configured."
    }
};
}),"[project]/src/data/en/faq.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "FAQ",
        "title": "Frequently asked questions",
        "description": "Answers about browsing the inventory, getting in touch and using this website. Edit freely in src/data/en/faq.json."
    },
    "categories": [
        {
            "id": "inventory",
            "title": "Inventory",
            "items": [
                {
                    "question": "Are the vehicles on this website real stock?",
                    "answer": "No. The vehicles, prices, specifications and photos currently shown are sample content used to demonstrate the website. Real inventory will replace them once confirmed."
                },
                {
                    "question": "How do I find a specific vehicle?",
                    "answer": "Open the Vehicles page and search by brand or model, then narrow results with price, year, fuel type, transmission and condition filters. You can also sort by newest or price."
                },
                {
                    "question": "Can I share my search with someone?",
                    "answer": "Yes. Your filters are saved in the page address, so you can copy the link and send it to anyone."
                }
            ]
        },
        {
            "id": "buying",
            "title": "Inquiries & buying",
            "items": [
                {
                    "question": "How do I ask about a vehicle?",
                    "answer": "Open the vehicle's page and use the inquiry or WhatsApp button. You can also use the Contact page to send a message."
                },
                {
                    "question": "How does the contact form work?",
                    "answer": "The form prepares a message and opens WhatsApp so you can review and send it. Nothing is stored on this website."
                },
                {
                    "question": "Are prices final?",
                    "answer": "Prices shown are sample values. Final prices, availability and terms will be confirmed directly by the business."
                }
            ]
        },
        {
            "id": "website",
            "title": "This website",
            "items": [
                {
                    "question": "Can I use the site in Bangla?",
                    "answer": "Yes. Use the language switcher in the header at any time. You will stay on the equivalent page and your choice is remembered."
                },
                {
                    "question": "Is my personal information stored?",
                    "answer": "This website has no database, so it does not store the details you type into forms. Please read the Privacy Policy draft for more information."
                }
            ]
        }
    ],
    "cta": {
        "title": "Still have a question?",
        "description": "Send us a message and we will get back to you.",
        "primary": {
            "label": "Contact us",
            "href": "/contact"
        },
        "secondary": {
            "label": "Browse vehicles",
            "href": "/vehicles"
        }
    }
};
}),"[project]/src/data/en/home.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "Showroom Editorial",
        "title": "Find the car that fits the way you drive.",
        "description": "Browse a curated inventory, compare vehicles side by side, and talk to us directly on WhatsApp. Clear information, no pressure.",
        "primary": {
            "label": "Browse vehicles",
            "href": "/vehicles"
        },
        "secondary": {
            "label": "Talk to us",
            "href": "/contact"
        },
        "image": {
            "src": "https://images.pexels.com/photos/14696345/pexels-photo-14696345.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "A sleek sedan lit by soft studio lighting against a dark backdrop"
        },
        "badges": [
            "Bilingual: English & বাংলা",
            "Search & filter inventory",
            "Direct WhatsApp inquiry"
        ]
    },
    "featured": {
        "eyebrow": "01 — Featured",
        "title": "Featured vehicles",
        "description": "A selection from our sample inventory. Listings are illustrative and not confirmed stock.",
        "count": 4
    },
    "why": {
        "eyebrow": "02 — Why choose us",
        "title": "A calmer way to buy a car",
        "description": "We built this showroom around clarity: honest information, easy comparison and a direct line to a real person.",
        "items": [
            {
                "icon": "eye",
                "title": "Clear information",
                "description": "Every listing presents year, mileage, engine, fuel and condition in a consistent layout."
            },
            {
                "icon": "search",
                "title": "Easy comparison",
                "description": "Search, filter and sort the whole inventory by what matters to you."
            },
            {
                "icon": "message-circle",
                "title": "Direct conversation",
                "description": "Ask a question on WhatsApp or send an inquiry — no forms to chase."
            },
            {
                "icon": "file-text",
                "title": "Paperwork guidance",
                "description": "Sample service: guidance on the documents commonly needed when buying or selling."
            }
        ]
    },
    "services": {
        "eyebrow": "03 — Services",
        "title": "How we can help",
        "description": "Sample service offerings. Final services will be confirmed by the business.",
        "count": 3
    },
    "brands": {
        "eyebrow": "04 — Brands",
        "title": "Brands in our sample inventory",
        "description": "Pick a brand to see matching vehicles.",
        "countLabel": "{count} in sample inventory"
    },
    "trust": {
        "eyebrow": "05 — The experience",
        "title": "What to expect when you reach out",
        "description": "A simple, transparent process. This is how the experience is designed to work.",
        "steps": [
            {
                "title": "Explore",
                "description": "Browse the inventory at your own pace and shortlist vehicles."
            },
            {
                "title": "Ask",
                "description": "Send an inquiry or message us on WhatsApp with your questions."
            },
            {
                "title": "Confirm",
                "description": "Get confirmed details on availability, price and documents."
            },
            {
                "title": "Decide",
                "description": "Take the time you need — there is no obligation to buy."
            }
        ],
        "disclaimer": "This describes the intended experience. Business processes will be confirmed before launch."
    },
    "promo": {
        "eyebrow": "06 — Editorial",
        "title": "Spend less time searching, more time driving.",
        "description": "Use the inventory filters to narrow by budget, year, fuel type and transmission, and share a link to your exact search with family.",
        "cta": {
            "label": "Start with filters",
            "href": "/vehicles"
        },
        "image": {
            "src": "https://images.pexels.com/photos/35113538/pexels-photo-35113538.jpeg?auto=compress&cs=tinysrgb&w=1600",
            "alt": "A bright showroom with a white car on display"
        },
        "points": [
            "Price range filter",
            "Manufacturing year filter",
            "Fuel type and transmission",
            "New, used or reconditioned"
        ]
    },
    "faq": {
        "eyebrow": "07 — FAQ",
        "title": "Common questions",
        "description": "Quick answers to what buyers ask most.",
        "count": 4
    },
    "contactCta": {
        "title": "Have a vehicle in mind?",
        "description": "Tell us what you are looking for and we will get back to you with confirmed details.",
        "primary": {
            "label": "Contact us",
            "href": "/contact"
        },
        "secondary": {
            "label": "Browse vehicles",
            "href": "/vehicles"
        }
    }
};
}),"[project]/src/data/en/legal.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "draftBadge": "Draft — pending business and legal review",
    "privacy": {
        "title": "Privacy Policy",
        "description": "A draft outline of how this website handles information. It must be reviewed and completed by the business before publication.",
        "draftNotice": "This is draft placeholder content. It does not describe confirmed business practices and must be reviewed by the business and a legal professional before use.",
        "updatedNote": "Last updated: [date to be added on approval]",
        "sections": [
            {
                "heading": "1. Overview",
                "body": [
                    "[Draft] Explain who operates this website and the purpose of this policy. Replace with the business's confirmed details."
                ]
            },
            {
                "heading": "2. Information you provide",
                "body": [
                    "The contact form on this website prepares a message that opens in WhatsApp. This website does not have a database and does not store form entries.",
                    "[Draft] Describe how the business handles messages it receives through WhatsApp, phone or email once confirmed."
                ]
            },
            {
                "heading": "3. Language preference",
                "body": [
                    "This website saves your chosen language in a browser cookie so it can show the site in that language on your next visit."
                ]
            },
            {
                "heading": "4. Third-party services",
                "body": [
                    "[Draft] List any third-party services the business uses (for example, WhatsApp) and link to their policies once confirmed."
                ]
            },
            {
                "heading": "5. Your choices",
                "body": [
                    "[Draft] Explain how people can request information, corrections or deletion of data held by the business."
                ]
            },
            {
                "heading": "6. Contact",
                "body": [
                    "[Draft] Add the business's confirmed contact details for privacy questions."
                ]
            }
        ]
    },
    "terms": {
        "title": "Terms & Conditions",
        "description": "A draft outline of the terms for using this website. It must be reviewed and completed by the business before publication.",
        "draftNotice": "This is draft placeholder content. It does not describe confirmed business terms and must be reviewed by the business and a legal professional before use.",
        "updatedNote": "Last updated: [date to be added on approval]",
        "sections": [
            {
                "heading": "1. Use of this website",
                "body": [
                    "[Draft] Describe acceptable use of the website and any conditions of access."
                ]
            },
            {
                "heading": "2. Sample content",
                "body": [
                    "Vehicles, prices, specifications, services and photos currently shown are illustrative samples. They are not offers, confirmed stock or guarantees of availability."
                ]
            },
            {
                "heading": "3. Pricing and availability",
                "body": [
                    "[Draft] Explain how final prices, availability and payment terms are confirmed once real inventory is published."
                ]
            },
            {
                "heading": "4. Inquiries",
                "body": [
                    "Sending an inquiry does not create a purchase agreement. [Draft] Add the business's confirmed process for responding to inquiries."
                ]
            },
            {
                "heading": "5. Intellectual property",
                "body": [
                    "[Draft] State ownership of site content and any image credits once confirmed."
                ]
            },
            {
                "heading": "6. Limitation of liability",
                "body": [
                    "[Draft] To be written by the business with legal guidance."
                ]
            },
            {
                "heading": "7. Changes to these terms",
                "body": [
                    "[Draft] Explain how updates to these terms will be communicated."
                ]
            }
        ]
    }
};
}),"[project]/src/data/en/navigation.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "main": [
        {
            "label": "Home",
            "href": "/"
        },
        {
            "label": "Vehicles",
            "href": "/vehicles"
        },
        {
            "label": "Services",
            "href": "/services"
        },
        {
            "label": "About",
            "href": "/about"
        },
        {
            "label": "FAQ",
            "href": "/faq"
        },
        {
            "label": "Contact",
            "href": "/contact"
        }
    ],
    "footer": [
        {
            "label": "Vehicles",
            "href": "/vehicles"
        },
        {
            "label": "Services",
            "href": "/services"
        },
        {
            "label": "About us",
            "href": "/about"
        },
        {
            "label": "FAQ",
            "href": "/faq"
        },
        {
            "label": "Contact",
            "href": "/contact"
        }
    ],
    "legal": [
        {
            "label": "Privacy Policy",
            "href": "/privacy-policy"
        },
        {
            "label": "Terms & Conditions",
            "href": "/terms"
        }
    ],
    "cta": {
        "label": "Send inquiry",
        "href": "/contact"
    }
};
}),"[project]/src/data/en/services.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "hero": {
        "eyebrow": "Services",
        "title": "Support at every step of the journey.",
        "description": "From choosing a vehicle to life after purchase, here is how we could help."
    },
    "notice": "These are illustrative sample services and are not confirmed business offerings. Edit them in src/data/en/services.json.",
    "items": [
        {
            "id": "buying",
            "icon": "key-round",
            "title": "Vehicle Buying Assistance",
            "description": "Help shortlisting vehicles that match your budget, needs and preferences.",
            "points": [
                "Budget and needs discussion",
                "Shortlist of suitable vehicles",
                "Comparison of options"
            ]
        },
        {
            "id": "selling",
            "icon": "handshake",
            "title": "Vehicle Selling Assistance",
            "description": "Guidance on presenting and listing your vehicle for sale.",
            "points": [
                "Listing guidance",
                "Presentation tips",
                "Enquiry handling"
            ]
        },
        {
            "id": "inspection",
            "icon": "clipboard-check",
            "title": "Vehicle Inspection",
            "description": "A structured checklist-based review of a vehicle's condition.",
            "points": [
                "Exterior and interior check",
                "Mechanical overview",
                "Written summary"
            ]
        },
        {
            "id": "documentation",
            "icon": "file-text",
            "title": "Documentation Assistance",
            "description": "Guidance on the paperwork commonly involved in a vehicle transfer.",
            "points": [
                "Document checklist",
                "Process guidance",
                "Questions answered"
            ]
        },
        {
            "id": "consultation",
            "icon": "headset",
            "title": "Vehicle Consultation",
            "description": "Talk through options, running costs and suitability with a team member.",
            "points": [
                "One-to-one conversation",
                "Fuel type and body style advice",
                "Ownership considerations"
            ]
        },
        {
            "id": "after-sales",
            "icon": "wrench",
            "title": "After-Sales Support",
            "description": "Continued support and answers after your purchase.",
            "points": [
                "Follow-up questions",
                "Service guidance",
                "Contact for assistance"
            ]
        }
    ],
    "process": {
        "title": "How it works",
        "steps": [
            {
                "title": "Tell us what you need",
                "description": "Send a message or inquiry describing your situation."
            },
            {
                "title": "We respond",
                "description": "A team member replies with next steps."
            },
            {
                "title": "Move forward together",
                "description": "Proceed at your own pace with clear information."
            }
        ]
    },
    "cta": {
        "title": "Not sure which service you need?",
        "description": "Tell us about your situation and we will point you in the right direction.",
        "primary": {
            "label": "Contact us",
            "href": "/contact"
        },
        "secondary": {
            "label": "Browse vehicles",
            "href": "/vehicles"
        }
    }
};
}),"[project]/src/data/en/site.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "name": "Your Brand Motors",
    "tagline": "Premium automotive showroom",
    "description": "A bilingual automotive showroom website for Bangladesh. Business name, contact details and inventory shown here are editable placeholders.",
    "address": [
        "[Showroom address — to be added]",
        "[City, Bangladesh]"
    ],
    "hours": [
        {
            "days": "[Days — to be added]",
            "time": "[Opening hours — to be added]"
        }
    ],
    "placeholders": {
        "phone": "[Phone number — to be added]",
        "email": "[Email address — to be added]",
        "address": "[Showroom address — to be added]",
        "whatsapp": "[WhatsApp number — to be added]",
        "hours": "[Business hours — to be added]"
    },
    "footer": {
        "blurb": "A premium automotive showroom experience. All business details on this site are placeholders until confirmed.",
        "sampleNotice": "Vehicles, prices and photos are sample content for demonstration and are not confirmed stock.",
        "rights": "All rights reserved.",
        "navigateTitle": "Explore",
        "contactTitle": "Contact",
        "followTitle": "Follow",
        "legalTitle": "Legal"
    },
    "seo": {
        "titleTemplate": "{title} | Your Brand Motors",
        "ogImageAlt": "Showroom-quality car under studio lighting"
    }
};
}),"[project]/src/data/en/ui.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "skipToContent": "Skip to main content",
    "menu": {
        "open": "Open menu",
        "close": "Close menu",
        "label": "Main navigation"
    },
    "language": {
        "label": "Language",
        "en": "English",
        "bn": "বাংলা",
        "switchTo": "Switch language to {language}"
    },
    "breadcrumbs": {
        "label": "Breadcrumb",
        "home": "Home"
    },
    "cta": {
        "browseVehicles": "Browse vehicles",
        "contactUs": "Contact us",
        "viewDetails": "View details",
        "viewAllVehicles": "View all vehicles",
        "viewAllFaq": "See all questions",
        "viewAllServices": "All services",
        "sendInquiry": "Send inquiry",
        "whatsapp": "WhatsApp",
        "callUs": "Call us",
        "returnHome": "Return home",
        "backToVehicles": "Back to vehicles"
    },
    "common": {
        "featured": "Featured",
        "sample": "Sample",
        "illustrativeImage": "Illustrative image",
        "placeholderTag": "Placeholder",
        "draftTag": "Draft",
        "configNotice": "Not configured yet. Add the real value in src/data/config.json."
    },
    "loading": {
        "title": "Loading…"
    },
    "error": {
        "title": "Something went wrong",
        "description": "We could not load this page. Please try again, or return to the homepage.",
        "retry": "Try again"
    },
    "notFound": {
        "code": "404",
        "title": "This page could not be found",
        "description": "The page you are looking for may have moved, or the vehicle may no longer be listed. Head back home or browse the inventory."
    },
    "imageFallback": "Photo not available"
};
}),"[project]/src/data/en/vehicles.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "page": {
        "eyebrow": "Inventory",
        "title": "Browse our vehicle inventory",
        "description": "Search by brand or model, then narrow the list by price, year, fuel type, transmission and condition.",
        "sampleNotice": "All vehicles shown are sample listings with illustrative prices, specifications and photos. They are not confirmed stock."
    },
    "filters": {
        "title": "Filters",
        "open": "Filters",
        "close": "Close filters",
        "searchLabel": "Search vehicles",
        "searchPlaceholder": "Search by brand or model",
        "brand": "Brand",
        "price": "Price range (৳)",
        "priceMin": "Min price",
        "priceMax": "Max price",
        "year": "Manufacturing year",
        "yearFrom": "From",
        "yearTo": "To",
        "fuelType": "Fuel type",
        "transmission": "Transmission",
        "condition": "Condition",
        "any": "Any",
        "clear": "Clear filters",
        "showResults": "Show {count} results",
        "sortLabel": "Sort by"
    },
    "sort": {
        "newest": "Newest first",
        "priceAsc": "Price: low to high",
        "priceDesc": "Price: high to low"
    },
    "results": {
        "one": "{count} vehicle found",
        "other": "{count} vehicles found",
        "activeFilters": "{count} active"
    },
    "empty": {
        "title": "No vehicles match your search",
        "description": "Try removing a filter, widening the price range, or searching a different brand or model.",
        "action": "Clear all filters"
    },
    "enums": {
        "fuelType": {
            "petrol": "Petrol",
            "octane": "Octane",
            "diesel": "Diesel",
            "hybrid": "Hybrid",
            "cng": "CNG",
            "electric": "Electric"
        },
        "transmission": {
            "automatic": "Automatic",
            "manual": "Manual"
        },
        "condition": {
            "new": "New",
            "used": "Used",
            "reconditioned": "Reconditioned"
        },
        "bodyType": {
            "sedan": "Sedan",
            "hatchback": "Hatchback",
            "suv": "SUV",
            "pickup": "Pickup",
            "microbus": "Microbus"
        },
        "color": {
            "white": "White",
            "black": "Black",
            "silver": "Silver",
            "grey": "Grey",
            "blue": "Blue",
            "green": "Green",
            "red": "Red"
        }
    },
    "brands": {},
    "specLabels": {
        "power": "Power output",
        "drivetrain": "Drivetrain",
        "seats": "Seating capacity",
        "fuelEconomy": "Fuel economy"
    },
    "featureLabels": {
        "abs": "Anti-lock braking (ABS)",
        "airbags": "Airbags",
        "reverse-camera": "Reverse camera",
        "air-conditioning": "Air conditioning",
        "power-windows": "Power windows",
        "keyless-entry": "Keyless entry",
        "touchscreen": "Touchscreen infotainment",
        "cruise-control": "Cruise control",
        "sunroof": "Sunroof",
        "hybrid-system": "Hybrid system",
        "led-headlights": "LED headlights",
        "leather-seats": "Leather seats",
        "four-wheel-drive": "Four-wheel drive"
    },
    "card": {
        "featured": "Featured",
        "sample": "Sample",
        "km": "km",
        "cc": "cc"
    },
    "detail": {
        "labels": {
            "price": "Price",
            "manufacturingYear": "Manufacturing year",
            "modelYear": "Model year",
            "mileage": "Mileage",
            "engineCapacity": "Engine capacity",
            "fuelType": "Fuel type",
            "transmission": "Transmission",
            "condition": "Condition",
            "exteriorColor": "Exterior color",
            "bodyType": "Body type"
        },
        "overview": "Overview",
        "specifications": "Technical specifications",
        "features": "Features",
        "gallery": "Vehicle gallery",
        "galleryPrev": "Previous photo",
        "galleryNext": "Next photo",
        "galleryThumb": "Show photo {number}",
        "related": "Related vehicles",
        "relatedDescription": "Similar vehicles from the same sample inventory.",
        "imageNotice": "Photos are illustrative stock images and may not show this exact vehicle.",
        "sampleNotice": "Sample listing — price, specifications and availability are illustrative and not confirmed.",
        "inquiry": {
            "title": "Interested in this vehicle?",
            "description": "Send us an inquiry and we will reply with confirmed details once real stock information is available.",
            "button": "Send inquiry",
            "whatsapp": "Inquire on WhatsApp",
            "phone": "Phone"
        },
        "whatsappMessage": "Hello, I would like to ask about the {vehicle} ({year}), listed at {price}. Link: {url}",
        "imageAlt": "{title} — photo {number} (illustrative)"
    }
};
}),"[project]/src/data/vehicles.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"id\":\"vehicle-001\",\"slug\":\"toyota-corolla-axio-2021\",\"brand\":\"Toyota\",\"model\":\"Corolla Axio\",\"title\":{\"en\":\"Toyota Corolla Axio\",\"bn\":\"টয়োটা করোলা অ্যাক্সিও\"},\"bodyType\":\"sedan\",\"manufacturingYear\":2021,\"modelYear\":2021,\"price\":2750000,\"mileage\":38000,\"engineCapacity\":1500,\"fuelType\":\"petrol\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"white\",\"images\":[\"https://images.pexels.com/photos/37620310/pexels-photo-37620310.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/11285174/pexels-photo-11285174.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/31095911/pexels-photo-31095911.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A compact, economical family sedan. Sample listing with illustrative details for the inventory demo.\",\"bn\":\"পরিবারের জন্য কমপ্যাক্ট ও সাশ্রয়ী একটি সেডান। ইনভেন্টরি ডেমোর জন্য নমুনা তালিকা ও কাল্পনিক তথ্য।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"109 hp\",\"bn\":\"১০৯ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 14 km/l (sample)\",\"bn\":\"প্রায় ১৪ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"touchscreen\",\"cruise-control\"],\"featured\":true,\"sample\":true,\"createdAt\":\"2026-01-18\"},{\"id\":\"vehicle-002\",\"slug\":\"honda-civic-2019\",\"brand\":\"Honda\",\"model\":\"Civic\",\"title\":{\"en\":\"Honda Civic\",\"bn\":\"হোন্ডা সিভিক\"},\"bodyType\":\"sedan\",\"manufacturingYear\":2019,\"modelYear\":2019,\"price\":3950000,\"mileage\":41000,\"engineCapacity\":1500,\"fuelType\":\"octane\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"grey\",\"images\":[\"https://images.pexels.com/photos/38156302/pexels-photo-38156302.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/14120866/pexels-photo-14120866.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/16350068/pexels-photo-16350068.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A sporty turbocharged sedan with a comfortable cabin. Sample listing for demonstration only.\",\"bn\":\"আরামদায়ক কেবিনসহ স্পোর্টি টার্বোচার্জড সেডান। শুধুমাত্র ডেমোর জন্য নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"173 hp\",\"bn\":\"১৭৩ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 11 km/l (sample)\",\"bn\":\"প্রায় ১১ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"sunroof\",\"touchscreen\",\"cruise-control\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2025-12-02\"},{\"id\":\"vehicle-003\",\"slug\":\"honda-vezel-hybrid-2020\",\"brand\":\"Honda\",\"model\":\"Vezel Hybrid\",\"title\":{\"en\":\"Honda Vezel Hybrid\",\"bn\":\"হোন্ডা ভেজেল হাইব্রিড\"},\"bodyType\":\"suv\",\"manufacturingYear\":2020,\"modelYear\":2020,\"price\":4350000,\"mileage\":33000,\"engineCapacity\":1500,\"fuelType\":\"hybrid\",\"transmission\":\"automatic\",\"condition\":\"reconditioned\",\"exteriorColor\":\"white\",\"images\":[\"https://images.pexels.com/photos/39211565/pexels-photo-39211565.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/12770250/pexels-photo-12770250.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/17612417/pexels-photo-17612417.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A popular compact crossover with a hybrid drivetrain and flexible interior. Sample listing.\",\"bn\":\"হাইব্রিড ড্রাইভট্রেন ও নমনীয় অভ্যন্তরসহ জনপ্রিয় কমপ্যাক্ট ক্রসওভার। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"132 hp\",\"bn\":\"১৩২ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 18 km/l (sample)\",\"bn\":\"প্রায় ১৮ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"touchscreen\",\"hybrid-system\",\"led-headlights\"],\"featured\":true,\"sample\":true,\"createdAt\":\"2026-02-10\"},{\"id\":\"vehicle-004\",\"slug\":\"toyota-land-cruiser-prado-2018\",\"brand\":\"Toyota\",\"model\":\"Land Cruiser Prado\",\"title\":{\"en\":\"Toyota Land Cruiser Prado\",\"bn\":\"টয়োটা ল্যান্ড ক্রুজার প্রাডো\"},\"bodyType\":\"suv\",\"manufacturingYear\":2018,\"modelYear\":2018,\"price\":12500000,\"mileage\":62000,\"engineCapacity\":2700,\"fuelType\":\"octane\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"black\",\"images\":[\"https://images.pexels.com/photos/18029631/pexels-photo-18029631.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/18029606/pexels-photo-18029606.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/18029607/pexels-photo-18029607.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A full-size, capable SUV built for long distances and rough roads. Sample listing.\",\"bn\":\"দূরের পথ ও কঠিন সড়কের জন্য তৈরি পূর্ণ আকারের সক্ষম এসইউভি। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"161 hp\",\"bn\":\"১৬১ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Four-wheel drive\",\"bn\":\"ফোর-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"7\",\"bn\":\"৭\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 8 km/l (sample)\",\"bn\":\"প্রায় ৮ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"sunroof\",\"leather-seats\",\"four-wheel-drive\",\"cruise-control\"],\"featured\":true,\"sample\":true,\"createdAt\":\"2025-11-20\"},{\"id\":\"vehicle-005\",\"slug\":\"mitsubishi-outlander-2022\",\"brand\":\"Mitsubishi\",\"model\":\"Outlander\",\"title\":{\"en\":\"Mitsubishi Outlander\",\"bn\":\"মিতসুবিশি আউটল্যান্ডার\"},\"bodyType\":\"suv\",\"manufacturingYear\":2022,\"modelYear\":2022,\"price\":6900000,\"mileage\":18000,\"engineCapacity\":2000,\"fuelType\":\"petrol\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"grey\",\"images\":[\"https://images.pexels.com/photos/17612417/pexels-photo-17612417.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/18207334/pexels-photo-18207334.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/12858932/pexels-photo-12858932.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A spacious three-row crossover with a modern cabin. Sample listing.\",\"bn\":\"আধুনিক কেবিনসহ প্রশস্ত তিন সারির ক্রসওভার। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"145 hp\",\"bn\":\"১৪৫ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"All-wheel drive\",\"bn\":\"অল-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"7\",\"bn\":\"৭\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 11 km/l (sample)\",\"bn\":\"প্রায় ১১ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"touchscreen\",\"led-headlights\",\"cruise-control\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2026-01-05\"},{\"id\":\"vehicle-006\",\"slug\":\"nissan-x-trail-2019\",\"brand\":\"Nissan\",\"model\":\"X-Trail\",\"title\":{\"en\":\"Nissan X-Trail\",\"bn\":\"নিসান এক্স-ট্রেইল\"},\"bodyType\":\"suv\",\"manufacturingYear\":2019,\"modelYear\":2019,\"price\":4800000,\"mileage\":52000,\"engineCapacity\":2000,\"fuelType\":\"petrol\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"green\",\"images\":[\"https://images.pexels.com/photos/33468137/pexels-photo-33468137.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/19896348/pexels-photo-19896348.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/12770250/pexels-photo-12770250.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A practical family SUV with generous cargo space. Sample listing.\",\"bn\":\"প্রচুর মালপত্রের জায়গাসহ ব্যবহারিক পারিবারিক এসইউভি। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"144 hp\",\"bn\":\"১৪৪ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"All-wheel drive\",\"bn\":\"অল-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 10 km/l (sample)\",\"bn\":\"প্রায় ১০ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"sunroof\",\"touchscreen\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2025-10-14\"},{\"id\":\"vehicle-007\",\"slug\":\"toyota-aqua-2019\",\"brand\":\"Toyota\",\"model\":\"Aqua\",\"title\":{\"en\":\"Toyota Aqua\",\"bn\":\"টয়োটা অ্যাকোয়া\"},\"bodyType\":\"hatchback\",\"manufacturingYear\":2019,\"modelYear\":2019,\"price\":1950000,\"mileage\":45000,\"engineCapacity\":1500,\"fuelType\":\"hybrid\",\"transmission\":\"automatic\",\"condition\":\"reconditioned\",\"exteriorColor\":\"silver\",\"images\":[\"https://images.pexels.com/photos/35016609/pexels-photo-35016609.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/20303898/pexels-photo-20303898.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/14436192/pexels-photo-14436192.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A fuel-efficient hybrid hatchback suited to city driving. Sample listing.\",\"bn\":\"শহরে চালানোর উপযোগী জ্বালানি-সাশ্রয়ী হাইব্রিড হ্যাচব্যাক। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"74 hp\",\"bn\":\"৭৪ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 22 km/l (sample)\",\"bn\":\"প্রায় ২২ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"air-conditioning\",\"power-windows\",\"hybrid-system\",\"keyless-entry\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2025-12-22\"},{\"id\":\"vehicle-008\",\"slug\":\"suzuki-swift-2024\",\"brand\":\"Suzuki\",\"model\":\"Swift\",\"title\":{\"en\":\"Suzuki Swift\",\"bn\":\"সুজুকি সুইফট\"},\"bodyType\":\"hatchback\",\"manufacturingYear\":2024,\"modelYear\":2024,\"price\":2450000,\"mileage\":0,\"engineCapacity\":1200,\"fuelType\":\"petrol\",\"transmission\":\"automatic\",\"condition\":\"new\",\"exteriorColor\":\"silver\",\"images\":[\"https://images.pexels.com/photos/10286399/pexels-photo-10286399.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/27138933/pexels-photo-27138933.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/20303898/pexels-photo-20303898.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A lively, compact hatchback with easy handling. Sample listing for a brand-new condition filter demo.\",\"bn\":\"সহজে চালানো যায় এমন প্রাণবন্ত কমপ্যাক্ট হ্যাচব্যাক। নতুন অবস্থার ফিল্টার ডেমোর জন্য নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"82 hp\",\"bn\":\"৮২ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 17 km/l (sample)\",\"bn\":\"প্রায় ১৭ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"touchscreen\"],\"featured\":true,\"sample\":true,\"createdAt\":\"2026-03-01\"},{\"id\":\"vehicle-009\",\"slug\":\"kia-picanto-2022\",\"brand\":\"Kia\",\"model\":\"Picanto\",\"title\":{\"en\":\"Kia Picanto\",\"bn\":\"কিয়া পিক্যান্টো\"},\"bodyType\":\"hatchback\",\"manufacturingYear\":2022,\"modelYear\":2022,\"price\":1850000,\"mileage\":21000,\"engineCapacity\":1000,\"fuelType\":\"petrol\",\"transmission\":\"manual\",\"condition\":\"used\",\"exteriorColor\":\"white\",\"images\":[\"https://images.pexels.com/photos/20475072/pexels-photo-20475072.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/20475010/pexels-photo-20475010.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A small, easy-to-park city car with a manual gearbox. Sample listing.\",\"bn\":\"সহজে পার্ক করা যায় এমন ছোট শহুরে গাড়ি, ম্যানুয়াল গিয়ারবক্সসহ। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"66 hp\",\"bn\":\"৬৬ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 18 km/l (sample)\",\"bn\":\"প্রায় ১৮ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"air-conditioning\",\"power-windows\",\"touchscreen\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2026-02-18\"},{\"id\":\"vehicle-010\",\"slug\":\"hyundai-tucson-2021\",\"brand\":\"Hyundai\",\"model\":\"Tucson\",\"title\":{\"en\":\"Hyundai Tucson\",\"bn\":\"হুন্ডাই টুসন\"},\"bodyType\":\"suv\",\"manufacturingYear\":2021,\"modelYear\":2021,\"price\":5600000,\"mileage\":29000,\"engineCapacity\":2000,\"fuelType\":\"diesel\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"black\",\"images\":[\"https://images.pexels.com/photos/19911371/pexels-photo-19911371.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/20082686/pexels-photo-20082686.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/19981247/pexels-photo-19981247.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A stylish mid-size SUV with a refined diesel engine. Sample listing.\",\"bn\":\"পরিশীলিত ডিজেল ইঞ্জিনসহ স্টাইলিশ মাঝারি আকারের এসইউভি। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"184 hp\",\"bn\":\"১৮৪ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"All-wheel drive\",\"bn\":\"অল-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 13 km/l (sample)\",\"bn\":\"প্রায় ১৩ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"sunroof\",\"leather-seats\",\"led-headlights\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2026-01-27\"},{\"id\":\"vehicle-011\",\"slug\":\"toyota-hilux-2022\",\"brand\":\"Toyota\",\"model\":\"Hilux\",\"title\":{\"en\":\"Toyota Hilux\",\"bn\":\"টয়োটা হাইলাক্স\"},\"bodyType\":\"pickup\",\"manufacturingYear\":2022,\"modelYear\":2022,\"price\":7200000,\"mileage\":36000,\"engineCapacity\":2400,\"fuelType\":\"diesel\",\"transmission\":\"manual\",\"condition\":\"used\",\"exteriorColor\":\"white\",\"images\":[\"https://images.pexels.com/photos/20137063/pexels-photo-20137063.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/32393940/pexels-photo-32393940.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/13080731/pexels-photo-13080731.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A durable double-cab pickup for work and travel. Sample listing.\",\"bn\":\"কাজ ও ভ্রমণের জন্য টেকসই ডাবল-ক্যাব পিকআপ। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"147 hp\",\"bn\":\"১৪৭ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Four-wheel drive\",\"bn\":\"ফোর-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 10 km/l (sample)\",\"bn\":\"প্রায় ১০ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"air-conditioning\",\"power-windows\",\"four-wheel-drive\",\"reverse-camera\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2025-11-08\"},{\"id\":\"vehicle-012\",\"slug\":\"mercedes-benz-e-class-2017\",\"brand\":\"Mercedes-Benz\",\"model\":\"E-Class\",\"title\":{\"en\":\"Mercedes-Benz E-Class\",\"bn\":\"মার্সিডিজ-বেনজ ই-ক্লাস\"},\"bodyType\":\"sedan\",\"manufacturingYear\":2016,\"modelYear\":2017,\"price\":8900000,\"mileage\":58000,\"engineCapacity\":2000,\"fuelType\":\"petrol\",\"transmission\":\"automatic\",\"condition\":\"reconditioned\",\"exteriorColor\":\"white\",\"images\":[\"https://images.pexels.com/photos/17233279/pexels-photo-17233279.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/17233277/pexels-photo-17233277.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/17241886/pexels-photo-17241886.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"An executive sedan with a refined interior and strong road presence. Sample listing.\",\"bn\":\"পরিশীলিত অভ্যন্তর ও আভিজাত্যপূর্ণ উপস্থিতির এক্সিকিউটিভ সেডান। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"241 hp\",\"bn\":\"২৪১ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Rear-wheel drive\",\"bn\":\"রিয়ার-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 10 km/l (sample)\",\"bn\":\"প্রায় ১০ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"sunroof\",\"leather-seats\",\"touchscreen\",\"led-headlights\"],\"featured\":true,\"sample\":true,\"createdAt\":\"2025-12-15\"},{\"id\":\"vehicle-013\",\"slug\":\"honda-grace-hybrid-2019\",\"brand\":\"Honda\",\"model\":\"Grace Hybrid\",\"title\":{\"en\":\"Honda Grace Hybrid\",\"bn\":\"হোন্ডা গ্রেস হাইব্রিড\"},\"bodyType\":\"sedan\",\"manufacturingYear\":2019,\"modelYear\":2019,\"price\":2650000,\"mileage\":55000,\"engineCapacity\":1500,\"fuelType\":\"hybrid\",\"transmission\":\"automatic\",\"condition\":\"reconditioned\",\"exteriorColor\":\"silver\",\"images\":[\"https://images.pexels.com/photos/14120866/pexels-photo-14120866.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/14033783/pexels-photo-14033783.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/20428028/pexels-photo-20428028.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A comfortable hybrid sedan focused on efficiency. Sample listing.\",\"bn\":\"দক্ষতার দিকে মনোযোগ দিয়ে তৈরি আরামদায়ক হাইব্রিড সেডান। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"110 hp\",\"bn\":\"১১০ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 20 km/l (sample)\",\"bn\":\"প্রায় ২০ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"hybrid-system\",\"touchscreen\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2025-10-30\"},{\"id\":\"vehicle-014\",\"slug\":\"mitsubishi-pajero-sport-2020\",\"brand\":\"Mitsubishi\",\"model\":\"Pajero Sport\",\"title\":{\"en\":\"Mitsubishi Pajero Sport\",\"bn\":\"মিতসুবিশি পাজেরো স্পোর্ট\"},\"bodyType\":\"suv\",\"manufacturingYear\":2020,\"modelYear\":2020,\"price\":8400000,\"mileage\":47000,\"engineCapacity\":2400,\"fuelType\":\"diesel\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"black\",\"images\":[\"https://images.pexels.com/photos/10820126/pexels-photo-10820126.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/18207344/pexels-photo-18207344.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/18207328/pexels-photo-18207328.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A rugged seven-seat SUV on a body-on-frame platform. Sample listing.\",\"bn\":\"বডি-অন-ফ্রেম প্ল্যাটফর্মে তৈরি মজবুত সাত আসনের এসইউভি। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"181 hp\",\"bn\":\"১৮১ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Four-wheel drive\",\"bn\":\"ফোর-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"7\",\"bn\":\"৭\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 9 km/l (sample)\",\"bn\":\"প্রায় ৯ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"leather-seats\",\"four-wheel-drive\",\"cruise-control\"],\"featured\":false,\"sample\":true,\"createdAt\":\"2025-11-28\"},{\"id\":\"vehicle-015\",\"slug\":\"toyota-corolla-cross-2023\",\"brand\":\"Toyota\",\"model\":\"Corolla Cross\",\"title\":{\"en\":\"Toyota Corolla Cross\",\"bn\":\"টয়োটা করোলা ক্রস\"},\"bodyType\":\"suv\",\"manufacturingYear\":2023,\"modelYear\":2023,\"price\":5950000,\"mileage\":12000,\"engineCapacity\":1800,\"fuelType\":\"hybrid\",\"transmission\":\"automatic\",\"condition\":\"used\",\"exteriorColor\":\"white\",\"images\":[\"https://images.pexels.com/photos/14825003/pexels-photo-14825003.jpeg?auto=compress&cs=tinysrgb&w=1600\",\"https://images.pexels.com/photos/39211565/pexels-photo-39211565.jpeg?auto=compress&cs=tinysrgb&w=1600\"],\"description\":{\"en\":\"A modern hybrid crossover with a bright, practical cabin. Sample listing.\",\"bn\":\"উজ্জ্বল ও ব্যবহারিক কেবিনসহ আধুনিক হাইব্রিড ক্রসওভার। নমুনা তালিকা।\"},\"specifications\":[{\"key\":\"power\",\"value\":{\"en\":\"122 hp\",\"bn\":\"১২২ হর্সপাওয়ার\"}},{\"key\":\"drivetrain\",\"value\":{\"en\":\"Front-wheel drive\",\"bn\":\"ফ্রন্ট-হুইল ড্রাইভ\"}},{\"key\":\"seats\",\"value\":{\"en\":\"5\",\"bn\":\"৫\"}},{\"key\":\"fuelEconomy\",\"value\":{\"en\":\"Approx. 19 km/l (sample)\",\"bn\":\"প্রায় ১৯ কি.মি./লিটার (নমুনা)\"}}],\"features\":[\"abs\",\"airbags\",\"reverse-camera\",\"air-conditioning\",\"power-windows\",\"keyless-entry\",\"hybrid-system\",\"touchscreen\",\"led-headlights\",\"cruise-control\"],\"featured\":true,\"sample\":true,\"createdAt\":\"2026-02-25\"}]");
})];

//# sourceMappingURL=src_13opj0q30wng4._.js.map