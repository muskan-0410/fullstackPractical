const mongoose = require("mongoose");
const urlSchema = new mongoosse.Schema({
  longUrl: {
    type: String,
    required: true
  },
  shortId: {
    type: String,
    required: true,
    unique: true
  },
  accessCount:{
    type: Number,
    default: 0
  }
}, {timestamps: true});

module.exports = mongoose.model("url", urlSchema);