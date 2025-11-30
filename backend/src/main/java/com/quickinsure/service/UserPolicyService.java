package com.quickinsure.service;

import com.quickinsure.model.Policy;
import com.quickinsure.model.User;
import com.quickinsure.model.UserPolicy;
import com.quickinsure.repository.PolicyRepository;
import com.quickinsure.repository.UserPolicyRepository;
import com.quickinsure.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

import com.quickinsure.model.Payment;
import com.quickinsure.repository.PaymentRepository;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class UserPolicyService {

    @Autowired
    private UserPolicyRepository userPolicyRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PolicyRepository policyRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public List<UserPolicy> getUserPolicies(Long userId) {
        return userPolicyRepository.findByUser_UserId(userId);
    }

    @Transactional
    public UserPolicy purchasePolicy(Long userId, Long policyId, String transactionId, BigDecimal amount) {
        java.util.Objects.requireNonNull(userId, "userId must not be null");
        java.util.Objects.requireNonNull(policyId, "policyId must not be null");
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Policy policy = policyRepository.findById(policyId).orElseThrow(() -> new RuntimeException("Policy not found"));

        UserPolicy userPolicy = new UserPolicy();
        userPolicy.setUser(user);
        userPolicy.setPolicy(policy);
        userPolicy.setStartDate(LocalDate.now());
        userPolicy.setEndDate(LocalDate.now().plusYears(1));
        userPolicy.setStatus(UserPolicy.PolicyStatus.ACTIVE);

        UserPolicy savedPolicy = userPolicyRepository.save(userPolicy);

        Payment payment = new Payment();
        payment.setUserPolicy(savedPolicy);
        payment.setAmount(amount);
        payment.setTransactionId(transactionId);
        payment.setStatus(Payment.PaymentStatus.SUCCESS);
        payment.setPaymentDate(LocalDateTime.now());

        paymentRepository.save(payment);

        return savedPolicy;
    }

    public List<UserPolicy> getAllUserPolicies() {
        return userPolicyRepository.findAll();
    }

    public UserPolicy cancelUserPolicy(Long userPolicyId) {
        java.util.Objects.requireNonNull(userPolicyId, "userPolicyId must not be null");
        UserPolicy userPolicy = userPolicyRepository.findById(userPolicyId)
                .orElseThrow(() -> new RuntimeException("Policy not found"));
        userPolicy.setStatus(UserPolicy.PolicyStatus.CANCELLED);
        return userPolicyRepository.save(userPolicy);
    }
}
