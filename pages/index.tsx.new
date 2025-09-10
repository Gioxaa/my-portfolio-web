import React, { useEffect, useState, useRef, useCallback } from 'react';
import { GetServerSideProps } from 'next';
import Layout from '@/components/Layout';
import { Container, Row, Col, Button, Card, ProgressBar, Carousel, Modal } from 'react-bootstrap';
import { FaEnvelope, FaWhatsapp, FaCode, FaLaptopCode, FaShieldAlt, FaGithub, FaBrain, FaArrowRight, FaEye, FaCamera, FaChevronLeft, FaChevronRight, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaNpm, FaDatabase, FaAws, FaPython, FaUbuntu, FaServer, FaFileDownload, FaUsers, FaVideo, FaFileAlt, FaTimes, FaExternalLinkAlt, FaCalendarAlt, FaCertificate } from 'react-icons/fa';
import { SiMysql, SiMongodb, SiPostgresql, SiMicrosoftword, SiMicrosoftexcel, SiMicrosoftpowerpoint, SiMicrosoftteams, SiCanva, SiAdobephotoshop } from 'react-icons/si';
import Image from 'next/image';
import Link from 'next/link';
import CertificatePlaceholder from '@/components/CertificatePlaceholder';
import dbConnect from '@/models/database';
import { ProgrammingProject as ProgrammingProjectModel, DesignProject as DesignProjectModel } from '@/models/Project';
import { Certificate as CertificateModel } from '@/models/Certificate';

// Define interface for design projects
interface DesignProject {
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

interface ProgrammingProject {
  _id: string;
  title: string;
  desc: string;
  img: string;
  tech: string[];
  link?: string;
}

interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  date: string;
  desc: string;
  bgColor: string;
  badgeColor: string;
  icon: string;
  skills: string[];
  imageUrl: string;
  category: string;
}

// Props interface
interface HomeProps {
  programmingProjects: ProgrammingProject[];
  designProjects: DesignProject[];
  certificates: Certificate[];
}

