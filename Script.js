function showMessageBox(title, body, type) {
  const box = document.getElementById("messageBox");
  const titleEl = document.getElementById("messageTitle");
  const bodyEl = document.getElementById("messageBody");

  titleEl.textContent = title;
  bodyEl.textContent = body;
  box.style.display = "block";

  if (type === "success") {
    box.classList.remove("border-red-500");
    box.classList.add("border-indigo-500");
  } else if (type === "error") {
    box.classList.remove("border-indigo-500");
    box.classList.add("border-red-500");
  }
}

function closeMessageBox() {
  document.getElementById("messageBox").style.display = "none";
}

function validateForm() {
  const form = document.getElementById("admissionForm");
  const email = form.email.value;
  const phone = form.phone.value;
  const marks = parseFloat(form["12thMarks"].value);
  let isValid = true;
  let errorMessage = "Please correct the following errors:\n";

  if (!form.checkValidity()) {
    errorMessage += "- Please fill out all required fields (*).\n";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorMessage += "- Invalid email format.\n";
    form.email.classList.add("border-red-500");
    isValid = false;
  } else {
    form.email.classList.remove("border-red-500");
  }

  const phonePattern = /^\d{10}$/;
  if (phone.length > 0 && !phonePattern.test(phone)) {
    errorMessage += "- Phone number must be 10 digits.\n";
    form.phone.classList.add("border-red-500");
    isValid = false;
  } else {
    form.phone.classList.remove("border-red-500");
  }

  if (!isNaN(marks) && (marks < 60 || marks > 100)) {
    errorMessage += "- 12th Marks must be between 60 and 100.\n";
    form["12thMarks"].classList.add("border-red-500");
    isValid = false;
  } else {
    form["12thMarks"].classList.remove("border-red-500");
  }

  if (!isValid) {
    showMessageBox("Validation Error", errorMessage.trim(), "error");
  }

  return isValid;
}

function handleFormSubmission(event) {
  event.preventDefault();

  if (validateForm()) {
    const formData = new FormData(document.getElementById("admissionForm"));
    const data = {};
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    console.log("Form Data Submitted (Simulation):", data);

    showMessageBox(
      "Application Submitted!",
      `Thank you, ${data.fullName}! Your B.Tech application for the ${data.branch} branch has been successfully received. We will contact you soon at ${data.email}.`,
      "success"
    );

    document.getElementById("admissionForm").reset();
  }
}
