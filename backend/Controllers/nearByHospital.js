const HospitalModels = require("../Models/nearByHospitals");


exports.addNearByHospital = async(req,res)=>{
    try {
        const {name,address,contact} = req.body;
        const hospital = new HospitalModels({name,address,contact,addedBy:req.user._id});
        await hospital.save();
        res.status(200).json({message:"Hospital Added Successfully",hospital})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}

exports.getNearByHospital = async(req,res)=>{
    try {
        const hospitals = await HospitalModels.find().populate("addedBy","name").sort({createdAt:-1});
        res.status(200).json({message: "Hospital Fetched Successfully",hospitals: hospitals})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.updateNearByHospitalById = async(req,res)=>{
    try {
        const {id} = req.params;
        const hospitals = await HospitalModels.findByIdAndUpdate(id,{...req.body,addedBy:req.user._id})
        return res.status(200).json({message:"Hospital Updated Successfully"})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}

exports.deleteNearByHospital = async(req,res)=>{
    try {
        const {id} = req.params;
        const hospitals = await HospitalModels.findByIdAndDelete(id);
        if(hospitals){
            return res.status(200).json({message:"Hospital Deleted Successfully",})
        }
        else{
            return res.status(400).json({error:"No such Hospital Found"})
        }
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}