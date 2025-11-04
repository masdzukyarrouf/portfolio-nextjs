"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
var ProjectCard_1 = require("@/app/components/ProjectCard");
var projects_1 = require("@/lib/projects");
function ProjectsPage() {
    return (React.createElement("section", { className: "max-w-5xl mx-auto p-6 space-y-6" },
        React.createElement("h1", { className: "text-4xl font-bold text-center" }, "My Projects"),
        React.createElement("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6" }, projects_1.projects.map(function (project) { return (React.createElement(ProjectCard_1["default"], __assign({ key: project.slug }, project))); }))));
}
exports["default"] = ProjectsPage;
