const express = require('express');
const router = express.Router();

const multer = require('multer');
const diskStorage = multer.diskStorage({
    destination: function(req , file , cb) {
       cb(null , 'uploads');
    },
    filename: function(req , file , cb){
        const extension = file.mimetype.split('/')[1];
        const fileName = `user-${Date.now()}.${extension}`;
        cb(null , fileName);
    }
});

const upload = multer({storage : diskStorage });

const usersController = require('../controller/users-conroller');
const verifyToken = require('../verifyToken');

router.route('/').get(verifyToken, usersController.getAllUsers);
router.route('/register').post(upload.single('avatar') , usersController.register);
router.route('/login').post(usersController.login);

module.exports = router;
