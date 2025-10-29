const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function auth(req, res, next) {
	try {
		const header = req.headers.authorization || '';
		const token = header.startsWith('Bearer ') ? header.slice(7) : null;
		if (!token) return res.status(401).json({ message: 'Unauthorized' });
		const secret = process.env.JWT_SECRET;
		if (!secret) throw new Error('JWT_SECRET not set');
		const payload = jwt.verify(token, secret);
		const user = await User.findById(payload.sub);
		if (!user) return res.status(401).json({ message: 'Unauthorized' });
		req.user = user;
		return next();
	} catch (err) {
		return res.status(401).json({ message: 'Unauthorized' });
	}
};


