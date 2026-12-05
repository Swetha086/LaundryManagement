package com.example.Task1.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Task1.DAO.LaundryOrderDAO;
import com.example.Task1.Model.LaundryOrder;

@Service
public class LaundryOrderService {

    public final LaundryOrderDAO dao;

    public LaundryOrderService(LaundryOrderDAO dao) {
        this.dao = dao;
    }

    public LaundryOrder addOrder(LaundryOrder order) {
        return dao.saveOrder(order);
    }

    public List<LaundryOrder> getAllOrders() {
        return dao.getAllOrders();
    }

    public LaundryOrder getOrderById(Long id) {
        return dao.getOrderById(id);
    }

    public LaundryOrder updateOrder(LaundryOrder order, Long id) {
        return dao.updateOrder(order, id);
    }

    public void deleteOrder(Long id) {
        dao.deleteOrder(id);
    }
}