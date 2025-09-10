import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';
import dbConnect from '@/models/database';
import { Certificate } from '@/models/Certificate';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);
  
  await dbConnect();
  
  // GET - Fetch all certificates
  if (req.method === 'GET') {
    try {
      const certificates = await Certificate.find({}).sort({ createdAt: -1 });
      return res.status(200).json(certificates);
    } catch (error) {
      return res.status(500).json({ message: 'Error fetching certificates', error });
    }
  }
  
  // Authenticate for write operations
  if (!session) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  
  // POST - Create a new certificate
  if (req.method === 'POST') {
    try {
      const certificate = await Certificate.create(req.body);
      return res.status(201).json(certificate);
    } catch (error) {
      return res.status(400).json({ message: 'Error creating certificate', error });
    }
  }
  
  return res.status(405).json({ message: 'Method not allowed' });
}
