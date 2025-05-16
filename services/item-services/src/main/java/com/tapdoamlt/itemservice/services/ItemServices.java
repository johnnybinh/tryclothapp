package com.tapdoamlt.itemservice.services;

import com.tapdoamlt.itemservice.Repository.ItemReserveRepository;
import com.tapdoamlt.itemservice.client.NotificationClient;
import com.tapdoamlt.itemservice.dtos.Item.request.ItemUpdateRequest;
import com.tapdoamlt.itemservice.dtos.Item.request.NotiRequest;
import com.tapdoamlt.itemservice.dtos.Item.response.ItemUpdateResponse;
import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;
import java.util.concurrent.TimeUnit;

import com.tapdoamlt.itemservice.Repository.ItemRepository;
import com.tapdoamlt.itemservice.dtos.Item.response.ItemResponse;
import com.tapdoamlt.itemservice.dtos.Item.response.ItemWithReservesResponse;
import com.tapdoamlt.itemservice.entity.Categories;
import com.tapdoamlt.itemservice.entity.Item;
import com.tapdoamlt.itemservice.entity.ItemReserve;

import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class ItemServices {
  ItemRepository itemRepository;
  MinioClient minioClient;
  ItemReserveRepository itemReserveRepository;
  ItemReserveService itemReserveService;
  NotificationClient notificationClient;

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
            .description(item
                .getItemDescription())
            .itemId(item.getItemId())
            .tempUrl(urlList)
            .quantity(item.getQuantity())
            .price(item.getPrice())
            .build();
        res.add(itemRes);
      }
    }
    return res;
  }

  public ItemResponse getItemWithId(Integer id) {
    Item item = itemRepository.getReferenceById(id);
    List<String> objectId = item.getImageUrl();
    List<String> imageUrl = new ArrayList<>();
    for (String img : objectId) {
      try {
        String url = minioClient.getPresignedObjectUrl(
            GetPresignedObjectUrlArgs.builder().method(io.minio.http.Method.GET).bucket("testing-item").object(img)
                .expiry(7, TimeUnit.DAYS).build());
        imageUrl.add(url);
      } catch (Exception e) {
        System.out.println("error" + e);
      }
    }
    ItemResponse res = ItemResponse.builder()
        .itemName(item.getItemName())
        .description(item.getItemDescription())
        .tempUrl(imageUrl)
        .itemId(item.getItemId())
        .quantity(item.getQuantity())
        .price(item.getPrice())
        .build();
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

  public ItemUpdateResponse updateItem(Integer itemId, ItemUpdateRequest request) {
    Item item = itemRepository.findById(itemId)
        .orElseThrow(() -> new RuntimeException("Item not found"));

    item.setItemName(request.getItemName());
    item.setPrice(request.getPrice());
    item.setQuantity(request.getQuantity());

    itemRepository.saveAndFlush(item);

    System.out.println("Request quantity: " + request.getQuantity());
    System.out.println("Item before update: " + item.getQuantity());

    return ItemUpdateResponse.builder()
        .itemName(item.getItemName())
        .price(item.getPrice())
        .quantity(item.getQuantity())
        .build();
  }

  public ItemWithReservesResponse updateItemQuantity(Integer id, Integer quantity) {
    Item item = itemRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Item not found"));

    List<ItemReserve> reserves = new ArrayList<>();

    // when item == 0 and update, send email;
    if(item.getQuantity() == 0){
      reserves = itemReserveService.getAllReservesByItem(item);
      for(ItemReserve reserve : reserves){
        String email = reserve.getEmail();
        String username = reserve.getUsername();
        notificationClient.sendEmail(new NotiRequest(email, username));
      }
      // Return all reserves for this item
    } // restock

    item.setQuantity(quantity);
    itemRepository.saveAndFlush(item);

    // Get image URLs
    List<String> objectId = item.getImageUrl();
    List<String> imageUrl = new ArrayList<>();
    for (String img : objectId) {
      try {
        String url = minioClient.getPresignedObjectUrl(
            GetPresignedObjectUrlArgs.builder().method(io.minio.http.Method.GET).bucket("testing-item").object(img)
                .expiry(7, TimeUnit.DAYS).build());
        imageUrl.add(url);
      } catch (Exception e) {
        System.out.println("error" + e);
      }
    }

    return ItemWithReservesResponse.builder()
        .itemId(item.getItemId())
        .itemName(item.getItemName())
        .description(item.getItemDescription())
        .tempUrl(imageUrl)
        .price(item.getPrice())
        .quantity(item.getQuantity())
        .reserves(reserves)
        .build();
  }
}
