
package com.spdiginova.grampanchayat.repository.user;

import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.entity.user.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByMobileNumber(String mobileNumber);

    Optional<User> findByEmail(String email);

    boolean existsByMobileNumber(String mobileNumber);

    boolean existsByEmail(String email);

    boolean existsByRole(UserRole role);
}