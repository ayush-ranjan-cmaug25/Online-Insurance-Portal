import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, MapPin, Send, Phone } from 'lucide-react';
import Modal from '../components/Modal';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  });

  const showModal = (title, message, type = 'info') => {
    setModalConfig({
      isOpen: true,
      title,
      message,
      type
    });
  };

  const closeModal = () => {
    setModalConfig(prev => ({ ...prev, isOpen: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    showModal('Message Sent', 'Thank you for your message! We will get back to you soon.', 'success');
    setFormState({ name: '', email: '', message: '' });
  };

  const team = [
    { name: 'Ayush Ranjan', email: 'ayushranjan2402@gmail.com', role: 'Lead Developer' },
    { name: 'Isha Puranik', email: 'puranikisha@gmail.com', role: 'Backend Developer' },
    { name: 'Heramb Shinde', email: 'herambshinde@gmail.com', role: 'Frontend Developer' }
  ];

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '4rem' }}>
      <Modal 
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '5rem' }}
      >
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Contact <span style={{ color: '#D4AF37' }}>Us</span></h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>We'd love to hear from you. Reach out to our team or visit our office.</p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '6rem' }}>
        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card"
          style={{ padding: '2.5rem' }}
        >
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Get in Touch</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Name</label>
              <input 
                type="text" 
                className="input-field" 
                value={formState.name}
                onChange={(e) => setFormState({...formState, name: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
              <input 
                type="email" 
                className="input-field" 
                value={formState.email}
                onChange={(e) => setFormState({...formState, email: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Message</label>
              <textarea 
                className="input-field" 
                rows="4"
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                required
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card"
            style={{ padding: '2.5rem', flex: 1 }}
          >
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Contact Info</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '0.8rem', borderRadius: '50%' }}>
                  <MapPin size={24} color="#D4AF37" />
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Address</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>CDAC, Mumbai, Maharashtra, India</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '0.8rem', borderRadius: '50%' }}>
                  <Mail size={24} color="#D4AF37" />
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>contact@quickinsure.com</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '0.8rem', borderRadius: '50%' }}>
                  <Phone size={24} color="#D4AF37" />
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Phone</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>+91 123 456 7890</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-primary)', textAlign: 'center' }}>Meet Our Team</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
        {team.map((member, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card"
            style={{ 
              textAlign: 'center', 
              padding: '3rem 2rem', 
              flex: '1 1 350px',
              maxWidth: '450px'
            }}
            whileHover={{ y: -10 }}
          >
            <div style={{ 
              width: '120px', 
              height: '120px', 
              background: 'rgba(212, 175, 55, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
              border: '2px solid rgba(212, 175, 55, 0.3)'
            }}>
              <User size={56} color="#D4AF37" />
            </div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{member.name}</h3>
            <p style={{ color: '#D4AF37', marginBottom: '1.5rem', fontWeight: '500', fontSize: '1.1rem' }}>{member.role}</p>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
              <Mail size={18} />
              <a href={`mailto:${member.email}`} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1rem' }}>{member.email}</a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Contact;
