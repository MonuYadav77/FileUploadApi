const express = require('express');
const router = express.Router();

const multer = require('multer');
const {uploadSingle} = require('./uplaodRouteController');

//multer configuration
const upload = multer({
    dest : 'uploads/',
    limits : {fileSize : 2* 1024 *1024} //2MB   
});


router.post('/upload', upload.single('file'), uploadSingle);


module.exports = router;