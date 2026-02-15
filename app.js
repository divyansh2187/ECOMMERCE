const express = require(`express`);
const app = express();
const path = require(`path`);
const cookieParser = require("cookie-parser");
const db = require(`./config/mongoose-connection`);
const OwnerRouter = require(`./routes/OwnerRoutes`);
const UsersRouter = require(`./routes/UsersRouter`);
const ProductRouter = require(`./routes/ProductRouter`);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");



app.get("/owener", OwnerRouter);
app.get("/users", UsersRouter);
app.get("/product", ProductRouter);

app.listen(3000);