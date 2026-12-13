package com.example.backend.Service;

import java.util.List;
import java.util.Optional;

import javax.management.RuntimeErrorException;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.backend.Modal.Doctor;
import com.example.backend.Repository.DoctorRepo;

@Service  
public class DoctorService {

    @Autowired 
    private DoctorRepo doctorRepo;

    public List<Doctor> getAll() {
       return doctorRepo.findAll();
    }

    public Optional<Doctor> getById(Long id) {
       return doctorRepo.findById(id);
                               
    }

    public Doctor create(Doctor doctor) {
       return doctorRepo.save(doctor);
    }

    public boolean deleteById(Long id) {

          if (!doctorRepo.existsById(id)) {
            return false;
        }
        doctorRepo.deleteById(id);
        return true;
      
       
    }

    public String deleteAll() {

        doctorRepo.deleteAll();
        return "All Deleted Successfully";
       
    }

    public Optional<Doctor> update(Long id, Doctor newData) {
        return doctorRepo.findById(id).map(existing -> {
            existing.setDoctorName(newData.getDoctorName());
            existing.setPhone(newData.getPhone());
            existing.setSpecialization(newData.getSpecialization());
            existing.setAvailDays(newData.getAvailDays());
            return doctorRepo.save(existing);
        }
        );
    }

   

   
    
}
