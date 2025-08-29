document.getElementById('registrationForm').addEventListener('submit', function (e) {
  const form = e.target;

  // Simple check: All required fields filled
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');

  requiredFields.forEach(field => {
    if (!field.value || (field.type === "checkbox" && !field.checked)) {
      field.style.border = "2px solid red";
      isValid = false;
    } else {
      field.style.border = "1px solid #ccc";
    }
  });

  if (!isValid) {
    e.preventDefault();
    alert("Please fill in all required fields.");
  }
});
