package com.tapdoamlt.itemservice.entity;

import org.checkerframework.checker.signature.qual.Identifier;

import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import jakarta.persistence.GenerationType;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.*;

@Data
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "item")
public class Item {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  public int itemId;

  @Column(name = "name")
  public String itemName;

  @ElementCollection
  @Column(name = "image")
  public List<String> imageUrl;

  @ManyToOne
  @JoinColumn(name = "category_id", nullable = false)
  private Categories categories;

}