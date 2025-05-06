package com.tapdoamlt.itemservice.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.tapdoamlt.itemservice.dtos.Item.ItemRequest;
import com.tapdoamlt.itemservice.dtos.Item.ItemResponse;
import com.tapdoamlt.itemservice.services.CategoryServices;
import com.tapdoamlt.itemservice.services.ItemServices;
import io.minio.MinioClient;
import io.swagger.v3.oas.annotations.Operation;
import java.util.*;

@RestController
@RequestMapping("/")

public class ItemController {

  private final ItemServices itemServices;
  private final CategoryServices categoryServices;

  public ItemController(ItemServices itemServices, CategoryServices categoryServices, MinioClient minioClient) {
    this.itemServices = itemServices;
    this.categoryServices = categoryServices;
  }

  @PostMapping(value = "/create-new", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @Operation(summary = "Upload an item with files")
  public ResponseEntity<String> createNew(@ModelAttribute ItemRequest req) {
    try {
      itemServices.createNewItem(req.getItemName(), categoryServices.findCategoriesByName(req.getCategories()),
          req.getPrice(), req.getFiles());
      return ResponseEntity.ok("ok");
    } catch (Exception e) {
      System.out.println(e);
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("you fucked up!");
    }
  }

  @GetMapping("/")
  public ResponseEntity<List<ItemResponse>> getItem() {
    return ResponseEntity.ok(itemServices.getAllItem());

  }

  @GetMapping("/{id}")
  public ResponseEntity<ItemResponse> getItemWithId(@PathVariable("id") Integer itemId) {
    ItemResponse res = itemServices.getItemWithId(itemId);
    return ResponseEntity.ok(res);
  }
}
