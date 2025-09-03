let form = document.getElementById("frm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;
  let dataObj = {
    email: email,
    subject: subject,
    message: message
  };
  let storedData = JSON.parse(localStorage.getItem("formData")) || [];
  storedData.push(dataObj);
  localStorage.setItem("formData", JSON.stringify(storedData));
  alert("User data is saved!");
  form.reset();
});
