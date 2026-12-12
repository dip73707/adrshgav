
package com.spdiginova.grampanchayat.controller.user;

import com.spdiginova.grampanchayat.dto.response.UserResponse;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.repository.user.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import com.spdiginova.grampanchayat.dto.request.UserStatusRequest;
import com.spdiginova.grampanchayat.dto.request.RegisterRequest;
import com.spdiginova.grampanchayat.service.user.UserService;
import org.springframework.http.HttpStatus;
import com.spdiginova.grampanchayat.dto.request.UpdateUserRequest;

@RestController
@RequestMapping("/api/v1/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class UserController {

    private final UserRepository userRepository;
    private final UserService userService;

    public UserController(
            UserRepository userRepository,
            UserService userService) {
        this.userRepository = userRepository;
        this.userService = userService;
    }

    // Get all users
    @GetMapping
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(UserResponse::new)
                .toList();
    }


    // Get user by ID
    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(
            @PathVariable Long id) {

        return userRepository.findById(id)
                .map(UserResponse::new)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    // Create Gram Sevak
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse createGramSevak(
            @Valid @RequestBody RegisterRequest request) {

        return userService.createGramSevak(request);
    }


    // Update user details
    @PutMapping("/{id}")
    public UserResponse updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UpdateUserRequest request) {

        return userService.updateUser(id, request);
    }


    // Activate or deactivate user
    @PatchMapping("/{id}/status")
    public UserResponse updateUserStatus(
            @PathVariable Long id,
            @RequestBody UserStatusRequest request) {

        return userService.updateUserStatus(id, request);
    }


}
