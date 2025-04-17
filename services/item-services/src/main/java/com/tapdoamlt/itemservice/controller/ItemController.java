package com.tapdoamlt.itemservice.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.tapdoamlt.itemservice.dtos.Item.ItemRequest;
import com.tapdoamlt.itemservice.dtos.Item.ItemResponse;
import com.tapdoamlt.itemservice.services.CategoryServices;
import com.tapdoamlt.itemservice.services.ItemServices;
import com.tapdoamlt.itemservice.entity.Item;

import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MinioClient;
import io.swagger.v3.oas.annotations.Operation;
import java.util.*;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/item")

public class ItemController {

  private final ItemServices itemServices;
  private final CategoryServices categoryServices;
  private final MinioClient minioClient;

  public ItemController(ItemServices itemServices, CategoryServices categoryServices, MinioClient minioClient) {
    this.itemServices = itemServices;
    this.categoryServices = categoryServices;
    this.minioClient = minioClient;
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

  @GetMapping("/get")
  public ResponseEntity<List<ItemResponse>> getItem() {
    List<Item> itemList = itemServices.getAllItem();
    List<ItemResponse> res = new ArrayList<>();
    for (Item item : itemList) {
      List<String> objectId = item.getImageUrl();
      List<String> urlList = new ArrayList<>();

      for (String id : objectId) {
        try {
          String url = minioClient.getPresignedObjectUrl(
              GetPresignedObjectUrlArgs.builder().method(io.minio.http.Method.GET).bucket("testing-item").object(id)
                  .expiry(7, TimeUnit.DAYS).build());
          urlList.add(url);
        } catch (Exception e) {
          System.out.println("error" + e);
        }
        ItemResponse itemRes = ItemResponse.builder().itemName(item.getItemName())
            .description(item.getItemDescription()).tempUrl(urlList).build();
        res.add(itemRes);
      } // o(n^2 ahh algorithms, fucked)
      // TODO move this as piece of shit to services
    }
    return ResponseEntity.ok(res);

  }
}
