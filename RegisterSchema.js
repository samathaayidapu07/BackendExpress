const { default: mongoose } = require("mongoose");


const RegisterSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    phone: String,
    address: String,

});

module.exports = RegisterSchema;
