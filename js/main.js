// show the selected project in the modal
function showProject(name, category, image) {
  document.getElementById("modalTitle").textContent = name;
  document.getElementById("modalCategory").textContent = "Category: " + category;
  document.getElementById("modalImage").src = image;
  document.getElementById("modalImage").alt = name;

  var modal = new bootstrap.Modal(document.getElementById("projectModal"));
  modal.show();
}

// check the contact form
var form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var message = document.getElementById("message").value.trim();
  var result = document.getElementById("result");

  if (name == "" || email == "" || phone == "" || message == "") {
    result.textContent = "Please fill all the fields.";
    result.style.color = "red";
  } else if (!email.includes("@")) {
    result.textContent = "Please enter a valid email.";
    result.style.color = "red";
  } else {
    // there is no server, so the message is not really sent
    result.textContent = "Thank you! (This is a demo, nothing was sent.)";
    result.style.color = "green";
    form.reset();
  }
});
