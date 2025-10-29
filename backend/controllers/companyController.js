const Company = require('../models/Company');

exports.createCompany = async (req, res, next) => {
	try {
		const company = await Company.create(req.body);
		return res.status(201).json(company);
	} catch (err) {
		next(err);
	}
};

exports.getCompanies = async (req, res, next) => {
	try {
		const companies = await Company.find().sort({ visitDate: -1 });
		return res.json(companies);
	} catch (err) {
		next(err);
	}
};

exports.getCompanyById = async (req, res, next) => {
	try {
		const company = await Company.findById(req.params.id);
		if (!company) return res.status(404).json({ message: 'Company not found' });
		return res.json(company);
	} catch (err) {
		next(err);
	}
};

exports.updateCompany = async (req, res, next) => {
	try {
		const company = await Company.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});
		if (!company) return res.status(404).json({ message: 'Company not found' });
		return res.json(company);
	} catch (err) {
		next(err);
	}
};

exports.deleteCompany = async (req, res, next) => {
	try {
		const company = await Company.findByIdAndDelete(req.params.id);
		if (!company) return res.status(404).json({ message: 'Company not found' });
		return res.json({ message: 'Company deleted' });
	} catch (err) {
		next(err);
	}
};
