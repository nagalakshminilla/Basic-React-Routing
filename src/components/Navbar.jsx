import { NavLink } from 'react-router-dom';
import '../App.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>React Router Demo</h2>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink 
              to="/home" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/aboutus" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              About Us
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/todos" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              Todos
            </NavLink>
          </li>
        </ul>
      </div>
      <style jsx>{`
        .navbar {
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
          padding: 1rem 2rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .nav-logo h2 {
          color: white;
          margin: 0;
          font-size: 1.6rem;
          font-weight: 600;
        }
        
        .nav-menu {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 1.5rem;
        }
        
        .nav-item {
          display: inline-block;
        }
        
        .nav-link {
          color: #ecf0f1;
          text-decoration: none;
          font-size: 1.1rem;
          padding: 0.6rem 1.2rem;
          border-radius: 6px;
          transition: all 0.3s ease;
          font-weight: 500;
          display: inline-block;
        }
        
        .nav-link:hover {
          background-color: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }
        
        .nav-link.active {
          background-color: white;
          color: #2c3e50;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        @media (max-width: 768px) {
          .navbar {
            padding: 1rem;
          }
          
          .nav-container {
            flex-direction: column;
            gap: 1rem;
          }
          
          .nav-menu {
            gap: 0.8rem;
          }
          
          .nav-link {
            padding: 0.5rem 0.8rem;
            font-size: 1rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;