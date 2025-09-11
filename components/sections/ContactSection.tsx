import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaEnvelope } from 'react-icons/fa';

const ContactSection: React.FC = () => {
  return (
    <section className="section-fade py-5">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <div className="collaboration-section p-4 p-md-5 position-relative">
              <div className="glow-effect"></div>
              <h2 className="collaboration-title mb-3">Interested in Collaboration?</h2>
              <p className="collaboration-text mb-4">I'm open to internship opportunities, part-time work, and project collaborations</p>
              <div className="d-flex justify-content-center gap-3">
                <Button variant="primary" className="collaboration-btn" href="mailto:reyhanmhd25@gmail.com">
                  <FaEnvelope className="me-2" />
                  Contact Me
                </Button>
                <Button variant="outline-light" className="collaboration-btn" href="/jurnal">
                  View Bug Hunting Journal
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;
