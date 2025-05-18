package com.tapdoanmlt.backend.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.List;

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
