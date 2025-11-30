package com.quickinsure.service;

import com.quickinsure.model.Policy;
import com.quickinsure.repository.PolicyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PolicyService {

    @Autowired
    private PolicyRepository policyRepository;

    public List<Policy> getAllPolicies() {
        return policyRepository.findAll();
    }

    public Policy getPolicyById(@org.springframework.lang.NonNull Long id) {
        return policyRepository.findById(id).orElseThrow(() -> new RuntimeException("Policy not found"));
    }

    public Policy createPolicy(@org.springframework.lang.NonNull Policy policy) {
        return policyRepository.save(policy);
    }

    public Policy updatePolicy(@org.springframework.lang.NonNull Long id, @org.springframework.lang.NonNull Policy policyDetails) {
        Policy policy = getPolicyById(id);
        policy.setPolicyName(policyDetails.getPolicyName());
        policy.setCategory(policyDetails.getCategory());
        policy.setPremiumAmount(policyDetails.getPremiumAmount());
        policy.setCoverageAmount(policyDetails.getCoverageAmount());
        policy.setDescription(policyDetails.getDescription());
        return policyRepository.save(policy);
    }

    public void deletePolicy(@org.springframework.lang.NonNull Long id) {
        policyRepository.deleteById(id);
    }
}
