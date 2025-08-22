package com.example.controller;

import com.example.model.MenuItem;
import com.example.repository.MenuItemRepository;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/menu")
public class MenuItemController {

    @Autowired
    private MenuItemRepository menuItemRepository;

    // ✅ Get all items
    @GetMapping
    public ResponseEntity<?> getAllItems() {
        try {
            return ResponseEntity.ok(menuItemRepository.findAll());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error retrieving menu items: " + e.getMessage());
        }
    }

    // ✅ Get visible items
    @GetMapping("/visible")
    public List<MenuItem> getVisibleItems() {
        return menuItemRepository.findAll().stream()
                .filter(MenuItem::isVisible)
                .toList();
    }

    // ✅ Standalone image upload (optional, not always used)
    @PostMapping("/upload-image")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get("uploads");

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            String imageUrl = "http://localhost:8080/uploads/" + fileName;
            return ResponseEntity.ok(imageUrl);
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to upload image.");
        }
    }

    // ✅ Create new item with image
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MenuItem> createMenuItem(
            @RequestParam String name,
            @RequestParam String category,
            @RequestParam String description,
            @RequestParam double price,
            @RequestParam boolean visible,
            @RequestParam MultipartFile image
    ) throws IOException {
        String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
        Path uploadPath = Paths.get("uploads");
        Files.createDirectories(uploadPath);
        Path imagePath = uploadPath.resolve(fileName);
        Files.write(imagePath, image.getBytes());

        String imageUrl = "http://localhost:8080/uploads/" + fileName;

        MenuItem item = new MenuItem();
        item.setName(name);
        item.setCategory(category);
        item.setDescription(description);
        item.setPrice(price);
        item.setVisible(visible);
        item.setImageUrl(imageUrl);

        return ResponseEntity.ok(menuItemRepository.save(item));
    }

    // ✅ Update existing item (with optional image)
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MenuItem> updateMenuItem(
            @PathVariable Long id,
            @RequestParam String name,
            @RequestParam String category,
            @RequestParam String description,
            @RequestParam double price,
            @RequestParam boolean visible,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {
        return menuItemRepository.findById(id)
                .map(item -> {
                    item.setName(name);
                    item.setCategory(category);
                    item.setDescription(description);
                    item.setPrice(price);
                    item.setVisible(visible);

                    // Optional image update
                    if (image != null && !image.isEmpty()) {
                        try {
                            String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
                            Path uploadPath = Paths.get("uploads");
                            Files.createDirectories(uploadPath);
                            Path path = uploadPath.resolve(fileName);
                            Files.write(path, image.getBytes());
                            item.setImageUrl("http://localhost:8080/uploads/" + fileName);
                        } catch (IOException e) {
                            e.printStackTrace();
                        }
                    }

                    return ResponseEntity.ok(menuItemRepository.save(item));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Toggle visibility (PUT with payload)
    @PutMapping("/{id}/visibility")
    public ResponseEntity<MenuItem> toggleVisibility(@PathVariable Long id, @RequestBody Map<String, Boolean> payload) {
        boolean visible = payload.get("visible");
        return menuItemRepository.findById(id)
                .map(item -> {
                    item.setVisible(visible);
                    return ResponseEntity.ok(menuItemRepository.save(item));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Toggle visibility (PATCH with no payload)
    @PatchMapping("/{id}/visibility")
    public ResponseEntity<MenuItem> toggleVisibilityPatch(@PathVariable Long id) {
        return menuItemRepository.findById(id)
                .map(item -> {
                    item.setVisible(!item.isVisible());
                    return ResponseEntity.ok(menuItemRepository.save(item));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
