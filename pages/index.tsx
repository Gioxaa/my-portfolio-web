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
  
  // Number of projects to display at once
  const projectsToShow = 3;
  const maxProjectIndex = programmingProjects.length - projectsToShow;

  // Typewriter effect implementation
  useEffect(() => {
    // Function to implement typewriter effect
    const typewriterEffect = () => {
      const typewriterElement = document.querySelector('.typewriter-text');
      if (!typewriterElement) return;
      
      // Get the roles array from data-rotate attribute
      const rolesAttr = typewriterElement.getAttribute('data-rotate');
      if (!rolesAttr) return;
      
      try {
        const roles = JSON.parse(rolesAttr);
        let currentIndex = 0;
        let isDeleting = false;
        let text = '';
        let typingSpeed = 100;
        
        // Constants for timing with simple, consistent values
        const deletingSpeed = 50;          // Base deletion speed - consistent
        const typingSpeed_base = 100;      // Base typing speed - consistent
        const pauseBeforeDelete = 2000;    // Wait before starting to delete
        const pauseBeforeNewWord = 500;    // Wait before typing new word
        
        // Clear any existing content
        typewriterElement.textContent = '';
        
        const type = () => {
          const currentRole = roles[currentIndex];
          
          if (isDeleting) {
            // Simple deletion with a fixed speed
            text = currentRole.substring(0, text.length - 1);
            typingSpeed = deletingSpeed;
          } else {
            // Simple typing with a fixed speed
            text = currentRole.substring(0, text.length + 1);
            typingSpeed = typingSpeed_base;
          }
          
          // Update the text content
          typewriterElement.textContent = text;
          
          // Logic for changing state
          if (!isDeleting && text === currentRole) {
            // Finished typing, wait then delete
            isDeleting = true;
            typingSpeed = pauseBeforeDelete;
          } else if (isDeleting && text === '') {
            // Finished deleting, move to next word
            isDeleting = false;
            currentIndex = (currentIndex + 1) % roles.length;
            typingSpeed = pauseBeforeNewWord;
          }
          
          // Schedule the next update
          setTimeout(type, typingSpeed);
        };
        
        // Start the effect after a short delay
        setTimeout(type, 1000);
      } catch (error) {
        console.error("Error parsing roles for typewriter effect:", error);
        typewriterElement.textContent = "Developer";
      }
    };
    
    // Implement particle effects for hero section
    const createParticleEffect = () => {
      const particleContainer = document.querySelector('.hero-particle-container');
      if (!particleContainer) return;
      
      const particleCount = window.innerWidth > 768 ? 30 : 15;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        
        // Random styles
        const size = Math.random() * 6 + 1; // 1-7px
        const duration = Math.random() * 10 + 20; // 20-30s
        const opacity = Math.random() * 0.5 + 0.1; // 0.1-0.6
        const delay = Math.random() * 5; // 0-5s
        
        // Position randomly in the container
        const startX = Math.random() * 100; // 0-100%
        const startY = Math.random() * 100; // 0-100%
        
        // Style the particle
        particle.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          background: rgba(255, 255, 255, ${opacity});
          border-radius: 50%;
          top: ${startY}%;
          left: ${startX}%;
          animation: floatUpward ${duration}s linear ${delay}s infinite;
          z-index: 0;
        `;
        
        particleContainer.appendChild(particle);
      }
      
      // Add the keyframes animation if not already in the document
      if (!document.getElementById('particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
          @keyframes floatUpward {
            0% {
              transform: translate(0, 0) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            90% {
              opacity: 1;
            }
            100% {
              transform: translate(${Math.random() * 100 - 50}px, -100vh) rotate(${Math.random() * 360}deg);
              opacity: 0;
            }
          }
        `;
        document.head.appendChild(style);
      }
    };
    
    // Initialize animated counters for statistics
    const initStatCounters = () => {
      const statValues = document.querySelectorAll('.hero-stat-value');
      
      statValues.forEach(valueEl => {
        const targetValue = valueEl.textContent;
        if (!targetValue) return;
        
        // Remove the "+" if present for calculation
        const numericValue = parseInt(targetValue.replace('+', ''));
        
        // Set initial value to 0
        valueEl.textContent = '0';
        
        // Animate count up
        let currentValue = 0;
        const duration = 2000; // 2 seconds
        const interval = 50; // Update every 50ms
        const increment = numericValue / (duration / interval);
        
        const counter = setInterval(() => {
          currentValue += increment;
          
          if (currentValue >= numericValue) {
            valueEl.textContent = targetValue; // Reset to original format with '+'
            clearInterval(counter);
          } else {
            valueEl.textContent = Math.floor(currentValue).toString();
          }
        }, interval);
      });
    };
    
    // Call all animation initialization functions
    typewriterEffect();
    createParticleEffect();
    
    // Start counters after a delay to let the section become visible
    setTimeout(initStatCounters, 800);
    
    // Cleanup function
    return () => {
      // Cleanup if needed
    };
  }, []);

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
      
      // Calculate scroll amount - full card width or partial for smoother experience
      let scrollAmount;
      
      if (direction === 'left') {
        // Scroll left by one card, but if near the start, go to the very start
        scrollAmount = container.scrollLeft < cardWidth ? -container.scrollLeft : -cardWidth;
      } else {
        // Scroll right by one card, but if near the end, go to the very end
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
      }, 400); // After animation completes
    }
  };

  // Function to open the modal with the selected design
  const openDesignModal = (design: DesignProject) => {
    setSelectedDesign(design);
    setShowModal(true);
  };

  // Function to close the modal
  const closeDesignModal = () => {
    setShowModal(false);
  };

  // Rest of your component code...
  // Keep all of your existing UI rendering code the same, just use the props data instead of the hardcoded arrays

  return (
    <Layout>
      {/* Your existing JSX code */}
      {/* Just replace references to the hardcoded arrays with the props */}
      {/* For example: */}
      
      {/* Projects Section */}
      <section id="projects" className="section-fade">
        <Container>
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">Check out some of my recent work</p>
          
          <div className="project-tab-container mb-4">
            <div className="project-tabs">
              <button 
                className={`project-tab ${projectTab === 'programming' ? 'active' : ''}`}
                onClick={() => setProjectTab('programming')}
              >
                <FaCode className="tab-icon" />
                Programming
              </button>
              <button 
                className={`project-tab ${projectTab === 'design' ? 'active' : ''}`}
                onClick={() => setProjectTab('design')}
              >
                <FaCamera className="tab-icon" />
                Design
              </button>
            </div>
            <div className="project-tab-indicator" style={{ left: projectTab === 'programming' ? '0' : '50%' }}></div>
          </div>
          
          {projectTab === 'programming' ? (
            <>
              <div className="position-relative mb-5">
                <div 
                  ref={scrollContainerRef} 
                  className="projects-horizontal-scroll"
                  onScroll={() => {
                    if (scrollContainerRef.current) {
                      setScrollPosition(scrollContainerRef.current.scrollLeft);
                      updateScrollArrows();
                    }
                  }}
                >
                  <div className="projects-row d-flex flex-nowrap">
                    {programmingProjects.map((project, index) => (
                      <div key={index} className="project-card-wrapper">
                        <Card className="project-card h-100">
                          <div 
                            className="project-card-bg" 
                            style={{ background: project.img }}
                          ></div>
                          <Card.Body className="project-card-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.desc}</p>
                            <div className="project-tech">
                              {project.tech.map((tech, techIndex) => (
                                <span key={techIndex} className="tech-tag">{tech}</span>
                              ))}
                            </div>
                            {project.link && (
                              <a 
                                href={project.link} 
                                className="btn btn-outline-light btn-sm mt-3" 
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                <FaGithub className="me-2" />
                                View Project
                              </a>
                            )}
                          </Card.Body>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Scroll Navigation Arrows */}
                {showLeftArrow && (
                  <button 
                    className="project-scroll-arrow left"
                    onClick={() => handleScroll('left')}
                  >
                    <FaChevronLeft />
                  </button>
                )}
                
                {showRightArrow && (
                  <button 
                    className="project-scroll-arrow right"
                    onClick={() => handleScroll('right')}
                  >
                    <FaChevronRight />
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <Row className="g-4 mb-4">
                {designProjects.map((design, index) => (
                  <Col key={index} md={6} lg={4}>
                    <Card 
                      className="design-card h-100 shadow-sm border-subtle" 
                      onClick={() => openDesignModal(design)}
                    >
                      <div className="design-card-img-container">
                        <div 
                          className="design-card-img" 
                          style={{ backgroundImage: `url(${design.image})` }}
                        ></div>
                        <div className="design-card-overlay">
                          <FaEye />
                          <span>View Details</span>
                        </div>
                      </div>
                      <Card.Body>
                        <div 
                          className="design-category-badge" 
                          style={{ backgroundColor: design.color }}
                        >
                          {design.category}
                        </div>
                        <h3 className="design-title">{design.title}</h3>
                        <p className="design-desc">{design.desc}</p>
                        <div className="design-tools">
                          {design.tools.map((tool, toolIndex) => (
                            <span key={toolIndex} className="design-tool">{tool}</span>
                          ))}
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Container>
      </section>
      
      {/* Design Project Modal */}
      <Modal 
        show={showModal} 
        onHide={closeDesignModal}
        size="lg"
        centered
        className="design-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>{selectedDesign?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedDesign && (
            <Row>
              <Col md={6} className="mb-4 mb-md-0">
                <div className="design-modal-img-container">
                  <img 
                    src={selectedDesign.image} 
                    alt={selectedDesign.title} 
                    className="design-modal-img img-fluid rounded"
                  />
                </div>
              </Col>
              <Col md={6}>
                <div className="mb-3">
                  <h5>Project Details</h5>
                  <p>{selectedDesign.detailedDesc}</p>
                </div>
                
                <div className="mb-3">
                  <div className="d-flex mb-2">
                    <div className="design-detail-label">
                      <FaCalendarAlt />
                      <span>Date</span>
                    </div>
                    <div className="design-detail-value">
                      {selectedDesign.date}
                    </div>
                  </div>
                  
                  <div className="d-flex mb-2">
                    <div className="design-detail-label">
                      <FaUsers />
                      <span>Client</span>
                    </div>
                    <div className="design-detail-value">
                      {selectedDesign.client}
                    </div>
                  </div>
                  
                  <div className="d-flex mb-3">
                    <div className="design-detail-label">
                      <FaCamera />
                      <span>Category</span>
                    </div>
                    <div className="design-detail-value">
                      {selectedDesign.category}
                    </div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <h5>Tools Used</h5>
                  <div className="design-modal-tools">
                    {selectedDesign.tools.map((tool, index) => (
                      <span key={index} className="design-modal-tool">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h5>Key Features</h5>
                  <ul className="design-features-list">
                    {selectedDesign.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </Col>
            </Row>
          )}
        </Modal.Body>
      </Modal>

      {/* Certificates Section */}
      <section id="certificates" className="section-fade">
        <Container>
          <h2 className="section-title">Certificates</h2>
          <p className="section-subtitle">Official achievements and recognitions I have obtained</p>
          
          <Carousel 
            indicators={true} 
            className="certificate-carousel py-3"
            interval={5000}
            controls={true}
            pause="hover"
          >
            {certificates.map((cert, index) => {
              // Map certificate icon string to actual icon component
              const getCertIcon = (iconName) => {
                switch(iconName) {
                  case 'FaCode': return <FaCode className="cert-icon" />;
                  case 'FaShieldAlt': return <FaShieldAlt className="cert-icon" />;
                  case 'FaBrain': return <FaBrain className="cert-icon" />;
                  case 'FaLaptopCode': return <FaLaptopCode className="cert-icon" />;
                  default: return <FaCertificate className="cert-icon" />;
                }
              };
              
              return (
                <Carousel.Item key={index}>
                  <Row className="justify-content-center">
                    <Col lg={10} md={10}>
                      <Card className="shadow-sm border-subtle overflow-hidden certificate-card">
                        <Card.Body className="p-0">
                          <Row className="g-0">
                            <Col md={5} className="cert-thumbnail-col position-relative">
                              <div className="cert-thumbnail-wrapper position-relative h-100">
                                {/* Certificate thumbnail background */}
                                <div className="cert-thumbnail-bg h-100" 
                                  style={{
                                    background: `var(--card-bg)`,
                                    position: 'absolute',
                                    width: '100%',
                                    zIndex: 1
                                  }}>
                                </div>
                                
                                {/* Certificate thumbnail image */}
                                <div className="cert-thumbnail-image h-100 w-100 position-relative" style={{ zIndex: 2 }}>
                                  <div className="position-relative h-100 w-100 d-flex align-items-center justify-content-center">
                                    {/* Clean, simple certificate display - fullsize without padding */}
                                    <div className="cert-image-container" 
                                      style={{
                                        width: '100%',
                                        height: '100%',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        cursor: 'pointer'
                                      }}
                                      onClick={() => window.open(cert.imageUrl, '_blank')}
                                      onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-5px)';
                                        e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)';
                                      }}
                                      onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                                      }}
                                    >
                                      
                                      {/* Certificate number badge */}
                                      <div style={{
                                        position: 'absolute',
                                        top: '5px',
                                        right: '5px',
                                        background: '#1f2937',
                                        color: 'white',
                                        padding: '2px 6px',
                                        borderRadius: '3px',
                                        fontSize: '10px',
                                        fontWeight: 'bold',
                                        zIndex: 3,
                                        opacity: 0.8
                                      }}>
                                        #{index + 1}
                                      </div>
                                      
                                      {/* Certificate image - full size, cover mode */}
                                      <div style={{
                                        width: '100%',
                                        height: '100%',
                                        backgroundImage: `url(${cert.imageUrl})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat'
                                      }}>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Certificate number badge */}
                                <div className="position-absolute cert-number-badge" 
                                  style={{
                                    top: '10px',
                                    right: '10px',
                                    background: cert.bgColor,
                                    color: 'var(--text-bright)',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    fontSize: '12px',
                                    fontWeight: 'bold',
                                    zIndex: 3
                                  }}>
                                  #{index + 1}
                                </div>
                                
                                {/* Hover overlay with view text - make the overlay itself clickable */}
                                <div 
                                  className="cert-hover-overlay" 
                                  style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'rgba(0,0,0,0.4)',
                                    opacity: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'opacity 0.3s ease',
                                    zIndex: 2,
                                    cursor: 'pointer'
                                  }}
                                  onClick={() => window.open(cert.imageUrl, '_blank')}
                                >
                                  <div style={{
                                    color: 'white',
                                    fontSize: '0.9rem',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                  }}>
                                    <FaEye />
                                    <span>View Certificate</span>
                                  </div>
                                </div>
                              </div>
                            </Col>
                            
                            <Col md={7}>
                              <div className="cert-info p-4">
                                <div className="d-flex align-items-center mb-3">
                                  <div className="cert-icon-wrapper me-3" 
                                    style={{ backgroundColor: cert.bgColor }}>
                                    {getCertIcon(cert.icon)}
                                  </div>
                                  <div>
                                    <h3 className="cert-title mb-1">{cert.title}</h3>
                                    <div className="cert-org text-muted">{cert.issuer}</div>
                                  </div>
                                </div>
                                
                                <div className="cert-date mb-3">
                                  <FaCalendarAlt className="me-2 text-muted" />
                                  <span>{cert.date}</span>
                                </div>
                                
                                <p className="cert-desc mb-3">
                                  {cert.desc}
                                </p>
                                
                                <div className="cert-skills">
                                  <div className="mb-2 fw-bold text-secondary fs-7">Skills</div>
                                  <div className="d-flex flex-wrap gap-2">
                                    {cert.skills.map((skill, skillIndex) => (
                                      <span 
                                        key={skillIndex} 
                                        className="cert-skill"
                                        style={{ 
                                          backgroundColor: cert.badgeColor !== 'var(--secondary-accent)' 
                                            ? 'var(--accent-muted)' 
                                            : 'var(--secondary-accent-muted)' 
                                        }}
                                      >
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </Col>
                          </Row>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Carousel.Item>
              );
            })}
          </Carousel>
        </Container>
      </section>

      {/* Other sections of your page... */}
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
    
    return {
      props: {
        programmingProjects: programmingProjects.length > 0 ? programmingProjects : [],
        designProjects: designProjects.length > 0 ? designProjects : [],
        certificates: certificates.length > 0 ? certificates : []
      },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    
    // Return empty arrays if error
    return {
      props: {
        programmingProjects: [],
        designProjects: [],
        certificates: []
      },
    };
  }
};
