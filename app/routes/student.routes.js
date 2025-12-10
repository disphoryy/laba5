const Student = require('../models/student');

module.exports = app => {

    // CREATE
    app.post('/students', (req, res) => {
        const student = new Student({
            name: req.body.name,
            group: req.body.group,
            age: req.body.age
        });

        student.save()
            .then(data => res.send(data))
            .catch(err => res.status(500).send(err));
    });

    // READ
    app.get('/students', (req, res) => {
        Student.find()
            .then(data => res.send(data))
            .catch(err => res.status(500).send(err));
    });

    // DELETE
    app.delete('/students/:id', (req, res) => {
        Student.findByIdAndDelete(req.params.id)
            .then(() => res.send({ message: 'Student deleted' }))
            .catch(err => res.status(500).send(err));
    });
};
