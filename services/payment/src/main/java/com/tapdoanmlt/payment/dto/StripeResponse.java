package com.tapdoanmlt.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
/*
- Annotation:
    @Data: Combines several annotations to generate commonly used method for a class
        + Getter for all fields
        + Setters for all non-final fields
        + toString(), equals() and hashcode()
        + A requiredArgConstructor - constructor for final field
    @AllArgsConstructor: Generates a constructor with one parameter for each field in the class
    @NoArgConstructor: Generates a no-argument constructor
    @Builder: automatically generates the complete Builder pattern API for a class, constructor, 
                or static factory method. When applied, it creates:
        + A nested static Builder class containing one field per argument and fluent setter-style 
        methods for each field.
        + A builder() (or custom-named) entry method that instantiates the builder.
        + A build() (or custom-named) terminal method that validates required values and invokes 
        the target constructor or method, returning the fully constructed object

- Role: define product response
 */
public class StripeResponse {
    private String status;
    private String message;
    private String sessionID;
    private String sessionUrl;
}
