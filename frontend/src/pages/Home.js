import React from 'react';
import HospitalMap from '../components/HospitalMap';
import InquiryForm from '../components/InquiryForm';
import { FaUserMd, FaCalendarCheck, FaHospital, FaAmbulance, FaHeartbeat, FaStethoscope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Welcome to MediCare Hospital</h1>
          <p style={styles.heroSubtitle}>Your Health, Our Priority - Professional Healthcare Management</p>
          <div style={styles.heroButtons}>
            <Link to="/register" style={styles.primaryBtn}>Get Started</Link>
            <Link to="/login" style={styles.secondaryBtn}>Login</Link>
          </div>
        </div>
      </div>

      <div style={styles.features}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Our Services</h2>
          <div style={styles.featureGrid}>
            <div style={styles.featureCard}>
              <FaUserMd style={styles.featureIcon} />
              <h3>Expert Doctors</h3>
              <p>Experienced medical professionals</p>
            </div>
            <div style={styles.featureCard}>
              <FaCalendarCheck style={styles.featureIcon} />
              <h3>Easy Appointments</h3>
              <p>Book appointments online instantly</p>
            </div>
            <div style={styles.featureCard}>
              <FaHospital style={styles.featureIcon} />
              <h3>Modern Facilities</h3>
              <p>State-of-the-art medical equipment</p>
            </div>
            <div style={styles.featureCard}>
              <FaAmbulance style={styles.featureIcon} />
              <h3>24/7 Emergency</h3>
              <p>Round the clock emergency services</p>
            </div>
            <div style={styles.featureCard}>
              <FaHeartbeat style={styles.featureIcon} />
              <h3>Health Monitoring</h3>
              <p>Track your medical history</p>
            </div>
            <div style={styles.featureCard}>
              <FaStethoscope style={styles.featureIcon} />
              <h3>Specialized Care</h3>
              <p>Multiple departments & specialists</p>
            </div>
          </div>
        </div>
      </div>

      <HospitalMap />
      <InquiryForm />
      
      <footer style={styles.footer}>
        <p>&copy; 2024 MediCare Hospital Management System. All rights reserved.</p>
      </footer>
    </div>
  );
};

const styles = {
  hero: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '6rem 2rem', textAlign: 'center', minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  heroContent: { maxWidth: '800px' },
  heroTitle: { fontSize: '3.5rem', marginBottom: '1rem', fontWeight: '700', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' },
  heroSubtitle: { fontSize: '1.5rem', marginBottom: '2rem', opacity: 0.95 },
  heroButtons: { display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' },
  primaryBtn: { padding: '1rem 2.5rem', background: 'white', color: '#667eea', borderRadius: '50px', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.2)', transition: 'all 0.3s' },
  secondaryBtn: { padding: '1rem 2.5rem', background: 'transparent', color: 'white', border: '2px solid white', borderRadius: '50px', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem', transition: 'all 0.3s' },
  features: { padding: '4rem 2rem', background: 'white' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#2c3e50' },
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' },
  featureCard: { padding: '2rem', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', borderRadius: '15px', textAlign: 'center', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', transition: 'transform 0.3s' },
  featureIcon: { fontSize: '3rem', color: '#667eea', marginBottom: '1rem' },
  footer: { background: '#2c3e50', color: 'white', padding: '2rem', textAlign: 'center' }
};


export default Home;
