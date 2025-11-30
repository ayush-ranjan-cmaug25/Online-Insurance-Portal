package com.quickinsure.service;

import com.quickinsure.model.Claim;
import com.quickinsure.model.UserPolicy;
import com.quickinsure.repository.ClaimRepository;
import com.quickinsure.repository.UserPolicyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepository claimRepository;

    @Autowired
    private UserPolicyRepository userPolicyRepository;

    public Claim fileClaim(Long userPolicyId, String description) {
        java.util.Objects.requireNonNull(userPolicyId, "userPolicyId must not be null");
        UserPolicy userPolicy = userPolicyRepository.findById(userPolicyId)
                .orElseThrow(() -> new RuntimeException("Policy not found"));

        Claim claim = new Claim();
        claim.setUserPolicy(userPolicy);
        claim.setDescription(description);
        claim.setStatus(Claim.ClaimStatus.PENDING);

        return claimRepository.save(claim);
    }

    public List<Claim> getMyClaims(Long userId) {
        java.util.Objects.requireNonNull(userId, "userId must not be null");
        return claimRepository.findByUserPolicy_User_UserId(userId);
    }
}
