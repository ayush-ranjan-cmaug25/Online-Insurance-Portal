package com.quickinsure.controller;

import com.quickinsure.model.Policy;
import com.quickinsure.service.PolicyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/policies")
public class PolicyController {

    @Autowired
    PolicyService policyService;

    @GetMapping
    public List<Policy> getAllPolicies() {
        return policyService.getAllPolicies();
    }

    @GetMapping("/{id}")
    public Policy getPolicyById(@PathVariable Long id) {
        java.util.Objects.requireNonNull(id, "id must not be null");
        return policyService.getPolicyById(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public Policy createPolicy(@RequestBody Policy policy) {
        java.util.Objects.requireNonNull(policy, "policy must not be null");
        return policyService.createPolicy(policy);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public Policy updatePolicy(@PathVariable Long id, @RequestBody Policy policyDetails) {
        java.util.Objects.requireNonNull(id, "id must not be null");
        java.util.Objects.requireNonNull(policyDetails, "policyDetails must not be null");
        return policyService.updatePolicy(id, policyDetails);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public void deletePolicy(@PathVariable Long id) {
        java.util.Objects.requireNonNull(id, "id must not be null");
        policyService.deletePolicy(id);
    }
}
