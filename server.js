const mongoose = require('mongoose');
const db = require('./config/db');

mongoose.connect(db.url)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

const express = require('express');
const app = express();

const port = 3000;

app.get('/', (req, res) => {
  res.send('Welcome to Mean.JS application!');
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

app.get('/route', (req, res) => {
  res.send('This is routing for the application developed using Node and Express...');
});

const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

const Student = require('./app/models/student');

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.post('/api/students/add', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: 'Student added' });
  } catch (err) {
    res.status(500).json(err);
  }
});

app.delete('/api/students/:id', async (req, res) => {
  await Student.deleteOne({ _id: req.params.id });
  res.json({ message: 'Deleted' });
});

app.put('/api/students/:id', async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Updated' });
});
