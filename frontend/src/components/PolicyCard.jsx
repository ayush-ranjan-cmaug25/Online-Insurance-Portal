import React from 'react';
import { motion } from 'framer-motion';

const PolicyCard = ({ policy, onAction, actionLabel = "Purchase", isAdmin }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass-card"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}
    >
      <div>
        <h3 style={{ marginTop: 0, color: 'var(--text-primary)', fontSize: '1.5rem' }}>{policy.policyName}</h3>
        <p style={{ color: '#D4AF37', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{policy.category?.name || 'General'}</p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{policy.description}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', fontWeight: 'bold', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <span style={{ color: '#D4AF37', fontSize: '1.1rem' }}>₹{policy.premiumAmount} <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>/yr</span></span>
          <span style={{ color: 'var(--text-secondary)' }}>Cover: ₹{policy.coverageAmount}</span>
        </div>
      </div>
      <button 
        onClick={() => onAction(policy)} 
        className="btn-primary" 
        style={{ marginTop: '1.5rem', width: '100%' }}
      >
        {actionLabel}
      </button>
    </motion.div>
  );
};

export default PolicyCard;
