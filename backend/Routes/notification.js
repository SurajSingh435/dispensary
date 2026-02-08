const express = require("express")
const router = express.Router();
const Authentication = require('../Authentication/auth');
const NotificationController = require("../Controllers/notification")



router.post('/add',Authentication.adminfacultyAuth,NotificationController.addNotification)
router.get('/get',NotificationController.getNotification)
router.delete('/delete/:id',Authentication.adminfacultyAuth,NotificationController.deleteNotification);


module.exports = router;