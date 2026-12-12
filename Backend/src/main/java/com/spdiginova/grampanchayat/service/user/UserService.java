
package com.spdiginova.grampanchayat.service.user;

import com.spdiginova.grampanchayat.dto.request.RegisterRequest;
import com.spdiginova.grampanchayat.dto.response.UserResponse;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.entity.user.UserRole;
import com.spdiginova.grampanchayat.repository.user.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.spdiginova.grampanchayat.dto.request.UpdateUserRequest;
import com.spdiginova.grampanchayat.dto.request.UserStatusRequest;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Create Gram Sevak account
    public UserResponse createGramSevak(RegisterRequest request) {

        if (userRepository.existsByMobileNumber(
                request.getMobileNumber())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Mobile number already registered");
        }

        if (request.getEmail() != null
                && !request.getEmail().isBlank()
                && userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered");
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setMobileNumber(request.getMobileNumber());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword()));
        user.setRole(UserRole.GRAM_SEVAK);
        user.setActive(true);

        User savedUser = userRepository.save(user);

        return new UserResponse(savedUser);
    }


    // Update Gram Sevak details
    public UserResponse updateUser(
            Long id, UpdateUserRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        if (userRepository.existsByMobileNumber(
                request.getMobileNumber())
                && !user.getMobileNumber().equals(
                request.getMobileNumber())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Mobile number already registered");
        }

        if (request.getEmail() != null
                && !request.getEmail().isBlank()
                && userRepository.existsByEmail(request.getEmail())
                && !request.getEmail().equals(user.getEmail())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered");
        }

        user.setFullName(request.getFullName());
        user.setMobileNumber(request.getMobileNumber());
        user.setEmail(request.getEmail());

        User updatedUser = userRepository.save(user);

        return new UserResponse(updatedUser);
    }


    // Activate or deactivate Gram Sevak
    public UserResponse updateUserStatus(
            Long id, UserStatusRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        if (user.getRole() != UserRole.GRAM_SEVAK) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only Gram Sevak accounts can be updated here");
        }

        user.setActive(request.isActive());

        User updatedUser = userRepository.save(user);

        return new UserResponse(updatedUser);
    }


}
