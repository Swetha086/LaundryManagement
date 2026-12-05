package com.example.Task1.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Task1.Model.LaundryOrder;

public interface LaundryOrderRepository extends JpaRepository<LaundryOrder, Long> {

}