package com.example.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.model.MenuItem;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long>{
}
