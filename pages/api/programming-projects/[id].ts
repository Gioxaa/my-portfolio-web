import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';
import dbConnect from '@/models/database';
import { ProgrammingProject } from '@/models/Project';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;
  const session = await getServerSession(req, res, authOptions);
  
  await dbConnect();
  
  // GET - Fetch a single programming project
  if (req.method === 'GET') {
    try {
      const project = await ProgrammingProject.findById(id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      return res.status(200).json(project);
    } catch (error) {
      return res.status(500).json({ message: 'Error fetching project', error });
    }
  }
  
  // Authentication check for write operations
  if (!session) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  
  // PUT - Update a programming project
  if (req.method === 'PUT') {
    try {
      const project = await ProgrammingProject.findByIdAndUpdate(
        id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      return res.status(200).json(project);
    } catch (error) {
      return res.status(400).json({ message: 'Error updating project', error });
    }
  }
  
  // DELETE - Delete a programming project
  if (req.method === 'DELETE') {
    try {
      const project = await ProgrammingProject.findByIdAndDelete(id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      return res.status(200).json({ message: 'Project deleted successfully' });
    } catch (error) {
      return res.status(500).json({ message: 'Error deleting project', error });
    }
  }
  
  return res.status(405).json({ message: 'Method not allowed' });
}
