const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
    },
    role:{
        type:String,
        default:"student"
    },
    email:{
        type:String
    },
    password:{
        type:String,
    },
    roll:{
        type:String
    },
    mobileNo:{
        type:String,
        default:""
    },
    fatherName:{
        type:String,
        default:""
    },
    fatherMobile:{
        type:String,
        default:""
    },
    address:{
        type:String,
        default:""
    },
    previous_health:{
        type:String,
        default:""
    },
    age:{
        type:String,
        default:""
    },
    bloodGroup:{
        type:String,
        default:""
    },
    designation:{
        type:String,
        default:""
    },
    resetPasswordToken:{
        type:String,
    },
    resetPasswrdExpires:{ // otp kitne dair baad expires hoga.
        type:Date
    }
},{timestamps:true})  // timestamp:true -> ye btaega update kb hua write kb hua and all.

const userModel = mongoose.model("user",UserSchema)  // user k name se db mein show hoga. and the name of the model is userModel.
module.exports = userModel