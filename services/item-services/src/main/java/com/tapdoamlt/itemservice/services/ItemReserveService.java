package com.tapdoamlt.itemservice.services;

import java.util.Optional;
import java.util.*;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.stereotype.Service;
import com.tapdoamlt.itemservice.entity.ReserveUserInfo;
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
    return Optional.of(itemRepository.getReferenceById(itemId));
  }

  public void newReserve(Integer item_id, String username, String userEmail) {
    System.out.println(item_id);
    Item item = itemRepository.findById(item_id).orElse(null);
      try {
        System.out.println(item);


            ItemReserve curr = new ItemReserve();
            curr.setItem(item);

          curr.setEmail(userEmail);
          curr.setUsername(username);
          itemReserveRepository.save(curr);

      } catch (Exception e) {
        System.out.println(e.getMessage());
        System.out.println(item);
      }


  };

  public List<ItemReserve> getAllReservesByItem(Item item) {
    return itemReserveRepository.findAllByItem(item);
  }
}
