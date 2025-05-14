package com.tapdoamlt.itemservice.services;

import java.util.Optional;
import java.util.*;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.stereotype.Service;

import com.tapdoamlt.itemservice.entity.Item;
import com.tapdoamlt.itemservice.entity.ItemReserve;
import com.tapdoamlt.itemservice.Repository.ItemRepository;
import com.tapdoamlt.itemservice.Repository.ItemReserveRepository;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@Service
public class ItemReserveService {
  private final ItemReserveRepository itemReserveRepository;
  private final ItemRepository itemRepository;

  public Optional<Item> findItemById(Integer itemId) {
    return itemRepository.findById(itemId);
  }

  public void newReserve(Integer item_id, String user_id) {
    Item item = findItemById(item_id).orElse(null);
    if (item == null) {
      System.out.println("you fucking dumbass");
    } else {
      ItemReserve curr = itemReserveRepository.getByItem_ItemId(item_id);
      if (curr == null) {
        curr = new ItemReserve();
        curr.setItem(item);
        curr.setReservedUserIds(new ArrayList<>());
        itemReserveRepository.save(curr);
      }
      List<String> idList = curr.getReservedUserIds();
      idList.add(user_id);
      curr.setReservedUserIds(idList);
      itemReserveRepository.save(curr);
    }
  }
}
