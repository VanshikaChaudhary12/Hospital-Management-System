import React, { useState, useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

let showToastFunction = null;

export const showToast = (message, type = 'success') => {
  if (showToastFunction) {
    showToastFunction(message, type);
  }
};

const Toast = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    showToastFunction = (message, type) => {
      const id = Date.now();
      setToasts(prev => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 4000);
    };
  }, []);

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const getIcon = (type) => {
    switch(type) {
      case 'success': return <FaCheckCircle />;
      case 'error': return <FaExclamationCircle />;
      default: return <FaInfoCircle />;
    }
  };

  const getColor = (type) => {
    switch(type) {
      case 'success': return '#2ecc71';
      case 'error': return '#e74c3c';
      default: return '#3498db';
    }
  };

  return (
    <div style={styles.container}>
      {toasts.map(toast => (
        <div key={toast.id} style={{...styles.toast, borderLeft: `4px solid ${getColor(toast.type)}`}}>
          <span style={{...styles.icon, color: getColor(toast.type)}}>{getIcon(toast.type)}</span>
          <span style={styles.message}>{toast.message}</span>
          <button onClick={() => removeToast(toast.id)} style={styles.closeBtn}>
            <FaTimes />
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: { position: 'fixed', top: '80px', right: '20px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '10px' },
  toast: { background: 'white', padding: '1rem 1.5rem', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '300px', animation: 'slideIn 0.3s ease' },
  icon: { fontSize: '1.5rem' },
  message: { flex: 1, color: '#2c3e50', fontWeight: '500' },
  closeBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#7f8c8d', fontSize: '1rem' }
};

export default Toast;
