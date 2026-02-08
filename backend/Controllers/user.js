

const UserModels = require('../Models/user') // 2.import user model.



// import bcryptjs to encrypt password.
// bcryptjs is a package to hash passwords securely.
// Hashed passwords are non-reversible, so even the developer can't see the original password.   //--> HASH & COMPARE
const bcryptjs = require('bcryptjs'); 
// const bcrypt = require('bcrypt');





// json web token
const jwt = require('jsonwebtoken')
// object created name cookieOptions
const cookieOptions = {
    httpOnly: true, // Prevents client-side JavaScript from accessing the cookie. Helps protect against XSS attacks.
    secure: false, // Cookie will be sent over HTTP. Set this to true in production (only sends over HTTPS). 
    sameSite: "lax" // Help mitigate CSRF attacks by restricting cross-site cookie sending. "lax" allows top-level navigations like links or forms.
};





// FOR GETTING OTP:
const nodemailer = require('nodemailer')
const crypto = require('crypto')


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
});






// register function
exports.register = async(req,res)=>{
    try {
        /*
        ➡️
        You're saying:
        “From the data the user sent to us in the API request (which is stored in req.body), extract these four fields: name, email, password, and roll and store them in separate variables.”
        -----So after this line runs:

        name will hold the value of req.body.name
        email will hold the value of req.body.email
        password will hold the value of req.body.password
        roll will hold the value of req.body.roll

        Why is this useful?
        It makes your code:
        Shorter (instead of writing const name = req.body.name 4 times)
        Cleaner (easier to read and use variables directly)
        */
        const {name,email,password,roll} = req.body;  // ➡️ OBJECT DESTRUCTURING in js.

        // ➡️ ab search krnge kya is email se already user register h ki nahi. and register hogi. then ye bta denge ki bhai ye email register h, koi new email try kro.
        // ➡️ await = wait until MongoDB gives a result
        const isExist = await UserModels.findOne({email}); // ➡️ findOne-> if it find then it will return an object. varna null return krta h.

        if(isExist){
            return res.status(400).json({error:"Already have an account with this email or Roll No."}); // ➡️ Send error response: "You are already registered"(to postman).
        }

        // hashed the password
        const hashedPassword = await bcryptjs.hash(password,10);  // convert into 10Byte.
        
        const user = new UserModels({name,email,roll,password:hashedPassword});
        await user.save(); // ➡️ Saves the new user to MongoDB. Using await ensures that it waits for DB to finish writing before moving forward.
        // 201 is used when we created something.
        res.status(201).json({message:'User registered successfully',success:"yes",data: user})

    } catch (err) {
        console.log(err) // ➡️ Shows full error in terminal for debugging
        res.status(500).json({  // ➡️ HTTP status 500 means "Server Error"
            error:"Something went wrong",  // ➡️ A user-friendly error message
            issue: err.message  // ➡️ The actual error message for developer
        })
    }
}





// login function
exports.login = async(req,res)=>{
    try {
        const {email,password} = req.body;
        const isExist = await UserModels.findOne({email});

        /*
        ➡️
        If found, isExist will look like:
        Copy code
        {
        _id: '64b2...',
        name: 'Suraj',
        email: 'suraj@example.com',
        password: '$2a$10$...',
        roll: 'BT22CSE001',
        __v: 0
        } 
        */

        if(isExist && await bcryptjs.compare(password,isExist.password)){
            // token generate krnge. and usko cookie k andar store krynge in our browser(server side).
            const token = jwt.sign({userId: isExist._id},'Its_MySecret_key');
            //store into cookie
            res.cookie('token',token,cookieOptions)
            return res.status(200).json({message: 'Loogged in successfully',success:"true",user: isExist,token})
        }
        else{
            return res.status(400).json({error: 'Inavlid Credentials'})
        }
    } catch (err) {
        console.log(err) // ➡️ Shows full error in terminal for debugging
        res.status(500).json({  // ➡️ HTTP status 500 means "Server Error"
            error:"Something went wrong",  // ➡️ A user-friendly error message
            issue: err.message  // ➡️ The actual error message for developer
        })
    }
}




