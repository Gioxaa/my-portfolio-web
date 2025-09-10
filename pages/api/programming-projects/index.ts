import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';
import dbConnect from '@/models/database';
import { ProgrammingProject } from '@/models/Project';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);
  
  await dbConnect();
  
  // GET - Fetch all programming projects
  if (req.method === 'GET') {
    try {
      const projects = await ProgrammingProject.find({}).sort({ createdAt: -1 });
      return res.status(200).json(projects);
    } catch (error) {
      return res.status(500).json({ message: 'Error fetching projects', error });
    }
  }
  
  // Authenticate for write operations
  if (!session) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  
  // POST - Create a new programming project
  if (req.method === 'POST') {
    try {
      const project = await ProgrammingProject.create(req.body);
      return res.status(201).json(project);
    } catch (error) {
      return res.status(400).json({ message: 'Error creating project', error });
    }
  }
  
  return res.status(405).json({ message: 'Method not allowed' });
}
