package com.tapdoamlt.itemservice.Repository;

import com.tapdoamlt.itemservice.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import com.tapdoamlt.itemservice.entity.ItemReserve;
import java.util.List;

public interface ItemReserveRepository extends JpaRepository<ItemReserve, Integer> {
  public ItemReserve getByItem(Item item);

  ItemReserve getItemReserveByItem(Item item);

  List<ItemReserve> findAllByItem(Item item);
  //public ItemReserve getById(Integer id);
}
