const express = require("express");
const shortid = require("shortid");
const Url = require("../models/Url");
const router = express.Router();

router.post("/shortUrl", async (req, res) => {
  try{
    const { longUrl } = req.body;
    if(!longUrl){
      return res.status(400).json({error: "Url is required"});
    }
    const shortId = shortid.generate();
    const newUrl = new Url({
      longUrl,
      shortId
    });
    await newUrl.save();
    res.json({
      shortUrl: `http://localhost:5000/${shortId}`;
    });
  }
  catch(err){
    res.status(500).json({error: err.message});
  }
});

router.get("/:shortId", async (req, res) => {
  try{
    const {shortId} = req.params;
    const url = await Url.findOne({shortId});
    if(!url) {
      return res.status(404).json({error: "Url not found"});
    }
    url.accessCount++;
    await url.save();
    res.redirect(url.longUrl);
  }
  catch(err){
    res.status(500).json({error: err.message});
  }
});

router.patch("/:shortId", async(req, res)=>{
  try{
    const {shortId} = req.params;
    const {longUrl,accessCount}=req.body;
    const url=await Url.findOne({shortId});
    if(!url){
      return res.status(404).json({error:"url not found"});
    }
    if(longUrl!==undefined) url.longUrl=longUrl;
    if(accessCount!==undefined) url.accessCount=accessCount;
    await url.save();
    res.json({
      message:"Updated successfully",
      url;
    });

  }
  catch(err){
    res.status(500).json({error:err.message});
  }
});
module.exports=router;
