console.log("JavaScript Connected");

import express from "express";

const app = express();

const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Express.js Lesson 11");
});

app.get("/about", (req, res) => {
    res.send("This is About Page");
});

app.get("/user/:id", (req, res) => {
    const userId = req.params.id;

    res.send(`User ID is ${userId}`);
});

app.post("/student", (req, res) => {
    const student = req.body;

    res.json({
        message: "Student Created Successfully",
        data: student
    });
});



app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

app.get("/user/:id", (req, res) => {
    res.send(req.params.id);
});

res.json({
    name: "Affan",
    course: "Backend"
});