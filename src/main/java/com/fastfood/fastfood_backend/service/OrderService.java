package com.fastfood.fastfood_backend.service;

import com.fastfood.fastfood_backend.dto.*;
import com.fastfood.fastfood_backend.exception.OrderNotFoundException;
import com.fastfood.fastfood_backend.exception.ProductNotFoundException;
import com.fastfood.fastfood_backend.model.Order;
import com.fastfood.fastfood_backend.model.OrderStatus;
import com.fastfood.fastfood_backend.repository.OrderRepository;
import com.fastfood.fastfood_backend.repository.ProductRepository;
import com.fastfood.fastfood_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final MessageService messageService;

    public Mono<ApiResponse<OrderResponse>> createOrder(
            OrderRequest request, String username, String lang) {
        log.info("[ORDER-SERVICE] Creando pedido para: {}", username);

        return userRepository.findByUsername(username)
            .flatMap(user -> productRepository.findById(request.getProductId())
                .switchIfEmpty(Mono.error(new ProductNotFoundException(
                    messageService.getMessage("product.not_found", lang))))
                .flatMap(product -> {
                    Order order = Order.builder()
                        .userId(user.getId())
                        .productId(product.getId())
                        .quantity(request.getQuantity())
                        .total(product.getPrice().multiply(
                            BigDecimal.valueOf(request.getQuantity())))
                        .status(OrderStatus.EN_PREPARACION.name())
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build();

                    return orderRepository.save(order)
                        .map(saved -> {
                            log.info("[ORDER-SERVICE] Pedido #{} creado", saved.getId());
                            scheduleAutoConfirmation(saved.getId());

                            OrderResponse response = OrderResponse.builder()
                                .id(saved.getId())
                                .userId(saved.getUserId())
                                .productId(saved.getProductId())
                                .productName(product.getName())
                                .quantity(saved.getQuantity())
                                .total(saved.getTotal())
                                .status(saved.getStatus())
                                .createdAt(saved.getCreatedAt())
                                .updatedAt(saved.getUpdatedAt())
                                .build();

                            return ApiResponse.created(
                                messageService.getMessage("order.created", lang), response);
                        });
                })
            );
    }

    public Mono<ApiResponse<OrderResponse>> getOrderById(Long id, String lang) {
        log.info("[ORDER-SERVICE] Consultando pedido #{}", id);
        return orderRepository.findById(id)
            .switchIfEmpty(Mono.error(new OrderNotFoundException(
                messageService.getMessage("order.not_found", lang))))
            .flatMap(order -> productRepository.findById(order.getProductId())
                .map(product -> {
                    OrderResponse response = OrderResponse.builder()
                        .id(order.getId())
                        .userId(order.getUserId())
                        .productId(order.getProductId())
                        .productName(product.getName())
                        .quantity(order.getQuantity())
                        .total(order.getTotal())
                        .status(order.getStatus())
                        .createdAt(order.getCreatedAt())
                        .updatedAt(order.getUpdatedAt())
                        .build();
                    return ApiResponse.success("OK", response);
                })
            );
    }

    public Mono<ApiResponse<List<OrderResponse>>> getOrdersByUser(
            String username, String lang) {
        log.info("[ORDER-SERVICE] Pedidos del usuario: {}", username);
        return userRepository.findByUsername(username)
            .flatMapMany(user -> orderRepository.findByUserId(user.getId()))
            .flatMap(order -> productRepository.findById(order.getProductId())
                .map(product -> OrderResponse.builder()
                    .id(order.getId())
                    .userId(order.getUserId())
                    .productId(order.getProductId())
                    .productName(product.getName())
                    .quantity(order.getQuantity())
                    .total(order.getTotal())
                    .status(order.getStatus())
                    .createdAt(order.getCreatedAt())
                    .updatedAt(order.getUpdatedAt())
                    .build()))
            .collectList()
            .map(orders -> ApiResponse.success("OK", orders));
    }

    public Mono<ApiResponse<OrderResponse>> updateOrderStatus(
            Long id, String newStatus, String lang) {
        log.info("[ORDER-SERVICE] Actualizando pedido #{} a {}", id, newStatus);

        try {
            OrderStatus.valueOf(newStatus);
        } catch (IllegalArgumentException e) {
            return Mono.error(new IllegalArgumentException(
                "Estado invalido. Usar: EN_PREPARACION, EN_CAMINO, ENTREGADO"));
        }

        return orderRepository.findById(id)
            .switchIfEmpty(Mono.error(new OrderNotFoundException(
                messageService.getMessage("order.not_found", lang))))
            .flatMap(order -> {
                order.setStatus(newStatus);
                order.setUpdatedAt(LocalDateTime.now());
                return orderRepository.save(order);
            })
            .flatMap(updated -> productRepository.findById(updated.getProductId())
                .map(product -> {
                    log.info("[ORDER-SERVICE] Pedido #{} -> {}", updated.getId(), newStatus);
                    OrderResponse response = OrderResponse.builder()
                        .id(updated.getId())
                        .userId(updated.getUserId())
                        .productId(updated.getProductId())
                        .productName(product.getName())
                        .quantity(updated.getQuantity())
                        .total(updated.getTotal())
                        .status(updated.getStatus())
                        .createdAt(updated.getCreatedAt())
                        .updatedAt(updated.getUpdatedAt())
                        .build();
                    return ApiResponse.success(
                        messageService.getMessage("order.status.updated", lang), response);
                })
            );
    }

    public Flux<OrderResponse> trackOrder(Long id) {
        log.info("[ORDER-SERVICE] Tracking reactivo pedido #{}", id);
        return Flux.interval(Duration.ofSeconds(3))
            .flatMap(tick -> orderRepository.findById(id)
                .flatMap(order -> productRepository.findById(order.getProductId())
                    .map(product -> OrderResponse.builder()
                        .id(order.getId())
                        .userId(order.getUserId())
                        .productId(order.getProductId())
                        .productName(product.getName())
                        .quantity(order.getQuantity())
                        .total(order.getTotal())
                        .status(order.getStatus())
                        .createdAt(order.getCreatedAt())
                        .updatedAt(order.getUpdatedAt())
                        .build()))
            )
            .doOnNext(resp -> log.debug("[TRACKING] Pedido #{} estado: {}",
                resp.getId(), resp.getStatus()));
    }

    private void scheduleAutoConfirmation(Long orderId) {
        Mono.delay(Duration.ofSeconds(30))
            .flatMap(tick -> orderRepository.findById(orderId))
            .flatMap(order -> {
                if (OrderStatus.EN_PREPARACION.name().equals(order.getStatus())) {
                    order.setStatus(OrderStatus.EN_CAMINO.name());
                    order.setUpdatedAt(LocalDateTime.now());
                    log.info("[AUTO-CONFIRM] Pedido #{} -> EN_CAMINO", orderId);
                    return orderRepository.save(order);
                }
                return Mono.just(order);
            })
            .subscribe();
    }
}