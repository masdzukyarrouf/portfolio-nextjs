"use client";
"use strict";
exports.__esModule = true;
var link_1 = require("next/link");
var navigation_1 = require("next/navigation");
var ThemeToggle_1 = require("@/app/components/ThemeToggle");
var links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
];
function Navbar() {
    var pathname = navigation_1.usePathname();
    return (React.createElement("nav", { className: "bg-white shadow-sm sticky top-0 z-50" },
        React.createElement("div", { className: "container mx-auto flex items-center justify-between px-4 py-3" },
            React.createElement(link_1["default"], { href: "/", className: "text-lg font-semibold text-black" }, "masdzuky.dev"),
            React.createElement("ul", { className: "flex gap-6" },
                links.map(function (_a) {
                    var href = _a.href, label = _a.label;
                    return (React.createElement("li", { key: href },
                        React.createElement(link_1["default"], { href: href, className: (pathname === href
                                ? "text-blue-600 font-medium"
                                : "text-gray-600 hover:text-blue-600") + " transition" }, label)));
                }),
                React.createElement(ThemeToggle_1["default"], null)))));
}
exports["default"] = Navbar;
