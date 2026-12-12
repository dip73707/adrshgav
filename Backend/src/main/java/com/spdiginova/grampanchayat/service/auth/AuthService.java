
package com.spdiginova.grampanchayat.service.auth;

import com.spdiginova.grampanchayat.dto.request.LoginRequest;
import com.spdiginova.grampanchayat.dto.request.RegisterRequest;
import com.spdiginova.grampanchayat.dto.response.LoginResponse;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.entity.user.UserRole;
import com.spdiginova.grampanchayat.repository.user.UserRepository;
import com.spdiginova.grampanchayat.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public String registerGramSevak(RegisterRequest request) {

        if (userRepository.existsByMobileNumber(request.getMobileNumber())) {
            throw new IllegalArgumentException(
                    "Mobile number is already registered");
        }

        if (request.getEmail() != null &&
                !request.getEmail().isBlank() &&
                userRepository.existsByEmail(request.getEmail())) {

            throw new IllegalArgumentException(
                    "Email is already registered");
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setMobileNumber(request.getMobileNumber());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Public registration is restricted to GRAM_SEVAK.
        user.setRole(UserRole.GRAM_SEVAK);
        user.setActive(true);

        userRepository.save(user);

        return "Gram Sevak registered successfully";
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository
                .findByMobileNumber(request.getMobileNumber())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid mobile number or password"));

        if (!user.isActive()) {
            throw new IllegalArgumentException(
                    "Your account is inactive. Contact administrator");
        }

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {

            throw new IllegalArgumentException(
                    "Invalid mobile number or password");
        }

        String token = jwtService.generateToken(user.getMobileNumber());

        return new LoginResponse(
                token,
                user.getId(),
                user.getFullName(),
                user.getMobileNumber(),
                user.getEmail(),
                user.getRole()
        );
    }
}
