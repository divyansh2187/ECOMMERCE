const mongoose = require(`mongoose`);



const UserSchema = mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true,
    },
    email: String,
    Password: String,
    cart: {
        type: Array,
        default: []
    },
    isAdmin: Boolean,
    order: {
        type: Array,
        default: []
    },
    contact: Number,
    picture: String

});


module.exports = mongoose.model("user", UserSchema);