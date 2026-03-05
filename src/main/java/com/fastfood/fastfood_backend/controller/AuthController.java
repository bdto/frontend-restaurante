package com.fastfood.fastfood_backend.controller;

import com.fastfood.fastfood_backend.dto.*;
import com.fastfood.fastfood_backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public Mono<ResponseEntity<ApiResponse<LoginResponse>>> register(
            @Valid @RequestBody RegisterRequest request,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[AUTH-CTRL] POST /api/auth/register - {}", request.getUsername());
        return authService.register(request, lang)
                .map(response -> ResponseEntity.status(HttpStatus.CREATED).body(response));
    }

    @PostMapping("/login")
    public Mono<ResponseEntity<ApiResponse<LoginResponse>>> login(
            @Valid @RequestBody LoginRequest request,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[AUTH-CTRL] POST /api/auth/login - {}", request.getUsername());
        return authService.login(request, lang)
                .map(ResponseEntity::ok);
    }

    @PostMapping("/recover-password")
    public Mono<ResponseEntity<ApiResponse<String>>> recoverPassword(
            @Valid @RequestBody RecoverPasswordRequest request,
            @RequestParam(value = "lang", defaultValue = "es") String lang) {
        log.info("[AUTH-CTRL] POST /api/auth/recover-password - {}", request.getEmail());
        return authService.recoverPassword(request, lang)
                .map(ResponseEntity::ok);
    }
}