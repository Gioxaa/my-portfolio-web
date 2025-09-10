import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import AdminLayout from '@/components/AdminLayout';

interface DesignProject {
  _id?: string;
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

export default function EditDesignProject() {
  const [project, setProject] = useState<DesignProject>({
    title: '',
    desc: '',
    category: '',
    tools: [],
    color: '#0ea5e9',
    image: '',
    date: '',
    client: '',
    detailedDesc: '',
    features: []
  });
  
  const [toolInput, setToolInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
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
        const res = await fetch(`/api/design-projects/${id}`);
        
        if (!res.ok) {
          throw new Error('Failed to fetch design project');
        }
        
        const data = await res.json();
        setProject(data);
      } catch (error) {
        console.error('Error fetching design project:', error);
        setError('Failed to load design project. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    
    if (id) {
      fetchProject();
    }
  }, [id, isNewProject]);
  
  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProject(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle tools
  const handleAddTool = () => {
    if (!toolInput.trim()) return;
    
    setProject(prev => ({
      ...prev,
      tools: [...prev.tools, toolInput.trim()]
    }));
    setToolInput('');
  };
  
  const handleRemoveTool = (index: number) => {
    setProject(prev => ({
      ...prev,
      tools: prev.tools.filter((_, i) => i !== index)
    }));
  };
  
  // Handle features
  const handleAddFeature = () => {
    if (!featureInput.trim()) return;
    
    setProject(prev => ({
      ...prev,
      features: [...prev.features, featureInput.trim()]
    }));
    setFeatureInput('');
  };
  
  const handleRemoveFeature = (index: number) => {
    setProject(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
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
        ? '/api/design-projects' 
        : `/api/design-projects/${id}`;
      
      const method = isNewProject ? 'POST' : 'PUT';
      
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(project)
      });
      
      if (!res.ok) {
        throw new Error('Failed to save design project');
      }
      
      if (isNewProject) {
        setSuccess('Design project created successfully!');
        // Reset form after creating
        setProject({
          title: '',
          desc: '',
          category: '',
          tools: [],
          color: '#0ea5e9',
          image: '',
          date: '',
          client: '',
          detailedDesc: '',
          features: []
        });
      } else {
        setSuccess('Design project updated successfully!');
      }
    } catch (error) {
      console.error('Error saving design project:', error);
      setError('Failed to save design project. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };
  
  return (
    <AdminLayout title={isNewProject ? 'Add Design Project' : 'Edit Design Project'}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{isNewProject ? 'Add Design Project' : 'Edit Design Project'}</h2>
        <Button 
          variant="secondary" 
          onClick={() => router.push('/admin/design-projects')}
        >
          Back to Design Projects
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
              <Row>
                <Col md={6}>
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
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Category</Form.Label>
                    <Form.Control
                      type="text"
                      name="category"
                      value={project.category}
                      onChange={handleChange}
                      required
                      placeholder="e.g., UI/UX, Graphic Design, etc."
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group className="mb-3">
                <Form.Label>Short Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="desc"
                  value={project.desc}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Detailed Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="detailedDesc"
                  value={project.detailedDesc}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Client</Form.Label>
                    <Form.Control
                      type="text"
                      name="client"
                      value={project.client}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date</Form.Label>
                    <Form.Control
                      type="text"
                      name="date"
                      value={project.date}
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
                    <Form.Label>Color</Form.Label>
                    <Form.Control
                      type="color"
                      name="color"
                      value={project.color}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Image URL</Form.Label>
                    <Form.Control
                      type="text"
                      name="image"
                      value={project.image}
                      onChange={handleChange}
                      required
                      placeholder="e.g., /images/poster/project.png"
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group className="mb-3">
                <Form.Label>Tools Used</Form.Label>
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    value={toolInput}
                    onChange={(e) => setToolInput(e.target.value)}
                    placeholder="Add a tool"
                    className="me-2"
                  />
                  <Button onClick={handleAddTool}>Add</Button>
                </div>
                
                <div className="mt-2 d-flex flex-wrap gap-2">
                  {project.tools.map((tool, index) => (
                    <div key={index} className="bg-light p-2 rounded d-flex align-items-center">
                      {tool}
                      <Button 
                        variant="link" 
                        className="ms-2 p-0 text-danger"
                        onClick={() => handleRemoveTool(index)}
                      >
                        &times;
                      </Button>
                    </div>
                  ))}
                </div>
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Features</Form.Label>
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    placeholder="Add a feature"
                    className="me-2"
                  />
                  <Button onClick={handleAddFeature}>Add</Button>
                </div>
                
                <div className="mt-2 d-flex flex-wrap gap-2">
                  {project.features.map((feature, index) => (
                    <div key={index} className="bg-light p-2 rounded d-flex align-items-center">
                      {feature}
                      <Button 
                        variant="link" 
                        className="ms-2 p-0 text-danger"
                        onClick={() => handleRemoveFeature(index)}
                      >
                        &times;
                      </Button>
                    </div>
                  ))}
                </div>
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
