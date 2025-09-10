// API helper functions for fetching data

export interface ProgrammingProject {
  _id: string;
  title: string;
  desc: string;
  img: string;
  tech: string[];
  link?: string;
}

export interface DesignProject {
  _id: string;
  title: string;
  desc: string;
  category: string;
  tools: string[];
  color: string;
  image: string;
  date: string;
  client: string;
  detailedDesc: string;
  features: string[];
}

export interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  category: string;
}

// Get programming projects
export async function getProgrammingProjects(): Promise<ProgrammingProject[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || ''}/api/programming-projects`);
    
    if (!res.ok) {
      throw new Error('Failed to fetch programming projects');
    }
    
    return await res.json();
  } catch (error) {
    console.error('Error fetching programming projects:', error);
    return [];
  }
}

// Get design projects
export async function getDesignProjects(): Promise<DesignProject[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || ''}/api/design-projects`);
    
    if (!res.ok) {
      throw new Error('Failed to fetch design projects');
    }
    
    return await res.json();
  } catch (error) {
    console.error('Error fetching design projects:', error);
    return [];
  }
}

// Get certificates
export async function getCertificates(): Promise<Certificate[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || ''}/api/certificates`);
    
    if (!res.ok) {
      throw new Error('Failed to fetch certificates');
    }
    
    return await res.json();
  } catch (error) {
    console.error('Error fetching certificates:', error);
    return [];
  }
}
