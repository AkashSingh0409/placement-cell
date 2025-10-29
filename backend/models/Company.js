const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		role: { type: String, required: true, trim: true },
		package: { type: Number, required: true, min: 0 },
		visitDate: { type: Date, required: true },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
