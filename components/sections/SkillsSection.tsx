import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { 
  FaCode, FaShieldAlt, FaBrain, FaFileAlt, FaHtml5, FaCss3Alt, 
  FaJs, FaReact, FaNodeJs, FaNpm, FaDatabase, FaAws, FaPython, 
  FaUbuntu, FaServer, FaGithub, FaLaptopCode
} from 'react-icons/fa';
import { 
  SiMysql, SiMongodb, SiPostgresql, SiMicrosoftword, 
  SiMicrosoftexcel, SiMicrosoftpowerpoint, SiMicrosoftteams, 
  SiCanva, SiAdobephotoshop 
} from 'react-icons/si';

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="section-fade">
      <Container>
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technical abilities I've developed and continue to improve</p>
        
        <Row>
          <Col lg={6} md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-subtle">
              <Card.Body className="d-flex flex-column">
                <div className="text-center mb-3">
                  <FaCode className="skill-icon mb-2" />
                  <h3 className="h4">Programming</h3>
                </div>
                <div className="mb-3 flex-grow-1">
                  <div className="tech-skills-container">
                    <div className="tech-skills-grid">
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaHtml5 />
                        </div>
                        <div className="tech-skill-name">HTML5</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaCss3Alt />
                        </div>
                        <div className="tech-skill-name">CSS3</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaJs />
                        </div>
                        <div className="tech-skill-name">JavaScript</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaReact />
                        </div>
                        <div className="tech-skill-name">React</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaNodeJs />
                        </div>
                        <div className="tech-skill-name">Node.js</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaNpm />
                        </div>
                        <div className="tech-skill-name">npm</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiMysql />
                        </div>
                        <div className="tech-skill-name">MySQL</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaAws />
                        </div>
                        <div className="tech-skill-name">AWS</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaPython />
                        </div>
                        <div className="tech-skill-name">Python</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaUbuntu />
                        </div>
                        <div className="tech-skill-name">Ubuntu</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="24" height="24" fill="currentColor">
                            <path d="M640 264v-16c0-8.84-7.16-16-16-16H344v-40h72c17.67 0 32-14.33 32-32V32c0-17.67-14.33-32-32-32H224c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h72v40H16c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16h104v40H64c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h160c17.67 0 32-14.33 32-32V352c0-17.67-14.33-32-32-32h-56v-40h304v40h-56c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h160c17.67 0 32-14.33 32-32V352c0-17.67-14.33-32-32-32h-56v-40h104c8.84 0 16-7.16 16-16zM256 128V64h128v64H256zm-64 320H96v-64h96v64zm352 0h-96v-64h96v64z"/>
                          </svg>
                        </div>
                        <div className="tech-skill-name">Network</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <FaGithub />
                        </div>
                        <div className="tech-skill-name">Git</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="small text-secondary">Proficient in multiple programming languages and frameworks with focus on web development. Experienced in both frontend and backend technologies with practical application in real projects.</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
          
          <Col lg={6} md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-subtle">
              <Card.Body className="d-flex flex-column">
                <div className="text-center mb-3">
                  <FaShieldAlt className="skill-icon mb-2" />
                  <h3 className="h4">Cybersecurity</h3>
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex flex-wrap mb-3">
                    {['SQL Injection', 'IDOR', 'File Upload Bypass', 'CSRF Token Reuse', 'SSRF', 'Predictive Hash', 'Error Disclosure', 'XSS Attack', 'Security Headers'].map((skill) => (
                      <span key={skill} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <div className="cybersec-skills-container">
                    <Row className="g-3">
                      <Col md={6}>
                        <div className="cybersec-skill-item">
                          <div className="d-flex align-items-center">
                            <div className="cybersec-skill-icon me-3">
                              <FaShieldAlt />
                            </div>
                            <div>
                              <h5 className="h6 mb-1">Vulnerability Assessment</h5>
                              <p className="small mb-0">Identifying and categorizing security vulnerabilities in web applications</p>
                            </div>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="cybersec-skill-item">
                          <div className="d-flex align-items-center">
                            <div className="cybersec-skill-icon me-3">
                              <FaCode />
                            </div>
                            <div>
                              <h5 className="h6 mb-1">Exploit Development</h5>
                              <p className="small mb-0">Creating proof-of-concept exploits for identified vulnerabilities</p>
                            </div>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="cybersec-skill-item">
                          <div className="d-flex align-items-center">
                            <div className="cybersec-skill-icon me-3">
                              <FaServer />
                            </div>
                            <div>
                              <h5 className="h6 mb-1">Server Protection</h5>
                              <p className="small mb-0">Implementing security measures to protect server infrastructure</p>
                            </div>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="cybersec-skill-item">
                          <div className="d-flex align-items-center">
                            <div className="cybersec-skill-icon me-3">
                              <SiMysql />
                            </div>
                            <div>
                              <h5 className="h6 mb-1">Database Security</h5>
                              <p className="small mb-0">Securing database systems against injection and unauthorized access</p>
                            </div>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                  
                  <div className="mt-3">
                    <p className="small text-secondary">I focus on web application security and ethical penetration testing, following responsible disclosure principles when finding security vulnerabilities.</p>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        
        <Row>
          <Col lg={6} md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-subtle">
              <Card.Body className="d-flex flex-column">
                <div className="text-center mb-3">
                  <FaBrain className="skill-icon mb-2" />
                  <h3 className="h4">Prompt Engineering</h3>
                </div>
                
                <div className="prompt-skills-container flex-grow-1">
                  <Row className="g-3">
                    <Col md={6}>
                      <div className="prompt-skill-item">
                        <div className="d-flex align-items-center">
                          <div className="prompt-skill-icon me-3">
                            <FaBrain />
                          </div>
                          <div>
                            <h5 className="h6 mb-1">ChatGPT Prompt Design</h5>
                            <p className="small mb-0">Creating complex prompt structures and optimizing context window usage for better results</p>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="prompt-skill-item">
                        <div className="d-flex align-items-center">
                          <div className="prompt-skill-icon me-3">
                            <FaCode />
                          </div>
                          <div>
                            <h5 className="h6 mb-1">AI Output Optimization</h5>
                            <p className="small mb-0">Designing prompts that generate structured and consistent responses for specific tasks</p>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="prompt-skill-item">
                        <div className="d-flex align-items-center">
                          <div className="prompt-skill-icon me-3">
                            <FaServer />
                          </div>
                          <div>
                            <h5 className="h6 mb-1">Complex Prompt Systems</h5>
                            <p className="small mb-0">Building multi-level instruction systems for advanced AI interactions and workflows</p>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="prompt-skill-item">
                        <div className="d-flex align-items-center">
                          <div className="prompt-skill-icon me-3">
                            <FaLaptopCode />
                          </div>
                          <div>
                            <h5 className="h6 mb-1">AI Task Automation</h5>
                            <p className="small mb-0">Integrating AI models into automated workflows for efficient process execution</p>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
                
                <div className="mt-3">
                  <p className="small text-secondary">Specialized in designing structured AI prompts to extract optimal output from language models like ChatGPT and Gemini. Experienced in developing prompt systems for specific use cases and applications.</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
          
          <Col lg={6} md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-subtle">
              <Card.Body className="d-flex flex-column">
                <div className="text-center mb-3">
                  <FaFileAlt className="skill-icon mb-2" />
                  <h3 className="h4">Microsoft Office & Editing</h3>
                </div>
                <div className="mb-3 flex-grow-1">
                  <div className="tech-skills-container">
                    <div className="tech-skills-grid">
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiMicrosoftword />
                        </div>
                        <div className="tech-skill-name">Word</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiMicrosoftexcel />
                        </div>
                        <div className="tech-skill-name">Excel</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiMicrosoftpowerpoint />
                        </div>
                        <div className="tech-skill-name">PowerPoint</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiMicrosoftteams />
                        </div>
                        <div className="tech-skill-name">Teams</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiCanva />
                        </div>
                        <div className="tech-skill-name">Canva</div>
                      </div>
                      <div className="tech-skill-item">
                        <div className="tech-skill-icon">
                          <SiAdobephotoshop />
                        </div>
                        <div className="tech-skill-name">Photoshop</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="small text-secondary">Proficient in Microsoft Office suite for document creation, data analysis, and presentations. Skilled in using creative editing tools for design and video production.</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SkillsSection;
