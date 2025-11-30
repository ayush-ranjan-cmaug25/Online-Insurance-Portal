package com.quickinsure.controller;

import com.quickinsure.model.UserPolicy;
import com.quickinsure.service.UserPolicyService;
import com.quickinsure.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/my-policies")
public class UserPolicyController {

    @Autowired
    UserPolicyService userPolicyService;

    @GetMapping
    public List<UserPolicy> getMyPolicies() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        java.util.Objects.requireNonNull(userDetails.getId(), "userId must not be null");
        return userPolicyService.getUserPolicies(userDetails.getId());
    }

    @PostMapping("/purchase")
    public UserPolicy purchasePolicy(@RequestBody Map<String, Object> request) {
        Long policyId = ((Number) request.get("policyId")).longValue();
        String transactionId = (String) request.get("transactionId");
        java.math.BigDecimal amount = new java.math.BigDecimal(request.get("amount").toString());
        
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        java.util.Objects.requireNonNull(userDetails.getId(), "userId must not be null");
        java.util.Objects.requireNonNull(policyId, "policyId must not be null");

        return userPolicyService.purchasePolicy(userDetails.getId(), policyId, transactionId, amount);
    }

    @GetMapping("/all")
    public List<UserPolicy> getAllUserPolicies() {
        return userPolicyService.getAllUserPolicies();
    }

    @PutMapping("/{id}/cancel")
    public UserPolicy cancelPolicy(@PathVariable Long id) {
        java.util.Objects.requireNonNull(id, "id must not be null");
        return userPolicyService.cancelUserPolicy(id);
    }
}
