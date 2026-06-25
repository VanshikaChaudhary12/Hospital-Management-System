import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import socket from '../utils/socket';
import { FaUsers, FaUserMd, FaCalendarAlt, FaClock, FaTrash, FaSearch, FaFilter } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchInquiries();
    
    socket.on('appointmentUpdated', () => {
      fetchStats();
    });
  }, []);

  const fetchStats = async () => {
    const { data } = await api.get('/admin/stats');
    setStats(data);
  };

  const fetchUsers = async () => {
    const { data } = await api.get('/admin/users');
    setUsers(data);
  };

  const fetchInquiries = async () => {
    const { data } = await api.get('/inquiries');
    setInquiries(data);
  };

  const deleteUser = async (id) => {
    if (window.confirm('Delete user?')) {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>Admin Dashboard</h1>
        <p style={styles.pageSubtitle}>Manage your hospital system</p>
      </div>
      
      <div style={styles.statsGrid}>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
          <FaUsers style={styles.statIcon} />
          <h3 style={styles.statTitle}>Total Patients</h3>
          <p style={styles.statNumber}>{stats.totalPatients || 0}</p>
        </div>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
          <FaUserMd style={styles.statIcon} />
          <h3 style={styles.statTitle}>Total Doctors</h3>
          <p style={styles.statNumber}>{stats.totalDoctors || 0}</p>
        </div>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
          <FaCalendarAlt style={styles.statIcon} />
          <h3 style={styles.statTitle}>Total Appointments</h3>
          <p style={styles.statNumber}>{stats.totalAppointments || 0}</p>
        </div>
        <div style={{...styles.statCard, background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}>
          <FaClock style={styles.statIcon} />
          <h3 style={styles.statTitle}>Pending</h3>
          <p style={styles.statNumber}>{stats.pendingAppointments || 0}</p>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>User Management</h2>
          <div style={styles.filters}>
            <div style={styles.searchBox}>
              <FaSearch style={styles.searchIcon} />
              <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchInput} />
            </div>
            <div style={styles.filterBox}>
              <FaFilter style={styles.filterIcon} />
              <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} style={styles.filterSelect}>
                <option value="all">All Roles</option>
                <option value="patient">Patients</option>
                <option value="doctor">Doctors</option>
                <option value="admin">Admins</option>
              </select>
            </div>
          </div>
        </div>
        <div style={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user._id}>
                  <td style={styles.nameCell}>
                    <div style={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>
                    {user.name}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone || 'N/A'}</td>
                  <td><span style={{...styles.roleBadge, background: user.role === 'admin' ? '#e74c3c' : user.role === 'doctor' ? '#3498db' : '#2ecc71'}}>{user.role}</span></td>
                  <td>
                    <button onClick={() => deleteUser(user._id)} style={styles.deleteBtn}>
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Inquiries</h2>
        <div style={styles.inquiryList}>
          {inquiries.slice(0, 5).map(inq => (
            <div key={inq._id} style={styles.inquiryCard}>
              <div style={styles.inquiryHeader}>
                <h4 style={styles.inquirySubject}>{inq.subject}</h4>
                <span style={{...styles.statusBadge, background: inq.status === 'new' ? '#f39c12' : inq.status === 'in-progress' ? '#3498db' : '#2ecc71'}}>{inq.status}</span>
              </div>
              <p style={styles.inquiryMessage}>{inq.message}</p>
              <div style={styles.inquiryFooter}>
                <span>{inq.name}</span>
                <span>{inq.email}</span>
                <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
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
  section: { background: 'white', padding: '2rem', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '2rem' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' },
  sectionTitle: { fontSize: '1.75rem', color: '#2c3e50', margin: 0 },
  filters: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  searchBox: { position: 'relative', display: 'flex', alignItems: 'center' },
  searchIcon: { position: 'absolute', left: '1rem', color: '#667eea' },
  searchInput: { padding: '0.75rem 1rem 0.75rem 2.5rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', width: '250px' },
  filterBox: { position: 'relative', display: 'flex', alignItems: 'center' },
  filterIcon: { position: 'absolute', left: '1rem', color: '#667eea', zIndex: 1 },
  filterSelect: { padding: '0.75rem 1rem 0.75rem 2.5rem', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '1rem', background: 'white', cursor: 'pointer' },
  tableContainer: { overflowX: 'auto' },
  nameCell: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  avatar: { width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  roleBadge: { padding: '0.35rem 0.75rem', borderRadius: '15px', color: 'white', fontSize: '0.875rem', fontWeight: '600', textTransform: 'capitalize' },
  deleteBtn: { background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', transition: 'all 0.3s' },
  inquiryList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  inquiryCard: { padding: '1.5rem', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', borderRadius: '12px', borderLeft: '5px solid #667eea', transition: 'transform 0.3s' },
  inquiryHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  inquirySubject: { fontSize: '1.25rem', color: '#2c3e50', margin: 0 },
  statusBadge: { padding: '0.35rem 0.75rem', borderRadius: '15px', color: 'white', fontSize: '0.875rem', fontWeight: '600', textTransform: 'capitalize' },
  inquiryMessage: { color: '#555', marginBottom: '1rem', lineHeight: '1.6' },
  inquiryFooter: { display: 'flex', gap: '1.5rem', fontSize: '0.875rem', color: '#7f8c8d', flexWrap: 'wrap' }
};

export default AdminDashboard;
