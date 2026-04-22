import express from "express";
import generateShortCode from "./utils.js";
import {
  urlLookUp, shortCodeLookUp,
  updateURL, deleteURL
} from "./data/models.js";

const app = express();

/* Middlewares */
app.use(express.json());

/* validate the urls Middlewares */
async function validateURLs(req, res, next) {
  try {
    new URL(req.body.url);
    next();
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}

/* POST a long URL */
app.post("/v1/shorten", validateURLs, async (req, res) => {

  let short_code = '';

  const data = urlLookUp.get(req.body.url);

  if (data != undefined) {
    short_code = data[2];
  } else {
    short_code = await generateShortCode(req.body.url);
  }

  /*
   * in a production system, the short_code will be returned to the end user with prefix,
   * when a user click on the url it will be redirected to the original url, with 302 temporarly redirected status code
   * this flow ensure that when a user click on the shorted link the request always hits the server and this is important for analytics
   * of course this is going to introduce latency in constract to 301 status code where the broswer will cach the response and clicking on the short link
   * by the user will never reach the server, because the broswer will handle the routing to the link.
   * in a real-world system a caching layer is critical to solve the latency problem that the 302 temporarly redirect status code introduce
   */

  res.status(201).json({ short_code });
});

/* retrive original url from the database */
app.get('/v1/shorten/:shortCode', async (req, res) => {

  /*
   * this endpoint should also return a 404 not found if the there is no url for the short code submited by the user.
   */

  const [id, url, code] = shortCodeLookUp.get(req.params.shortCode);

  res.status(200).json({
    id, url, code
  });

});

/* update an exisitng short code with new url */
app.put('/v1/shorten/:shortCode', validateURLs, (req, res) => {

  const url_id = shortCodeLookUp.get(req.params.shortCode)[0];

  const newURL = req.body.url;

  const [id, url, code] = updateURL.get(newURL, url_id);

  /*
   * this endpoint should return 404 not found in case the short code was not found in the database
   */

  res.status(200).json({
    id, url, code
  });

});


app.delete('/v1/shorten/:shortCode', (req, res) => {

  const id = shortCodeLookUp.get(req.params.shortCode)[0];

  const result = deleteURL.get(id);

  res.status(204).json({ message: "deleted" });

});

/* check the health of the api */
app.get("/health", (req, res) => {
  res.status(200).json({
    health: "running",
  });
});

app.listen(3000, () => {
  console.log("app runnning on 3000");
});
