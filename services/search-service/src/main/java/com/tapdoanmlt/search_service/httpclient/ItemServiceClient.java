package com.tapdoanmlt.search_service.httpclient;

import com.tapdoanmlt.search_service.dtos.response.ItemResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@FeignClient(name = "item-service", url = "http://localhost:8082")
public interface ItemServiceClient {
    @GetMapping("/item/search")
    List<ItemResponse> searchItems(@RequestParam String query);
}
