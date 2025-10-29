const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const JWT_EXPIRES = '7d';

const signToken = (userId) => {
	const secret = process.env.JWT_SECRET;
	if (!secret) throw new Error('JWT_SECRET not set');
	return jwt.sign({ sub: userId }, secret, { expiresIn: JWT_EXPIRES });
};

exports.register = async (req, res, next) => {
	try {
		const { name, email, password } = req.body;
		if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
		const existing = await User.findOne({ email });
		if (existing) return res.status(409).json({ message: 'Email already in use' });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await User.create({ name, email, passwordHash });
		const token = signToken(user._id.toString());
		return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
	} catch (err) {
		next(err);
	}
};

exports.login = async (req, res, next) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
		const token = signToken(user._id.toString());
		return res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
	} catch (err) {
		next(err);
	}
};

exports.me = async (req, res) => {
	return res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });
};


