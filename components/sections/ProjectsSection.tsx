import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Card, Modal } from 'react-bootstrap';
import { FaChevronLeft, FaChevronRight, FaGithub, FaArrowRight, FaCalendarAlt, FaUsers, FaTimes } from 'react-icons/fa';

// Define interface for design projects
interface DesignProject {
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
  tech: string[];
  img?: string;
  link?: string;
}

interface ProjectsSectionProps {
  programmingProjects: ProgrammingProject[];
  designProjects: any[]; // Using any for now, can be typed properly later
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ programmingProjects, designProjects }) => {
  const [projectTab, setProjectTab] = useState<'programming' | 'design'>('programming');
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // State for design project modal
  const [showModal, setShowModal] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<DesignProject | null>(null);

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

  // Listen for scroll events
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const handleScrollEvent = () => {
        setScrollPosition(container.scrollLeft);
        updateScrollArrows();
      };
      
      // Handle mouse wheel scrolling
      const handleWheel = (e: WheelEvent) => {
        // Only scroll horizontally when Shift key is pressed
        if (e.shiftKey) {
          e.preventDefault();
          
          // Determine scroll direction and amount
          const scrollAmount = e.deltaY > 0 ? 100 : -100;
          
          // Scroll horizontally based on vertical mouse wheel
          container.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
          });
        }
        // Otherwise, normal vertical scrolling is allowed
      };
      
      // Initial update
      updateScrollArrows();
      
      // Add scroll event listener
      container.addEventListener('scroll', handleScrollEvent);
      
      // Add wheel event listener with passive: false to allow preventDefault
      container.addEventListener('wheel', handleWheel, { passive: false });
      
      // Add resize listener to update arrows on window resize
      window.addEventListener('resize', updateScrollArrows);
      
      return () => {
        container.removeEventListener('scroll', handleScrollEvent);
        container.removeEventListener('wheel', handleWheel);
        window.addEventListener('resize', updateScrollArrows);
      };
    }
  }, [updateScrollArrows]);

  // Function to open the modal with the selected design
  const openDesignModal = (design: DesignProject) => {
    setSelectedDesign(design);
    setShowModal(true);
  };

  // Function to close the modal
  const closeDesignModal = () => {
    setShowModal(false);
  };

  // Default programming projects if none are provided
  const defaultProgrammingProjects = [
    {
      _id: '1',
      title: 'DiscordBot Community v2',
      desc: 'A modular Discord bot for community servers, featuring command handling, event management, and utility functions. Built for easy customization and extension.',
      img: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
      tech: ['Node.js', 'discord.js'],
      link: 'https://github.com/Gioxaa/discordbot-community-v2'
    },
    {
      _id: '2',
      title: 'Discord SelfBot MessageScheduler',
      desc: 'A self-bot for Discord that automatically sends scheduled messages to specified channels with random delays. Supports multi-account management and webhook logging.',
      img: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
      tech: ['Node.js', 'discord.js-selfbot-v13', 'axios'],
      link: 'https://github.com/Gioxaa/Discord-SelfBot-MessageScheduler'
    },
    {
      _id: '3',
      title: 'Growtopia Online Checker Webhook',
      desc: 'A Python-based webhook tool to check the online player status of Growtopia servers and send notifications. Useful for monitoring server uptime and automating alerts.',
      img: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
      tech: ['Python', 'Webhooks'],
      link: 'https://github.com/Gioxaa/growtopia-online-checker-webhook'
    }
  ];

  // Default design projects if none are provided
  const defaultDesignProjects = [
    {
      title: "OSIS Goodbye Design",
      desc: "A heartfelt farewell poster for OSIS members, combining memorable moments and creative visual elements to celebrate their journey.",
      category: "Poster Design",
      tools: ["Canva"],
      color: "linear-gradient(135deg, #4F46E5, #7C3AED)",
      image: "/images/poster/osis.png",
      date: "June 2024",
      client: "OSIS SMA Negeri 2 Rambah Hilir",
      detailedDesc: "This farewell design celebrates the contributions of OSIS members with a nostalgic yet forward-looking aesthetic.",
      features: ["Custom typography with gradient effects", "Photo collage of memorable moments"]
    },
    {
      title: "Dirgahayu Indonesia 79",
      desc: "A creative poster commemorating Indonesia's 79th Independence Day, featuring red and white themes and iconic national elements.",
      category: "Poster Design",
      tools: ["Photoshop", "Canva"],
      color: "linear-gradient(135deg, #0EA5E9, #3B82F6)",
      image: "/images/poster/ri79.png",
      date: "August 2024",
      client: "School Independence Day Committee",
      detailedDesc: "This national day celebration poster features the rich heritage and promising future of Indonesia on its 79th Independence Day.",
      features: ["Dynamic composition with balanced negative space", "Integration of national symbols and motifs"]
    }
  ];

  // Use provided projects or default ones
  const projectsToDisplay = programmingProjects?.length > 0 ? programmingProjects : defaultProgrammingProjects;
  const designProjectsToDisplay = designProjects?.length > 0 ? designProjects : defaultDesignProjects;

  return (
    <section id="projects" className="section-fade">
      <Container>
        <h2 className="section-title">Works & Projects</h2>
        <p className="section-subtitle">Portfolio of projects and experiments I've created</p>

        {/* Tabs for Programming and Design */}
        <div className="d-flex mb-4" style={{ gap: '1rem' }}>
          <button
            className={`btn ${projectTab === 'programming' ? 'btn-primary' : 'btn-outline-light'}`}
            style={{ minWidth: 120 }}
            onClick={() => setProjectTab('programming')}
          >
            Programming
          </button>
          <button
            className={`btn ${projectTab === 'design' ? 'btn-primary' : 'btn-outline-light'}`}
            style={{ minWidth: 120 }}
            onClick={() => setProjectTab('design')}
          >
            Design
          </button>
        </div>

        {/* Programming Projects Carousel/Scroll */}
        {projectTab === 'programming' && (
          <div className="project-carousel-container position-relative">
            {/* Left Arrow - show only when scrolled */}
            <button 
              className={`project-scroll-arrow project-scroll-left ${showLeftArrow ? 'visible' : ''}`}
              onClick={() => handleScroll('left')}
              aria-label="Previous projects"
            >
              <FaChevronLeft />
            </button>
            
            {/* Right Arrow - hide when at end */}
            <button 
              className={`project-scroll-arrow project-scroll-right ${showRightArrow ? 'visible' : ''}`}
              onClick={() => handleScroll('right')}
              aria-label="Next projects"
            >
              <FaChevronRight />
            </button>
            
            {/* Projects container with horizontal scroll */}
            <div 
              ref={scrollContainerRef}
              className="projects-scroll-container"
              style={{ 
                overflowX: 'auto',  // Change from 'hidden' to 'auto' to enable mouse/touch scroll
                whiteSpace: 'nowrap',
                paddingBottom: 16,
                paddingTop: 10, // Add padding to top to prevent cutoff
                scrollbarWidth: 'none', // Hide scrollbar for Firefox
                msOverflowStyle: 'none', // Hide scrollbar for IE/Edge
                WebkitOverflowScrolling: 'touch', // Enable smooth scrolling on iOS
              }}
            >
              <div style={{ display: 'inline-flex', gap: 24, minWidth: '100%', padding: '8px 4px' }}> {/* Add padding around cards */}
                {projectsToDisplay.map((item, index, arr) => (
                  <div
                    key={index}
                    style={{
                      minWidth: 280,
                      maxWidth: 320,
                      width: 320,
                      flex: arr.length > 4 ? '0 0 320px' : undefined
                    }}
                  >
                    <Card className="h-100 shadow-sm border-subtle project-card">
                      <div className="project-img" style={{ background: item.img || 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                        <div className="p-3 text-white position-relative" style={{ zIndex: 2 }}>
                          <span className="badge project-number-badge">Project {index + 1}</span>
                        </div>
                      </div>
                      <Card.Body className="py-3">
                        <Card.Title className="fw-bold h5 mb-2 text-bright" style={{ wordBreak: 'break-word', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'normal' }}>{item.title}</Card.Title>
                        <Card.Text className="mb-3 small" style={{ wordBreak: 'break-word', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'normal', color: 'var(--text-light)', lineHeight: '1.4' }}>
                          {item.desc}
                        </Card.Text>
                        <div className="d-flex flex-wrap mb-3">
                          {item.tech.map((tech, i) => (
                            <span key={i} className="badge tech-badge me-1 mb-1">{tech}</span>
                          ))}
                        </div>
                      </Card.Body>
                      <Card.Footer className="bg-transparent border-0 pt-0 pb-3">
                        <div className="d-flex justify-content-center mt-1">
                          <Button variant="primary" size="sm" className="project-btn" as="a" href={item.link} target="_blank" rel="noopener noreferrer">
                            GitHub <FaGithub className="ms-1" size={12} />
                          </Button>
                        </div>
                      </Card.Footer>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Scroll indicator dots */}
            <div className="scroll-indicator-dots">
              {Array.from({ length: projectsToDisplay.length }, (_, i) => (
                <button 
                  key={i}
                  className={`scroll-dot ${scrollPosition > i * 320 * 0.7 ? 'active' : ''}`}
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      scrollContainerRef.current.scrollTo({
                        left: i * 320,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  aria-label={`Scroll to project ${i + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Design Projects Section */}
        {projectTab === 'design' && (
          <div className="design-projects-container">
            <Row className="g-4 justify-content-center">
              {designProjectsToDisplay.map((design: DesignProject, index: number) => (
                <Col lg={4} md={6} key={index} className={index >= 3 ? "d-flex justify-content-center" : ""}>
                  <div className="design-card">
                    <div 
                      className="design-thumbnail" 
                      style={{ 
                        backgroundImage: `linear-gradient(to bottom, 
                          rgba(0,0,0,0.3) 0%, 
                          rgba(0,0,0,0.4) 30%,
                          rgba(0,0,0,0.7) 60%,
                          rgba(0,0,0,0.85) 100%), 
                          url(${design.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      {/* Design number badge */}
                      <div className="design-number">#{index + 1}</div>
                      
                      {/* Category badge */}
                      <div className="design-category">{design.category}</div>
                      
                      {/* Title and description in bottom */}
                      <div className="design-content">
                        <h3 className="design-title">{design.title}</h3>
                        <p className="design-desc">{design.desc}</p>
                        <div className="d-flex flex-wrap gap-1 mt-2">
                          {design.tools.map((tool, i) => (
                            <span key={i} className="design-tool-badge">{tool}</span>
                          ))}
                        </div>
                        <button 
                          className="design-view-btn mt-3"
                          onClick={() => openDesignModal(design)}
                        >
                          View Details <FaArrowRight className="ms-1" size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        )}

        {/* Design Detail Modal */}
        <Modal
          show={showModal}
          onHide={closeDesignModal}
          centered
          size="lg"
          dialogClassName="design-detail-modal compact-modal"
        >
          {selectedDesign && (
            <>
              <button 
                className="btn-close-custom" 
                onClick={closeDesignModal}
                aria-label="Close"
              >
                <FaTimes />
              </button>
              <div className="compact-modal-container">
                <div className="compact-modal-image">
                  <img 
                    src={selectedDesign.image} 
                    alt={selectedDesign.title}
                    className="modal-design-image" 
                  />
                </div>
                <div className="compact-modal-content">
                  <div className="modal-category-badge">
                    {selectedDesign.category}
                  </div>
                  <h3 className="modal-design-title">
                    {selectedDesign.title}
                  </h3>
                  
                  <div className="modal-design-meta">
                    <div className="modal-meta-item">
                      <FaCalendarAlt className="modal-meta-icon" />
                      <span>{selectedDesign.date}</span>
                    </div>
                    <div className="modal-meta-item">
                      <FaUsers className="modal-meta-icon" />
                      <span>{selectedDesign.client}</span>
                    </div>
                  </div>
                  
                  <div className="content-scrollable-area">
                    <div className="modal-design-tools mb-3">
                      <h4 className="modal-section-title">Tools Used</h4>
                      <div className="d-flex flex-wrap gap-2">
                        {selectedDesign.tools.map((tool: string, i: number) => (
                          <span key={i} className="modal-tool-badge">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="modal-design-description mb-3">
                      <h4 className="modal-section-title">Description</h4>
                      <p>{selectedDesign.detailedDesc}</p>
                    </div>
                  </div>
                  
                  <div className="text-center mt-3">
                    <Button 
                      variant="outline-primary" 
                      className="modal-action-btn"
                      onClick={closeDesignModal}
                    >
                      Close Preview
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </Modal>
      </Container>
    </section>
  );
};

export default ProjectsSection;
