package com.tapdoanmlt.search_service.controller;

import com.tapdoanmlt.search_service.dtos.response.ItemResponse;
import com.tapdoanmlt.search_service.service.SearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/search")
public class SearchController {
    private final SearchService searchService;

    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }

    @GetMapping
    public ResponseEntity<List<ItemResponse>> searchItems(@RequestParam String query) {
        List<ItemResponse> items = searchService.searchItems(query);
        return ResponseEntity.ok(items);
    }

    @PostMapping("/index")
    public ResponseEntity<Void> indexItem(@RequestBody ItemResponse item) {
        searchService.indexItem(item);
        return ResponseEntity.ok().build();
    }
}