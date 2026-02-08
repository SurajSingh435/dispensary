const express = require("express")
const router = express.Router();
const Authentication = require('../Authentication/auth');
const GallaryController = require("../Controllers/gallary")


router.post('/add',Authentication.adminfacultyAuth,GallaryController.addImage)
router.get('/get',GallaryController.getAllGalary)
router.delete('/delete/:id',Authentication.adminfacultyAuth,GallaryController.deleteImageById);


module.exports = router;