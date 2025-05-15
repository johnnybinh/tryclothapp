
package com.tapdoamlt.itemservice.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.*;

import java.util.*;

@Data
@Builder
@Entity
@AllArgsConstructor
@ToString(exclude = "items")
@NoArgsConstructor
@Table(name = "category")

public class Categories {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  public int categoryId;

  @Column
  public String categoryName;

  @JsonIgnore
  @OneToMany(mappedBy = "category") // 'category' is the field name in the Item entity
  public List<Item> items;
}