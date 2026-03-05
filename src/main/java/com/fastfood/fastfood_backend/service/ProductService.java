package com.fastfood.fastfood_backend.service;

import com.fastfood.fastfood_backend.dto.ApiResponse;
import com.fastfood.fastfood_backend.exception.ProductNotFoundException;
import com.fastfood.fastfood_backend.model.Product;
import com.fastfood.fastfood_backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductService {

    private final ProductRepository productRepository;
    private final MessageService messageService;

    public Mono<ApiResponse<List<Product>>> getByCategory(String category, String lang) {
        log.info("[PRODUCT-SERVICE] Buscando por categoria: {}", category);
        return productRepository.findByCategory(category.toUpperCase())
                .collectList()
                .map(products -> {
                    log.info("[PRODUCT-SERVICE] Encontrados {} productos", products.size());
                    return ApiResponse.success("OK", products);
                });
    }

    public Mono<ApiResponse<Product>> getById(Long id, String lang) {
        log.info("[PRODUCT-SERVICE] Buscando producto ID: {}", id);
        return productRepository.findById(id)
                .switchIfEmpty(Mono.error(new ProductNotFoundException(
                    messageService.getMessage("product.not_found", lang))))
                .map(product -> {
                    log.info("[PRODUCT-SERVICE] Encontrado: {}", product.getName());
                    return ApiResponse.success("OK", product);
                });
    }

    public Mono<ApiResponse<List<Product>>> searchByName(String name, String lang) {
        log.info("[PRODUCT-SERVICE] Buscando nombre: {}", name);
        return productRepository.findByNameContaining(name)
                .collectList()
                .map(products -> {
                    log.info("[PRODUCT-SERVICE] Encontrados {} productos", products.size());
                    return ApiResponse.success("OK", products);
                });
    }

    public Mono<ApiResponse<List<Product>>> getAll() {
        log.info("[PRODUCT-SERVICE] Obteniendo todos los productos");
        return productRepository.findByAvailableTrue()
                .collectList()
                .map(products -> ApiResponse.success("OK", products));
    }
}