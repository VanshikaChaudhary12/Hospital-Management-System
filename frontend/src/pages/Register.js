import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaUserPlus } from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'patient', phone: '', specialization: '', department: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register(formData);
      navigate(`/${user.role}-dashboard`);
    } catch (error) {
      alert('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <FaUserPlus style={styles.headerIcon} />
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join our healthcare platform</p>
        </div>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <FaUser style={styles.inputIcon} />
            <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={styles.input} />
          </div>
          <div style={styles.inputGroup}>
            <FaEnvelope style={styles.inputIcon} />
            <input type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required style={styles.input} />
          </div>
          <div style={styles.inputGroup}>
            <FaLock style={styles.inputIcon} />
            <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required style={styles.input} />
          </div>
          <div style={styles.inputGroup}>
            <FaPhone style={styles.inputIcon} />
            <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} style={styles.input} />
          </div>
          <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} style={styles.select}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>
          {formData.role === 'doctor' && (
            <>
              <input type="text" placeholder="Specialization" value={formData.specialization} onChange={(e) => setFormData({...formData, specialization: e.target.value})} style={styles.input} />
              <input type="text" placeholder="Department" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} style={styles.input} />
            </>
          )}
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <p style={styles.footer}>Already have an account? <Link to="/login" style={styles.link}>Login here</Link></p>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' },
  card: { background: 'white', padding: '3rem', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', width: '500px', maxWidth: '100%' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  headerIcon: { fontSize: '3rem', color: '#667eea', marginBottom: '1rem' },
  title: { fontSize: '2rem', color: '#2c3e50', marginBottom: '0.5rem' },
  subtitle: { color: '#7f8c8d', fontSize: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  inputGroup: { position: 'relative', display: 'flex', alignItems: 'center' },
  inputIcon: { position: 'absolute', left: '1rem', color: '#667eea', fontSize: '1.2rem', zIndex: 1 },
  input: { width: '100%', padding: '1rem 1rem 1rem 3rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', transition: 'all 0.3s' },
  select: { padding: '1rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', background: 'white' },
  button: { padding: '1rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)' },
  footer: { textAlign: 'center', marginTop: '1.5rem', color: '#7f8c8d' },
  link: { color: '#667eea', textDecoration: 'none', fontWeight: '600' }
};


export default Register;
