package com.fastfood.fastfood_backend.controller;

import com.fastfood.fastfood_backend.dto.*;
import com.fastfood.fastfood_backend.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Slf4j
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public Mono<ResponseEntity<ApiResponse<OrderResponse>>> createOrder(
            @Valid @RequestBody OrderRequest request,
            @AuthenticationPrincipal String username,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[ORDER-CTRL] POST /api/orders - usuario: {}", username);
        return orderService.createOrder(request, username, lang)
                .map(response -> ResponseEntity.status(HttpStatus.CREATED).body(response));
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<ApiResponse<OrderResponse>>> getOrderById(
            @PathVariable Long id,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[ORDER-CTRL] GET /api/orders/{}", id);
        return orderService.getOrderById(id, lang).map(ResponseEntity::ok);
    }

    @GetMapping("/my-orders")
    public Mono<ResponseEntity<ApiResponse<List<OrderResponse>>>> getMyOrders(
            @AuthenticationPrincipal String username,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[ORDER-CTRL] GET /api/orders/my-orders - {}", username);
        return orderService.getOrdersByUser(username, lang).map(ResponseEntity::ok);
    }

    @PutMapping("/{id}/status")
    public Mono<ResponseEntity<ApiResponse<OrderResponse>>> updateStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[ORDER-CTRL] PUT /api/orders/{}/status?status={}", id, status);
        return orderService.updateOrderStatus(id, status, lang).map(ResponseEntity::ok);
    }

    @GetMapping(value = "/track/{id}", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<OrderResponse> trackOrder(@PathVariable Long id) {
        log.info("[ORDER-CTRL] GET /api/orders/track/{} (SSE)", id);
        return orderService.trackOrder(id);
    }
}