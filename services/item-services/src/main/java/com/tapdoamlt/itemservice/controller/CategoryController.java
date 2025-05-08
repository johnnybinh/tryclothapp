package com.tapdoamlt.itemservice.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tapdoamlt.itemservice.dtos.CategoryRequest;
import com.tapdoamlt.itemservice.entity.Categories;
import com.tapdoamlt.itemservice.services.CategoryServices;

import java.util.*;

@RestController
@RequestMapping("/category")
public class CategoryController {
  private final CategoryServices categoryServices;

  public CategoryController(CategoryServices categoryServices) {
    this.categoryServices = categoryServices;
  }

  @GetMapping("/get")
  public ResponseEntity<List<Categories>> getAllCategories() {
    return ResponseEntity.ok(categoryServices.getCategoriesWithMatchingItems());
  }

  @PostMapping("/create-categories")
  public ResponseEntity<Categories> createNewCategories(@RequestBody CategoryRequest req) {
    String catName = req.getName();
    Categories newCate = categoryServices.createCategories(catName);
    return ResponseEntity.ok(newCate);

  }

}
