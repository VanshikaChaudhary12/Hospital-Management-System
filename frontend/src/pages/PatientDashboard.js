import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import socket from '../utils/socket';
import { FaCalendarPlus, FaCalendarCheck, FaUserMd, FaClock, FaNotesMedical, FaPrescription } from 'react-icons/fa';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ doctor: '', date: '', time: '', symptoms: '' });

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
    
    socket.on('appointmentUpdated', () => {
      fetchAppointments();
    });
  }, []);

  const fetchAppointments = async () => {
    const { data } = await api.get('/appointments');
    setAppointments(data);
  };

  const fetchDoctors = async () => {
    const { data } = await api.get('/doctors');
    setDoctors(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/appointments', formData);
    setShowForm(false);
    setFormData({ doctor: '', date: '', time: '', symptoms: '' });
    fetchAppointments();
    socket.emit('appointmentUpdate', { type: 'new' });
  };

  const cancelAppointment = async (id) => {
    if (window.confirm('Cancel this appointment?')) {
      await api.put(`/appointments/${id}`, { status: 'cancelled' });
      fetchAppointments();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>Patient Dashboard</h1>
        <p style={styles.pageSubtitle}>Manage your appointments and health records</p>
      </div>
      
      <button onClick={() => setShowForm(!showForm)} style={styles.addButton}>
        <FaCalendarPlus style={styles.buttonIcon} />
        {showForm ? 'Cancel' : 'Book New Appointment'}
      </button>

      {showForm && (
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}><FaCalendarCheck /> Book New Appointment</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}><FaUserMd /> Select Doctor</label>
              <select value={formData.doctor} onChange={(e) => setFormData({...formData, doctor: e.target.value})} required style={styles.input}>
                <option value="">Choose a doctor...</option>
                {doctors.map(doc => (
                  <option key={doc._id} value={doc._id}>
                    Dr. {doc.name} {doc.specialization ? `- ${doc.specialization}` : ''}
                  </option>
                ))}
              </select>
            </div>
            <div style={styles.formRow}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Date</label>
                <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required style={styles.input} min={new Date().toISOString().split('T')[0]} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}><FaClock /> Time</label>
                <input type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} required style={styles.input} />
              </div>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}><FaNotesMedical /> Symptoms</label>
              <textarea placeholder="Describe your symptoms..." value={formData.symptoms} onChange={(e) => setFormData({...formData, symptoms: e.target.value})} required style={styles.textarea} />
            </div>
            <button type="submit" style={styles.submitButton}>Confirm Booking</button>
          </form>
        </div>
      )}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}><FaCalendarCheck /> My Appointments</h2>
        {appointments.length === 0 ? (
          <div style={styles.emptyState}>
            <FaCalendarCheck style={styles.emptyIcon} />
            <p>No appointments yet. Book your first appointment!</p>
          </div>
        ) : (
          <div style={styles.appointmentList}>
            {appointments.map(apt => (
              <div key={apt._id} style={styles.appointmentCard}>
                <div style={styles.appointmentHeader}>
                  <div style={styles.doctorInfo}>
                    <div style={styles.doctorAvatar}>{apt.doctor?.name?.charAt(0).toUpperCase()}</div>
                    <div>
                      <h3 style={styles.doctorName}>Dr. {apt.doctor?.name}</h3>
                      {apt.doctor?.specialization && <p style={styles.specialization}>{apt.doctor.specialization}</p>}
                    </div>
                  </div>
                  <span style={{...styles.badge, background: apt.status === 'confirmed' ? '#2ecc71' : apt.status === 'pending' ? '#f39c12' : apt.status === 'completed' ? '#3498db' : '#95a5a6'}}>
                    {apt.status}
                  </span>
                </div>
                <div style={styles.appointmentDetails}>
                  <div style={styles.detailItem}>
                    <FaCalendarCheck style={styles.detailIcon} />
                    <span>{new Date(apt.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <FaClock style={styles.detailIcon} />
                    <span>{apt.time}</span>
                  </div>
                </div>
                <div style={styles.symptomsBox}>
                  <strong><FaNotesMedical /> Symptoms:</strong>
                  <p>{apt.symptoms}</p>
                </div>
                {apt.diagnosis && (
                  <div style={styles.diagnosisBox}>
                    <strong>Diagnosis:</strong>
                    <p>{apt.diagnosis}</p>
                  </div>
                )}
                {apt.prescription && (
                  <div style={styles.prescriptionBox}>
                    <strong><FaPrescription /> Prescription:</strong>
                    <p>{apt.prescription}</p>
                  </div>
                )}
                {apt.status === 'pending' && (
                  <button onClick={() => cancelAppointment(apt._id)} style={styles.cancelButton}>Cancel Appointment</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh' },
  header: { marginBottom: '2rem' },
  pageTitle: { fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' },
  pageSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem' },
  addButton: { padding: '1rem 2rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', marginBottom: '2rem', fontSize: '1.1rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)', transition: 'all 0.3s' },
  buttonIcon: { fontSize: '1.2rem' },
  formCard: { background: 'white', padding: '2rem', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '2rem' },
  formTitle: { fontSize: '1.75rem', color: '#2c3e50', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  label: { fontWeight: '600', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  input: { padding: '0.875rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', transition: 'all 0.3s' },
  textarea: { padding: '0.875rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', minHeight: '100px', resize: 'vertical', fontFamily: 'inherit' },
  submitButton: { padding: '1rem', background: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600', boxShadow: '0 4px 15px rgba(46, 204, 113, 0.4)', transition: 'all 0.3s' },
  section: { background: 'white', padding: '2rem', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' },
  sectionTitle: { fontSize: '1.75rem', color: '#2c3e50', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  emptyState: { textAlign: 'center', padding: '3rem', color: '#7f8c8d' },
  emptyIcon: { fontSize: '4rem', marginBottom: '1rem', opacity: 0.3 },
  appointmentList: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  appointmentCard: { padding: '2rem', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', borderRadius: '15px', border: '1px solid #e9ecef', transition: 'transform 0.3s, box-shadow 0.3s' },
  appointmentHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  doctorInfo: { display: 'flex', alignItems: 'center', gap: '1rem' },
  doctorAvatar: { width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' },
  doctorName: { fontSize: '1.5rem', color: '#2c3e50', margin: 0 },
  specialization: { color: '#7f8c8d', fontSize: '0.95rem', margin: '0.25rem 0 0 0' },
  badge: { padding: '0.5rem 1rem', borderRadius: '20px', color: 'white', fontSize: '0.875rem', fontWeight: '600', textTransform: 'capitalize' },
  appointmentDetails: { display: 'flex', gap: '2rem', marginBottom: '1rem', flexWrap: 'wrap' },
  detailItem: { display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#2c3e50', fontSize: '1rem' },
  detailIcon: { color: '#667eea' },
  symptomsBox: { background: 'white', padding: '1rem', borderRadius: '10px', marginTop: '1rem', borderLeft: '4px solid #667eea' },
  diagnosisBox: { background: 'white', padding: '1rem', borderRadius: '10px', marginTop: '1rem', borderLeft: '4px solid #3498db' },
  prescriptionBox: { background: 'white', padding: '1rem', borderRadius: '10px', marginTop: '1rem', borderLeft: '4px solid #2ecc71' },
  cancelButton: { marginTop: '1rem', padding: '0.75rem 1.5rem', background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.3s' }
};

export default PatientDashboard;
