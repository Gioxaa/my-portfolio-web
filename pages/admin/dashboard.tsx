import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Row, Col, Card } from 'react-bootstrap';
import AdminLayout from '@/components/AdminLayout';
import { FaCode, FaPalette, FaCertificate } from 'react-icons/fa';

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [stats, setStats] = useState({
    programmingProjects: 0,
    designProjects: 0,
    certificates: 0
  });
  
  // Fetch stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [programmingRes, designRes, certificatesRes] = await Promise.all([
          fetch('/api/programming-projects'),
          fetch('/api/design-projects'),
          fetch('/api/certificates')
        ]);
        
        if (programmingRes.ok && designRes.ok && certificatesRes.ok) {
          const programmingData = await programmingRes.json();
          const designData = await designRes.json();
          const certificatesData = await certificatesRes.json();
          
          setStats({
            programmingProjects: programmingData.length,
            designProjects: designData.length,
            certificates: certificatesData.length
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    
    fetchStats();
  }, []);
  
  return (
    <AdminLayout title="Dashboard">
      <h2 className="mb-4">Dashboard</h2>
      
      <Row className="mb-4">
        <Col md={12} className="mb-4">
          <Card bg="dark" text="white" className="shadow">
            <Card.Body>
              <h4>Welcome, {session?.user?.username}!</h4>
              <p className="mb-0">
                This is your portfolio content management system. Use the navigation
                above to manage your portfolio content.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <h4 className="mb-3">Content Overview</h4>
      <Row>
        <Col md={4} className="mb-4">
          <Card bg="primary" text="white" className="shadow h-100">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-0">Programming Projects</h5>
                  <h2 className="mb-0">{stats.programmingProjects}</h2>
                </div>
                <FaCode size={40} opacity={0.8} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card bg="success" text="white" className="shadow h-100">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-0">Design Projects</h5>
                  <h2 className="mb-0">{stats.designProjects}</h2>
                </div>
                <FaPalette size={40} opacity={0.8} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card bg="info" text="white" className="shadow h-100">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-0">Certificates</h5>
                  <h2 className="mb-0">{stats.certificates}</h2>
                </div>
                <FaCertificate size={40} opacity={0.8} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </AdminLayout>
  );
}
