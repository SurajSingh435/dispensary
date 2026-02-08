const GallaryModels = require("../Models/gallary");

exports.addImage = async(req,res)=>{
    try {
        const {link} = req.body;
        const image = new GallaryModels({link,addedBy:req.user._id})
        await image.save();
        res.status(200).json({message:"Image Added Successfully",image})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.getAllGalary = async(req,res)=>{
    try {
        const images = await GallaryModels.find();
        return res.status(200).json({message: "Images Fetched Successfully",images})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.deleteImageById = async(req,res)=>{
    try {
        const {id} = req.params;
        const image = await GallaryModels.findByIdAndDelete(id);
        if(image){
            return res.status(200).json({message:"Image Deleted"})
        }
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}