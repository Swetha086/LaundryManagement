package com.example.Task1.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Task1.Model.LaundryOrder;
import com.example.Task1.Service.LaundryOrderService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/laundry-orders")
public class LaundryOrderController {

    public final LaundryOrderService service;

    public LaundryOrderController(LaundryOrderService service) {
        this.service = service;
    }

    @PostMapping
    public LaundryOrder addOrder(@RequestBody LaundryOrder order) {
        return service.addOrder(order);
    }

    @GetMapping
    public List<LaundryOrder> getAllOrders() {
        return service.getAllOrders();
    }

    @GetMapping("/{id}")
    public LaundryOrder getOrderById(@PathVariable Long id) {
        return service.getOrderById(id);
    }

    @PutMapping("/{id}")
    public LaundryOrder updateOrder(@PathVariable Long id, @RequestBody LaundryOrder order) {
        return service.updateOrder(order, id);
    }

    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id) {
        try {
            service.deleteOrder(id);
            return "Deleted Successfully";
        } catch (Exception e) {
            return "ERROR " + e;
        }
    }
}