import { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import dbConnect from '@/models/database';
import { User } from '@/models/User';

// This endpoint should only be used once to set up the first admin user
// After that, it should be disabled or protected

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    
    // Check if any user already exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      return res.status(400).json({ message: 'Setup has already been completed' });
    }
    
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create admin user
    const user = await User.create({
      username,
      password: hashedPassword,
      role: 'admin'
    });
    
    return res.status(201).json({ 
      message: 'Admin user created successfully',
      userId: user._id
    });
  } catch (error) {
    console.error('Setup error:', error);
    return res.status(500).json({ message: 'Error creating admin user', error });
  }
}
