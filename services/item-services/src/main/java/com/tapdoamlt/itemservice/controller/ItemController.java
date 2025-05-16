package com.tapdoamlt.itemservice.controller;

import com.tapdoamlt.itemservice.dtos.Item.request.ItemUpdateQuantityRequest;
import com.tapdoamlt.itemservice.dtos.Item.request.ItemUpdateRequest;
import com.tapdoamlt.itemservice.dtos.Item.response.ItemUpdateResponse;
import com.tapdoamlt.itemservice.dtos.Item.response.ItemWithReservesResponse;
import com.tapdoamlt.itemservice.services.SearchService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.tapdoamlt.itemservice.dtos.Item.request.ItemRequest;
import com.tapdoamlt.itemservice.dtos.Item.response.ItemResponse;
import com.tapdoamlt.itemservice.services.CategoryServices;
import com.tapdoamlt.itemservice.services.ItemServices;
import io.minio.MinioClient;
import io.swagger.v3.oas.annotations.Operation;
import java.util.*;

@RestController
public class ItemController {

  private final ItemServices itemServices;
  private final CategoryServices categoryServices;
  private final SearchService searchService;

  public ItemController(ItemServices itemServices, CategoryServices categoryServices, SearchService searchService, MinioClient minioClient) {
    this.itemServices = itemServices;
    this.categoryServices = categoryServices;
    this.searchService = searchService;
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
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("error");
    }
  }

  @GetMapping
  public ResponseEntity<List<ItemResponse>> getItem() {
    return ResponseEntity.ok(itemServices.getAllItem());

  }

  @GetMapping("/{id}")
  public ResponseEntity<ItemResponse> getItemWithId(@PathVariable("id") Integer itemId) {
    ItemResponse res = itemServices.getItemWithId(itemId);
    return ResponseEntity.ok(res);
  }

  @PutMapping("/update/{id}")
  ItemUpdateResponse updateUser(@PathVariable("id") Integer itemId, @RequestBody ItemUpdateRequest request) {
    return itemServices.updateItem(itemId, request);
  }

  @PutMapping("/update-quantity/{id}")
  public ResponseEntity<ItemWithReservesResponse> updateQuantity(@PathVariable int id, @RequestBody ItemUpdateQuantityRequest req) {
    ItemWithReservesResponse itemResponse = itemServices.updateItemQuantity(id, req.getQuantity());
    return ResponseEntity.ok(itemResponse);
  }

  @GetMapping("/search")
  public ResponseEntity<List<ItemResponse>> searchItems(@RequestParam String query) {
    List<ItemResponse> items = itemServices.getAllItem();
    List<ItemResponse> matchedItems = searchService.searchItems(items, query);
    return ResponseEntity.ok(matchedItems);
  }
}
