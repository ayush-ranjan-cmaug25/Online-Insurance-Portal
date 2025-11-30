import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, message, type = 'info' }) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={48} color="#4CAF50" />;
      case 'error':
        return <AlertCircle size={48} color="#ff6b6b" />;
      default:
        return <AlertCircle size={48} color="#D4AF37" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-card"
            style={{
              maxWidth: '400px',
              width: '90%',
              padding: '2rem',
              textAlign: 'center',
              position: 'relative',
              background: 'var(--glass-bg)',
              border: '1px solid var(--border-color)'
            }}
          >
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >
              <X size={24} />
            </button>

            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              {getIcon()}
            </div>

            <h3 style={{ 
              fontSize: '1.5rem', 
              marginBottom: '1rem', 
              color: 'var(--text-primary)' 
            }}>
              {title}
            </h3>
            
            <p style={{ 
              color: 'var(--text-secondary)', 
              marginBottom: '2rem', 
              lineHeight: '1.6' 
            }}>
              {message}
            </p>

            <button
              onClick={onClose}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
