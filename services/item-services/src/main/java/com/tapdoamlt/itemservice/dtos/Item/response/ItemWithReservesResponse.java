package com.tapdoamlt.itemservice.dtos.Item.response;

import java.util.*;
import com.tapdoamlt.itemservice.entity.ItemReserve;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ItemWithReservesResponse {
  public Integer itemId;
  public String itemName;
  public String description;
  public List<String> tempUrl;
  public int quantity;
  public Long price;
  public List<ItemReserve> reserves;
}