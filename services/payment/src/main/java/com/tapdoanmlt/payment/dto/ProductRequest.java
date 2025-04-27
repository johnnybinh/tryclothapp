package com.tapdoanmlt.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

/*
- Annotation:
    @Data: Combines several annotations to generate commonly used method for a class
        + Getter for all fields
        + Setters for all non-final fields
        + toString(), equals() and hashcode()
        + A requiredArgConstructor - constructor for final field
    @AllArgsConstructor: Generates a constructor with one parameter for each field in the class
    @NoArgConstructor: Generates a no-argument constructor

- Role: define product request
 */
public class ProductRequest {
    private Long amount;
    private Long quantity;
    private String name;
    private String currency;
}
