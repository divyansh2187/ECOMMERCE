const mongoose = require(`mongoose`);


const UserSchema = mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true
    },
    email: String,
    Password: String,
    picture: String,
    product: {
        type: Array,
        default: []
    },
    gstin: String,
});


module.exports = mongoose.model("user", UserSchema);