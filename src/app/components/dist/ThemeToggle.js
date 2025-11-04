"use strict";
exports.__esModule = true;
var ThemeProvider_1 = require("@/app/providers/ThemeProvider");
function ThemeToggle() {
    var _a = ThemeProvider_1.useTheme(), theme = _a.theme, toggleTheme = _a.toggleTheme;
    return (React.createElement("button", { onClick: toggleTheme, className: "p-2 rounded-lg border dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transitionp-2 rounded-lg border dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-900 dark:text-gray-100" }, theme === "light" ? "🌙 Dark" : "☀️ Light"));
}
exports["default"] = ThemeToggle;
