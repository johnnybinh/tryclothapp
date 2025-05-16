package com.tapdoamlt.itemservice.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.CollectionTable;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

// an entity that use to track users that reserve an specific item
// user_id should be the list of user id that reserve the item
@Data
@Builder
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "resever")
public class ItemReserve {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Integer id;

  @Column(unique = true, nullable = false)
  private String email;

  @Column(unique = true, nullable = false)
  private String username;

  @ManyToOne
  @JsonIgnore
  @JoinColumn(name = "item_id")
  private Item item;

}
