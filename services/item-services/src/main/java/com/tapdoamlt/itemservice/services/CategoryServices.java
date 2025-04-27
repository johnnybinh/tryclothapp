package com.tapdoamlt.itemservice.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.tapdoamlt.itemservice.Repository.CategoryRepository;
import com.tapdoamlt.itemservice.entity.Categories;

@Service
public class CategoryServices {
  private final CategoryRepository categoryRepository;

  public CategoryServices(CategoryRepository categoryRepository) {
    this.categoryRepository = categoryRepository;
  }

  public List<Categories> getAllCategories() {
    return categoryRepository.findAll();
  }

  public Categories findCategoriesByName(String name) {
    return categoryRepository.findByCategoryNameContains(name);
  }

  public Categories createCategories(String name) {
    Categories newCat = Categories.builder().categoryName(name).build();
    categoryRepository.save(newCat);
    return newCat;
  }
}
