const AboutUs = () => {
  return (
    <div className="page-container">
      <div className="content">
        <h1>This is About Us Page</h1>
        <p>
          This application demonstrates client-side routing using React Router in a Vite-based React application.
        </p>
        <div style={{ marginTop: '2rem', textAlign: 'left', maxWidth: '800px', margin: '2rem auto' }}>
          <h3>Features Implemented:</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li style={{ padding: '0.5rem 0', color: '#2c3e50' }}>
              ✅ Client-side routing with React Router DOM
            </li>
            <li style={{ padding: '0.5rem 0', color: '#2c3e50' }}>
              ✅ SPA behavior without page reloads
            </li>
            <li style={{ padding: '0.5rem 0', color: '#2c3e50' }}>
              ✅ API integration for fetching todos
            </li>
            <li style={{ padding: '0.5rem 0', color: '#2c3e50' }}>
              ✅ Responsive grid layout for todo cards
            </li>
            <li style={{ padding: '0.5rem 0', color: '#2c3e50' }}>
              ✅ 404 error page for invalid routes
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;