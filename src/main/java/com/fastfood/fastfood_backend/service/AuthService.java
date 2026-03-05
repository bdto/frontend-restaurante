package com.fastfood.fastfood_backend.service;

import com.fastfood.fastfood_backend.dto.*;
import com.fastfood.fastfood_backend.exception.UserAlreadyExistsException;
import com.fastfood.fastfood_backend.exception.UserNotFoundException;
import com.fastfood.fastfood_backend.model.User;
import com.fastfood.fastfood_backend.repository.UserRepository;
import com.fastfood.fastfood_backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final MessageService messageService;

    public Mono<ApiResponse<LoginResponse>> register(
            RegisterRequest request, String lang) {
        log.info("[AUTH-SERVICE] Registrando usuario: {}", request.getUsername());

        return userRepository.existsByUsername(request.getUsername())
                .flatMap(existsUsername -> {
                    if (existsUsername) {
                        log.warn("[AUTH-SERVICE] Username ya existe: {}", request.getUsername());
                        return Mono.error(new UserAlreadyExistsException(
                            messageService.getMessage("auth.user.exists", lang)));
                    }
                    return userRepository.existsByEmail(request.getEmail());
                })
                .flatMap(existsEmail -> {
                    if (existsEmail) {
                        log.warn("[AUTH-SERVICE] Email ya existe: {}", request.getEmail());
                        return Mono.error(new UserAlreadyExistsException(
                            messageService.getMessage("auth.user.exists", lang)));
                    }

                    User newUser = User.builder()
                            .username(request.getUsername())
                            .email(request.getEmail())
                            .password(passwordEncoder.encode(request.getPassword()))
                            .role("ROLE_USER")
                            .createdAt(LocalDateTime.now())
                            .build();

                    return userRepository.save(newUser);
                })
                .map(savedUser -> {
                    log.info("[AUTH-SERVICE] Usuario registrado: {}", savedUser.getUsername());
                    String token = jwtUtil.generateToken(
                        savedUser.getUsername(), savedUser.getRole());

                    LoginResponse response = LoginResponse.builder()
                            .token(token)
                            .username(savedUser.getUsername())
                            .role(savedUser.getRole())
                            .message(messageService.getMessage("auth.register.success", lang))
                            .build();

                    return ApiResponse.created(
                        messageService.getMessage("auth.register.success", lang), response);
                });
    }

    public Mono<ApiResponse<LoginResponse>> login(LoginRequest request, String lang) {
        log.info("[AUTH-SERVICE] Login para: {}", request.getUsername());

        return userRepository.findByUsername(request.getUsername())
                .switchIfEmpty(Mono.error(new UserNotFoundException(
                    messageService.getMessage("auth.login.error", lang))))
                .flatMap(user -> {
                    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                        log.warn("[AUTH-SERVICE] Contrasena incorrecta para: {}", request.getUsername());
                        return Mono.error(new UserNotFoundException(
                            messageService.getMessage("auth.login.error", lang)));
                    }

                    log.info("[AUTH-SERVICE] Login exitoso para: {}", user.getUsername());
                    String token = jwtUtil.generateToken(user.getUsername(), user.getRole());

                    LoginResponse response = LoginResponse.builder()
                            .token(token)
                            .username(user.getUsername())
                            .role(user.getRole())
                            .message(messageService.getMessage("auth.login.success", lang))
                            .build();

                    return Mono.just(ApiResponse.success(
                        messageService.getMessage("auth.login.success", lang), response));
                });
    }

    public Mono<ApiResponse<String>> recoverPassword(
            RecoverPasswordRequest request, String lang) {
        log.info("[AUTH-SERVICE] Recuperacion para: {}", request.getEmail());

        return userRepository.findByEmail(request.getEmail())
                .switchIfEmpty(Mono.error(new UserNotFoundException(
                    messageService.getMessage("auth.email.not_found", lang))))
                .flatMap(user -> {
                    user.setPassword(passwordEncoder.encode(request.getNewPassword()));
                    return userRepository.save(user);
                })
                .map(updated -> {
                    log.info("[AUTH-SERVICE] Contrasena actualizada para: {}", updated.getEmail());
                    return ApiResponse.success(
                        messageService.getMessage("auth.recover.success", lang),
                        messageService.getMessage("auth.recover.success", lang));
                });
    }
}