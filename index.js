const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/student");

const app = express();
app.use(express.json());

const PORT = 3000;

mongoose
  .connect("mongodb://localhost:27017/students")
  .then(() => console.log("mongodb connected"))
  .catch((err) => {
    console.error("mongodb connection error", err);
    process.exit(1);
  });

app.post("/students", async (req, res) => {
  const s = await Student.create(req.body);
  res.json(s);
});

app.get("/students", async (_req, res) => {
  const list = await Student.find();
  res.json(list);
});

app.get("/students/:id", async (req, res) => {
  const s = await Student.findById(req.params.id);
  res.json(s);
});

app.put("/students/:id", async (req, res) => {
  const s = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(s);
});

app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

app.listen(PORT);
