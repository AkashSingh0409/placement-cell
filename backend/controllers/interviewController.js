const Interview = require('../models/Interview');

exports.createInterview = async (req, res, next) => {
	try {
		const interview = await Interview.create(req.body);
		return res.status(201).json(interview);
	} catch (err) {
		next(err);
	}
};

exports.getInterviews = async (req, res, next) => {
	try {
		const interviews = await Interview.find()
			.populate('student')
			.populate('company')
			.sort({ slotTime: -1 });
		return res.json(interviews);
	} catch (err) {
		next(err);
	}
};

exports.getInterviewById = async (req, res, next) => {
	try {
		const interview = await Interview.findById(req.params.id).populate('student').populate('company');
		if (!interview) return res.status(404).json({ message: 'Interview not found' });
		return res.json(interview);
	} catch (err) {
		next(err);
	}
};

exports.updateInterview = async (req, res, next) => {
	try {
		const interview = await Interview.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		})
			.populate('student')
			.populate('company');
		if (!interview) return res.status(404).json({ message: 'Interview not found' });
		return res.json(interview);
	} catch (err) {
		next(err);
	}
};

exports.deleteInterview = async (req, res, next) => {
	try {
		const interview = await Interview.findByIdAndDelete(req.params.id);
		if (!interview) return res.status(404).json({ message: 'Interview not found' });
		return res.json({ message: 'Interview deleted' });
	} catch (err) {
		next(err);
	}
};
