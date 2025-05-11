package com.tapdoanmlt.payment.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tapdoanmlt.payment.dto.ProductRequest;
import com.tapdoanmlt.payment.dto.StripeResponse;
import com.tapdoanmlt.payment.service.StripeService;


@RestController
@RequestMapping("/api/v1/payment")
public class ProductCheckoutController {
    private final StripeService stripeService;

    public ProductCheckoutController(StripeService stripeService){
        this.stripeService = stripeService;
    }

    @PostMapping("/checkout")
    public ResponseEntity<StripeResponse> checkoutMultipleProducts (@RequestBody List<ProductRequest> productRequests) {
        StripeResponse response = stripeService.checkoutMultipleProducts(productRequests);
        if (response.getStatus().equals("SUCCESS")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}
