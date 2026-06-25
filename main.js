const express = require("express");
const app = express();

const URL = require("./module/url");
const urlroutes = require("./routers/url");
const { connecttomongodb } = require("./connect");

connecttomongodb("mongodb://localhost:27017/short-id")
  .then(() => console.log("Connected To DB"));

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("home", {
    shortUrl: null,
  });
});

app.use("/url", urlroutes);

app.get("/:shortid", async (req, res) => {
  const entry = await URL.findOneAndUpdate(
    {
      shortid: req.params.shortid,
    },
    {
      $push: {
        visithistory: {
          timestamp: Date.now(),
        },
      },
    }
  );

  if (!entry) {
    return res.send("URL not found");
  }

  res.redirect(entry.redirecturl);
});

app.listen(4545, () => {
  console.log("Server Running On 4545");
});