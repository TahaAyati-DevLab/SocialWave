const express = require("express")
const app = express()
const path = require("path")
const flash = require("express-flash")
const session = require("express-session")
const { setHeaders } = require("./middlewares/headers.js")
const { errorHandler } = require("./middlewares/errorHandler.js")
const cookieParser = require("cookie-parser")

const authRoute = require("./modules/auth/auth.routes.js")
const postRoute = require("./modules/post/post.route.js")
const pageRouter = require("./modules/page/page.route.js")

app.use(express.urlencoded({ limit: "50mb", extended: true }))
app.use(express.json({ limit: "50mb" }))

app.use(session({
    secret: "Secret-Key",
    resave:false,
    saveUninitialized:false
}))

app.use(cookieParser())

app.use(flash())

app.use(setHeaders)

app.use(express.static(path.join(__dirname, "..", "public")))
app.use("/css", express.static(path.join(__dirname, "public/css")))
app.use("/js", express.static(path.join(__dirname, "public/js")))
app.use("/fonts", express.static(path.join(__dirname, "public/fonts")))
app.use("/images", express.static(path.join(__dirname, "public/images")))


app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

app.get("/", (req, res) => {
    res.render("index")
})

app.use("/auth", authRoute)
app.use("/post",postRoute)
app.use("/page",pageRouter)

app.use((req, res) => {
    console.log("Page Not Found :|", req.path)
    return res.status(404).json({ message: "Page not found pleace check path/method" })
})

module.exports = app