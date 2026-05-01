/*Part 2: URL Shortening Service

Build a URL shortening service using Express and MongoDB.

* **POST /shortUrl**
  Accept a long URL and return a shortened URL.

* **GET /:shortId**
  Redirect to the original URL and increment access count.

* **PATCH /:shortId**
  Allow updating the long URL or access count.
*/
const express = require("express");
const mongoose = require("mongoose");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(express.json());

app.use("/", urlRoutes);

mongoose.connect("momgod://127.0.0.1:27017/urlShortener")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
  
})
