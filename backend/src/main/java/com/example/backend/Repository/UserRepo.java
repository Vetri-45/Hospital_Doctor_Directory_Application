package com.example.backend.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.Modal.User;

public interface UserRepo extends JpaRepository<User,Long> {
    

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    
}
