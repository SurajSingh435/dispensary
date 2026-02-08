const facilityModel = require('../Models/facility');

exports.addFacility = async(req,res)=>{
    try {
        let body = {...req.body};
        const facility = new facilityModel({...body,addedBy:req.user._id});
        await facility.save();
        res.status(200).json({message:"Facility Added Successfully",facility})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}

exports.updateFacility = async(req,res)=>{
    try {
        const {id} = req.params;
        const facility = await facilityModel.findByIdAndUpdate(id,{...req.body,addedBy:req.user._id})
        return res.status(200).json({message:"Facility Updated Successfully"})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.getAllFacility = async(req,res)=>{
    try {
        //When you use .populate("addedBy"), you get full user details, not just their ID. (but we want only name)
        const facility = await facilityModel.find().populate("addedBy","name").sort({createdAt:-1});
        res.status(200).json({message: "Facility Fetched Successfully",facility})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.deleteFacility = async(req,res)=>{
    try {
        const {id} = req.params;
        const facility = await facilityModel.findByIdAndDelete(id);
        if(facility){
            return res.status(200).json({message:"Facility Deleted Successfully",})
        }
        else{
            return res.status(400).json({error:"No such Facility Found"})
        }
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}