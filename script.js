
const form = document.getElementById("bookingForm");

function showBookings() {

    const bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    const bookingList = document.getElementById("bookingList");

    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.textContent = "No bookings available.";
        return;
    }

    bookings.forEach(function(booking) {

        const item = document.createElement("div");
        item.className = "booking-item";

        item.textContent =
            booking.name + " - " +
            booking.device + " - " +
            booking.problem;

        bookingList.appendChild(item);

    });
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const device = document.getElementById("device").value;
    const problem = document.getElementById("problem").value;

    const booking = {
        name: name,
        device: device,
        problem: problem
    };

    let bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    form.reset();

    document.getElementById("message").textContent =
        "Booking submitted successfully!";

    showBookings();

});

showBookings();
