package com.example.backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.backend.Modal.Doctor;

@Repository 
public interface DoctorRepo extends JpaRepository<Doctor,Long> {
   
    
    
} 
