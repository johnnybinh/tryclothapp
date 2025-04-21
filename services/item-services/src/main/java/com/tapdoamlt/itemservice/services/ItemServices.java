package com.tapdoamlt.itemservice.services;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.lang.reflect.Field;
import java.util.*;
import java.util.Locale.Category;
import java.util.concurrent.TimeUnit;

import com.tapdoamlt.itemservice.Repository.ItemRepository;
import com.tapdoamlt.itemservice.dtos.Item.ItemResponse;
import com.tapdoamlt.itemservice.entity.Categories;
import com.tapdoamlt.itemservice.entity.Item;

import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import lombok.Value;

@Service
public class ItemServices {
  private final ItemRepository itemRepository;
  private final MinioClient minioClient;

  public ItemServices(ItemRepository itemRepository, MinioClient minioClient) {
    this.itemRepository = itemRepository;
    this.minioClient = minioClient;

  }

  public List<ItemResponse> getAllItem() {
    List<Item> itemList = itemRepository.findAll();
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
      }
    }
    return res;
  }

  public List<Item> findByName(String name) {
    List<Item> res = itemRepository.findByItemNameContaining(name);
    return res;
  }

  public void createNewItem(String name, Categories categories, Long price, MultipartFile[] files) {
    List<String> id = new ArrayList<>();
    for (MultipartFile file : files) {
      String objectId = UUID.randomUUID().toString();
      try {
        minioClient.putObject(PutObjectArgs.builder().contentType(file.getContentType()).bucket("testing-item")
            .stream(file.getInputStream(), file.getSize(), -1).object(objectId).build());
        id.add(objectId);
      } catch (Exception e) {
        System.out.println(e);
      }
    }
    Item newItem = Item.builder().category(categories).itemName(name).imageUrl(id).build();
    itemRepository.save(newItem);
  }
}
