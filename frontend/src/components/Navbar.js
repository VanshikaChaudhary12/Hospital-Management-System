import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaHospital, FaUserMd, FaSignOutAlt, FaHome } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          <FaHospital style={styles.icon} />
          <span>MediCare HMS</span>
        </Link>
        <div style={styles.links}>
          <Link to="/" style={styles.link}>
            <FaHome style={styles.linkIcon} /> Home
          </Link>
          {user ? (
            <>
              <Link to={`/${user.role}-dashboard`} style={styles.dashboardLink}>
                <FaUserMd style={styles.linkIcon} /> Dashboard
              </Link>
              <div style={styles.userInfo}>
                <div style={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>
                <span style={styles.userName}>{user.name}</span>
                <span style={styles.userRole}>({user.role})</span>
              </div>
              <button onClick={handleLogout} style={styles.button}>
                <FaSignOutAlt style={styles.linkIcon} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.loginLink}>Login</Link>
              <Link to="/register" style={styles.registerLink}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '1rem 0', color: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
  container: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem' },
  logo: { fontSize: '1.75rem', fontWeight: 'bold', color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  icon: { fontSize: '2rem' },
  links: { display: 'flex', gap: '1.5rem', alignItems: 'center' },
  link: { color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '6px', transition: 'all 0.3s', background: 'rgba(255,255,255,0.1)' },
  dashboardLink: { color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '6px', background: 'rgba(255,255,255,0.2)' },
  loginLink: { color: 'white', textDecoration: 'none', padding: '0.5rem 1.5rem', borderRadius: '6px', border: '2px solid white' },
  registerLink: { color: '#667eea', textDecoration: 'none', padding: '0.5rem 1.5rem', borderRadius: '6px', background: 'white', fontWeight: '600' },
  linkIcon: { fontSize: '1rem' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.15)', padding: '0.5rem 1rem', borderRadius: '25px' },
  avatar: { width: '35px', height: '35px', borderRadius: '50%', background: 'white', color: '#667eea', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.1rem' },
  userName: { color: 'white', fontWeight: '500' },
  userRole: { color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem' },
  button: { background: 'rgba(231, 76, 60, 0.9)', color: 'white', border: 'none', padding: '0.5rem 1.25rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', transition: 'all 0.3s' }
};


export default Navbar;
