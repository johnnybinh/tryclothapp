package com.tapdoamlt.itemservice.Repository;

import com.tapdoamlt.itemservice.entity.Categories;
import com.tapdoamlt.itemservice.entity.Item;
import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ItemRepository extends JpaRepository<Item, Integer> {
  public List<Item> findByItemNameContaining(String name);

  Item getItemsByItemIdIs(int itemId);

  Item getItemByItemId(int itemId);
  public List<Item> findByCategory(Categories categories);
}

// code by Nguyen The Binh
