package com.example.backend.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.Modal.Doctor;
import com.example.backend.Service.DoctorService;

@RestController 
@RequestMapping ("/api")
public class DoctorController {

    @Autowired 
    private DoctorService doctorService;


    @GetMapping("/doctors")
    public ResponseEntity<List<Doctor>>getAll(){

        return ResponseEntity.ok(doctorService.getAll());
        
    }

    @GetMapping ("/doctors/{id}")
    public ResponseEntity<Doctor>getById(@PathVariable Long id){

        return doctorService.getById(id)
         .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/doctors")
    public ResponseEntity<Doctor>create(@RequestBody Doctor doctor){

        return ResponseEntity.status(HttpStatus.CREATED).body( doctorService.create(doctor));

    }

    @DeleteMapping ("/doctors/{id}")
    public ResponseEntity<String>deleteById(@PathVariable Long id){

        if (doctorService.deleteById(id)) {
            return ResponseEntity.ok("Deleted SuccessFully");
        }
        return ResponseEntity.notFound().build();
     }

     @DeleteMapping ("/doctors")
     public ResponseEntity<String>deleteAll(){
        return ResponseEntity.status(HttpStatus.CREATED).body(doctorService.deleteAll());
     }

     @PutMapping("doctors/{id}")
     public ResponseEntity<Doctor>update(@PathVariable Long id,@RequestBody Doctor doctor){
          return doctorService.update(id,doctor)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());


     }


    
}
