package com.tapdoanmlt.search_service.repository;

import com.tapdoanmlt.search_service.dtos.response.ItemResponse;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ElasticsearchRepository {
    List<ItemResponse> searchItems(String query);
    void indexItem(ItemResponse item);
}
