package com.tapdoamlt.itemservice.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tapdoamlt.itemservice.entity.ItemReserve;

public interface ItemReserveRepository extends JpaRepository<ItemReserve, Integer> {
  public ItemReserve getByItem_ItemId(Integer itemId);

  public ItemReserve getById(Integer id);
}
