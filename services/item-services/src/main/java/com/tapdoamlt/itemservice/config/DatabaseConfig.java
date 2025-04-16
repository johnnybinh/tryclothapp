package com.tapdoamlt.itemservice.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.tapdoamlt.itemservice.Repository.CategoryRepository;
import com.tapdoamlt.itemservice.entity.Categories;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class DatabaseConfig {
  private final CategoryRepository categoryRepository;

  @Bean
  public CommandLineRunner init() {
    return args -> {
      Categories[] catList = {
          Categories.builder().categoryName("T-shirt").build(),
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
    };
  }
}
