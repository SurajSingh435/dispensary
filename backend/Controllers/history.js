const HistoryModel = require("../Models/history");
const MedicineModel = require("../Models/medicine") // becasue humko medicine ko bhi reduce krna h. when we will gave medicine.


// add new history entry + reduce medicine stock.
exports.addHistory = async(req,res)=>{
    try {
        /*
        roll: student's roll number.
        student: probably an object ID reference to the student.
        medicines: an array of objects with {_id, name, requiredQuantity}.
        */
        let {roll,student,medicines} = req.body;

        let medicineData = medicines.map((item)=>{
            let {_id,name,requiredQuantity} = item; // extracting these required quantity from item. & this is known as object destructuring.
            return {_id,name,requiredQuantity} // an object is returning.
        })
        // medicineData become an array. in which we have id,name,requiredQuantity.

        medicineData.map(async(item)=>{
            let medicineData = await MedicineModel.findById(item._id);//You are fetching the medicine document from MongoDB using its _id.
            let leftQuantity = parseInt(medicineData.quantity) - parseInt(item.requiredQuantity) //You are calculating the remaining quantity after giving requiredQuantity to the student/patient.
            medicineData.quantity = leftQuantity.toString(); //You are updating the medicine’s quantity to reflect the reduced stock.
            await medicineData.save(); //You save the updated document back to the MongoDB database.
        })

        const addData = new HistoryModel({roll,student,medicines})
        await addData.save();   
        return res.status(200).json({message:"Added Successfully"})

    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}



exports.getHistoryByDate = async(req,res)=>{
    try {
        // get krnge month and year using query parameter.
        let {month,year} = req.query;
        const monthIndex = new Date(`${month} 1, ${year}`).getMonth(); // convert month name into index(0-11)

        const startDate = new Date(year,monthIndex,1); // Beginning of the requested month
        const endDate = new Date(year,monthIndex+1,1); // Beginning of the next month
        const history = await HistoryModel.find({
            createdAt: {$gte: startDate, $lt: endDate}
        }).populate("student").sort({createdAt:-1})

        res.status(200).json({message:"Fetched Successfully",history})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
}


exports.getStudentHistory = async(req,res)=>{
    try {
        const {roll} = req.query;
        const history = await HistoryModel.find({roll}).populate("student").sort({createdAt:-1});
        if(history.length===0){
            return res.status(400).json({error:"No any record found for this roll"})
        }
        return res.status(200).json({message:"Fetched Successfully",history})
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong.", 
            issue: err.message  
        })
    }
} 