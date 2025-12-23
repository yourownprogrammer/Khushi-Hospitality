// ================= VALIDATION.JS =================
// This file ONLY handles validation
// It does NOT modify or replace existing logic

(function () {
  const form = document.getElementById("applyForm");
  if (!form) return; // safety

  const rules = {
    name: [/^[A-Za-z]+(?:\s+[A-Za-z]+)+$/, "Enter full name (letters only)"],
    email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
    phone: [/^[0-9]{7,9}$/, "Phone must be 7–9 digits (numbers only)"],
    address: [/^[A-Za-z0-9\s\-\/]+$/, "Enter valid address"],
    description: [/^[A-Za-z0-9\s]+$/, "No symbols allowed"],
    availability: [/^[A-Za-z0-9\s\-\/]+$/, "For eg: 5AM to 9AM, Sun-Thursday(use - or / to partition day and time)"]

  };

  function validateField(id) {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "Error");
    if (!input || !error) return true;

    const value = input.value.trim();

    if (!value) {
      error.textContent = "This field is required";
      input.classList.add("invalid");
      return false;
    }

    if (!rules[id][0].test(value)) {
      error.textContent = rules[id][1];
      input.classList.add("invalid");
      return false;
    }

    error.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
    return true;
  }

  // Real-time validation
  Object.keys(rules).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", () => validateField(id));
    }
  });

  // Validation gate BEFORE your existing submit logic
  form.addEventListener(
    "submit",
    function (e) {
      let valid = true;
      Object.keys(rules).forEach(id => {
        if (!validateField(id)) valid = false;
      });

      if (!valid) {
        e.preventDefault();
        e.stopImmediatePropagation(); // block existing submit handler
      }
    },
    true // CAPTURE PHASE (important)
  );
})();
