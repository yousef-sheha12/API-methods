// let {courses} = require('../data/courses');
const httpStatusText = require('../utils/httpStatusText');

const Test = require('../models/course.model');

const getAllCourses = async (req ,res) => {
    // pagination
    const query = req.query;
    const limit = query.limit || 10;
    const page =query.page || 1;
    const skip = (page - 1) * limit;
    // get all courses from DB using course models
    const courses = await Test.find({},{"__v":false , "a":false}).limit(limit).skip(skip);
    res.json({status:httpStatusText.SUCCESS , data: {courses}})
};

const getCourse = async (req ,res) => {
    // const {courseId} = req.params;
    // const course = courses.find((c) => c.id === Number(courseId));
    
    const course = await Test.findById(req.params.courseId);

    if(!course){
        return res.status(404).json({status:httpStatusText.FAIL , data: {course:"course Not Found"}})
    }
    res.json({status:httpStatusText.SUCCESS , data: {course}});
};

const addCourse = async (req ,res)=> {  
    const newCourse = new Test(req.body);
    const courses = await newCourse.save();

    // courses.push({id:courses.length + 1 , ...req.body});
    if(!req.body.name){
        return res.status(404).json({status:httpStatusText.FAIL , data: {course:null}});
    }
    if(!req.body.age){
        return res.status(404).json({status:httpStatusText.FAIL , data: {course:null}});
    }
    res.json({status:httpStatusText.SUCCESS , data: {courses}});
};

const editCourse = async (req , res) => {
    // const {courseId} = req.params;
    // let course = courses.find((course) => course.id === Number(courseId));

    const course = await Test.findByIdAndUpdate(req.params.courseId,{$set:{...req.body}})

    if(!course){
        return res.status(404).json({status:httpStatusText.FAIL , data: {course:null}});
    }
    // course = {...course , ...req.body};
    res.json({status:httpStatusText.SUCCESS , data: {course}});
};

const deleteCourse = async (req ,res) => {
    // const {courseId} = req.params;
    // courses = courses.filter((course) => course.id === Number(courseId));
  
    await Test.deleteOne({_id:req.params.courseId}); 

    res.json({status:httpStatusText.SUCCESS , data: null});
};

module.exports = {
    getAllCourses,
    getCourse,
    addCourse,
    editCourse,
    deleteCourse,
}

