document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".current-year").forEach(el => el.textContent = new Date().getFullYear());

  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("lesothoTheme");
  if (savedTheme === "dark") document.body.classList.add("dark-theme");
  if (themeToggle) {
    themeToggle.textContent = document.body.classList.contains("dark-theme") ? "Light theme" : "Switch theme";
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const theme = document.body.classList.contains("dark-theme") ? "dark" : "light";
      localStorage.setItem("lesothoTheme", theme);
      themeToggle.textContent = theme === "dark" ? "Light theme" : "Switch theme";
    });
  }


  const search = document.getElementById("destinationSearch");
  const destinationItems = [...document.querySelectorAll(".destination-item")];
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  let activeCategory = "all";
  function filterDestinations() {
    if (!destinationItems.length) return;
    const term = (search?.value || "").toLowerCase().trim();
    let visibleCount = 0;
    destinationItems.forEach(item => {
      const matchesText = item.dataset.name.includes(term) || item.textContent.toLowerCase().includes(term);
      const matchesCategory = activeCategory === "all" || item.dataset.category === activeCategory;
      const show = matchesText && matchesCategory;
      item.classList.toggle("d-none", !show);
      if (show) visibleCount++;
    });
    document.getElementById("noDestinations")?.classList.toggle("d-none", visibleCount > 0);
  }
  search?.addEventListener("input", filterDestinations);
  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.toggle("active", btn === button));
    filterDestinations();
  }));

  const galleryButtons = [...document.querySelectorAll(".gallery-button")];
  const preview = document.getElementById("galleryPreview");
  const modalElement = document.getElementById("galleryModal");
  if (galleryButtons.length && preview && modalElement && window.bootstrap) {
    const modal = new bootstrap.Modal(modalElement);
    let currentPhoto = 0;
    function showPhoto(index) {
      currentPhoto = (index + galleryButtons.length) % galleryButtons.length;
      const img = galleryButtons[currentPhoto].querySelector("img");
      preview.src = img.src;
      preview.alt = img.alt;
      document.getElementById("galleryModalLabel").textContent = `Photo ${currentPhoto + 1} of ${galleryButtons.length}`;
    }
    galleryButtons.forEach((button, index) => button.addEventListener("click", () => { showPhoto(index); modal.show(); }));
    document.getElementById("previousPhoto")?.addEventListener("click", () => showPhoto(currentPhoto - 1));
    document.getElementById("nextPhoto")?.addEventListener("click", () => showPhoto(currentPhoto + 1));
    document.addEventListener("keydown", event => {
      if (modalElement.classList.contains("show") && event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
      if (modalElement.classList.contains("show") && event.key === "ArrowRight") showPhoto(currentPhoto + 1);
    });
  }

  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    const dateInput = document.getElementById("visitDate");
    const today = new Date();
    dateInput.min = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
    const destinationParam = new URLSearchParams(window.location.search).get("destination");
    const destinationSelect = document.getElementById("destination");
    if (destinationParam) {
      const option = [...destinationSelect.options].find(opt => opt.text.toLowerCase() === destinationParam.toLowerCase());
      if (option) destinationSelect.value = option.value;
    }
    const people = document.getElementById("people");
    const service = document.getElementById("service");
    const estimate = document.getElementById("costEstimate");
    const prices = {tour:250, adventure:450, transport:180};
    function updateEstimate() {
      const count = Math.max(1, Math.min(30, Number(people.value) || 1));
      estimate.textContent = `M${(prices[service.value] || 250) * count}`;
    }
    people.addEventListener("input", updateEstimate);
    service.addEventListener("change", updateEstimate);
    updateEstimate();
    bookingForm.addEventListener("submit", event => {
      event.preventDefault();
      bookingForm.classList.add("was-validated");
      const phone = document.getElementById("phone");
      phone.setCustomValidity(phone.value.trim().length >= 7 ? "" : "Please enter a valid phone number.");
      if (!bookingForm.checkValidity()) {
        document.getElementById("bookingAlert").className = "alert alert-danger";
        document.getElementById("bookingAlert").textContent = "Please check the highlighted fields and correct any errors.";
        phone.reportValidity();
        return;
      }
      const name = document.getElementById("fullName").value.trim();
      const alertBox = document.getElementById("bookingAlert");
      alertBox.className = "alert alert-success";
      alertBox.textContent = `Thank you, ${name}! Your enquiry has been prepared for ${destinationSelect.value}. This is a demo only; no real booking was sent.`;
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
      updateEstimate();
    });
    bookingForm.addEventListener("reset", () => {
      setTimeout(() => {
        bookingForm.classList.remove("was-validated");
        document.getElementById("bookingAlert").className = "alert d-none";
        updateEstimate();
      }, 0);
    });
  }

  const registerForm = document.getElementById("registerForm");
  const savedNameMessage = document.getElementById("savedNameMessage");
  if (registerForm && savedNameMessage) {
    const savedName = localStorage.getItem("lesothoVisitorName");
    if (savedName) savedNameMessage.textContent = `Welcome back, ${savedName}! Your name is saved in this browser.`;
    registerForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("registerName").value.trim();
      if (name.length < 2) { savedNameMessage.textContent = "Please enter at least 2 characters."; return; }
      localStorage.setItem("lesothoVisitorName", name);
      savedNameMessage.textContent = `Thank you, ${name}. Your name has been saved in this browser.`;
      registerForm.reset();
    });
  }
});

document.addEventListener("DOMContentLoaded",function(){
  const themeButton = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("theme");

  if(savedTheme==="dark"){
    document.body.classList.add("dark-mode");
    themeButton.innerHTML = "☀️Light Theme";
  }

  themeButton.addEventListener("click",function(){

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme","dark");

      themeButton.innerHTML = "☀️Light Theme";
    } else {
      localStorage.setItem("theme","light");

      themeButton.innerHTML = "🌙Dark Theme";
    }
  })
})
