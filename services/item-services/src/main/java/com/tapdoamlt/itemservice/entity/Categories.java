
package com.tapdoamlt.itemservice.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.*;

@Data
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "category")
public class Categories {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  public int categoryId;

  @Column
  @NotNull
  public String categoryName;

  @OneToMany(mappedBy = "item")
  public List<Item> items;
}