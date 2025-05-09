package com.tapdoanmlt.payment.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import com.tapdoanmlt.payment.dto.ProductRequest;
import com.tapdoanmlt.payment.dto.StripeResponse;

@Service
public class StripeService {
    @Value("${stripe.secretKey}")
    private String secretKey;

    public StripeResponse checkoutMultipleProducts(List<ProductRequest> productRequests) {
        Stripe.apiKey = secretKey;
        List<SessionCreateParams.LineItem> lineItems = new ArrayList<>();
        for (ProductRequest productRequest : productRequests){
            SessionCreateParams.LineItem.PriceData.ProductData productData = SessionCreateParams.LineItem.PriceData.ProductData.builder()
                .setName(productRequest.getName()).build();

            SessionCreateParams.LineItem.PriceData priceData = SessionCreateParams.LineItem.PriceData.builder()
                .setCurrency(productRequest.getCurrency() != null ? productRequest.getCurrency() : "VND")
                .setUnitAmount((long) productRequest.getPrice())
                .setProductData(productData)
                .build();

            SessionCreateParams.LineItem lineItem = SessionCreateParams.LineItem.builder()
                .setPriceData(priceData)
                .setQuantity((long) productRequest.getQuantity())
                .build();
            
            lineItems.add(lineItem);
        }

        try {
            // Tạo Session với nhiều LineItem
            SessionCreateParams params =
                SessionCreateParams.builder()
                    .setMode(SessionCreateParams.Mode.PAYMENT)
                    .setSuccessUrl("http://localhost:8080/success")
                    .setCancelUrl("http://localhost:8080/cancel")
                    .addAllLineItem(lineItems)
                    .build();
    
            Session session = Session.create(params);
    
            return StripeResponse.builder()
                .status("SUCCESS")
                .message("Payment session created successfully")
                .sessionId(session.getId())
                .sessionUrl(session.getUrl())
                .build();
    
        } catch (StripeException e) {
            e.printStackTrace();
            return StripeResponse.builder()
                .status("FAILED")
                .message(e.getMessage())
                .build();
        }
    }
}
