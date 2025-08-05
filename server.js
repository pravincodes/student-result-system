const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/getResult', (req, res) => {
  const roll_no = req.query.roll_no;
  const sqlStudent = `SELECT * FROM students WHERE roll_no = ?`;
  const sqlMarks = `SELECT subject, marks FROM marks WHERE roll_no = ?`;

  db.query(sqlStudent, [roll_no], (err, studentResult) => {
    if (err) return res.status(500).send(err);
    if (studentResult.length === 0) return res.json([]);

    db.query(sqlMarks, [roll_no], (err, marksResult) => {
      if (err) return res.status(500).send(err);

      res.json({
        student: studentResult[0],
        marks: marksResult
      });
    });
  });
});

// ✅ PORT + log message
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
