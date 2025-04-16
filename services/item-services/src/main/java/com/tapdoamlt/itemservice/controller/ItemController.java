package com.tapdoamlt.itemservice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.tapdoamlt.itemservice.dtos.Item.ItemRequest;

import io.minio.MinioClient;
import io.swagger.v3.oas.annotations.Operation;

import java.util.*;

@RestController
@RequestMapping("/item")

public class ItemController {

  @PostMapping(value = "/create-new", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @Operation(summary = "Upload an item with files")
  public ResponseEntity<String> createNew(@ModelAttribute ItemRequest req) {
    MultipartFile[] files = req.getFiles();
    for (MultipartFile f : files) {
      System.out.println(f.getOriginalFilename());
    }
    return ResponseEntity.ok("Okay");
  }
}
