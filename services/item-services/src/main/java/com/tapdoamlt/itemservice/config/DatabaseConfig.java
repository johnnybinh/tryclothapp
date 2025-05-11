package com.tapdoamlt.itemservice.config;

import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.tapdoamlt.itemservice.Repository.CategoryRepository;
import com.tapdoamlt.itemservice.Repository.ItemRepository;
import com.tapdoamlt.itemservice.entity.Categories;
import com.tapdoamlt.itemservice.entity.Item;

import io.minio.MinioClient;
import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class DatabaseConfig {
  private final CategoryRepository categoryRepository;
  private final ItemRepository itemRepository;
  private static final Logger log = LoggerFactory.getLogger(DatabaseConfig.class);
  private final MinioClient minioClient;

  @Bean
  public CommandLineRunner init() {
      return args -> {
          if (categoryRepository.count() == 0) { // Kiểm tra nếu bảng Categories rỗng
              Categories[] catList = {
                  Categories.builder().categoryName("Shirt").build(),
                  Categories.builder().categoryName("Pants").build(),
                  Categories.builder().categoryName("Trousers").build(),
                  Categories.builder().categoryName("Jackets").build(),
                  Categories.builder().categoryName("Coats").build(),
                  Categories.builder().categoryName("Hoodies").build(),
                  Categories.builder().categoryName("Sneakers").build(),
                  Categories.builder().categoryName("Boots").build(),
                  Categories.builder().categoryName("Sandals").build(),
                  Categories.builder().categoryName("Hats").build(),
                  Categories.builder().categoryName("Scarves").build(),
                  Categories.builder().categoryName("Gloves").build(),
                  Categories.builder().categoryName("Gym Shorts").build(),
                  Categories.builder().categoryName("Leggings").build(),
                  Categories.builder().categoryName("Sports Bras").build(),
                  Categories.builder().categoryName("Suits").build(),
                  Categories.builder().categoryName("Blazers").build(),
                  Categories.builder().categoryName("Ties").build(),
              };
              for (Categories cat : catList) {
                  categoryRepository.save(cat);
              }
          }

          if (itemRepository.count() == 0) { // Kiểm tra nếu bảng Item rỗng
              File res = new File("./kaggle/working/res");
              File[] items = res.listFiles();

              if (items != null) {
                  for (File item : items) {
                      String[] nameArr = item.getName().replace(".jpg", "").split("_");
                      Long price = ThreadLocalRandom.current().nextLong(100000, 300001);
                      String objectId = UUID.randomUUID().toString();
                      List<String> itemImageId = new ArrayList<>();
                      String ItemNames = nameArr[1] + " " + nameArr[0];
                      Categories cat = categoryRepository.findByCategoryNameContains(nameArr[2]);
                      minioClient.uploadObject(io.minio.UploadObjectArgs.builder()
                          .bucket("testing-item")
                          .object(objectId)
                          .filename(item.getAbsolutePath())
                          .build());
                      itemImageId.add(objectId);

                      int randomQuantity = ThreadLocalRandom.current().nextInt(1, 101);

                      Item newItem = Item.builder()
                          .itemName(ItemNames)
                          .category(cat)
                          .price(price)
                          .imageUrl(itemImageId)
                              .quantity(randomQuantity)
                          .build();
                      itemRepository.save(newItem);
                  }
              } else {
                  log.trace("No items found in the folder.");
              }
          } else {
              log.info("Items already exist in the database. Skipping initialization.");
          }
      };
  }
}
