const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
	{
		student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
		company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
		slotTime: { type: Date, required: true },
		result: { type: String, enum: ['Pending', 'Selected', 'Rejected'], default: 'Pending' },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Interview', interviewSchema);
