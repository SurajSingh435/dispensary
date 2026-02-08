const express = require("express");
const router = express.Router();
const Authentication = require('../Authentication/auth')
const FacilityController = require('../Controllers/facility')


router.post('/add',Authentication.adminfacultyAuth,FacilityController.addFacility)
router.put('/update/:id',Authentication.adminfacultyAuth,FacilityController.updateFacility)
router.get('/get',FacilityController.getAllFacility)
router.delete('/delete/:id',Authentication.adminfacultyAuth,FacilityController.deleteFacility)



module.exports = router;