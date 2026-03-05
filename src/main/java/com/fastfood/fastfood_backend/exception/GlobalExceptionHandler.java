package com.fastfood.fastfood_backend.exception;

import com.fastfood.fastfood_backend.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.bind.support.WebExchangeBindException;
import reactor.core.publisher.Mono;

import java.util.stream.Collectors;

@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

    @ExceptionHandler(UserAlreadyExistsException.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleUserExists(
            UserAlreadyExistsException ex) {
        log.error("[EXCEPTION] Usuario ya existe: {}", ex.getMessage());
        return Mono.just(ResponseEntity.status(HttpStatus.CONFLICT)
                .body(ApiResponse.error(409, ex.getMessage())));
    }

    @ExceptionHandler(UserNotFoundException.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleUserNotFound(
            UserNotFoundException ex) {
        log.error("[EXCEPTION] Usuario no encontrado: {}", ex.getMessage());
        return Mono.just(ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(404, ex.getMessage())));
    }

    @ExceptionHandler(ProductNotFoundException.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleProductNotFound(
            ProductNotFoundException ex) {
        log.error("[EXCEPTION] Producto no encontrado: {}", ex.getMessage());
        return Mono.just(ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(404, ex.getMessage())));
    }

    @ExceptionHandler(OrderNotFoundException.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleOrderNotFound(
            OrderNotFoundException ex) {
        log.error("[EXCEPTION] Pedido no encontrado: {}", ex.getMessage());
        return Mono.just(ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(404, ex.getMessage())));
    }

    @ExceptionHandler(WebExchangeBindException.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleValidation(
            WebExchangeBindException ex) {
        String errors = ex.getBindingResult().getFieldErrors().stream()
                .map(err -> err.getField() + ": " + err.getDefaultMessage())
                .collect(Collectors.joining(", "));
        log.error("[VALIDATION] Errores: {}", errors);
        return Mono.just(ResponseEntity.badRequest()
                .body(ApiResponse.error(400, errors)));
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleIllegalArgument(
            IllegalArgumentException ex) {
        log.error("[EXCEPTION] Argumento invalido: {}", ex.getMessage());
        return Mono.just(ResponseEntity.badRequest()
                .body(ApiResponse.error(400, ex.getMessage())));
    }

    @ExceptionHandler(Exception.class)
    public Mono<ResponseEntity<ApiResponse<Void>>> handleGeneral(Exception ex) {
        log.error("[EXCEPTION] Error no controlado: {}", ex.getMessage(), ex);
        return Mono.just(ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error(500, "Error interno del servidor")));
    }
}