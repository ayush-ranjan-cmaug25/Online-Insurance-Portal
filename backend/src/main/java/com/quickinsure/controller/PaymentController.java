package com.quickinsure.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @PostMapping("/process")
    public ResponseEntity<?> processPayment(@RequestBody Map<String, Object> paymentRequest) {

        boolean success = true;
        
        Map<String, Object> response = new HashMap<>();
        if (success) {
            response.put("status", "SUCCESS");
            response.put("transactionId", "TXN" + System.currentTimeMillis());
            response.put("message", "Payment processed successfully.");
            return ResponseEntity.ok(response);
        } else {
            response.put("status", "FAILED");
            response.put("message", "Payment failed. Please try again.");
            return ResponseEntity.badRequest().body(response);
        }
    }
}
