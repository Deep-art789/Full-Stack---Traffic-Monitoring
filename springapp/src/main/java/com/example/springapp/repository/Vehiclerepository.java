package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.Vehicle;


@Repository
public interface Vehiclerepository extends JpaRepository<Vehicle, Long> {
}