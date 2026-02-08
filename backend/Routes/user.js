// user k realted jitne bhi routes h. hum unko yhi handle krnge.

const express = require("express");
const router = express.Router();
const UserController = require('../Controllers/user')
const Authentication = require('../Authentication/auth')


// user router
router.post('/register',UserController.register)
router.post('/login',UserController.login)
router.post('/send-otp',UserController.sendOtp)
router.post('/verify-otp',UserController.verifyOtp)
router.post('/reset-password',UserController.resetPassword)


router.put('/update-student/:id',Authentication.adminfacultyAuth,UserController.updateStudentById)
router.get('/get-student-by-roll/:roll',Authentication.adminfacultyAuth,UserController.getStudentByRoll)
router.post('/registerStudentByStaff',Authentication.adminfacultyAuth,UserController.registerStudentByStaff)


router.post('/add-staff',Authentication.adminfacultyAuth,UserController.addStaffsByAdmin)
router.get('/get-staff',UserController.getAllStaffs)
router.put('/update-staff/:id',Authentication.adminfacultyAuth,UserController.updateStaffById)
router.delete('/delete-staff/:id',Authentication.adminfacultyAuth,UserController.deleteStaff)


router.post('/logout',Authentication.studentAuth,UserController.logout)


module.exports = router;


