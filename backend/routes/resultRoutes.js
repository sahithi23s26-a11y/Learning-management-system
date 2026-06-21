const express = require("express");
const router = express.Router();
const Result = require("../models/Result");
// save result
router.post("/",async(req,res)=>{

    const result =
    new Result(req.body);

    await result.save();

    res.json({
        message:"Result Saved"
    });

});
//get result
router.get("/",async(req,res)=>{

    const results =
    await Result.find();

    res.json(results);

});
module.exports = router;