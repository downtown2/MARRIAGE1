document.addEventListener("DOMContentLoaded", () => {
  const waNumber = "2349066411015";
  const myEmail = "Samuelogheneovo4@gmail.com";

  const form = document.querySelector("#intakeForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());

      if (!data.date || !data.time) {
        alert("Please pick a Date and Time on the calendar!");
        return;
      }

      const msg = `💍 New Booking\nName: ${data.name}\nPhone: ${data.phone}\nDate: ${data.date}\nTime: ${data.time}\nConcern: ${data.concern}`;

      // WhatsApp
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
      
      // Email
      setTimeout(() => {
        window.location.href = `mailto:${myEmail}?subject=New Session&body=${encodeURIComponent(msg)}`;
      }, 1000);

      // Success Redirect (Create a success.html file as well)
      setTimeout(() => {
        window.location.href = "success.html";
      }, 2500);
    });
  }
});
