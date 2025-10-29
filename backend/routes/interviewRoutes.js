const express = require('express');
const auth = require('../middleware/auth');
const {
	createInterview,
	getInterviews,
	getInterviewById,
	updateInterview,
	deleteInterview,
} = require('../controllers/interviewController');

const router = express.Router();

router.use(auth);

router.route('/')
	.get(getInterviews)
	.post(createInterview);

router.route('/:id')
	.get(getInterviewById)
	.put(updateInterview)
	.delete(deleteInterview);

module.exports = router;
