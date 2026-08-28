let orders = JSON.parse(localStorage.getItem("orders")) || [];

function addItem(name, price) {

    orders.push({
        name: name,
        price: price
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    alert(name + " added to your order!");

    window.location.href = "order.html";
}

function displayOrders() {

    let orderList = document.getElementById("orderList");
    let totalElement = document.getElementById("total");

    if (!orderList) {
        return;
    }

    orderList.innerHTML = "";

    let total = 0;

    if (orders.length === 0) {

        orderList.innerHTML = "<p>Your order is empty.</p>";

    } else {

        orders.forEach(function(item, index) {

            total += item.price;

            orderList.innerHTML += `
                <div class="order-item">
                    <span>${item.name}</span>
                    <span>₹${item.price}</span>
                </div>
            `;

        });
    }

    totalElement.innerText = total;
}

function placeOrder() {

    if (orders.length === 0) {
        alert("Please add some food items first!");
        return;
    }

    alert("🎉 Your order has been placed successfully!");

    orders = [];

    localStorage.removeItem("orders");

    displayOrders();
}

displayOrders();
