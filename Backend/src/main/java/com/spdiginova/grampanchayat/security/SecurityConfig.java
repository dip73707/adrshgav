
package com.spdiginova.grampanchayat.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )

                .authorizeHttpRequests(auth -> auth

                        .requestMatchers("/error").permitAll()

                        // 1. Public authentication
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/auth/login"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/auth/register"
                        ).hasRole("ADMIN")

                        // 2. Public certificate forwarding
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/certificate-requests/forward"
                        ).permitAll()

                        // 3. DEVELOPMENT WORKS - GRAM SEVAK MANAGEMENT
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/development-works/management"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/development-works",
                                "/api/v1/development-works/**"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/v1/development-works/**"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.PATCH,
                                "/api/v1/development-works/**"
                        ).hasRole("GRAM_SEVAK")

                        // 4. NOTICES - GRAM SEVAK MANAGEMENT
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/notices/management",
                                "/api/v1/notices/management/**"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/notices"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/v1/notices/**"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.PATCH,
                                "/api/v1/notices/**"
                        ).hasRole("GRAM_SEVAK")

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/v1/notices/**"
                        ).hasRole("GRAM_SEVAK")

                        // 5. PUBLIC NOTICES
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/notices",
                                "/api/v1/notices/**"
                        ).permitAll()

                        // 6. PUBLIC DEVELOPMENT WORKS
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/development-works",
                                "/api/v1/development-works/{id}",
                                "/api/v1/development-works/village/**"
                        ).permitAll()

                        // 7. Public GET APIs
                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/v1/villages",
                                "/api/v1/villages/**",

                                "/api/v1/certificate-types",
                                "/api/v1/certificate-types/**",

                                "/api/v1/village-statistics",
                                "/api/v1/village-statistics/**",

                                "/api/v1/village-officials",
                                "/api/v1/village-officials/**"
                        ).permitAll()

                        // 8. Admin-only APIs
                        .requestMatchers("/api/v1/admin/**")
                        .hasRole("ADMIN")

                        // 9. Gram Sevak-specific APIs
                        .requestMatchers("/api/v1/gram-sevak/**")
                        .hasRole("GRAM_SEVAK")

                        // 10. Admin-only POST APIs
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/villages",
                                "/api/v1/villages/**",

                                "/api/v1/certificate-types",
                                "/api/v1/certificate-types/**",

                                "/api/v1/village-statistics",
                                "/api/v1/village-statistics/**",

                                "/api/v1/village-officials",
                                "/api/v1/village-officials/**"
                        ).hasRole("ADMIN")

                        // 11. Admin-only PUT APIs
                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/v1/villages/**",
                                "/api/v1/certificate-types/**",
                                "/api/v1/village-statistics/**",
                                "/api/v1/village-officials/**"
                        ).hasRole("ADMIN")

                        // 12. Admin-only PATCH APIs
                        .requestMatchers(
                                HttpMethod.PATCH,
                                "/api/v1/villages/**",
                                "/api/v1/certificate-types/**",
                                "/api/v1/village-statistics/**",
                                "/api/v1/village-officials/**"
                        ).hasRole("ADMIN")

                        // 13. Admin-only DELETE APIs
                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/v1/villages/**",
                                "/api/v1/certificate-types/**",
                                "/api/v1/village-statistics/**",
                                "/api/v1/village-officials/**"
                        ).hasRole("ADMIN")

                        // Public Gram Panchayat email submission
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/gp-email/send"
                        ).permitAll()

                        // 14. All remaining APIs require authentication
                        .anyRequest().authenticated()
                )

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }
}
