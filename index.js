import express from "express";

const app = express();

/* Middlewares */
app.use(express.json());

/* check the health of the api */
app.get("/health", (req, res) => {
  res.status(200).json({
    health: "running",
  });
});

app.listen(3000, () => {
  console.log("app runnning on 3000");
});
