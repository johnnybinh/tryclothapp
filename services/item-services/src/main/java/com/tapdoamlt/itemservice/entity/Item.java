package com.tapdoamlt.itemservice.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;
import java.util.Date;

import lombok.experimental.FieldDefaults;
import org.hibernate.annotations.CreationTimestamp;

@Data
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "item")
@ToString(exclude = "category")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Item {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  int itemId;

  @Column(name = "name")
  String itemName;

  @Column(name = "description")
  String itemDescription;

  @ElementCollection
  @Column(name = "image")
  List<String> imageUrl;

  @Column(name = "price")
  Long price;

  @Column(name = "quantity")
  int quantity;


  @JsonIgnore
  @ManyToOne
  @JoinColumn(name = "category_id") // Foreign key column in the 'item' table
  Categories category;

  @Column(nullable = false, updatable = false)
  @CreationTimestamp
  Date created_at;

}