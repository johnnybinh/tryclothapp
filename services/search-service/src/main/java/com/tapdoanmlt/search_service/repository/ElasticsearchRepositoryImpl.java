package com.tapdoanmlt.search_service.repository;

import com.tapdoanmlt.search_service.dtos.response.ItemResponse;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Repository
public class ElasticsearchRepositoryImpl implements ElasticsearchRepository {

    private final Map<String, ItemResponse> items = new HashMap<>();

    @Override
    public List<ItemResponse> searchItems(String query) {
        if (query == null || query.isEmpty()) {
            return new ArrayList<>(items.values());
        }

        String lowercaseQuery = query.toLowerCase();
        return items.values().stream()
                .filter(item -> item.getItemName().toLowerCase().contains(lowercaseQuery) 
                        || (item.getDescription() != null && item.getDescription().toLowerCase().contains(lowercaseQuery)))
                .collect(Collectors.toList());
    }

    @Override
    public void indexItem(ItemResponse item) {
        if (item != null && item.getItemName() != null) {
            items.put(item.getItemName().toLowerCase(), item);
        }
    }
}
