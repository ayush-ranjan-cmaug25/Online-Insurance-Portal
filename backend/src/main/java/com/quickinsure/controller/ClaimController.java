package com.quickinsure.controller;

import com.quickinsure.model.Claim;
import com.quickinsure.security.services.UserDetailsImpl;
import com.quickinsure.service.ClaimService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/claims")
public class ClaimController {

    @Autowired
    private ClaimService claimService;

    @PostMapping("/file")
    public Claim fileClaim(@RequestBody Map<String, Object> request) {
        Long userPolicyId = ((Number) request.get("userPolicyId")).longValue();
        String description = (String) request.get("description");
        return claimService.fileClaim(userPolicyId, description);
    }

    @GetMapping("/my-claims")
    public List<Claim> getMyClaims() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return claimService.getMyClaims(userDetails.getId());
    }
}
