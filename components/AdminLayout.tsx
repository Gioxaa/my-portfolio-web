import React, { ReactNode } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { signOut, useSession } from 'next-auth/react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';

interface AdminLayoutProps {
  children: ReactNode;
  title?: string;
}

const AdminLayout = ({ 
  children, 
  title = 'Admin Dashboard'
}: AdminLayoutProps) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const isAuthenticated = status === 'authenticated';
  
  // Handle logout
  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/admin/login');
  };
  
  // If not login page and not authenticated, redirect to login
  if (router.pathname !== '/admin/login' && !isAuthenticated) {
    // Using client-side redirect
    React.useEffect(() => {
      router.replace('/admin/login');
    }, []);
    
    return null;
  }
  
  // Don't show nav on login page
  const showNav = router.pathname !== '/admin/login';
  
  return (
    <>
      <Head>
        <title>{title} - Portfolio CMS</title>
      </Head>
      
      {showNav && (
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="/admin/dashboard">Portfolio CMS</Navbar.Brand>
            <Navbar.Toggle aria-controls="admin-navbar-nav" />
            <Navbar.Collapse id="admin-navbar-nav">
              <Nav className="me-auto">
                <Link href="/admin/dashboard" passHref legacyBehavior>
                  <Nav.Link active={router.pathname === '/admin/dashboard'}>Dashboard</Nav.Link>
                </Link>
                <Link href="/admin/programming-projects" passHref legacyBehavior>
                  <Nav.Link active={router.pathname.includes('/admin/programming-projects')}>
                    Programming Projects
                  </Nav.Link>
                </Link>
                <Link href="/admin/design-projects" passHref legacyBehavior>
                  <Nav.Link active={router.pathname.includes('/admin/design-projects')}>
                    Design Projects
                  </Nav.Link>
                </Link>
                <Link href="/admin/certificates" passHref legacyBehavior>
                  <Nav.Link active={router.pathname.includes('/admin/certificates')}>
                    Certificates
                  </Nav.Link>
                </Link>
              </Nav>
              <Nav>
                <Link href="/" passHref legacyBehavior>
                  <Nav.Link>View Site</Nav.Link>
                </Link>
                <Button 
                  variant="outline-light" 
                  size="sm" 
                  onClick={handleLogout}
                  className="ms-2"
                >
                  Logout
                </Button>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      )}
      
      <Container className="py-3">
        {children}
      </Container>
    </>
  );
};

export default AdminLayout;
