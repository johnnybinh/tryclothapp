package com.tapdoanmlt.backend.controller;

import com.tapdoanmlt.backend.dto.response.ItemResponse;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@RestController
public class ItemController {

    @Autowired
    @Lazy
    RestTemplate restTemplate;

    private final String itemUrl = "http://localhost:8082";

    public final String ITEM_SERVICE = "itemService";

    @GetMapping("/displayItems")
    @CircuitBreaker(name = ITEM_SERVICE, fallbackMethod = "fallbackDisplayItems")
    public List<ItemResponse> displayItems() {
        String url = itemUrl + "/item";
        return restTemplate.getForObject(url, ArrayList.class);
    }

    public List<ItemResponse> fallbackDisplayItems(Exception e) {
        System.err.println("Item service is unavailable: " + e.getMessage());
        return new ArrayList<>();
    }
}
