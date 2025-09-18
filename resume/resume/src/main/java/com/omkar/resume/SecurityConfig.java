package com.omkar.resume;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // ✅ modern way
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/**").permitAll() // allow frontend to call API
                .anyRequest().permitAll()               // allow everything else too
            );
        return http.build();
    }
}
