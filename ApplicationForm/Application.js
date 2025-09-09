document.addEventListener("DOMContentLoaded", function() {
  let fullname = document.getElementById("FullName");
  let email = document.getElementById("email");
  let tel = document.getElementById("tel");

  let nameError = document.getElementById("Error");
  let emailError = document.getElementById("emailError");
  let telError = document.getElementById("telError");

  
  fullname.addEventListener("input", function() {
    if (/^[A-Za-z\s]+$/.test(fullname.value)) {
      fullname.style.borderColor = "green";
      nameError.innerText = "";
    } else {
      fullname.style.borderColor = "red";
      nameError.innerText = "Name should contain only letters";
    }
  });


let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
email.addEventListener("input", function() {
  if (emailPattern.test(email.value)) {
    email.style.borderColor = "green"; 
     document.getElementById("emailvalid").innerText = ""
  } else {
    email.style.borderColor = "red";
    document.getElementById("emailvalid").innerText = "Enter a valid email"
  }
});

  tel.addEventListener("input", function() {
    if (tel.value.length==10) {
      tel.style.borderColor = "green";
    } else {
      tel.style.borderColor = "red";
    }
  });
});

    function resetField() {
     let inputs = document.querySelectorAll("input");
      inputs.forEach(input => {
        input.style.borderColor = "black";}
      )
    }


    document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myForm");
  const fullName = document.getElementById("FullName");
  const error = document.getElementById("Error");

  form.addEventListener("submit", function (event) {
    const nameValue = fullName.value.trim();

    if (/\d/.test(nameValue)) {
      error.textContent = "❌ Full Name should not contain numbers!";
      event.preventDefault(); 
    } else if (nameValue === "") {
      error.textContent = "❌ Full Name is required!";
      event.preventDefault(); 
    } else {
      alert("Sumbmit Successfully");
      error.textContent = ""; 
    }
  });
});



// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.getElementById("myForm");

//   form.addEventListener("submit", function (event) {
//     event.preventDefault(); // stop page reload

//     // // Collect values
//     // const fullName = document.getElementById("FullName").value.trim();
//     // const email = document.getElementById("email").value.trim();
//     // const phone = document.getElementById("tel").value.trim();
//     // const dob = document.getElementById("date").value;
//     // const gender = document.querySelector('input[name="gender"]:checked')?.value || "Not selected";
//     // const address = document.getElementById("add").value.trim();
//     // const courseType = document.querySelectorAll("select")[0].value;
//     // const department = document.querySelectorAll("select")[1].value;

//     // // Display in result div
//     // document.getElementById("showName").textContent = "Full Name: " + fullName;
//     // document.getElementById("showEmail").textContent = "Email: " + email;
//     // document.getElementById("showPhone").textContent = "Phone: " + phone;
//     // document.getElementById("showDob").textContent = "Date of Birth: " + dob;
//     // document.getElementById("showGender").textContent = "Gender: " + gender;
//     // document.getElementById("showAddress").textContent = "Address: " + address;
//     // document.getElementById("showCourseType").textContent = "Course Type: " + courseType;
//     // document.getElementById("showDepartment").textContent = "Department: " + department;

//     // // Show result box
//     // document.getElementById("result").style.display = "block";


    
//   });
// });

