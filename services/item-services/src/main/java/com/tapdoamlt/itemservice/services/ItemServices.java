package com.tapdoamlt.itemservice.services;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.lang.reflect.Field;
import java.util.*;
import java.util.Locale.Category;

import com.tapdoamlt.itemservice.Repository.ItemRepository;
import com.tapdoamlt.itemservice.entity.Categories;
import com.tapdoamlt.itemservice.entity.Item;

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

  public List<Item> getAllItem() {
    return itemRepository.findAll();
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
