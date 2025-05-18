package com.tapdoanmlt.search_service.dtos.request;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class ItemRequest {
  public String itemName;
  public MultipartFile[] files;
  public String categories;
  public Long price;
  public int quantity;
}
