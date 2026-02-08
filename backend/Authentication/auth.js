const jwt = require("jsonwebtoken");
const userModel = require('../Models/user')

exports.studentAuth = async(req,res,next)=>{
    try {
        const token = req.cookies.token; // cookie value read from browser. This reads the token from cookies sent by browser.
        // token value read kri.(login kr liya)
        if(token){
            /*
            Checks if token is present.
            If yes, decodes and verifies the token using the same secret (Its_MySecret_key).
            decode will now contain: { userId: 'mongoID', iat: 123456 }
            */
            const decode = jwt.verify(token,"Its_MySecret_key")

            /*
            You fetch the full user from database using decode.userId.
            .select('-password') ensures the password is not included.
            You attach the user to req.user, so you can access it in the next handler.
            */
            req.user = await userModel.findById(decode.userId).select('-password');
            next();
        }
        else{
            res.status(401).json({error:"No token, authorization denied."})
        }
    } catch (err) {
        res.status(401).json({error: "Something went wrong in Authentication."})
    }
}


exports.adminfacultyAuth = async(req,res,next)=>{
    try {
        let token = req.cookies.token; // cookie value read from browser. This reads the token from cookies sent by browser.
        // token value read kri.(login kr liya)

        if(token){
            /*
            Checks if token is present.
            If yes, decodes and verifies the token using the same secret (Its_MySecret_key).
            decode will now contain: { userId: 'mongoID', iat: 123456 }
            */
            const decode = jwt.verify(token,"Its_MySecret_key")
            
            /*
            You fetch the full user from database using decode.userId.
            .select('-password') ensures the password is not included.
            You attach the user to req.user, so you can access it in the next handler.
            */
            req.user = await userModel.findById(decode.userId).select('-password');

            //
            if(req?.user?.role==="student"){
                throw new Error("You don't have access to this page")
            }
            next();
        }
        else{
            res.status(401).json({error:"No token, authorization denied."})
        }
    } catch (err) {
        res.status(401).json({error: "Something went wrong in Authentication."})
    }
}