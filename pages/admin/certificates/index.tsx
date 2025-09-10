import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Table, Button, Card, Modal, Alert } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import AdminLayout from '@/components/AdminLayout';

interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  category: string;
}

export default function Certificates() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [certificateToDelete, setCertificateToDelete] = useState<Certificate | null>(null);
  
  const router = useRouter();
  
  // Fetch certificates
  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('/api/certificates');
        
        if (!res.ok) {
          throw new Error('Failed to fetch certificates');
        }
        
        const data = await res.json();
        setCertificates(data);
      } catch (error) {
        console.error('Error fetching certificates:', error);
        setError('Failed to load certificates. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchCertificates();
  }, []);
  
  // Handle certificate deletion
  const handleDelete = async () => {
    if (!certificateToDelete) return;
    
    try {
      const res = await fetch(`/api/certificates/${certificateToDelete._id}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) {
        throw new Error('Failed to delete certificate');
      }
      
      // Remove from state
      setCertificates(certificates.filter(c => c._id !== certificateToDelete._id));
      setShowDeleteModal(false);
      setCertificateToDelete(null);
    } catch (error) {
      console.error('Error deleting certificate:', error);
      setError('Failed to delete certificate. Please try again.');
    }
  };
  
  // Confirm delete
  const confirmDelete = (certificate: Certificate) => {
    setCertificateToDelete(certificate);
    setShowDeleteModal(true);
  };
  
  return (
    <AdminLayout title="Certificates">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Certificates</h2>
        <Button 
          variant="success" 
          onClick={() => router.push('/admin/certificates/new')}
        >
          <FaPlus className="me-2" /> Add Certificate
        </Button>
      </div>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Card className="shadow">
        <Card.Body>
          {isLoading ? (
            <p className="text-center py-3">Loading certificates...</p>
          ) : certificates.length === 0 ? (
            <p className="text-center py-3">No certificates found. Add your first certificate!</p>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Issuer</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {certificates.map(certificate => (
                  <tr key={certificate._id}>
                    <td>{certificate.title}</td>
                    <td>{certificate.issuer}</td>
                    <td>{certificate.category}</td>
                    <td>{certificate.date}</td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm" 
                        className="me-2"
                        onClick={() => router.push(`/admin/certificates/${certificate._id}`)}
                      >
                        <FaEdit />
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => confirmDelete(certificate)}
                      >
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
      
      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete the certificate "{certificateToDelete?.title}"?
          This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </AdminLayout>
  );
}
