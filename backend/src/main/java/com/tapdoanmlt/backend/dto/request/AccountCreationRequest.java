// AccountCreationRequest.java
package com.tapdoanmlt.backend.dto.request;

import com.tapdoanmlt.backend.validator.EmailConstraint;
import jakarta.validation.constraints.Size;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AccountCreationRequest {
    @Size(min = 3, message = "USERNAME_INVALID")
    String username;

    @Size(min = 8, message = "INVALID_PASSWORD")
    String password;
    String firstName;
    String lastName;

    @EmailConstraint(message = "INVALID_EMAIL")
    String email;
}