export default function Home({ programmingProjects, designProjects, certificates }: HomeProps) {
  const [projectTab, setProjectTab] = useState<'programming' | 'design'>('programming');
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // State for design project modal
  const [showModal, setShowModal] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<DesignProject | null>(null);
  
  // Function to open the modal with the selected design
  const openDesignModal = (design: DesignProject) => {
    setSelectedDesign(design);
    setShowModal(true);
  };

  // Function to close the modal
  const closeDesignModal = () => {
    setShowModal(false);
  };

  // Calculate if scroll arrows should be visible
  const updateScrollArrows = useCallback(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const isScrollable = container.scrollWidth > container.clientWidth;
      
      // Show left arrow only if not at the start and content is scrollable
      setShowLeftArrow(container.scrollLeft > 20 && isScrollable);
      
      // Show right arrow only if not at the end and content is scrollable
      const isAtEnd = Math.ceil(container.scrollLeft + container.clientWidth) >= container.scrollWidth - 20;
      setShowRightArrow(isScrollable && !isAtEnd);
    }
  }, []);

  // Handle scroll navigation with enhanced behavior
  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const viewportWidth = container.clientWidth;
      const cardWidth = 320 + 24; // card width + gap
      
      // Calculate scroll amount
      let scrollAmount;
      
      if (direction === 'left') {
        scrollAmount = container.scrollLeft < cardWidth ? -container.scrollLeft : -cardWidth;
      } else {
        const remainingScroll = container.scrollWidth - (container.scrollLeft + container.clientWidth);
        scrollAmount = remainingScroll < cardWidth ? remainingScroll : cardWidth;
      }
      
      // Smooth scroll to new position
      container.scrollTo({
        left: container.scrollLeft + (direction === 'left' ? scrollAmount : scrollAmount),
        behavior: 'smooth'
      });
      
      // Update scroll position for UI updates
      setTimeout(() => {
        setScrollPosition(container.scrollLeft);
        updateScrollArrows();
      }, 400);
    }
  };

  return (
    <Layout>
      <Container>
        <h1 className="mt-5 mb-4">Muhammad Reyhan Portfolio</h1>
        
        <div className="mb-5">
          <h2>My Projects</h2>
          
          <div className="d-flex mb-3">
            <Button 
              variant={projectTab === 'programming' ? 'primary' : 'outline-primary'} 
              className="me-2"
              onClick={() => setProjectTab('programming')}
            >
              Programming
            </Button>
            <Button 
              variant={projectTab === 'design' ? 'primary' : 'outline-primary'} 
              onClick={() => setProjectTab('design')}
            >
              Design
            </Button>
          </div>
          
          {projectTab === 'programming' ? (
            <Row>
              {programmingProjects && programmingProjects.length > 0 ? programmingProjects.map(project => (
                <Col md={4} key={project._id} className="mb-3">
                  <Card>
                    <Card.Body>
                      <Card.Title>{project.title}</Card.Title>
                      <Card.Text>{project.desc}</Card.Text>
                      <div className="mb-2">
                        {project.tech && project.tech.map((tech, index) => (
                          <span key={index} className="badge bg-secondary me-1">{tech}</span>
                        ))}
                      </div>
                      {project.link && (
                        <a href={project.link} className="btn btn-sm btn-primary" target="_blank" rel="noopener noreferrer">
                          View Project
                        </a>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              )) : (
                <p>No programming projects found</p>
              )}
            </Row>
          ) : (
            <Row>
              {designProjects && designProjects.length > 0 ? designProjects.map(project => (
                <Col md={4} key={project._id} className="mb-3">
                  <Card onClick={() => openDesignModal(project)}>
                    <Card.Body>
                      <Card.Title>{project.title}</Card.Title>
                      <Card.Text>{project.desc}</Card.Text>
                      <div className="mb-2">
                        {project.tools && project.tools.map((tool, index) => (
                          <span key={index} className="badge bg-info me-1">{tool}</span>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              )) : (
                <p>No design projects found</p>
              )}
            </Row>
          )}
        </div>
        
        <div>
          <h2>Certificates</h2>
          <Row>
            {certificates && certificates.length > 0 ? certificates.map(cert => (
              <Col md={6} key={cert._id} className="mb-3">
                <Card>
                  <Card.Body>
                    <Card.Title>{cert.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{cert.issuer} - {cert.date}</Card.Subtitle>
                    <Card.Text>{cert.desc}</Card.Text>
                    <div>
                      {cert && cert.skills && Array.isArray(cert.skills) ? cert.skills.map((skill, index) => (
                        <span key={index} className="badge bg-secondary me-1">{skill}</span>
                      )) : null}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            )) : (
              <p>No certificates found</p>
            )}
          </Row>
        </div>
      </Container>
      
      {/* Design Project Modal */}
      <Modal show={showModal && selectedDesign !== null} onHide={closeDesignModal}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedDesign?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedDesign && (
            <>
              <p><strong>Category:</strong> {selectedDesign.category}</p>
              <p><strong>Client:</strong> {selectedDesign.client}</p>
              <p><strong>Date:</strong> {selectedDesign.date}</p>
              <p>{selectedDesign.detailedDesc}</p>
              <h5>Features</h5>
              <ul>
                {selectedDesign.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <h5>Tools Used</h5>
              <div>
                {selectedDesign.tools.map((tool, index) => (
                  <span key={index} className="badge bg-info me-1">{tool}</span>
                ))}
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeDesignModal}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Layout>
  );
}

// Fetch data from MongoDB
export const getServerSideProps: GetServerSideProps = async () => {
  try {
    await dbConnect();
    
    // Fetch data from MongoDB
    const programmingProjectsData = await ProgrammingProjectModel.find({});
    const designProjectsData = await DesignProjectModel.find({});
    const certificatesData = await CertificateModel.find({});
    
    // Convert data to plain objects
    const programmingProjects = JSON.parse(JSON.stringify(programmingProjectsData));
    const designProjects = JSON.parse(JSON.stringify(designProjectsData));
    const certificates = JSON.parse(JSON.stringify(certificatesData));
    
    // Fallback hardcoded data for initial rendering
    const hardcodedProgrammingProjects = [
      {
        _id: 'p1',
        title: 'DiscordBot Community v2',
        desc: 'A modular Discord bot for community servers, featuring command handling, event management, and utility functions. Built for easy customization and extension.',
        img: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
        tech: ['Node.js', 'discord.js'],
        link: 'https://github.com/Gioxaa/discordbot-community-v2'
      },
      {
        _id: 'p2',
        title: 'Discord SelfBot MessageScheduler',
        desc: 'A self-bot for Discord that automatically sends scheduled messages to specified channels with random delays. Supports multi-account management and webhook logging.',
        img: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
        tech: ['Node.js', 'discord.js-selfbot-v13', 'axios'],
        link: 'https://github.com/Gioxaa/Discord-SelfBot-MessageScheduler'
      }
    ];
    
    const hardcodedDesignProjects = [
      {
        _id: 'd1',
        title: 'A-Bully Prevention Campaign',
        desc: 'Visual campaign design to combat bullying among students',
        category: 'Poster Design',
        tools: ['Adobe Photoshop', 'Illustrator'],
        color: '#3b82f6',
        image: '/images/poster/compressed/abully.png',
        date: 'January 2023',
        client: 'School Project',
        detailedDesc: 'Anti-bullying campaign',
        features: ['Bold typography', 'Impactful messaging']
      }
    ];
    
    const hardcodedCertificates = [
      {
        _id: 'c1',
        title: '3rd Place in Journalism Competition',
        issuer: 'PUSPRESNAS',
        date: 'May 2023',
        desc: '3rd place in the Journalism Competition at Rokan Hulu Regency level.',
        bgColor: 'var(--accent)',
        badgeColor: 'var(--accent-hover)',
        icon: 'FaCode',
        skills: ['Journalism', 'Writing', 'Communication'],
        imageUrl: '/images/certificates/cert1.jpg',
        category: 'Competition'
      }
    ];
    
    return {
      props: {
        programmingProjects: programmingProjects.length > 0 ? programmingProjects : hardcodedProgrammingProjects,
        designProjects: designProjects.length > 0 ? designProjects : hardcodedDesignProjects,
        certificates: certificates.length > 0 ? certificates : hardcodedCertificates
      },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    
    // Return hardcoded data if error
    return {
      props: {
        programmingProjects: [
          {
            _id: 'p1',
            title: 'DiscordBot Community v2',
            desc: 'A modular Discord bot for community servers, featuring command handling, event management, and utility functions. Built for easy customization and extension.',
            img: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
            tech: ['Node.js', 'discord.js'],
            link: 'https://github.com/Gioxaa/discordbot-community-v2'
          }
        ],
        designProjects: [
          {
            _id: 'd1',
            title: 'A-Bully Prevention Campaign',
            desc: 'Visual campaign design to combat bullying among students',
            category: 'Poster Design',
            tools: ['Adobe Photoshop', 'Illustrator'],
            color: '#3b82f6',
            image: '/images/poster/compressed/abully.png',
            date: 'January 2023',
            client: 'School Project',
            detailedDesc: 'Anti-bullying campaign',
            features: ['Bold typography', 'Impactful messaging']
          }
        ],
        certificates: [
          {
            _id: 'c1',
            title: '3rd Place in Journalism Competition',
            issuer: 'PUSPRESNAS',
            date: 'May 2023',
            desc: '3rd place in the Journalism Competition at Rokan Hulu Regency level.',
            bgColor: 'var(--accent)',
            badgeColor: 'var(--accent-hover)',
            icon: 'FaCode',
            skills: ['Journalism', 'Writing', 'Communication'],
            imageUrl: '/images/certificates/cert1.jpg',
            category: 'Competition'
          }
        ]
      },
    };
  }
};
