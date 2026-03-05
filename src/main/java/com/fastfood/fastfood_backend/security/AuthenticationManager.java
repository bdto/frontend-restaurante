package com.fastfood.fastfood_backend.security;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.ReactiveAuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class AuthenticationManager implements ReactiveAuthenticationManager {

    private final JwtUtil jwtUtil;

    @Override
    public Mono<Authentication> authenticate(Authentication authentication) {
        String token = authentication.getCredentials().toString();
        log.debug("[AUTH] Validando token JWT...");

        if (jwtUtil.isTokenValid(token)) {
            String username = jwtUtil.getUsername(token);
            String role = jwtUtil.getRole(token);
            log.info("[AUTH] Token valido para usuario: {} con rol: {}", username, role);

            var authorities = List.of(new SimpleGrantedAuthority(role));
            var authToken = new UsernamePasswordAuthenticationToken(
                    username, null, authorities
            );
            return Mono.just(authToken);
        }

        log.warn("[AUTH] Token JWT invalido o expirado");
        return Mono.empty();
    }
}