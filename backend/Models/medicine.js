const mongoose = require("mongoose");

const MedicineSchema = new mongoose.Schema({
    name:{
        type:String
    },
    quantity:{
        type:Number
    },
    usage:{
        type:String
    },
    // added by ko reference karna h user se.
    addedBy:{   
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
},{timestamps:true})

const medicineModel = mongoose.model("medicine",MedicineSchema)
module.exports = medicineModel