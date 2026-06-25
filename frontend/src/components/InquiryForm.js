import React, { useState } from 'react';
import api from '../utils/api';
import { FaEnvelope, FaUser, FaPhone, FaPaperPlane } from 'react-icons/fa';
import { showToast } from './Toast';

const InquiryForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/inquiries', formData);
      showToast('Inquiry submitted successfully! We will get back to you soon.', 'success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      showToast('Error submitting inquiry. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Get In Touch</h2>
          <p style={styles.subtitle}>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formRow}>
            <div style={styles.inputGroup}>
              <FaUser style={styles.inputIcon} />
              <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <FaEnvelope style={styles.inputIcon} />
              <input type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required style={styles.input} />
            </div>
          </div>
          <div style={styles.formRow}>
            <div style={styles.inputGroup}>
              <FaPhone style={styles.inputIcon} />
              <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <input type="text" placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required style={styles.input} />
            </div>
          </div>
          <textarea placeholder="Your Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required style={styles.textarea} />
          <button type="submit" disabled={loading} style={styles.button}>
            <FaPaperPlane style={styles.buttonIcon} />
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  wrapper: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '4rem 2rem' },
  container: { maxWidth: '900px', margin: '0 auto', background: 'white', padding: '3rem', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' },
  header: { textAlign: 'center', marginBottom: '2.5rem' },
  title: { fontSize: '2.5rem', color: '#2c3e50', marginBottom: '1rem' },
  subtitle: { color: '#7f8c8d', fontSize: '1.1rem', lineHeight: '1.6' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  inputGroup: { position: 'relative', display: 'flex', alignItems: 'center' },
  inputIcon: { position: 'absolute', left: '1rem', color: '#667eea', fontSize: '1.2rem', zIndex: 1 },
  input: { width: '100%', padding: '1rem 1rem 1rem 3rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', transition: 'all 0.3s' },
  textarea: { padding: '1rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', minHeight: '150px', resize: 'vertical', fontFamily: 'inherit' },
  button: { padding: '1.25rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)', transition: 'all 0.3s' },
  buttonIcon: { fontSize: '1.2rem' }
};


export default InquiryForm;
