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
const auth = require('../middlewares/authentication')
const accessroles = require('../middlewares/authorization')

router.get('/productbyid',auth,getproductbyid)
router.get('/productbylimit',auth,getproductsbylimit)
router.get('/products',auth,getallproducts)

router.post('/products',auth,accessroles('admin','seller'),createproduct)
router.post('/bulkproducts',auth,accessroles('admin','seller'),bulkcreateproducts)

router.patch('/productbyid/:pid',auth,accessroles('admin','seller'),updateproductbyid)

router.delete('/productbyid/:pid',auth,accessroles('admin','seller'),deleteproductbyid)

module.exports = router