// Dark Mode Toggle
document.getElementById("darkBtn").onclick = function(){
  document.body.classList.toggle("dark-mode");
};

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Message Sent Successfully!");
});