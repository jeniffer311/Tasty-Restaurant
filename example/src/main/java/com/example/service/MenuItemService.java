package com.example.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.model.MenuItem;
import com.example.repository.MenuItemRepository;

@Service
public class MenuItemService {
    private final MenuItemRepository repo;

    public MenuItemService(MenuItemRepository repo) {
        this.repo = repo;
    }

    public List<MenuItem> getAllItems() {
        return repo.findAll();
    }
    public List<MenuItem> saveAll(List<MenuItem> items) {
    return repo.saveAll(items);
}

    public List<MenuItem> getVisibleItems() {
        return repo.findAll().stream()
                   .filter(MenuItem::isVisible)
                   .collect(Collectors.toList());
    }

    public MenuItem updateItem(Long id, MenuItem item) {
        return repo.findById(id)
            .map(existing -> {
                existing.setName(item.getName());
                existing.setPrice(item.getPrice());
                existing.setDescription(item.getDescription());
                existing.setVisible(item.isVisible());
                existing.setCategory(item.getCategory());
                return repo.save(existing);
            })
            .orElseThrow(() -> new RuntimeException("Item not found: " + id));
    }

    public MenuItem toggleVisibility(Long id, boolean visible) {
        return repo.findById(id)
            .map(item -> {
                item.setVisible(visible);
                return repo.save(item);
            })
            .orElseThrow(() -> new RuntimeException("Item not found: " + id));
    }
}
