package com.tapdoamlt.itemservice.services;

import org.springframework.stereotype.Service;
import java.util.*;
import com.tapdoamlt.itemservice.Repository.ItemRepository;
import com.tapdoamlt.itemservice.entity.Item;

@Service
public class ItemServices {
  private final ItemRepository itemRepository;

  public ItemServices(ItemRepository itemRepository) {
    this.itemRepository = itemRepository;
  }

  public List<Item> getAllItem() {
    return itemRepository.findAll();
  }

  public List<Item> findByName(String name) {
    List<Item> res = itemRepository.findByItemNameContaining(name);
    return res;
  }
}
