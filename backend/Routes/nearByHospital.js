const express = require("express")
const router = express.Router();
const Authentication = require('../Authentication/auth');
const HospitalController = require("../Controllers/nearByHospital")


router.post('/add',Authentication.adminfacultyAuth,HospitalController.addNearByHospital)
router.get('/get',HospitalController.getNearByHospital)
router.put('/update/:id',Authentication.adminfacultyAuth,HospitalController.updateNearByHospitalById)
router.delete('/delete/:id',Authentication.adminfacultyAuth,HospitalController.deleteNearByHospital);

module.exports = router;