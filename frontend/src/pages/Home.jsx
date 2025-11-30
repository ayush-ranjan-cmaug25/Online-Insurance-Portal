import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, Lock, ChevronRight, Star } from 'lucide-react';

const Home = () => {
  React.useEffect(() => {
    document.title = "QuickInsure | Premium Life & Asset Protection";
  }, []);

  return (
    <div style={{ overflowX: 'hidden' }}>

      <section style={{ 
        minHeight: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        position: 'relative',
        paddingTop: '80px' // For fixed navbar
      }} className="hero-section">

        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          zIndex: -1
        }} />
        
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
            style={{ flex: '1 1 500px', paddingRight: '2rem', marginBottom: '3rem' }}
          >
            <div className="hero-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--glass-bg)', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
              <Star size={16} fill="#D4AF37" color="#D4AF37" />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Rated #1 in Customer Satisfaction</span>
            </div>
            <h1 className="hero-text">
              Insurance that <br className="hero-break" />
              <span style={{ fontStyle: 'italic', fontFamily: 'serif' }}>Empowers</span> You.
            </h1>
            <p className="hero-description" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
              Experience the future of protection. Instant quotes, seamless claims, and coverage designed for your modern lifestyle.
            </p>
            <div className="hero-buttons" style={{ display: 'flex', gap: '1.5rem' }}>
              {localStorage.getItem('user') ? (
                <Link to="/dashboard" className="btn-primary">
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn-primary">
                    Get Started
                  </Link>
                  <Link to="/login" className="btn-primary btn-outline">
                    Login
                  </Link>
                </>
              )}
            </div>
            
            <div className="hero-stats" style={{ marginTop: '4rem', display: 'flex', gap: '3rem' }}>
              <div>
                <h3 style={{ fontSize: '2rem', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>10k+</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>Active Members</p>
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>98%</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>Claim Approval</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="floating-card-container"
            style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', position: 'relative' }}
          >

            <div className="glass-card floating" style={{ width: '100%', maxWidth: '450px', height: '500px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
               <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '200px', background: 'linear-gradient(180deg, rgba(212, 175, 55, 0.1) 0%, transparent 100%)' }}></div>
               <Shield size={120} color="#D4AF37" strokeWidth={1} style={{ filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.3))' }} />
               <h3 style={{ marginTop: '2rem', fontSize: '1.5rem', color: 'var(--text-primary)' }}>Premium Protection</h3>
               <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '0 2rem', marginTop: '1rem' }}>
                 Your assets deserve the best security. We provide world-class insurance solutions.
               </p>
               

               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 style={{ position: 'absolute', bottom: '8%', left: '5%', background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.8rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 2 }}
               >
                 <div style={{ background: 'rgba(76, 175, 80, 0.2)', padding: '0.5rem', borderRadius: '50%' }}>
                   <Star size={20} color="#4CAF50" />
                 </div>
                 <div>
                   <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status</div>
                   <div style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>Active</div>
                 </div>
               </motion.div>

               <motion.div 
                 animate={{ y: [0, 15, 0] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                 style={{ position: 'absolute', top: '15%', right: '5%', background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.8rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 2 }}
               >
                 <div style={{ background: 'rgba(212, 175, 55, 0.2)', padding: '0.5rem', borderRadius: '50%' }}>
                   <Shield size={20} color="#D4AF37" />
                 </div>
                 <div>
                   <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Coverage</div>
                   <div style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>₹1,000,000</div>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </section>


      <section style={{ padding: '8rem 0', background: 'var(--bg-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Why Choose QuickInsure?</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>We combine cutting-edge technology with human-centric service to deliver an unmatched insurance experience.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
            <FeatureCard 
              icon={<Shield size={32} color="#D4AF37" />}
              title="Comprehensive Coverage"
              desc="From life to property, our policies are crafted to cover every aspect of your life with no hidden clauses."
            />
            <FeatureCard 
              icon={<Zap size={32} color="#D4AF37" />}
              title="Lightning Fast Claims"
              desc="Our AI-driven claims process ensures you get your settlement in minutes, not weeks."
            />
            <FeatureCard 
              icon={<Lock size={32} color="#D4AF37" />}
              title="Bank-Grade Security"
              desc="Your data is encrypted with the highest standards. We prioritize your privacy above all else."
            />
          </div>
        </div>
      </section>


      <section style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'var(--glass-bg)', zIndex: -1, borderTop: '1px solid var(--border-color)' }}></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Ready to secure your future?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem' }}>Join thousands of satisfied customers who trust QuickInsure.</p>
          <Link to="/register" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Get Started Now <ChevronRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card" 
    style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}
  >
    <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>{icon}</div>
    <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1rem' }}>{desc}</p>
  </motion.div>
);

// Helper component for the floating status card
const CheckCircle = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default Home;
