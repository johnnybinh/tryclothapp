package com.tapdoamlt.itemservice.dtos.Item.response;

import lombok.AccessLevel;
import lombok.Builder;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class ItemUpdateResponse {
    String itemName;
    Long price;
    int quantity;
}
