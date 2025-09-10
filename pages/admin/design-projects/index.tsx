import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Table, Button, Card, Modal, Alert } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import AdminLayout from '@/components/AdminLayout';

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
}

export default function DesignProjects() {
  const [projects, setProjects] = useState<DesignProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<DesignProject | null>(null);
  
  const router = useRouter();
  
  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('/api/design-projects');
        
        if (!res.ok) {
          throw new Error('Failed to fetch design projects');
        }
        
        const data = await res.json();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching design projects:', error);
        setError('Failed to load design projects. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProjects();
  }, []);
  
  // Handle project deletion
  const handleDelete = async () => {
    if (!projectToDelete) return;
    
    try {
      const res = await fetch(`/api/design-projects/${projectToDelete._id}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) {
        throw new Error('Failed to delete design project');
      }
      
      // Remove from state
      setProjects(projects.filter(p => p._id !== projectToDelete._id));
      setShowDeleteModal(false);
      setProjectToDelete(null);
    } catch (error) {
      console.error('Error deleting design project:', error);
      setError('Failed to delete design project. Please try again.');
    }
  };
  
  // Confirm delete
  const confirmDelete = (project: DesignProject) => {
    setProjectToDelete(project);
    setShowDeleteModal(true);
  };
  
  return (
    <AdminLayout title="Design Projects">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Design Projects</h2>
        <Button 
          variant="success" 
          onClick={() => router.push('/admin/design-projects/new')}
        >
          <FaPlus className="me-2" /> Add Design Project
        </Button>
      </div>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Card className="shadow">
        <Card.Body>
          {isLoading ? (
            <p className="text-center py-3">Loading design projects...</p>
          ) : projects.length === 0 ? (
            <p className="text-center py-3">No design projects found. Add your first project!</p>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(project => (
                  <tr key={project._id}>
                    <td>{project.title}</td>
                    <td>{project.category}</td>
                    <td>{project.client}</td>
                    <td>{project.date}</td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm" 
                        className="me-2"
                        onClick={() => router.push(`/admin/design-projects/${project._id}`)}
                      >
                        <FaEdit />
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => confirmDelete(project)}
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
          Are you sure you want to delete the design project "{projectToDelete?.title}"?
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
