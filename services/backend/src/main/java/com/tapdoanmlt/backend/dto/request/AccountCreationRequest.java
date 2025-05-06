// AccountCreationRequest.java
package com.tapdoanmlt.backend.dto.request;

import com.tapdoanmlt.backend.validator.email.EmailConstraint;
import com.tapdoanmlt.backend.validator.password.ValidPassword;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AccountCreationRequest {
    @NotBlank
    @Size(min = 3, message = "USERNAME_INVALID")
    String username;

    @NotBlank
    @ValidPassword(message = "INVALID_PASSWORD")
    String password;

    @NotBlank
    String firstName;

    @NotBlank
    String lastName;

    @EmailConstraint(message = "INVALID_EMAIL")
    String email;
}