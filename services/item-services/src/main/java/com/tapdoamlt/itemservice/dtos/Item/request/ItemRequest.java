package com.tapdoamlt.itemservice.dtos.Item.request;

import org.springframework.web.multipart.MultipartFile;

import lombok.Data;

@Data
public class ItemRequest {
  public String itemName;
  public MultipartFile[] files;
  public String categories;
  public Long price;
  public int quantity;
}
