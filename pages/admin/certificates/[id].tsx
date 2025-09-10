import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import AdminLayout from '@/components/AdminLayout';

interface Certificate {
  _id?: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  category: string;
}

export default function EditCertificate() {
  const [certificate, setCertificate] = useState<Certificate>({
    title: '',
    issuer: '',
    date: '',
    imageUrl: '',
    category: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const router = useRouter();
  const { id } = router.query;
  const isNewCertificate = id === 'new';
  
  // Fetch certificate if editing
  useEffect(() => {
    const fetchCertificate = async () => {
      if (!id || isNewCertificate) return;
      
      try {
        setIsLoading(true);
        const res = await fetch(`/api/certificates/${id}`);
        
        if (!res.ok) {
          throw new Error('Failed to fetch certificate');
        }
        
        const data = await res.json();
        setCertificate(data);
      } catch (error) {
        console.error('Error fetching certificate:', error);
        setError('Failed to load certificate. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    
    if (id) {
      fetchCertificate();
    }
  }, [id, isNewCertificate]);
  
  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCertificate(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSaving(true);
    
    try {
      const url = isNewCertificate 
        ? '/api/certificates' 
        : `/api/certificates/${id}`;
      
      const method = isNewCertificate ? 'POST' : 'PUT';
      
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(certificate)
      });
      
      if (!res.ok) {
        throw new Error('Failed to save certificate');
      }
      
      if (isNewCertificate) {
        setSuccess('Certificate created successfully!');
        // Reset form after creating
        setCertificate({
          title: '',
          issuer: '',
          date: '',
          imageUrl: '',
          category: ''
        });
      } else {
        setSuccess('Certificate updated successfully!');
      }
    } catch (error) {
      console.error('Error saving certificate:', error);
      setError('Failed to save certificate. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };
  
  return (
    <AdminLayout title={isNewCertificate ? 'Add Certificate' : 'Edit Certificate'}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{isNewCertificate ? 'Add Certificate' : 'Edit Certificate'}</h2>
        <Button 
          variant="secondary" 
          onClick={() => router.push('/admin/certificates')}
        >
          Back to Certificates
        </Button>
      </div>
      
      {isLoading ? (
        <p className="text-center py-4">Loading certificate data...</p>
      ) : (
        <Card className="shadow">
          <Card.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={certificate.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Advanced Web Development Certification"
                />
              </Form.Group>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Issuer</Form.Label>
                    <Form.Control
                      type="text"
                      name="issuer"
                      value={certificate.issuer}
                      onChange={handleChange}
                      required
                      placeholder="e.g., Coursera, Udemy, etc."
                    />
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date</Form.Label>
                    <Form.Control
                      type="text"
                      name="date"
                      value={certificate.date}
                      onChange={handleChange}
                      required
                      placeholder="e.g., January 2025"
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                      type="text"
                      name="category"
                      value={certificate.category}
                      onChange={handleChange}
                      required
                      placeholder="e.g., Web Development, Security, etc."
                    />
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Image URL</Form.Label>
                    <Form.Control
                      type="text"
                      name="imageUrl"
                      value={certificate.imageUrl}
                      onChange={handleChange}
                      required
                      placeholder="e.g., /images/certificates/cert1.jpg"
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <div className="d-flex justify-content-end">
                <Button 
                  variant="primary" 
                  type="submit" 
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : isNewCertificate ? 'Create Certificate' : 'Update Certificate'}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      )}
    </AdminLayout>
  );
}
