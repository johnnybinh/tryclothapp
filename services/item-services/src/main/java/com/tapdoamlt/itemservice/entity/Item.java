package com.tapdoamlt.itemservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Date;
import org.hibernate.annotations.CreationTimestamp;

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

  @Column(name = "description")
  private String itemDescription;

  @ElementCollection
  @Column(name = "image")
  private List<String> imageUrl;

  @Column(name = "price")
  private Long price;

  @ManyToOne
  @JoinColumn(name = "category_id") // Foreign key column in the 'item' table
  private Categories category;

  @Column(nullable = false, updatable = false)
  @CreationTimestamp
  private Date created_at;

}