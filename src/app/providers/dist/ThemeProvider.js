'use client';
"use strict";
exports.__esModule = true;
exports.useTheme = exports.ThemeProvider = void 0;
var react_1 = require("react");
var ThemeContext = react_1.createContext({
    theme: 'light',
    toggleTheme: function () { }
});
function ThemeProvider(_a) {
    var children = _a.children;
    var _b = react_1.useState('light'), theme = _b[0], setTheme = _b[1];
    react_1.useEffect(function () {
        if (localStorage.theme === 'dark' ||
            (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setTheme('dark');
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, []);
    var toggleTheme = function () {
        var newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };
    return (React.createElement(ThemeContext.Provider, { value: { theme: theme, toggleTheme: toggleTheme } }, children));
}
exports.ThemeProvider = ThemeProvider;
exports.useTheme = function () { return react_1.useContext(ThemeContext); };