// send OTP:
exports.sendOtp = async(req,res)=>{
    try {
        const {email} = req.body;

        const user = await UserModels.findOne({email});
        if(!user){
            return res.status(400).json({error: "User not found"});
        }

        // using the below 2 line we may get a random number of 6 digit.
        const buffer = crypto.randomBytes(4); // get random bytes
        const token = buffer.readInt32BE(0) % 900000 + 100000; // module to get a 6-digit number

        user.resetPasswordToken = token;
        user.resetPasswrdExpires = Date.now() + 3600000; // 1hr expiry

        await user.save();

        // iske through mail p pswrd/otp send krdiya.
        const mailOptions = {
            from: "ssdhankar2002@gmail.com",
            to: email,
            subject: 'Password Reset',
            text: `You requested a password reset. Your OTP is :  ${token}`
        }

        transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                res.status(500).json({error:'Server error',errorMsg:error});
            }
            else{
                res.status(200).json({message:"OTP Sent to your email"})
            }
        });
    } catch (err) {
        console.log(err) // ➡️ Shows full error in terminal for debugging
        res.status(500).json({  // ➡️ HTTP status 500 means "Server Error"
            error:"Something went wrong",  // ➡️ A user-friendly error message
            issue: err.message  // ➡️ The actual error message for developer
        })
    }
}



// verify opt:
exports.verifyOtp = async(req,res)=>{
    try {
        const {otp,email} = req.body;
        const user = await UserModels.findOne({  // Searches for a user in the database who:
            email, // Has the matching email
            resetPasswordToken: otp, // Has the same resetPasswordToken as the provided otp
            resetPasswrdExpires: {$gt: Date.now()}  // And the resetPasswrdExpires (likely the OTP expiry time) is greater than the current time (i.e., not expired)
        });

        if (!user) {
            return res.status(400).json({error: 'Otp is invalid or has expired, Please Try Again.'})
        }
        res.status(200).json({message:"OTP is Successfully Verified"})

    } catch (err) {
        console.log(err) // ➡️ Shows full error in terminal for debugging
        res.status(500).json({  // ➡️ HTTP status 500 means "Server Error"
            error:"Something went wrong",  // ➡️ A user-friendly error message
            issue: err.message  // ➡️ The actual error message for developer
        })
    }
}



// reset password api.
exports.resetPassword = async(req,res)=>{
    try {
        const {email,newPassword} = req.body;
        const user = await UserModels.findOne({email});
        if(!user){
            return res.status(400).json({error: 'Some Technical Issue, Please try again later'});
        }
        let updatedPassword = await bcryptjs.hash(newPassword,10);
        user.password = updatedPassword;
        user.resetPasswrdExpires = undefined;
        user.resetPasswordToken = undefined;
        await user.save();
        res.status(200).json({message: "Password Reset Successfully"})
    } catch (err) {
        console.log(err) // ➡️ Shows full error in terminal for debugging
        res.status(500).json({  // ➡️ HTTP status 500 means "Server Error"
            error:"Something went wrong",  // ➡️ A user-friendly error message
            issue: err.message  // ➡️ The actual error message for developer
        })
    }
}


// update student by Id:
exports.updateStudentById = async(req,res)=>{
    try {
        const {id} = req.params;
        /*{ new: true }
        👉 What it does:
        This is an options object.
        new: true tells Mongoose to return the updated document, not the original (pre-update).
        🧠 Why this is important:
        By default, Mongoose returns the old version of the document (before the update).
        But if you want to send the new updated student back to the client, use { new: true }.*/
        const updateStudent = await UserModels.findByIdAndUpdate(id,req.body,{new:true});
        if(updateStudent){
            return res.status(200).json({message: "Student Updated Successfully"})
        }
        return res.status(400).json({error: "No Such Student is there"})
        
    } catch (err) {
        console.log(err) // ➡️ Shows full error in terminal for debugging
        res.status(500).json({  // ➡️ HTTP status 500 means "Server Error"
            error:"Something went wrong in Authentication",  // ➡️ A user-friendly error message
            issue: err.message  // ➡️ The actual error message for developer
        })
    }
}



