package com.fastfood.fastfood_backend.controller;

import com.fastfood.fastfood_backend.dto.ApiResponse;
import com.fastfood.fastfood_backend.model.Product;
import com.fastfood.fastfood_backend.service.ProductService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@Slf4j
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public Mono<ResponseEntity<ApiResponse<List<Product>>>> getAllProducts() {
        log.info("[PRODUCT-CTRL] GET /api/products");
        return productService.getAll().map(ResponseEntity::ok);
    }

    @GetMapping("/category/{category}")
    public Mono<ResponseEntity<ApiResponse<List<Product>>>> getByCategory(
            @PathVariable String category,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[PRODUCT-CTRL] GET /api/products/category/{}", category);
        return productService.getByCategory(category, lang).map(ResponseEntity::ok);
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<ApiResponse<Product>>> getById(
            @PathVariable Long id,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[PRODUCT-CTRL] GET /api/products/{}", id);
        return productService.getById(id, lang).map(ResponseEntity::ok);
    }

    @GetMapping("/search")
    public Mono<ResponseEntity<ApiResponse<List<Product>>>> searchByName(
            @RequestParam String name,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[PRODUCT-CTRL] GET /api/products/search?name={}", name);
        return productService.searchByName(name, lang).map(ResponseEntity::ok);
    }
}