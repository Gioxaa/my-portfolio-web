import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="section-fade">
      <Container fluid className="px-lg-5">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">My journey from self-taught learning to becoming a developer</p>
        
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="border-subtle shadow-lg about-card">
              <Card.Body className="p-4 p-md-5">
                {/* Education and Organizations in Grid Layout */}
                <Row className="mb-4 gy-4">
                  {/* Education Column */}
                  <Col md={4} lg={3}>
                    <div className="about-category-card-static">
                      <div className="about-category-header">
                        <div className="about-category-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 1L3 5V9C3 14.55 6.84 19.74 12 21C17.16 19.74 21 14.55 21 9V5L12 1ZM12 7C13.1 7 14 7.9 14 9C14 10.1 13.1 11 12 11C10.9 11 10 10.1 10 9C10 7.9 10.9 7 12 7ZM17 16H7V15C7 13.34 10.33 12.5 12 12.5C13.67 12.5 17 13.34 17 15V16Z" fill="currentColor"/>
                          </svg>
                        </div>
                        <h3 className="about-category-title">Education</h3>
                      </div>
                      <div className="about-category-content">
                        <p className="mb-2 fw-bold">SMA Negeri 2 Rambah Hilir</p>
                        <p className="text-bright small">High School Graduate</p>
                      </div>
                    </div>
                  </Col>

                  {/* Organizations Column */}
                  <Col md={8} lg={9}>
                    <div className="about-category-card-static h-100">
                      <div className="about-category-header">
                        <div className="about-category-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 12.75C13.63 12.75 15.07 13.14 16.24 13.65C17.32 14.13 18 15.21 18 16.38V18H6V16.39C6 15.21 6.68 14.13 7.76 13.66C8.93 13.14 10.37 12.75 12 12.75ZM4 13C5.1 13 6 12.1 6 11C6 9.9 5.1 9 4 9C2.9 9 2 9.9 2 11C2 12.1 2.9 13 4 13ZM5.13 14.1C4.76 14.04 4.39 14 4 14C3.01 14 2.07 14.21 1.22 14.58C0.48 14.9 0 15.62 0 16.43V18H4.5V16.39C4.5 15.56 4.73 14.78 5.13 14.1ZM20 13C21.1 13 22 12.1 22 11C22 9.9 21.1 9 20 9C18.9 9 18 9.9 18 11C18 12.1 18.9 13 20 13ZM24 16.43C24 15.62 23.52 14.9 22.78 14.58C21.93 14.21 20.99 14 20 14C19.61 14 19.24 14.04 18.87 14.1C19.27 14.78 19.5 15.56 19.5 16.39V18H24V16.43ZM12 6C13.66 6 15 7.34 15 9C15 10.66 13.66 12 12 12C10.34 12 9 10.66 9 9C9 7.34 10.34 6 12 6Z" fill="currentColor"/>
                          </svg>
                        </div>
                        <h3 className="about-category-title">Organization Experience</h3>
                      </div>
                      <div className="about-category-content">
                        <Row className="g-3">
                          <Col md={4}>
                            <div className="org-card-static">
                              <h4 className="h6 fw-bold mb-1">Secretary OSIS</h4>
                              <p className="small mb-0">OSIS SMA Negeri 2 Rambah Hilir<br/>(Oct '23 - Nov '24)</p>
                            </div>
                          </Col>
                          <Col md={4}>
                            <div className="org-card-static">
                              <h4 className="h6 fw-bold mb-1">Head of Computer Journalism</h4>
                              <p className="small mb-0">Computer Journalism Club<br/>(Oct '22 - Nov '24)</p>
                            </div>
                          </Col>
                          <Col md={4}>
                            <div className="org-card-static">
                              <h4 className="h6 fw-bold mb-1">Member</h4>
                              <p className="small mb-0">SMANung Intelligence Team<br/>(Oct '22 - Nov '23)</p>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </Col>
                </Row>
                
                {/* Achievements Section */}
                <div className="mt-4">
                  <div className="about-category-header mb-4">
                    <div className="about-category-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 9H9V11H15V9ZM15 6H9V8H15V6ZM18 16.08C17.24 16.08 16.56 16.38 16.04 16.85L14.91 16.07C15.14 15.44 15.14 14.75 14.91 14.12L16.11 13.21C16.62 13.68 17.29 13.97 18.03 13.97C19.66 13.97 21 12.63 21 11C21 9.37 19.66 8.03 18.03 8.03C16.97 8.03 16.06 8.56 15.5 9.39L14.87 9.05C14.92 8.7 14.92 8.34 14.87 8L15.55 7.6C16.1 8.35 16.97 8.83 17.97 8.83C19.38 8.83 20.54 7.67 20.54 6.26C20.54 4.85 19.38 3.69 17.97 3.69C16.56 3.69 15.4 4.85 15.4 6.26C15.4 6.71 15.5 7.14 15.68 7.52L15.01 7.9C14.68 7.75 14.35 7.64 14 7.56V6.21C15.16 5.88 16 4.81 16 3.54C16 2.13 14.87 1 13.46 1C12.05 1 10.92 2.13 10.92 3.54C10.92 4.82 11.77 5.89 12.93 6.21V7.58C12.58 7.66 12.24 7.78 11.92 7.94L11.3 7.58C11.5 7.16 11.61 6.7 11.61 6.21C11.61 4.69 10.37 3.45 8.85 3.45C7.33 3.45 6.09 4.69 6.09 6.21C6.09 7.73 7.33 8.97 8.85 8.97C9.74 8.97 10.54 8.58 11.08 7.93L11.73 8.3C11.63 8.66 11.6 9.04 11.6 9.42C11.6 9.8 11.63 10.18 11.72 10.54L9.38 12.04C8.82 11.43 8 11.05 7.08 11.05C5.46 11.05 4.15 12.36 4.15 13.98C4.15 15.6 5.47 16.91 7.09 16.91C8.53 16.91 9.74 15.85 9.95 14.46L12.4 12.84C12.6 13.02 12.81 13.19 13.04 13.34L11.9 14.13C11.39 13.66 10.73 13.38 10 13.38C8.34 13.38 7 14.72 7 16.38C7 18.04 8.34 19.38 10 19.38C11.66 19.38 13 18.04 13 16.38C13 16.1 12.97 15.83 12.91 15.57L14.08 14.76C14.62 15.16 15.3 15.38 16 15.38C16.7 15.38 17.38 15.16 17.92 14.76L19.09 15.57C19.03 15.83 19 16.1 19 16.38C19 18.04 20.34 19.38 22 19.38C23.66 19.38 25 18.04 25 16.38C25 14.72 23.66 13.38 22 13.38C21.27 13.38 20.61 13.66 20.09 14.13L18.96 13.34C19.19 13.19 19.4 13.02 19.59 12.84L22.04 14.46C22.26 15.85 23.47 16.91 24.91 16.91C26.53 16.91 27.85 15.6 27.85 13.98C27.85 12.36 26.54 11.05 24.92 11.05C24 11.05 23.17 11.43 22.62 12.04L20.28 10.54C20.37 10.18 20.4 9.8 20.4 9.42C20.4 9.04 20.37 8.66 20.27 8.3L20.92 7.93C21.46 8.58 22.26 8.97 23.15 8.97C24.67 8.97 25.91 7.73 25.91 6.21C25.91 4.69 24.67 3.45 23.15 3.45C21.63 3.45 20.39 4.69 20.39 6.21C20.39 6.7 20.5 7.16 20.7 7.58L20.08 7.94C19.76 7.78 19.41 7.66 19.07 7.58V6.21C20.23 5.89 21.08 4.82 21.08 3.54C21.08 2.13 19.95 1 18.54 1C17.13 1 16 2.13 16 3.54C16 4.81 16.84 5.88 18 6.21V7.56C17.66 7.64 17.32 7.75 17 7.9L16.32 7.52C16.5 7.14 16.6 6.71 16.6 6.26C16.6 4.85 15.44 3.69 14.03 3.69C12.62 3.69 11.46 4.85 11.46 6.26C11.46 7.67 12.62 8.83 14.03 8.83C15.03 8.83 15.9 8.35 16.45 7.6L17.13 8C17.09 8.34 17.09 8.7 17.13 9.05L16.5 9.39C15.94 8.56 15.03 8.03 13.97 8.03C12.34 8.03 11 9.37 11 11C11 12.63 12.34 13.97 13.97 13.97C14.7 13.97 15.38 13.68 15.89 13.21L17.09 14.12C16.86 14.75 16.86 15.44 17.09 16.07L15.96 16.85C15.44 16.38 14.76 16.08 14 16.08C11.24 16.08 9 18.32 9 21.08V23H23V21.08C23 18.32 20.76 16.08 18 16.08Z" fill="currentColor"/>
                      </svg>
                    </div>
                    <h3 className="about-category-title">Key Achievements</h3>
                  </div>
                  
                  <div className="achievements-container">
                    <Row className="g-3">
                      {[
                        { 
                          number: 1, 
                          title: "3rd Place in Journalism Competition", 
                          details: "Rokan Hulu Regency Level (May 2023)" 
                        },
                        { 
                          number: 2, 
                          title: "3rd Place in Short Film Competition", 
                          details: "Rokan Hulu Regency Level (May 2024)" 
                        },
                        { 
                          number: 3, 
                          title: "3rd Place in OSN Informatics", 
                          details: "Rokan Hulu Regency Level (May 2024)" 
                        },
                        { 
                          number: 4, 
                          title: "Finalist in Indonesian Debate Competition", 
                          details: "Riau Provincial Level (September 2024)" 
                        }
                      ].map((achievement, index) => (
                        <Col sm={6} md={3} key={index}>
                          <div className="achievement-card-static">
                            <div className="achievement-number">{achievement.number}</div>
                            <div className="achievement-content">
                              <h4 className="achievement-title">{achievement.title}</h4>
                              <p className="achievement-details">{achievement.details}</p>
                            </div>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutSection;
