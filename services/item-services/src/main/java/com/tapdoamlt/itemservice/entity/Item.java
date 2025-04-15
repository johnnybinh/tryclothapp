package com.tapdoamlt.itemservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "item")
public class Item {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private int itemId;

  @Column(name = "name")
  private String itemName;

  @ElementCollection
  @Column(name = "image")
  private List<String> imageUrl;

  @ManyToOne
  @JoinColumn(name = "category_id") // Foreign key column in the 'item' table
  private Categories category;
}