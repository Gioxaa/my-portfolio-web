import React, { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import Layout from '@/components/Layout';
import dbConnect from '@/models/database';
import { ProgrammingProject as ProgrammingProjectModel, DesignProject as DesignProjectModel } from '@/models/Project';
import { Certificate as CertificateModel } from '@/models/Certificate';
import { 
  HeroSection, 
  AboutSection, 
  SkillsSection, 
  ProjectsSection, 
  CertificatesSection, 
  ContactSection 
} from '@/components/sections';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';

// Define interfaces for our data types
interface ProgrammingProject {
  _id: string;
  title: string;
  desc: string;
  tech: string[];
  img?: string;
  link?: string;
}

interface DesignProject {
  _id: string;
  title: string;
  desc: string;
  category: string;
  tools?: string[];
  color?: string;
  image?: string;
  date?: string;
  client?: string;
  detailedDesc?: string;
  features?: string[];
}

interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  date: string;
  desc?: string;
  skills?: string[];
  image?: string;
  bgColor?: string;
  badgeColor?: string;
}

interface HomeProps {
  programmingProjects: ProgrammingProject[];
  designProjects: DesignProject[];
  certificates: Certificate[];
}

export default function Home({
  programmingProjects,
  designProjects,
  certificates
}: HomeProps) {
  // Gunakan hook untuk mengaktifkan animasi section-fade
  useIntersectionObserver();

  // Tambahkan useEffect untuk animasi section-fade
  useEffect(() => {
    // Tunggu sedikit sebelum menambahkan class visible ke section pertama
    setTimeout(() => {
      const firstSection = document.querySelector('.section-fade');
      if (firstSection) {
        firstSection.classList.add('visible');
      }
    }, 300);
  }, []);

  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection 
        programmingProjects={programmingProjects} 
        designProjects={designProjects} 
      />
      <CertificatesSection certificates={certificates} />
      <ContactSection />
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    await dbConnect();
    
    const programmingProjectsData = await ProgrammingProjectModel.find({});
    const designProjectsData = await DesignProjectModel.find({});
    const certificatesData = await CertificateModel.find({});
    
    // Convert MongoDB documents to plain objects
    const programmingProjects = JSON.parse(JSON.stringify(programmingProjectsData));
    const designProjects = JSON.parse(JSON.stringify(designProjectsData));
    const certificates = JSON.parse(JSON.stringify(certificatesData));
    
    return {
      props: {
        programmingProjects: programmingProjects || [],
        designProjects: designProjects || [],
        certificates: certificates || []
      }
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        programmingProjects: [],
        designProjects: [],
        certificates: []
      }
    };
  }
}