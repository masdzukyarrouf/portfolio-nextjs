"use strict";
exports.__esModule = true;
var card_1 = require("@/components/ui/card");
var button_1 = require("@/components/ui/button");
var link_1 = require("next/link");
function ProjectCard(_a) {
    var slug = _a.slug, title = _a.title, description = _a.description, image = _a.image, repo = _a.repo;
    return (React.createElement(card_1.Card, { className: "hover:shadow-lg transition" },
        React.createElement(card_1.CardHeader, null,
            React.createElement(card_1.CardTitle, null, title)),
        React.createElement(card_1.CardContent, { className: "space-y-3" },
            React.createElement("img", { src: image, alt: title, className: "rounded-lg" }),
            React.createElement("p", { className: "text-gray-600" }, description),
            React.createElement("div", { className: "flex justify-between" },
                React.createElement(link_1["default"], { href: "/projects/" + slug },
                    React.createElement(button_1.Button, null, "View")),
                React.createElement("a", { href: repo, target: "_blank", rel: "noopener noreferrer" },
                    React.createElement(button_1.Button, { variant: "outline" }, "Code"))))));
}
exports["default"] = ProjectCard;
