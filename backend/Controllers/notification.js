const NotificationModels = require("../Models/notification");

exports.addNotification = async(req,res)=>{
    try {
        const {title} = req.body;
        const notification = new NotificationModels({title,addedBy:req.user._id});
        await notification.save();
        res.status(200).json({message:"Notification Added Successfully",notification})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.getNotification = async(req,res)=>{
    try {
        const notification = await NotificationModels.find().populate("addedBy","name").sort({createdAt:-1});
        res.status(200).json({message: "Notification Fetched Successfully",notification: notification})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.deleteNotification = async(req,res)=>{
    try {
        const {id} = req.params;
        const notification = await NotificationModels.findByIdAndDelete(id);
        if(notification){
            return res.status(200).json({message:"Notification Deleted Successfully",})
        }
        else{
            return res.status(400).json({error:"No such Notification Found"})
        }
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}