const express = require("express");
const router = express.Router();

const Course = require("../models/Course");


// ADD COURSE
router.post("/", async (req, res) => {

    try {

        const course = new Course({
            courseName: req.body.courseName,
            description: req.body.description
        });

        await course.save();

        res.json({
            message: "Course Added Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// GET ALL COURSES
router.get("/", async (req, res) => {

    try {

        const courses = await Course.find();

        res.json(courses);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// GET SINGLE COURSE
router.get("/:id", async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        res.json(course);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// UPDATE COURSE
router.put("/:id", async (req, res) => {

    try {

        await Course.findByIdAndUpdate(
            req.params.id,
            {
                courseName: req.body.courseName,
                description: req.body.description
            }
        );

        res.json({
            message: "Course Updated Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// DELETE COURSE
router.delete("/:id", async (req, res) => {

    try {

        await Course.findByIdAndDelete(req.params.id);

        res.json({
            message: "Course Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


module.exports = router;