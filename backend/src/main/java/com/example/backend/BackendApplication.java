package com.example.backend;


import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import com.example.backend.Modal.User;
import com.example.backend.Repository.UserRepo;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

		@Bean
     CommandLineRunner createDoctor(
            UserRepo userRepo,
            PasswordEncoder passwordEncoder) {

        return args -> {
            if (!userRepo.existsByUsername("doctor")) {
                userRepo.save(
                    new User(
                        "doctor",
                        passwordEncoder.encode("doctor123"),
                        "DOCTOR"
                    )
                );
			}
		
	
	};
}}

	








