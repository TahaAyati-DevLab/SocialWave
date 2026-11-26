const express = require("express")
const router = express.Router()
const controller = require("./page.controller.js")

router.route("/:id").get(controller.viewPage)

module.exports = router