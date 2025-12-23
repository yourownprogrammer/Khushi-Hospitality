// ===== Scroll Animations =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.service-card, .about, .contact').forEach(el => observer.observe(el));

// ===== Scroll to Top =====
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 400 ? "block" : "none";
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Shrink Header =====
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("shrink", window.scrollY > 50);
});

// ===== Modal + WhatsApp Form =====
const modal = document.getElementById("applyModal");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("applyForm");
const jobTitleText = document.getElementById("jobTitle");
let selectedJob = "";

// Open modal
document.querySelectorAll(".whatsapp-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    selectedJob = btn.closest(".service-card").querySelector("h3").innerText;
    jobTitleText.innerText = `Position: ${selectedJob}`;
    modal.style.display = "block";
  });
});

// Close modal
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// Submit form -> WhatsApp
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById("name").value);
  const email = encodeURIComponent(document.getElementById("email").value);
  const phone = encodeURIComponent(document.getElementById("phone").value);
  const address = encodeURIComponent(document.getElementById("address").value);



  
  const message = 
    `Hi, my name is ${name}.%0A` +
    `I would like to apply for the ${selectedJob} position.%0A%0A` +
    `Email: ${email}%0APhone: ${phone}%0AAddress: ${address}`;
  const whatsappURL = `https://wa.me/971526782651?text=${message}`;
  window.open(whatsappURL, "_blank");
  modal.style.display = "none";
  form.reset();
});


