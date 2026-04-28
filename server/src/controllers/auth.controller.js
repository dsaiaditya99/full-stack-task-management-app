import { User } from '../models/index.js';
import { AppError } from '../utils/AppError.js';
import { signToken } from '../utils/jwt.js';

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) {
    throw new AppError('Email is already registered', 409);
  }

  const user = await User.create({ name, email, passwordHash: password });
  const token = signToken(user);

  res.status(201).json({ user: user.toSafeJSON(), token });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken(user);
  res.json({ user: user.toSafeJSON(), token });
};

export const me = async (req, res) => {
  res.json({ user: req.user.toSafeJSON() });
};