// find by roll number:
exports.getStudentByRoll = async(req,res)=>{
    try {
        const {roll} = req.params;
        const student = await UserModels.findOne({roll});
        if(student){
            return res.status(200).json({message: "Student fetched Successfully",student})
        }
        return res.status(400).json({error: "No such student is there"})
        
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong",  
            issue: err.message  
        })
    }
}


// register Student By Staff
exports.registerStudentByStaff = async(req,res)=>{
    try {
        const buffer = crypto.randomBytes(4); // get random bytes
        let token = buffer.readInt32BE(0) % 900000 + 100000; // module to get a 6-digit number

        let {_id,...body} = req.body; // extract id and the rest of the body. -> remove _id from the body object. we assume only other necessary info remains.

        const isExist = await UserModels.findOne({email:body.email})
        if(isExist){
            return res.status(400).json({error:"Already have an account with this email"})
        }

        token = token.toString(); // convert the token into the string.
        let updatePass = await bcryptjs.hash(token,10); // use bcrypt to hash the password securly before saving it.

        const user = UserModels({...body,password:updatePass}); // create new user document with body data and the hashed pswrd.
        await user.save();

        const mailOptions = {
            from: "ssdhankar2002@gmail.com",
            to: body.email,
            subject: 'Password for dispensary System',
            text: `Hi, Your password for dispensary system is ${token} whose email id is registered email id ${body.email}`
        };

        // iske through mail p pswrd send krdiya.
        transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                res.status(500).json({error:'Server error',errorMsg:error});
            }
            else{
                res.status(200).json({message:"Password Sent to your Student email Id"})
            }
        });
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong", 
            issue: err.message  
        })
    }
}



// add staff by admin
exports.addStaffsByAdmin = async(req,res)=>{
    try {
        const {name,email,password,designation,mobileNo} = req.body;
        const searchStaff = await UserModels.findOne({email});
        if(searchStaff){
            return res.status(400).json({error: "Already have an account with this email id."});
        }
        let updatePass = await bcryptjs.hash(password,10);
        const user =  new UserModels({name,email,designation,mobileNo,password:updatePass,role:"staff"});
        await user.save();

        // iske through mail p pswrd send krdiya.
        const mailOptions = {
            from: "ssdhankar2002@gmail.com",
            to: email,
            subject: 'Password for Dispensary System',
            text: `Hi, Your password for dispensary system is ${password} whose email id is registered email id ${email} for staff portal`
        };

        transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                res.status(500).json({error:'Server error',errorMsg:error});
            }
            else{
                res.status(200).json({message:"Password Sent to your Staff's email Id"})
            }
        });

    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong", 
            issue: err.message  
        })
    }
}



// get all staffs
exports.getAllStaffs = async(req,res)=>{
    try {
        const staffs = await UserModels.find({role: "staff"});
        return res.status(200).json({
            staffs  // this is an array.
        })
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong", 
            issue: err.message  
        })
    }
}



// update staff by admin
exports.updateStaffById = async(req,res)=>{
    try {
        const {id} =req.params;
        const {name,designation,mobileNo} = req.body;
        const staff = await UserModels.findById(id);
        if(staff){
            staff.name = name;
            staff.designation = designation;
            staff.mobileNo = mobileNo;
            await staff.save();
            return res.status(200).json({message: "Successffully Updated"})
        }
        else{
            return res.status(400).json({error: "No such staff exist."});
        }
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong", 
            issue: err.message  
        })
    }
}


// deleted staff
exports.deleteStaff = async(req,res)=>{
    try {
        const {id} = req.params;
        const deletedUser = await UserModels.findByIdAndDelete(id);
        if(deletedUser){
            return res.status(200).json({message: "Staff Getting Deleted"})
        }
        return res.status(400).json({error: "No Such Staff is there."})
    
    } catch (err) {
        console.log(err) 
        res.status(500).json({  
            error:"Something went wrong", 
            issue: err.message  
        })
    }
}


// logout
exports.logout = async(req,res)=>{
    res.clearCookie('token',cookieOptions);
    res.status(200).json({ message: "Logged out successfully" }); 
}



