const express = require("express")
const router = express.Router();
const Authentication = require('../Authentication/auth');
const HistoryController = require("../Controllers/history")


router.post('/add',Authentication.adminfacultyAuth,HistoryController.addHistory) // at the time of making the report for the student. giving him the medicine.
router.get('/get-history',Authentication.adminfacultyAuth,HistoryController.getHistoryByDate)  // year nd month wise data chahiye.
router.get('/get',Authentication.adminfacultyAuth,HistoryController.getStudentHistory)  // student ki complete history ek sath leni ho


module.exports = router;