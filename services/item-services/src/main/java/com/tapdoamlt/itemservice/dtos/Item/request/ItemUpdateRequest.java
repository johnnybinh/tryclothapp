package com.tapdoamlt.itemservice.dtos.Item.request;

import com.tapdoamlt.itemservice.entity.Categories;
import lombok.AccessLevel;
import lombok.Data;
import lombok.experimental.FieldDefaults;

@Data
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class ItemUpdateRequest {
  String itemName;
  Categories categories;
  Long price;
  int quantity;
}
