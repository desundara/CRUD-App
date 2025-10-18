const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database:"crud"
});

// Database connection test කරන්න
db.connect((err) => {
    if(err) {
        console.error("Database Error:", err);
    } else {
        console.log("✅ Database connected!");
    }
});

app.get("/", (req, res) => {
    res.json({ message: "Server is working!" });
});

app.get("/student", (req, res) => {
    console.log("🔥 /student route hit!");
    const sql = "SELECT * FROM student";
    db.query(sql, (err, data) => {
        if(err) {
            console.error("Query Error:", err);
            return res.json({ error: err.message });
        }
        console.log("📊 Data sent:", data);
        return res.json(data);
    });
});

app.post("/create", (req, res) => {
    const sql = "INSERT INTO student (name, email) VALUES (?, ?)";
    const values = [
        req.body.name,
        req.body.email
    ];
    db.query(sql, values, (err, data) => {
        if(err) {
            console.error("Insert Error:", err);
            return res.json({ error: err.message });
        }
        console.log("✅ Student added:", data);
        return res.json(data);
    });
});

// Get single student
app.get("/get/:id", (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM student WHERE id = ?";
    db.query(sql, [id], (err, data) => {
        if(err) {
            console.error("Get Error:", err);
            return res.json({ error: err.message });
        }
        return res.json(data);
    });
});

// Update student
app.put("/update/:id", (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE student SET name = ?, email = ? WHERE id = ?";
    const values = [
        req.body.name,
        req.body.email,
        id
    ];
    db.query(sql, values, (err, data) => {
        if(err) {
            console.error("Update Error:", err);
            return res.json({ error: err.message });
        }
        console.log("✅ Student updated:", data);
        return res.json(data);
    });
});

// Delete student
app.delete("/delete/:id", (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM student WHERE id = ?";
    db.query(sql, [id], (err, data) => {
        if(err) {
            console.error("Delete Error:", err);
            return res.json({ error: err.message });
        }
        console.log("✅ Student deleted:", data);
        return res.json(data);
    });
});

app.listen(8081, () => {
    console.log("listening");
});