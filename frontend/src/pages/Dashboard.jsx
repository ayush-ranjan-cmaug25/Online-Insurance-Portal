import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import PolicyCard from '../components/PolicyCard';
import Modal from '../components/Modal';
import Popup from '../components/Popup';

import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [policies, setPolicies] = useState([]);
  const [myPolicies, setMyPolicies] = useState([]);
  const [allUserPolicies, setAllUserPolicies] = useState([]); // For Admin
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('browse'); // browse, my-policies (customer), manage (admin), all-purchases (admin)
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'info' // success, error, info
  });


  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  
  const [currentPolicy, setCurrentPolicy] = useState(null);
  const [currentUserPolicyId, setCurrentUserPolicyId] = useState(null);
  const [currentCancelPolicyId, setCurrentCancelPolicyId] = useState(null);
  
  const [policyFormData, setPolicyFormData] = useState({
    policyName: '',
    description: '',
    premiumAmount: '',
    coverageAmount: ''
  });
  
  const [claimDescription, setClaimDescription] = useState('');

  useEffect(() => {
    document.title = "Dashboard | QuickInsure";
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setUser(storedUser);
    fetchPolicies();
    if (storedUser) {
      if (storedUser.role === 'ROLE_CUSTOMER') {
        fetchMyPolicies(storedUser);
      } else if (storedUser.role === 'ROLE_ADMIN') {
        fetchAllUserPolicies();
      }
    }
  }, []);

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

  const fetchPolicies = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/policies', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPolicies(response.data);
    } catch (error) {
      console.error('Error fetching policies', error);
      showModal('Error', 'Failed to fetch policies. Please try again later.', 'error');
    }
  };

  const fetchMyPolicies = async (currentUser) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/my-policies', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMyPolicies(response.data);
    } catch (error) {
      console.error('Error fetching my policies', error);
    }
  };

  const fetchAllUserPolicies = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/my-policies/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAllUserPolicies(response.data);
    } catch (error) {
      console.error('Error fetching all user policies', error);
    }
  };

  const handlePurchase = (policy) => {
    navigate('/payment', { state: { policyId: policy.policyId, amount: policy.premiumAmount, policyName: policy.policyName } });
  };

  const handleCancelPolicy = (userPolicyId) => {
    setCurrentCancelPolicyId(userPolicyId);
    setIsCancelModalOpen(true);
  };

  const confirmCancelPolicy = async () => {
    if (!currentCancelPolicyId) return;
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:8080/api/my-policies/${currentCancelPolicyId}/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showModal('Success', 'Policy cancelled successfully.', 'success');
      fetchAllUserPolicies();
      setIsCancelModalOpen(false);
    } catch (error) {
      showModal('Error', 'Failed to cancel policy.', 'error');
    }
  };



  const openAddPolicyModal = () => {
    setCurrentPolicy(null);
    setPolicyFormData({
      policyName: '',
      description: '',
      premiumAmount: '',
      coverageAmount: ''
    });
    setIsPolicyModalOpen(true);
  };

  const openEditPolicyModal = (policy) => {
    setCurrentPolicy(policy);
    setPolicyFormData({
      policyName: policy.policyName,
      description: policy.description,
      premiumAmount: policy.premiumAmount,
      coverageAmount: policy.coverageAmount
    });
    setIsPolicyModalOpen(true);
  };

  const handleSavePolicy = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (currentPolicy) {
        // Edit
        await axios.put(`http://localhost:8080/api/policies/${currentPolicy.policyId}`, policyFormData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        showModal('Success', 'Policy updated successfully.', 'success');
      } else {
        // Add
        await axios.post('http://localhost:8080/api/policies', policyFormData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        showModal('Success', 'Policy added successfully.', 'success');
      }
      setIsPolicyModalOpen(false);
      fetchPolicies();
    } catch (error) {
      showModal('Error', 'Failed to save policy.', 'error');
    }
  };

  const openDeleteModal = (policy) => {
    setCurrentPolicy(policy);
    setIsDeleteModalOpen(true);
  };

  const confirmDeletePolicy = async () => {
    if (!currentPolicy) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8080/api/policies/${currentPolicy.policyId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPolicies();
      showModal('Success', 'Policy deleted successfully.', 'success');
      setIsDeleteModalOpen(false);
    } catch (error) {
      showModal('Error', 'Failed to delete policy.', 'error');
    }
  };



  const openClaimModal = (userPolicyId) => {
    setCurrentUserPolicyId(userPolicyId);
    setClaimDescription('');
    setIsClaimModalOpen(true);
  };

  const submitClaim = async (e) => {
    e.preventDefault();
    if (!claimDescription.trim()) return;

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8080/api/claims/file', 
        { userPolicyId: currentUserPolicyId, description: claimDescription },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsClaimModalOpen(false);
      showModal('Success', 'Claim filed successfully! Our team will review it shortly.', 'success');
    } catch (error) {
      showModal('Error', 'Failed to file claim.', 'error');
    }
  };


  if (!user) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center', minHeight: '100vh' }}>
        <div className="glass-card" style={{ padding: '2rem', display: 'inline-block' }}>
          <h2 style={{ color: 'var(--text-primary)' }}>Loading...</h2>
        </div>
      </div>
    );
  }

  // Simple fade-in for tab content
  const tabVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '4rem' }}>
        <Modal 
          isOpen={modalConfig.isOpen}
          onClose={closeModal}
          title={modalConfig.title}
          message={modalConfig.message}
          type={modalConfig.type}
        />


        <Popup 
          isOpen={isPolicyModalOpen} 
          onClose={() => setIsPolicyModalOpen(false)} 
          title={currentPolicy ? "Edit Policy" : "Add New Policy"}
        >
          <form onSubmit={handleSavePolicy}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Policy Name</label>
              <input 
                type="text" 
                className="input-field" 
                value={policyFormData.policyName}
                onChange={(e) => setPolicyFormData({...policyFormData, policyName: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Description</label>
              <textarea 
                className="input-field" 
                rows="3"
                value={policyFormData.description}
                onChange={(e) => setPolicyFormData({...policyFormData, description: e.target.value})}
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Premium Amount (₹)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={policyFormData.premiumAmount}
                  onChange={(e) => setPolicyFormData({...policyFormData, premiumAmount: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Coverage Amount (₹)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={policyFormData.coverageAmount}
                  onChange={(e) => setPolicyFormData({...policyFormData, coverageAmount: e.target.value})}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              {currentPolicy ? "Update Policy" : "Create Policy"}
            </button>
          </form>
        </Popup>


        <Popup 
          isOpen={isDeleteModalOpen} 
          onClose={() => setIsDeleteModalOpen(false)} 
          title="Delete Policy"
        >
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Are you sure you want to delete <strong>{currentPolicy?.policyName}</strong>? This action cannot be undone.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => setIsDeleteModalOpen(false)}
              className="btn-primary btn-outline"
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button 
              onClick={confirmDeletePolicy}
              className="btn-primary"
              style={{ flex: 1, background: '#ff6b6b', border: 'none', color: 'white' }}
            >
              Delete
            </button>
          </div>
        </Popup>


        <Popup 
          isOpen={isCancelModalOpen} 
          onClose={() => setIsCancelModalOpen(false)} 
          title="Cancel Policy"
        >
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Are you sure you want to cancel this policy? This action cannot be undone.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => setIsCancelModalOpen(false)}
              className="btn-primary btn-outline"
              style={{ flex: 1 }}
            >
              No, Keep It
            </button>
            <button 
              onClick={confirmCancelPolicy}
              className="btn-primary"
              style={{ flex: 1, background: '#ff6b6b', border: 'none', color: 'white' }}
            >
              Yes, Cancel Policy
            </button>
          </div>
        </Popup>


        <Popup 
          isOpen={isClaimModalOpen} 
          onClose={() => setIsClaimModalOpen(false)} 
          title="File a Claim"
        >
          <form onSubmit={submitClaim}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Claim Description</label>
              <textarea 
                className="input-field" 
                rows="4"
                placeholder="Please describe the incident and reason for the claim..."
                value={claimDescription}
                onChange={(e) => setClaimDescription(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Submit Claim
            </button>
          </form>
        </Popup>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Welcome back, <span style={{ color: '#D4AF37' }}>{user.fullName}</span></p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => setActiveTab('browse')}
              className={`btn-primary ${activeTab !== 'browse' ? 'btn-outline' : ''}`}
              style={{ fontSize: '0.9rem', padding: '0.75rem 1.5rem', border: activeTab !== 'browse' ? 'none' : '' }}
            >
              Browse Policies
            </button>
            {user.role === 'ROLE_CUSTOMER' && (
              <button 
                onClick={() => setActiveTab('my-policies')}
                className={`btn-primary ${activeTab !== 'my-policies' ? 'btn-outline' : ''}`}
                style={{ fontSize: '0.9rem', padding: '0.75rem 1.5rem', border: activeTab !== 'my-policies' ? 'none' : '' }}
              >
                My Policies
              </button>
            )}
            {user.role === 'ROLE_ADMIN' && (
              <>
                <button 
                  onClick={() => setActiveTab('manage')}
                  className={`btn-primary ${activeTab !== 'manage' ? 'btn-outline' : ''}`}
                  style={{ fontSize: '0.9rem', padding: '0.75rem 1.5rem', border: activeTab !== 'manage' ? 'none' : '' }}
                >
                  Manage Policies
                </button>
                <button 
                  onClick={() => setActiveTab('all-purchases')}
                  className={`btn-primary ${activeTab !== 'all-purchases' ? 'btn-outline' : ''}`}
                  style={{ fontSize: '0.9rem', padding: '0.75rem 1.5rem', border: activeTab !== 'all-purchases' ? 'none' : '' }}
                >
                  All Purchases
                </button>
              </>
            )}
          </div>
        </div>

        {activeTab === 'browse' && (
          <motion.div 
            key="browse"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            className="grid-responsive"
          >
            {policies && policies.map(policy => (
              <PolicyCard key={policy.policyId} policy={policy} onAction={handlePurchase} />
            ))}
          </motion.div>
        )}

        {activeTab === 'my-policies' && (
          <motion.div 
            key="my-policies"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            className="grid-responsive"
          >
            {myPolicies && myPolicies.map(up => (
              <motion.div 
                key={up.userPolicyId} 
                whileHover={{ y: -5 }}
                className="glass-card" 
                style={{ position: 'relative', overflow: 'hidden', maxWidth: '400px', width: '100%' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: up.status === 'ACTIVE' ? '#4CAF50' : '#ff6b6b' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.25rem' }}>{up.policy.policyName}</h3>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '50px', 
                    fontSize: '0.8rem', 
                    fontWeight: 'bold',
                    background: up.status === 'ACTIVE' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 107, 107, 0.2)',
                    color: up.status === 'ACTIVE' ? '#4CAF50' : '#ff6b6b'
                  }}>
                    {up.status}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{up.policy.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <div>
                    <div style={{ color: '#888', marginBottom: '0.2rem' }}>Start Date</div>
                    <div>{up.startDate}</div>
                  </div>
                  <div>
                    <div style={{ color: '#888', marginBottom: '0.2rem' }}>End Date</div>
                    <div>{up.endDate}</div>
                  </div>
                </div>
                {up.status === 'ACTIVE' && (
                  <button 
                    onClick={() => openClaimModal(up.userPolicyId)}
                    className="btn-primary"
                    style={{ width: '100%', padding: '0.75rem', fontSize: '0.9rem' }}
                  >
                    File Claim
                  </button>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'all-purchases' && (
          <motion.div 
            key="all-purchases"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            className="glass-card" 
            style={{ overflowX: 'auto' }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-primary)' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                  <th style={{ padding: '1rem' }}>ID</th>
                  <th style={{ padding: '1rem' }}>User</th>
                  <th style={{ padding: '1rem' }}>Policy</th>
                  <th style={{ padding: '1rem' }}>Start Date</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {allUserPolicies && allUserPolicies.map(up => (
                  <tr key={up.userPolicyId} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>{up.userPolicyId}</td>
                    <td style={{ padding: '1rem' }}>{up.user.fullName} ({up.user.username})</td>
                    <td style={{ padding: '1rem' }}>{up.policy.policyName}</td>
                    <td style={{ padding: '1rem' }}>{up.startDate}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        color: up.status === 'ACTIVE' ? '#4CAF50' : '#ff6b6b',
                        fontWeight: 'bold'
                      }}>
                        {up.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {up.status === 'ACTIVE' && (
                        <button 
                          onClick={() => handleCancelPolicy(up.userPolicyId)}
                          style={{ 
                            background: 'rgba(255, 107, 107, 0.1)', 
                            color: '#ff6b6b', 
                            border: '1px solid rgba(255, 107, 107, 0.3)', 
                            padding: '0.5rem 1rem', 
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {activeTab === 'manage' && (
          <motion.div 
            key="manage"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
          >

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div 
                className="glass-card" 
                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
              >
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '12px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Policies</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{policies?.length || 0}</div>
                </div>
              </div>
              <div 
                className="glass-card" 
                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
              >
                <div style={{ background: 'rgba(76, 175, 80, 0.1)', padding: '1rem', borderRadius: '12px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Purchases</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{allUserPolicies?.length || 0}</div>
                </div>
              </div>
              <div 
                className="glass-card" 
                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
              >
                <div style={{ background: 'rgba(33, 150, 243, 0.1)', padding: '1rem', borderRadius: '12px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2196F3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pending Claims</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>0</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.8rem' }}>Manage Policies</h2>
              <button 
                onClick={openAddPolicyModal}
                className="btn-primary" 
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Add New Policy
              </button>
            </div>

            <div className="grid-responsive">
              {policies && policies.map(policy => (
                <motion.div 
                  key={policy.policyId} 
                  whileHover={{ y: -5 }}
                  className="glass-card" 
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{policy.policyName}</h3>
                      <div style={{ background: 'var(--glass-highlight)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--text-primary)' }}>ID: {policy.policyId}</div>
                    </div>
                    <p style={{ color: '#D4AF37', fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '1rem' }}>₹{policy.premiumAmount} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ year</span></p>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem', lineHeight: '1.6' }}>{policy.description}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                    <button 
                      onClick={() => openEditPolicyModal(policy)}
                      className="btn-primary btn-outline"
                      style={{ flex: 1, padding: '0.75rem', fontSize: '0.9rem' }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => openDeleteModal(policy)}
                      className="btn-primary"
                      style={{ flex: 1, background: 'rgba(255, 107, 107, 0.1)', color: '#ff6b6b', border: '1px solid rgba(255, 107, 107, 0.3)', padding: '0.75rem', fontSize: '0.9rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
    </div>
  );
};

export default Dashboard;
