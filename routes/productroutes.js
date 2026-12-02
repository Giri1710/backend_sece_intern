const {
    getproductbyid,
    getproductsbylimit,
    getallproducts,
    createproduct,
    bulkcreateproducts,
    updateproductbyid,
    deleteproductbyid
    } = require('../controllers/productcontrollers')
const express = require('express')
const router = express.Router()

router.get('/productbyid',getproductbyid)
router.get('/productbylimit',getproductsbylimit)
router.get('/products',getallproducts)

router.post('/products',createproduct)
router.post('/bulkproducts',bulkcreateproducts)

router.patch('/productbyid/:pid',updateproductbyid)

router.delete('/productbyid/:pid',deleteproductbyid)

module.exports = router