const mongoose = require("mongoose");

const userSchema =  new mongoose.schema({
    name: String,
    email: {
        type: string, unique: true 
    },
    password: String

})

module.exports.mongoose.model("User", userSchema)


userModel
const mongoose = require("mongoose");

const GenderSchema = new mongoose.schema({
    name: String,
    email: {
        type: String, unique: true
    },
    password: String
})
module.exports.mongoose.model("user", GenderSchema)


//userModel
const md = require("mongoose");

const db = mongoose.schema({
    name: String,
    email: {
        type: String, unique: true
    },
    password: unique
})
module.exports.mongoose.model("md", db)