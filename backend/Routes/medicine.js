const express = require("express")
const router = express.Router();
const Authentication = require('../Authentication/auth');
const MedicineController = require("../Controllers/medicine")

router.post('/add',Authentication.adminfacultyAuth,MedicineController.addMedicine)
router.get('/get',MedicineController.getMedicine)
router.put('/update/:id',Authentication.adminfacultyAuth,MedicineController.updateMedicineById)

// search by medicine
router.get('/search-by-name',MedicineController.searchMedicine);
router.delete('/delete/:id',Authentication.adminfacultyAuth,MedicineController.deleteMedicine);

module.exports = router;