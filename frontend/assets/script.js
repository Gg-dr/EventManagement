// Fetching Event Details from Backend API and Displaying them
document.addEventListener('DOMContentLoaded', function() {
    fetch('http://localhost/backend/api/get_event_details.php')
        .then(response => response.json())
        .then(events => {
            const eventList = document.getElementById('event-list');
            events.forEach(event => {
                const eventCard = document.createElement('div');
                eventCard.classList.add('card');
                eventCard.innerHTML = `
                    <h3>${event.EventName}</h3>
                    <p>Date: ${event.Date}</p>
                    <p>Time: ${event.Time}</p>
                    <p>Location: ${event.Location}</p>
                    <p>Price: $${event.Price}</p>
                    <p>Available Seats: ${event.AvailableSeats}</p>
                `;
                eventList.appendChild(eventCard);
            });
        })
        .catch(error => console.error('Error fetching event details:', error));
});

// Fetching Customer Details from Backend API and Displaying them
document.addEventListener('DOMContentLoaded', function() {
    fetch('http://localhost/backend/api/get_customer_details.php')
        .then(response => response.json())
        .then(customers => {
            const customerList = document.getElementById('customer-list');
            customers.forEach(customer => {
                const customerCard = document.createElement('div');
                customerCard.classList.add('card');
                customerCard.innerHTML = `
                    <h3>${customer.Name}</h3>
                    <p>Email: ${customer.Email}</p>
                    <p>Phone: ${customer.Phone}</p>
                `;
                customerList.appendChild(customerCard);
            });
        })
        .catch(error => console.error('Error fetching customer details:', error));
});

// Fetching Payment Details from Backend API and Displaying them
document.addEventListener('DOMContentLoaded', function() {
    fetch('http://localhost/backend/api/get_payment_details.php')
        .then(response => response.json())
        .then(payments => {
            const paymentList = document.getElementById('payment-list');
            payments.forEach(payment => {
                const paymentCard = document.createElement('div');
                paymentCard.classList.add('card');
                paymentCard.innerHTML = `
                    <h3>Payment ID: ${payment.Payment_ID}</h3>
                    <p>Customer: ${payment.CustomerName}</p>
                    <p>Event: ${payment.EventName}</p>
                    <p>Amount: $${payment.Amount}</p>
                    <p>Status: ${payment.Status}</p>
                `;
                paymentList.appendChild(paymentCard);
            });
        })
        .catch(error => console.error('Error fetching payment details:', error));
});
