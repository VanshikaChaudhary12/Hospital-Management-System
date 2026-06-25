import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import socket from '../utils/socket';
import { FaCalendarCheck, FaClock, FaCheckCircle, FaTimesCircle, FaUserInjured, FaPrescriptionBottle } from 'react-icons/fa';
import { showToast } from '../components/Toast';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
    
    socket.on('appointmentUpdated', () => {
      fetchAppointments();
    });
  }, []);

  const fetchAppointments = async () => {
    const { data } = await api.get('/appointments');
    setAppointments(data);
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}`, { status });
      fetchAppointments();
      socket.emit('appointmentUpdate', { id, status });
      showToast(`Appointment ${status} successfully`, 'success');
    } catch (error) {
      showToast('Error updating appointment', 'error');
    }
  };

  const updateAppointment = async (id, updates) => {
    try {
      await api.put(`/appointments/${id}`, updates);
      fetchAppointments();
      showToast('Details updated successfully', 'success');
    } catch (error) {
      showToast('Error updating details', 'error');
    }
  };

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    completed: appointments.filter(a => a.status === 'completed').length
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>Doctor Dashboard</h1>
        <p style={styles.pageSubtitle}>Manage your appointments and patient care</p>
      </div>

      <div style={styles.statsGrid}>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
          <FaCalendarCheck style={styles.statIcon} />
          <h3 style={styles.statTitle}>Total</h3>
          <p style={styles.statNumber}>{stats.total}</p>
        </div>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
          <FaClock style={styles.statIcon} />
          <h3 style={styles.statTitle}>Pending</h3>
          <p style={styles.statNumber}>{stats.pending}</p>
        </div>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
          <FaCheckCircle style={styles.statIcon} />
          <h3 style={styles.statTitle}>Confirmed</h3>
          <p style={styles.statNumber}>{stats.confirmed}</p>
        </div>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
          <FaUserInjured style={styles.statIcon} />
          <h3 style={styles.statTitle}>Completed</h3>
          <p style={styles.statNumber}>{stats.completed}</p>
        </div>
      </div>
      
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}><FaCalendarCheck /> My Appointments</h2>
        {appointments.length === 0 ? (
          <div style={styles.emptyState}>
            <FaCalendarCheck style={styles.emptyIcon} />
            <p>No appointments scheduled</p>
          </div>
        ) : (
          <div style={styles.appointmentList}>
            {appointments.map(apt => (
              <div key={apt._id} style={styles.appointmentCard}>
                <div style={styles.appointmentHeader}>
                  <div style={styles.patientInfo}>
                    <div style={styles.patientAvatar}>{apt.patient?.name?.charAt(0).toUpperCase()}</div>
                    <div>
                      <h3 style={styles.patientName}>{apt.patient?.name}</h3>
                      <p style={styles.patientContact}>{apt.patient?.email} | {apt.patient?.phone}</p>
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
                  <strong>Symptoms:</strong>
                  <p>{apt.symptoms}</p>
                </div>
                
                <div style={styles.actions}>
                  {apt.status === 'pending' && (
                    <>
                      <button onClick={() => updateStatus(apt._id, 'confirmed')} style={{...styles.button, background: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)'}}>
                        <FaCheckCircle /> Confirm
                      </button>
                      <button onClick={() => updateStatus(apt._id, 'cancelled')} style={{...styles.button, background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)'}}>
                        <FaTimesCircle /> Cancel
                      </button>
                    </>
                  )}
                  {apt.status === 'confirmed' && (
                    <button onClick={() => updateStatus(apt._id, 'completed')} style={{...styles.button, background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)'}}>
                      <FaCheckCircle /> Mark Complete
                    </button>
                  )}
                </div>
                
                {apt.status === 'confirmed' && (
                  <div style={styles.prescriptionForm}>
                    <h4 style={styles.formTitle}><FaPrescriptionBottle /> Medical Details</h4>
                    <textarea placeholder="Enter diagnosis..." defaultValue={apt.diagnosis} onBlur={(e) => updateAppointment(apt._id, { diagnosis: e.target.value })} style={styles.textarea} />
                    <textarea placeholder="Enter prescription..." defaultValue={apt.prescription} onBlur={(e) => updateAppointment(apt._id, { prescription: e.target.value })} style={styles.textarea} />
                  </div>
                )}

                {apt.status === 'completed' && (apt.diagnosis || apt.prescription) && (
                  <div style={styles.completedDetails}>
                    {apt.diagnosis && (
                      <div style={styles.diagnosisBox}>
                        <strong>Diagnosis:</strong>
                        <p>{apt.diagnosis}</p>
                      </div>
                    )}
                    {apt.prescription && (
                      <div style={styles.prescriptionBox}>
                        <strong><FaPrescriptionBottle /> Prescription:</strong>
                        <p>{apt.prescription}</p>
                      </div>
                    )}
                  </div>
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
  container: { padding: '2rem', maxWidth: '1400px', margin: '0 auto', minHeight: '100vh' },
  header: { marginBottom: '2rem' },
  pageTitle: { fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' },
  pageSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
  statCard: { color: 'white', padding: '2rem', borderRadius: '15px', boxShadow: '0 8px 20px rgba(0,0,0,0.15)', textAlign: 'center', transition: 'transform 0.3s' },
  statIcon: { fontSize: '2.5rem', marginBottom: '1rem', opacity: 0.9 },
  statTitle: { fontSize: '1rem', marginBottom: '0.5rem', opacity: 0.9, textTransform: 'uppercase', letterSpacing: '1px' },
  statNumber: { fontSize: '2.5rem', fontWeight: 'bold', margin: 0 },
  section: { background: 'white', padding: '2rem', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' },
  sectionTitle: { fontSize: '1.75rem', color: '#2c3e50', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  emptyState: { textAlign: 'center', padding: '3rem', color: '#7f8c8d' },
  emptyIcon: { fontSize: '4rem', marginBottom: '1rem', opacity: 0.3 },
  appointmentList: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  appointmentCard: { padding: '2rem', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', borderRadius: '15px', border: '1px solid #e9ecef', transition: 'transform 0.3s' },
  appointmentHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  patientInfo: { display: 'flex', alignItems: 'center', gap: '1rem' },
  patientAvatar: { width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' },
  patientName: { fontSize: '1.5rem', color: '#2c3e50', margin: 0 },
  patientContact: { color: '#7f8c8d', fontSize: '0.95rem', margin: '0.25rem 0 0 0' },
  badge: { padding: '0.5rem 1rem', borderRadius: '20px', color: 'white', fontSize: '0.875rem', fontWeight: '600', textTransform: 'capitalize' },
  appointmentDetails: { display: 'flex', gap: '2rem', marginBottom: '1rem', flexWrap: 'wrap' },
  detailItem: { display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#2c3e50', fontSize: '1rem' },
  detailIcon: { color: '#667eea' },
  symptomsBox: { background: 'white', padding: '1rem', borderRadius: '10px', marginBottom: '1rem', borderLeft: '4px solid #667eea' },
  actions: { display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' },
  button: { padding: '0.75rem 1.5rem', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
  prescriptionForm: { marginTop: '1.5rem', padding: '1.5rem', background: 'white', borderRadius: '10px' },
  formTitle: { marginBottom: '1rem', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  textarea: { width: '100%', padding: '0.875rem', border: '2px solid #e9ecef', borderRadius: '10px', minHeight: '80px', marginBottom: '1rem', fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical' },
  completedDetails: { marginTop: '1rem' },
  diagnosisBox: { background: 'white', padding: '1rem', borderRadius: '10px', marginBottom: '1rem', borderLeft: '4px solid #3498db' },
  prescriptionBox: { background: 'white', padding: '1rem', borderRadius: '10px', borderLeft: '4px solid #2ecc71' }
};

export default DoctorDashboard;
