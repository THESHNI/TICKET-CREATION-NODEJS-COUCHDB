const ticketForm = document.getElementById("ticketForm");
const ticketsContainer = document.getElementById("ticketsContainer");
const logoutBtn = document.getElementById("logoutBtn");

async function fetchTickets() {
  try {
    const res = await fetch("/api/tickets", {
      credentials: "include"
    });
    const tickets = await res.json();
    ticketsContainer.innerHTML = "";
    tickets.forEach(ticket => {
      const div = document.createElement("div");
      div.classList.add("ticket");
      div.innerHTML = `
        <h4>${ticket.title} (${ticket.priority})</h4>
        <p>${ticket.description}</p>
        <p>Assigned To: ${ticket.assigned_to}</p>
        <button onclick="deleteTicket('${ticket._id}')">Delete</button>
      `;
      ticketsContainer.appendChild(div);
    });
  } catch (err) {
    ticketsContainer.textContent = "Cannot fetch tickets";
  }
}

if (ticketForm) {
  ticketForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(ticketForm).entries());
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      const result = await res.json();
      alert(result.message);
      if (res.ok) {
        ticketForm.reset();
        fetchTickets();
      }
    } catch (err) {
      alert("Server error");
    }
  });
}

async function deleteTicket(id) {
  try {
    const res = await fetch(`/api/tickets/${id}`, {
      method: "DELETE",
      credentials: "include"
    });
    const result = await res.json();
    alert(result.message);
    fetchTickets();
  } catch (err) {
    alert("Server error");
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await fetch("/api/logout", { method: "POST", credentials: "include" });
    window.location.href = "/html/login.html";
  });
}

// Load tickets on page load
if (ticketsContainer) fetchTickets();
