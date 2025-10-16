const express = require('express');
const router = express.Router();
const verifyToken = require('../verifyToken');
const allowedTo = require('../allowedTo');

const coursesController = require('../controller/courses-conroller');
const userRoles = require('../utils/userRoles');

router.route('/').get( coursesController.getAllCourses)
                 .post(verifyToken ,coursesController.addCourse);

router.route('/:courseId').get(coursesController.getCourse)
                          .patch(coursesController.editCourse)
                          .delete(verifyToken, allowedTo(userRoles.ADMIN , userRoles.MANAGER) ,coursesController.deleteCourse);

module.exports = router;