const express = require("express");
const routes = express.routes();

routes.get("/", (req, res) => {
    res.render("index");
});

module.exports = routes;