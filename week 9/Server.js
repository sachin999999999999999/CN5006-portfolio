const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;
const MONGO_URI = "mongodb://127.0.0.1:27017/employeeDB";

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// What an employee looks like
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});

const Person = mongoose.model("modelname", PersonSchema, "personCollection");

// Add one employee
app.post("/api/persons", async (req, res) => {
  try {
    const person = new Person({
      name: req.body.name,
      age: req.body.age,
      gender: req.body.gender,
      salary: req.body.salary
    });
    const savedPerson = await person.save();
    res.status(201).json(savedPerson);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all employees
app.get("/api/persons", async (req, res) => {
  try {
    const persons = await Person.find({})
      .sort({ salary: 1 })
      .select("name age salary gender");
    res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Count employees
app.get("/api/persons/count", async (req, res) => {
  try {
    const count = await Person.countDocuments();
    res.status(200).json({ totalDocuments: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update salary by gender
app.put("/api/persons/update-salary", async (req, res) => {
  try {
    const result = await Person.updateMany(
      { gender: req.body.gender },
      { salary: req.body.salary }
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});