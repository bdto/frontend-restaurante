package com.fastfood.fastfood_backend.controller;

import com.fastfood.fastfood_backend.dto.ApiResponse;
import com.fastfood.fastfood_backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/locale")
@RequiredArgsConstructor
@Slf4j
public class LocaleController {

    private final MessageService messageService;

    @GetMapping("/messages")
    public Mono<ResponseEntity<ApiResponse<Map<String, String>>>> getAllMessages(
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[LOCALE-CTRL] GET /api/locale/messages?lang={}", lang);

        Map<String, String> messages = new HashMap<>();
        String[] keys = {
            "app.name", "app.welcome",
            "auth.register.success", "auth.login.success",
            "auth.login.error", "auth.recover.success",
            "auth.user.exists", "auth.user.not_found",
            "product.not_found", "product.list.empty",
            "product.search.empty",
            "order.created", "order.not_found",
            "order.status.updated",
            "error.validation", "error.internal",
            "error.unauthorized", "error.forbidden"
        };

        for (String key : keys) {
            messages.put(key, messageService.getMessage(key, lang));
        }

        return Mono.just(ResponseEntity.ok(ApiResponse.success("OK", messages)));
    }
}