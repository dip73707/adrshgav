
package com.spdiginova.grampanchayat.config;

import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.entity.user.UserRole;
import com.spdiginova.grampanchayat.repository.user.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminBootstrapConfig {

    @Value("${app.bootstrap-admin.full-name:}")
    private String adminName;

    @Value("${app.bootstrap-admin.mobile:}")
    private String adminMobile;

    @Value("${app.bootstrap-admin.email:}")
    private String adminEmail;

    @Value("${app.bootstrap-admin.password:}")
    private String adminPassword;

    @Bean
    public CommandLineRunner createInitialAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // Do not create another ADMIN if one already exists.
            if (userRepository.existsByRole(UserRole.ADMIN)) {
                System.out.println("ADMIN account already exists.");
                return;
            }

            // Validate initial ADMIN details.
            if (adminName.isBlank()
                    || adminMobile.isBlank()
                    || adminEmail.isBlank()
                    || adminPassword.isBlank()) {

                throw new IllegalStateException(
                        "Initial ADMIN details are missing. "
                                + "Configure ADMIN environment variables."
                );
            }

            User admin = new User();

            admin.setFullName(adminName);
            admin.setMobileNumber(adminMobile);
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole(UserRole.ADMIN);
            admin.setActive(true);

            userRepository.save(admin);

            System.out.println("Initial ADMIN account created successfully.");
        };
    }
}
