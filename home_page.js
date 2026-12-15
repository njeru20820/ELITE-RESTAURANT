document.addEventListener("DOMContentLoaded", () => {
  const hoursCard = document.querySelector(".hours-card");

  if (hoursCard) {
    const currentHour = new Date().getHours();
    const isOpen = currentHour >= 7 && currentHour < 22;

    const statusBadge = document.createElement("p");
    statusBadge.textContent = isOpen ? "● Open Now" : "● Currently Closed";
    statusBadge.style.fontWeight = "bold";
    statusBadge.style.marginTop = "8px";
    statusBadge.style.color = isOpen ? "#1b7a3d" : "#b42318";

    hoursCard.appendChild(statusBadge);
  }
});