import React from 'react';
import { Container, Row, Col, Card, Carousel } from 'react-bootstrap';
import { FaCode, FaShieldAlt, FaBrain, FaLaptopCode, FaEye } from 'react-icons/fa';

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
  icon?: JSX.Element;
}

interface CertificatesSectionProps {
  certificates: Certificate[];
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({ certificates }) => {
  // Default certificates if none provided
  const defaultCertificates = [
    {
      _id: '1',
      title: '3rd Place in Journalism Competition',
      issuer: 'PUSPRESNAS',
      date: 'May 2023',
      desc: '3rd place in the Journalism Competition at Rokan Hulu Regency level.',
      bgColor: 'var(--accent)',
      badgeColor: 'var(--accent-hover)',
      icon: <FaCode className="cert-icon" />,
      skills: ['Journalism', 'Writing', 'Communication'],
      image: '/images/certificates/cert1.jpg'
    },
    {
      _id: '2',
      title: '3rd Place in Short Film Competition',
      issuer: 'PUSPRESNAS',
      date: 'May 2024',
      desc: '3rd place in the Short Film Competition at Rokan Hulu Regency level.',
      bgColor: 'var(--secondary-accent)',
      badgeColor: 'var(--secondary-accent)',
      icon: <FaShieldAlt className="cert-icon" />,
      skills: ['Film Making', 'Storytelling', 'Editing'],
      image: '/images/certificates/cert2.jpg'
    },
    {
      _id: '3',
      title: '3rd Place in OSN Informatics',
      issuer: 'PUSPRESNAS',
      date: 'May 2024',
      desc: '3rd place in the National Science Olympiad (Informatics) at Rokan Hulu Regency level.',
      bgColor: 'var(--accent)',
      badgeColor: 'var(--accent-hover)',
      icon: <FaBrain className="cert-icon" />,
      skills: ['Programming', 'Algorithms', 'Problem Solving'],
      image: '/images/certificates/cert3.jpg'
    }
  ];

  // Use provided certificates or default ones
  const certificatesToDisplay = certificates?.length > 0 ? certificates : defaultCertificates;

  // Add missing properties to certificates from database
  const enhancedCertificates = certificatesToDisplay.map((cert, index) => {
    const defaultCert = defaultCertificates[index % defaultCertificates.length];
    return {
      ...cert,
      bgColor: cert.bgColor || defaultCert.bgColor,
      badgeColor: cert.badgeColor || defaultCert.badgeColor,
      icon: cert.icon || defaultCert.icon,
      skills: cert.skills || ['Certificate', 'Achievement', 'Education'],
      image: cert.image || `/images/certificates/cert${(index % 3) + 1}.jpg`,
      desc: cert.desc || `Certificate in ${cert.title} issued by ${cert.issuer}`
    };
  });

  return (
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
          {enhancedCertificates.map((cert, index) => (
            <Carousel.Item key={cert._id || index}>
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
                                  onClick={() => window.open(cert.image, '_blank')}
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
                                    backgroundImage: `url(${cert.image})`,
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
                              onClick={(e) => {
                                e.stopPropagation(); // Prevent triggering parent click event twice
                                window.open(cert.image, '_blank');
                              }}
                              onMouseOver={(e) => {
                                e.currentTarget.style.opacity = '1';
                              }}
                              onMouseOut={(e) => {
                                e.currentTarget.style.opacity = '0';
                              }}
                            >
                              <div style={{
                                color: 'white',
                                fontSize: '0.9rem',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                              }}>
                                <FaEye size={14} /> View Full Certificate
                              </div>
                            </div>
                          </div>
                        </Col>
                        
                        <Col md={7} className="py-4 px-4">
                          {/* Organization and date */}
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="fw-medium" style={{ color: cert.bgColor }}>{cert.issuer}</span>
                            <span className="cert-date badge" style={{ 
                              background: 'var(--bg-card-hover)', 
                              color: 'var(--text-light)' 
                            }}>
                              {cert.date}
                            </span>
                          </div>
                          
                          {/* Certificate title */}
                          <h3 className="fs-4 fw-bold mb-3">{cert.title}</h3>
                          
                          {/* Certificate description - simplified without label */}
                          <p className="mb-4">{cert.desc}</p>
                          
                          {/* Simple divider */}
                          <div style={{ height: '1px', background: `var(--border-subtle)`, marginBottom: '16px' }}></div>
                          
                          {/* Skills list - simplified without label */}
                          <div className="d-flex flex-wrap gap-2">
                            {cert.skills && cert.skills.map((skill, i) => (
                              <span key={i} className="badge border-0" 
                                style={{ 
                                  fontWeight: '400',
                                  background: 'var(--bg-card-hover)',
                                  color: 'var(--text-light)'
                                }}>
                                {skill}
                              </span>
                            ))}
                          </div>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default CertificatesSection;
