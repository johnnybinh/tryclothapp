package com.tapdoamlt.itemservice.dtos.Item.response;

import java.util.*;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ItemResponse {
  public Integer itemId;
  public String itemName;
  public String description;
  public List<String> tempUrl;
  public int quantity;
    public Long price;
}
