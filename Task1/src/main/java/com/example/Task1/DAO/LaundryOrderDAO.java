package com.example.Task1.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.Task1.Model.LaundryOrder;
import com.example.Task1.Repository.LaundryOrderRepository;

@Component
public class LaundryOrderDAO {

    public final LaundryOrderRepository repository;

    public LaundryOrderDAO(LaundryOrderRepository repository) {
        this.repository = repository;
    }

    public LaundryOrder saveOrder(LaundryOrder order) {
        return repository.save(order);
    }

    public List<LaundryOrder> getAllOrders() {
        return repository.findAll();
    }

    public LaundryOrder getOrderById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    public LaundryOrder updateOrder(LaundryOrder order, Long id) {

        LaundryOrder oldData = repository.findById(id).orElseThrow();

        oldData.setCustomerName(order.getCustomerName());
        oldData.setPhone(order.getPhone());
        oldData.setServiceType(order.getServiceType());
        oldData.setClothQuantity(order.getClothQuantity());
        oldData.setTotalAmount(order.getTotalAmount());
        oldData.setOrderStatus(order.getOrderStatus());
        oldData.setOrderDate(order.getOrderDate());

        return repository.save(oldData);
    }

    public void deleteOrder(Long id) {
        repository.deleteById(id);
    }
}