"use strict";
exports.__esModule = true;
exports.metadata = void 0;
var google_1 = require("next/font/google");
require("./globals.css");
var Navbar_1 = require("@/app/components/Navbar");
var Footer_1 = require("@/app/components/Footer");
var ThemeProvider_1 = require("./providers/ThemeProvider");
var geistSans = google_1.Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
});
var geistMono = google_1.Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});
exports.metadata = {
    title: "Mas Dzuky Ar - Rouf | Portofolio",
    description: "Portofolio website made by next.js"
};
function RootLayout(_a) {
    var children = _a.children;
    return (React.createElement("html", { lang: "en" },
        React.createElement("body", { className: "bg-gray-50 text-gray-900 flex flex-col min-h-screen" },
            React.createElement(ThemeProvider_1.ThemeProvider, null,
                React.createElement(Navbar_1["default"], null),
                React.createElement("main", { className: "flex-1 container mx-auto px-4 py-10" }, children),
                React.createElement(Footer_1["default"], null)))));
}
exports["default"] = RootLayout;
