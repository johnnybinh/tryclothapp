package com.tapdoanmlt.search_service.service;

import com.tapdoanmlt.search_service.dtos.response.ItemResponse;
import com.tapdoanmlt.search_service.httpclient.ItemServiceClient;
import com.tapdoanmlt.search_service.repository.ElasticsearchRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SearchService {
    private final ElasticsearchRepository elasticsearchRepository;
    private final ItemServiceClient itemServiceClient;

    public SearchService(ElasticsearchRepository elasticsearchRepository, ItemServiceClient itemServiceClient) {
        this.elasticsearchRepository = elasticsearchRepository;
        this.itemServiceClient = itemServiceClient;
    }

    public void indexItem(ItemResponse item) {
        elasticsearchRepository.indexItem(item);
    }

    public List<ItemResponse> searchItems(String query) {
        return itemServiceClient.searchItems(query);
    }
}