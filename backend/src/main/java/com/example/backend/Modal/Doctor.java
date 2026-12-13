package com.example.backend.Modal;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity 
@Table(name = "doctor")
public class Doctor{

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    private String doctorName;

    private String specialization;

    private String phone;

    private String availDays;

    public Doctor(String doctorName, String specialization, String phone, String availDays) {
        this.doctorName = doctorName;
        this.specialization = specialization;
        this.phone = phone;
        this.availDays = availDays;
    }

    public Doctor(){

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAvailDays() {
        return availDays;
    }

    public void setAvailDays(String availDays) {
       this. availDays = availDays;
    }



    
    

    


}
