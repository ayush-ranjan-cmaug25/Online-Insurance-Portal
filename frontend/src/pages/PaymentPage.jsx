import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { CreditCard, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import Modal from '../components/Modal';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { policyId, amount, policyName } = location.state || {};
  
  const [loading, setLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [modalConfig, setModalConfig] = useState({ isOpen: false, title: '', message: '', type: 'info' });

  useEffect(() => {
    if (!policyId || !amount) {
      navigate('/dashboard');
    }
  }, [policyId, amount, navigate]);

  const handleCardNumberChange = (e) => {

    const rawValue = e.target.value.replace(/\D/g, '');

    const truncatedValue = rawValue.slice(0, 16);

    const formattedValue = truncatedValue.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formattedValue);
  };

  const handleExpiryChange = (e) => {

    const rawValue = e.target.value.replace(/\D/g, '');

    const truncatedValue = rawValue.slice(0, 4);
    
    let formattedValue = truncatedValue;
    if (truncatedValue.length >= 2) {
      formattedValue = truncatedValue.slice(0, 2) + '/' + truncatedValue.slice(2);
    }
    
    setExpiry(formattedValue);
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 3) {
      setCvv(value);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();


    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (cleanCardNumber.length !== 16) {
      setModalConfig({
        isOpen: true,
        title: 'Validation Error',
        message: 'Card number must be exactly 16 digits.',
        type: 'error'
      });
      return;
    }

    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(expiry)) {
      setModalConfig({
        isOpen: true,
        title: 'Validation Error',
        message: 'Expiry date must be in MM/YY format.',
        type: 'error'
      });
      return;
    }

    if (cvv.length !== 3) {
      setModalConfig({
        isOpen: true,
        title: 'Validation Error',
        message: 'CVV must be 3 digits.',
        type: 'error'
      });
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const paymentResponse = await axios.post('http://localhost:8080/api/payment/process', 
        { amount: amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (paymentResponse.data.status === 'SUCCESS') {

        await axios.post('http://localhost:8080/api/my-policies/purchase', 
          { 
            policyId: policyId,
            transactionId: paymentResponse.data.transactionId,
            amount: amount
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        setModalConfig({
          isOpen: true,
          title: 'Payment Successful',
          message: `You have successfully purchased ${policyName}. Transaction ID: ${paymentResponse.data.transactionId}`,
          type: 'success'
        });
      } else {
        throw new Error(paymentResponse.data.message);
      }
    } catch (error) {
      setModalConfig({
        isOpen: true,
        title: 'Payment Failed',
        message: error.response?.data?.message || error.message || 'An error occurred during payment.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setModalConfig({ ...modalConfig, isOpen: false });
    if (modalConfig.type === 'success') {
      navigate('/dashboard');
    }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '4rem', display: 'flex', justifyContent: 'center' }}>
      <Modal 
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{ maxWidth: '500px', width: '100%', padding: '2rem' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Secure Checkout</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Complete your purchase for <span style={{ color: 'var(--accent-gold)' }}>{policyName}</span></p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Total Amount</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>₹{amount}</span>
        </div>

        <form onSubmit={handlePayment}>
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Card Number</label>
            <div style={{ position: 'relative' }}>
              <CreditCard size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                className="input-field" 
                style={{ paddingLeft: '3rem' }}
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={handleCardNumberChange}
                required
                maxLength="19"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Expiry Date</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="MM/YY"
                value={expiry}
                onChange={handleExpiryChange}
                required
                maxLength="5"
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>CVV</label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  className="input-field" 
                  style={{ paddingLeft: '3rem' }}
                  placeholder="123"
                  value={cvv}
                  onChange={handleCvvChange}
                  required
                  maxLength="3"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? 'Processing...' : `Pay ₹${amount}`}
          </button>
          
          <div style={{ textAlign: 'center', marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <Lock size={14} />
            Payments are secure and encrypted
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PaymentPage;
