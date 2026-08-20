// server.js

const express = require('express');
const app = express();
const students = require('./data')

app.use(express.static('public')) // serves all static files from public folder

app.get('/', (req, res) => {
    res.render('homepage.ejs', { name: "Ahmed", grade: 80, courses: ['Science', 'Object orintaed', 'calclus'] })
})

app.get('/students', (req, res) => {
    res.render('students/all-students.ejs', { students })
})

app.get('/students/:studentId', (req, res) => {
    const studentById = students.find(student => student.id === Number(req.params.studentId))
    res.render('students/student-details.ejs', { student: studentById })
})

app.get('/about', (req, res) => {
    res.render('aboutme.ejs')
})

app.listen(3000, () => {
  console.log('Listening on port 3000');
});