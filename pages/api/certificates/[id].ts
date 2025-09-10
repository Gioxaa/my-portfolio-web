import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';
import dbConnect from '@/models/database';
import { Certificate } from '@/models/Certificate';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;
  const session = await getServerSession(req, res, authOptions);
  
  await dbConnect();
  
  // GET - Fetch a single certificate
  if (req.method === 'GET') {
    try {
      const certificate = await Certificate.findById(id);
      if (!certificate) {
        return res.status(404).json({ message: 'Certificate not found' });
      }
      return res.status(200).json(certificate);
    } catch (error) {
      return res.status(500).json({ message: 'Error fetching certificate', error });
    }
  }
  
  // Authentication check for write operations
  if (!session) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  
  // PUT - Update a certificate
  if (req.method === 'PUT') {
    try {
      const certificate = await Certificate.findByIdAndUpdate(
        id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!certificate) {
        return res.status(404).json({ message: 'Certificate not found' });
      }
      return res.status(200).json(certificate);
    } catch (error) {
      return res.status(400).json({ message: 'Error updating certificate', error });
    }
  }
  
  // DELETE - Delete a certificate
  if (req.method === 'DELETE') {
    try {
      const certificate = await Certificate.findByIdAndDelete(id);
      if (!certificate) {
        return res.status(404).json({ message: 'Certificate not found' });
      }
      return res.status(200).json({ message: 'Certificate deleted successfully' });
    } catch (error) {
      return res.status(500).json({ message: 'Error deleting certificate', error });
    }
  }
  
  return res.status(405).json({ message: 'Method not allowed' });
}
