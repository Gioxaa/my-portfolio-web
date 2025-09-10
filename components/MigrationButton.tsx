import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';

const MigrationButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleMigration = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/migrate-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setResult(data);
      } else {
        setError(data.message || 'Migration failed');
      }
    } catch (err) {
      setError('Error during migration');
      console.error('Migration error:', err);
    } finally {
      setIsLoading(false);
      setShowModal(true);
    }
  };

  return (
    <>
      <Button 
        variant="warning" 
        onClick={handleMigration} 
        disabled={isLoading}
        className="mb-3"
      >
        {isLoading ? 'Migrating data...' : 'Migrate Portfolio Data to Database'}
      </Button>
      
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {error ? 'Migration Error' : 'Migration Result'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error ? (
            <div className="text-danger">{error}</div>
          ) : result ? (
            <div>
              <p className="text-success">{result.message}</p>
              <p>Data migrated:</p>
              <ul>
                <li>Programming Projects: {result.counts.programmingProjects}</li>
                <li>Design Projects: {result.counts.designProjects}</li>
                <li>Certificates: {result.counts.certificates}</li>
              </ul>
            </div>
          ) : null}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default MigrationButton;
