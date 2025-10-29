const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, unique: true, lowercase: true, trim: true },
		branch: { type: String, required: true, trim: true },
		cgpa: { type: Number, required: true, min: 0, max: 10 },
		placed: { type: Boolean, default: false },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
