package com.tapdoamlt.itemservice.Repository;

import com.tapdoamlt.itemservice.entity.Categories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Categories, Integer> {
  public Categories findByCategoryNameContains(String name);
}
