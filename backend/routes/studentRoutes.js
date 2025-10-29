const express = require('express');
const auth = require('../middleware/auth');
const {
	createStudent,
	getStudents,
	getStudentById,
	updateStudent,
	deleteStudent,
} = require('../controllers/studentController');

const router = express.Router();

router.use(auth);

router.route('/')
	.get(getStudents)
	.post(createStudent);

router.route('/:id')
	.get(getStudentById)
	.put(updateStudent)
	.delete(deleteStudent);

module.exports = router;
