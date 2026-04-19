import express from "express";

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
  next();
}

/* POST a long URL */
app.post("/v1/shorten", validateURLs, async (req, res) => {
  res.status(201).json({ body: "created" });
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
