package com.tapdoamlt.itemservice.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tapdoamlt.itemservice.dtos.ItemReserve.request.newReserveRequest;
import com.tapdoamlt.itemservice.services.ItemReserveService;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@RestController
@RequestMapping("/reserve")
public class ItemReserveController {
  private ItemReserveService itemReserveService;

  public ItemReserveController(ItemReserveService itemReserveService) {
    this.itemReserveService = itemReserveService;
  }

  @PostMapping("/new-request/{id}")
  public ResponseEntity<String> addNewReserve(@PathVariable Integer id, @RequestBody newReserveRequest req) {
    try {
      System.out.println(id);
      try {
        itemReserveService.newReserve(id, req.getUsername(), req.getUserEmail());
        return ResponseEntity.status(HttpStatus.ACCEPTED).body("it work");
      } catch (Exception e) {
        System.out.println(e);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("you fucked up");
      }
    } catch (Exception e) {
      return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred");
    }
  }
}
