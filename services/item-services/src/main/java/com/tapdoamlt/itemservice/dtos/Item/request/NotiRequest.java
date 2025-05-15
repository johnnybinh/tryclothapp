package com.tapdoamlt.itemservice.dtos.Item.request;

import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class NotiRequest {
    private String email;
    private String username;
}

