package com.fastfood.fastfood_backend.controller;

import com.fastfood.fastfood_backend.dto.ApiResponse;
import com.fastfood.fastfood_backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@Slf4j
public class PublicController {

    private final MessageService messageService;

    @GetMapping("/welcome")
    public Mono<ResponseEntity<ApiResponse<String>>> welcome(
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[PUBLIC-CTRL] GET /api/public/welcome?lang={}", lang);
        String message = messageService.getMessage("app.welcome", lang);
        return Mono.just(ResponseEntity.ok(ApiResponse.success("OK", message)));
    }

    @GetMapping("/health")
    public Mono<ResponseEntity<ApiResponse<String>>> health() {
        log.info("[PUBLIC-CTRL] GET /api/public/health");
        return Mono.just(ResponseEntity.ok(
            ApiResponse.success("OK", "Service is running - Boot 4.0.3")));
    }
}