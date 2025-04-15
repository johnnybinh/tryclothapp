package com.tapdoamlt.itemservice.Repository;

import org.springframework.stereotype.Repository;

import com.tapdoamlt.itemservice.entity.Categories;

import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface CategoryRepository extends JpaRepository<Categories, Long> {

}
