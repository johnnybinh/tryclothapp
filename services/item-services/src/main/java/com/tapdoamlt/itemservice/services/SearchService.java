package com.tapdoamlt.itemservice.services;

import com.tapdoamlt.itemservice.dtos.Item.response.ItemResponse;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class SearchService {
    public List<ItemResponse> searchItems(List<ItemResponse> items, String query) {
        if (items == null || query == null) {
            return Collections.emptyList();
        }
        return items.stream()
                .filter(item -> item != null && item.getItemName() != null &&
                        item.getItemName().toLowerCase().contains(query.toLowerCase()))
                .toList();
    }
}