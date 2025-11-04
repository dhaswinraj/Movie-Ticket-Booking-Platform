    document.addEventListener("DOMContentLoaded", () => {
      const movieSelect = document.getElementById("movie");
      const count = document.getElementById("count");
      const total = document.getElementById("total");
      const confirmBtn = document.getElementById("confirm");

      let ticketPrice = +movieSelect.value;

      function updateSelectedCount() {
        const selectedSeats = document.querySelectorAll(".row .seat.selected");
        const selectedSeatsCount = selectedSeats.length;

        count.textContent = selectedSeatsCount;
        total.textContent = selectedSeatsCount * ticketPrice;
      }

      movieSelect.addEventListener("change", (e) => {
        ticketPrice = +e.target.value;
        updateSelectedCount();
      });

      document.addEventListener("click", (e) => {
        if (e.target.classList.contains("seat") && !e.target.classList.contains("booked")) {
          e.target.classList.toggle("selected");
          updateSelectedCount();
        }
      });

      confirmBtn.addEventListener("click", () => {
        const selectedSeats = document.querySelectorAll(".row .seat.selected");
        const seatCount = selectedSeats.length;
        const totalCost = seatCount * ticketPrice;

        if (seatCount === 0) {
          alert("Select at least one seat to continue your booking!");
          return;
        }

        alert(`Booking Confirmed!\nSeats: ${seatCount}\nTotal Price: ₹${totalCost}`);

        selectedSeats.forEach(seat => {
          seat.classList.remove("selected");
          seat.classList.add("booked");
        });

        updateSelectedCount();
      });
    });