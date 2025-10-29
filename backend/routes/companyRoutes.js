const express = require('express');
const auth = require('../middleware/auth');
const {
	createCompany,
	getCompanies,
	getCompanyById,
	updateCompany,
	deleteCompany,
} = require('../controllers/companyController');

const router = express.Router();

router.use(auth);

router.route('/')
	.get(getCompanies)
	.post(createCompany);

router.route('/:id')
	.get(getCompanyById)
	.put(updateCompany)
	.delete(deleteCompany);

module.exports = router;
