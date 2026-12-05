
const API_URL = "http://localhost:2007/api/laundry-orders";

document.addEventListener("DOMContentLoaded", getAllOrders);

document.getElementById("orderForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("orderId").value;

    const order = {
        customerName: document.getElementById("customerName").value,
        phone: document.getElementById("phone").value,
        serviceType: document.getElementById("serviceType").value,
        clothQuantity: parseInt(document.getElementById("clothQuantity").value),
        totalAmount: parseFloat(document.getElementById("totalAmount").value),
        orderStatus: document.getElementById("orderStatus").value,
        orderDate: document.getElementById("orderDate").value
    };

    try {
        let response;

        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(order)
            });
        } else {
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(order)
            });
        }

        if (!response.ok) {
            throw new Error("Unable to save order");
        }

        alert(id ? "Order Updated Successfully" : "Order Added Successfully");

        clearForm();
        getAllOrders();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

async function getAllOrders() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch orders");
        }

        const orders = await response.json();

        displayOrders(orders);

    } catch (error) {
        document.getElementById("orderTable").innerHTML =
            `<tr><td colspan="9">Unable to connect to server. Start your Spring Boot application.</td></tr>`;
        console.error(error);
    }
}

function displayOrders(orders) {
    const table = document.getElementById("orderTable");

    table.innerHTML = "";

    if (orders.length === 0) {
        table.innerHTML = `<tr><td colspan="9">No Orders Found</td></tr>`;
        return;
    }

    orders.forEach(order => {
        const row = document.createElement("tr");

        const values = [
            order.orderId,
            order.customerName,
            order.phone,
            order.serviceType,
            order.clothQuantity,
            order.totalAmount,
            order.orderStatus,
            order.orderDate
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editOrder(order));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteOrder(order.orderId));

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

async function searchOrder() {
    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please Enter Order ID");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Order Not Found");
        }

        const order = await response.json();

        displayOrders([order]);

    } catch (error) {
        alert(error.message);
    }
}

function editOrder(order) {
    document.getElementById("orderId").value = order.orderId;
    document.getElementById("customerName").value = order.customerName;
    document.getElementById("phone").value = order.phone;
    document.getElementById("serviceType").value = order.serviceType;
    document.getElementById("clothQuantity").value = order.clothQuantity;
    document.getElementById("totalAmount").value = order.totalAmount;
    document.getElementById("orderStatus").value = order.orderStatus;
    document.getElementById("orderDate").value = order.orderDate;

    document.getElementById("formTitle").textContent = "Update Laundry Order";
    document.getElementById("submitBtn").textContent = "Update Order";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteOrder(id) {
    if (!confirm("Are you sure you want to delete this order?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete order");
        }

        alert("Order Deleted Successfully");

        getAllOrders();

    } catch (error) {
        alert("Error: " + error.message);
    }
}

function clearForm() {
    document.getElementById("orderForm").reset();

    document.getElementById("orderId").value = "";

    document.getElementById("formTitle").textContent = "Add Laundry Order";

    document.getElementById("submitBtn").textContent = "Add Order";
}
