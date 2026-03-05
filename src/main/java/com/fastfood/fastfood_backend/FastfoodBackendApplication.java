package com.fastfood.fastfood_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FastfoodBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(FastfoodBackendApplication.class, args);
        System.out.println("============================================");
        System.out.println("  FastFood Backend - Spring Boot 4.0.3      ");
        System.out.println("  Spring Framework 7 + Security 7           ");
        System.out.println("  Corriendo en http://localhost:8080         ");
        System.out.println("============================================");
    }
}