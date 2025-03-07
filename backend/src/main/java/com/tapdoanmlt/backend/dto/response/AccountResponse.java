package com.tapdoanmlt.backend.dto.response;

import com.tapdoanmlt.backend.dto.request.RoleRequest;
import com.tapdoanmlt.backend.entity.Role;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AccountResponse {
    String id;
    String username;
    String firstName;
    String lastName;
    String email;
    Set<RoleResponse> roles;
}