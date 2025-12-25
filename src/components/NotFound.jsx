import { useLocation } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="page-container">
      <div className="not-found-content">
        <h1>404 - Page Not Found</h1>
        <p>The page <strong>{location.pathname}</strong> does not exist.</p>
        <div style={{ marginTop: '2rem' }}>
          <p>Try one of these pages instead:</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
            <a href="/home" style={styles.link}>Home</a>
            <a href="/aboutus" style={styles.link}>About Us</a>
            <a href="/todos" style={styles.link}>Todos</a>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  link: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.5rem 1.5rem',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'background-color 0.3s ease',
  },
};

export default NotFound;