package com.tapdoanmlt.payment.service;
import org.springframework.stereotype.Service;

import com.stripe.Stripe;
import com.stripe.net.StripeResponse;
import com.tapdoanmlt.payment.dto.ProductRequest;

import org.springframework.beans.factory.annotation.Value;

import com.stripe.model.billingportal.Session;
import com.stripe.param.checkout.SessionCreateParams;

@Service
public class PaymentService {

    @Value("${stripe.secretKey}")
    private String secretKey;

    public StripeResponse checkoutProduct(ProductRequest productRequest){
            Stripe.apiKey = secretKey;

            SessionCreateParams.LineItem.PriceData.ProductData productData = 
                SessionCreateParams.LineItem.PriceData.ProductData.builder()
                .setName(productRequest.getName()).build();


            SessionCreateParams.LineItem.PriceData priceData = SessionCreateParams.LineItem.PriceData.builder()
                .setCurrency(productRequest.getCurrency()==null?"VND":productRequest.getCurrency())
                .setUnitAmount(productRequest.getAmount())
                .setProductData(productData)
                .build();
            
            SessionCreateParams.LineItem lineItem = SessionCreateParams.LineItem.builder()
                .setQuantity(productRequest.getQuantity())
                .setPriceData(priceData).builder();

            SessionCreateParams params = SessionCreateParams.builder()
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl("http://localhost:8080/success")
                .setCancelUrl("http://localhost:8080/cancel")
                .addLineItem(lineItem)
                .build();

            Session session = null;

            try {
                session = Session.create(params);
            } catch (StripeException ex) {
                System.err.println(ex.getMessage());
            }
        
            return StripeResponse.builder()
                .status("SUCCESS")
                .message("Payment session created")
                .sessionID(session.getID())
                .sessionUrl(session.getUrl())
                .build()
    }
}
