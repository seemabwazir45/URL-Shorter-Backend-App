const { nanoid } = require("nanoid");
const URL = require("../module/url");

async function handlegenrateurlshort(req, res) {
  const shortid = nanoid(7);

  await URL.create({
    shortid,
    redirecturl: req.body.url,
    visithistory: [],
  });

  res.render("home", {
    shortUrl: `http://localhost:4545/${shortid}`,
  });
}

module.exports = {
  handlegenrateurlshort,
};