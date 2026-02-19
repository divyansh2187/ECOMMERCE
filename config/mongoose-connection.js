const mongoose = require(`mongoose`);
const config = require(`config`);
const debug = require("debug")("development:mongoose");


mongoose
    .connect(`${config.get("MONGO_URI")}/dump`)
    .then(() => {
        debug("connected");
    })
    .catch((err) => {
        console.log(err);
    })


module.exports = mongoose.connection;