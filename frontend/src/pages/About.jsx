import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Globe, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '6rem', position: 'relative' }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
          zIndex: -1,
          filter: 'blur(40px)'
        }} />
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'var(--text-primary)', fontWeight: '800', letterSpacing: '-1px' }}
        >
          About <span style={{ color: '#D4AF37' }}>QuickInsure</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: '1.35rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', lineHeight: '1.7' }}
        >
          We are revolutionizing the insurance industry by combining cutting-edge technology with human-centric values. Our mission is to make protection accessible, transparent, and hassle-free for everyone.
        </motion.p>
      </div>

      {/* Stats */}
      <div className="grid-responsive" style={{ marginBottom: '8rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        {[
          { icon: <Users size={32} />, value: '10k+', label: 'Happy Customers' },
          { icon: <Shield size={32} />, value: '50+', label: 'Insurance Partners' },
          { icon: <Globe size={32} />, value: '24/7', label: 'Global Support' },
          { icon: <Award size={32} />, value: '#1', label: 'Rated Service' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card"
            style={{ textAlign: 'center', padding: '3rem 2rem' }}
          >
            <div style={{ color: '#D4AF37', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', background: 'rgba(212, 175, 55, 0.1)', width: '60px', height: '60px', borderRadius: '50%', alignItems: 'center', margin: '0 auto 1.5rem auto' }}>{stat.icon}</div>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{stat.value}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Mission */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{ 
          padding: '4rem', 
          background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(0,0,0,0) 100%)',
          maxWidth: '1000px',
          margin: '0 auto',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem', opacity: 0.1 }}>
          <Shield size={200} color="#D4AF37" />
        </div>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem', color: 'var(--text-primary)', textAlign: 'center' }}>Our Mission</h2>
        <div style={{ display: 'grid', md: { gridTemplateColumns: '1fr 1fr' }, gap: '2rem' }}>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.15rem', textAlign: 'center' }}>
            At QuickInsure, we believe that insurance shouldn't be complicated. We've built a platform that simplifies the entire process, from browsing policies to filing claims.
            <br /><br />
            Our team of dedicated professionals works tirelessly to ensure that you get the best coverage at the most competitive rates. We are committed to transparency, integrity, and putting our customers first.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
