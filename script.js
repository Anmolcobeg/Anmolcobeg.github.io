var form = document.getElementById("feedbackForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    window.location.href = "thankyou.html";
  });
}

var submitBtn = document.getElementById("submitBtn");
if (submitBtn) {
  submitBtn.addEventListener("click", function() {
    if (form) {
      // basic required-field check
      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var comments = document.getElementById("comments");
      if (name && email && comments && name.value && email.value && comments.value) {
        window.location.href = "thankyou.html";
      } else {
        alert("Please fill out all required fields.");
      }
    } else {
      window.location.href = "thankyou.html";
    }
  });
}