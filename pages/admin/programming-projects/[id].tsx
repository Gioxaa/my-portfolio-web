import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import AdminLayout from '@/components/AdminLayout';

interface ProgrammingProject {
  _id?: string;
  title: string;
  desc: string;
  img: string;
  tech: string[];
  link?: string;
}

export default function EditProgrammingProject() {
  const [project, setProject] = useState<ProgrammingProject>({
    title: '',
    desc: '',
    img: '',
    tech: [],
    link: ''
  });
  const [techInput, setTechInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const router = useRouter();
  const { id } = router.query;
  const isNewProject = id === 'new';
  
  // Fetch project if editing
  useEffect(() => {
    const fetchProject = async () => {
      if (!id || isNewProject) return;
      
      try {
        setIsLoading(true);
        const res = await fetch(`/api/programming-projects/${id}`);
        
        if (!res.ok) {
          throw new Error('Failed to fetch project');
        }
        
        const data = await res.json();
        setProject(data);
      } catch (error) {
        console.error('Error fetching project:', error);
        setError('Failed to load project. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    
    if (id) {
      fetchProject();
    }
  }, [id, isNewProject]);
  
  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProject(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle tech stack tags
  const handleAddTech = () => {
    if (!techInput.trim()) return;
    
    setProject(prev => ({
      ...prev,
      tech: [...prev.tech, techInput.trim()]
    }));
    setTechInput('');
  };
  
  const handleRemoveTech = (index: number) => {
    setProject(prev => ({
      ...prev,
      tech: prev.tech.filter((_, i) => i !== index)
    }));
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSaving(true);
    
    try {
      const url = isNewProject 
        ? '/api/programming-projects' 
        : `/api/programming-projects/${id}`;
      
      const method = isNewProject ? 'POST' : 'PUT';
      
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(project)
      });
      
      if (!res.ok) {
        throw new Error('Failed to save project');
      }
      
      if (isNewProject) {
        setSuccess('Project created successfully!');
        // Reset form after creating
        setProject({
          title: '',
          desc: '',
          img: '',
          tech: [],
          link: ''
        });
      } else {
        setSuccess('Project updated successfully!');
      }
    } catch (error) {
      console.error('Error saving project:', error);
      setError('Failed to save project. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };
  
  return (
    <AdminLayout title={isNewProject ? 'Add Project' : 'Edit Project'}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{isNewProject ? 'Add Programming Project' : 'Edit Programming Project'}</h2>
        <Button 
          variant="secondary" 
          onClick={() => router.push('/admin/programming-projects')}
        >
          Back to Projects
        </Button>
      </div>
      
      {isLoading ? (
        <p className="text-center py-4">Loading project data...</p>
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
                  value={project.title}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="desc"
                  value={project.desc}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Image/Gradient</Form.Label>
                <Form.Control
                  type="text"
                  name="img"
                  value={project.img}
                  onChange={handleChange}
                  placeholder="linear-gradient(135deg, #0ea5e9, #0284c7)"
                  required
                />
                <Form.Text className="text-muted">
                  Enter a CSS gradient or image URL
                </Form.Text>
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Technologies</Form.Label>
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Add a technology"
                    className="me-2"
                  />
                  <Button onClick={handleAddTech}>Add</Button>
                </div>
                
                <div className="mt-2 d-flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <div key={index} className="bg-light p-2 rounded d-flex align-items-center">
                      {tech}
                      <Button 
                        variant="link" 
                        className="ms-2 p-0 text-danger"
                        onClick={() => handleRemoveTech(index)}
                      >
                        &times;
                      </Button>
                    </div>
                  ))}
                </div>
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Project Link (optional)</Form.Label>
                <Form.Control
                  type="url"
                  name="link"
                  value={project.link}
                  onChange={handleChange}
                  placeholder="https://github.com/username/repository"
                />
              </Form.Group>
              
              <div className="d-flex justify-content-end">
                <Button 
                  variant="primary" 
                  type="submit" 
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : isNewProject ? 'Create Project' : 'Update Project'}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      )}
    </AdminLayout>
  );
}
