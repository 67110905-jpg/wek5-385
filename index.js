const express = require("express");
const app = express();

app.use(express.json());

// -----------------------------
// ข้อมูลนักศึกษาเริ่มต้น (Workshop 5.1)
// -----------------------------
let students = [
  { id: 1, name: "node", age: 18 },
  { id: 2, name: "express", age: 19 },
  { id: 3, name: "javascript", age: 20 }
];

// -----------------------------
// Middleware ตรวจสอบข้อมูล (Workshop 5.2)
// -----------------------------
function validateStudent(req, res, next) {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Invalid data" });
  }

  next(); // ไปต่อได้
}

// -----------------------------
// Routes API (Workshop 5.1)
// -----------------------------

// GET แสดงนักศึกษาทั้งหมด
app.get("/students", (req, res) => {
  res.json(students);
});

// GET แสดงนักศึกษาตาม ID
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Not found" });
  res.json(student);
});

// POST เพิ่มนักศึกษาใหม่ (ใช้ Middleware 5.2)
app.post("/students", validateStudent, (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age
  };

  students.push(newStudent);
  res.json(newStudent);
});

// PUT แก้ไขข้อมูลนักศึกษา
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Not found" });

  student.name = req.body.name;
  student.age = req.body.age;

  res.json(student);
});

// DELETE ลบนักศึกษา
app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id !== parseInt(req.params.id));
  res.json({ message: "Deleted" });
});

// -----------------------------
// รันเซิร์ฟเวอร์
// -----------------------------
app.listen(3000, () => console.log("Server running on port 3000"));
