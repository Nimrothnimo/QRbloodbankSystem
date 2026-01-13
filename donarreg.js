
function generateQR() {
  const name = document.getElementById("name").value;
  const nic = document.getElementById("nic").value;
  const dob = document.getElementById("dob").value;
  const blood = document.getElementById("blood").value;
  const contact = document.getElementById("contact").value;
  const health = document.getElementById("health").value;

  const data = Name: name:{nic}\nDOB: dob:{blood}\nContact: contact:{health};

document.getElementById("qrcode").innerHTML = "";
  new QRCode(document.getElementById("qrcode"), data);
}

document.getElementById("donorForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Form submitted successfully!");
});