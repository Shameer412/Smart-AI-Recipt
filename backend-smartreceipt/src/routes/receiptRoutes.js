const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const receiptController = require('../controllers/receiptController');

// 👇 CHANGE: 'single' ki jagah 'array' use karein
// 'images' field name hai, aur 10 max file limit hai
router.post('/upload', upload.array('images', 10), receiptController.uploadReceipt);

router.get('/', receiptController.getAllReceipts);

module.exports = router;