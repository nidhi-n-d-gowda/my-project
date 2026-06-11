function login(){

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

let users =
JSON.parse(localStorage.getItem("users"))
|| [];

let found =
users.find(user =>
user.email === email &&
user.password === password
);

if(found){

localStorage.setItem(
"currentUser",
email
);

window.location.href =
"home.html";

}else{

alert("Invalid Email or Password");

}
}
function registerUser(){

let name =
document.getElementById("regName").value;

let email =
document.getElementById("regEmail").value;

let phone =
document.getElementById("regPhone").value;

let password =
document.getElementById("regPassword").value;

if(name === "" ||
email === "" ||
phone === "" ||
password === ""){

alert("Please fill all fields");
return;
}

let users =
JSON.parse(localStorage.getItem("users"))
|| [];

let exists =
users.find(user =>
user.email === email
);

if(exists){

alert("Email already registered");
return;
}

users.push({
name:name,
email:email,
phone:phone,
password:password
});

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert("Registration Successful!");

window.location.href =
"login.html";
}
function bookAppointment(){

let patient =
document.getElementById("patient").value;

let doctor =
document.getElementById("doctor").value;

let date =
document.getElementById("date").value;

if(patient === "" ||
doctor === "" ||
date === ""){

alert("Please fill all fields");
return;
}

let appointments =
JSON.parse(
localStorage.getItem("appointments")
) || [];

appointments.push({
patient: patient,
doctor: doctor,
date: date
});

localStorage.setItem(
"appointments",
JSON.stringify(appointments)
);

addNotification(
"📅 Appointment booked with " + doctor +
" on " + date
);

let email =
localStorage.getItem("currentUser");

if(email){

sendEmailNotification(
email,
"Your appointment with " + doctor +
" on " + date +
" has been booked successfully."
);

}

alert("Appointment Booked Successfully!");

window.location.href = "history.html";

}
function loadHistory(){

let history =
document.getElementById("historyList");

if(!history) return;

let appointments =
JSON.parse(
localStorage.getItem("appointments")
) || [];

if(appointments.length===0){

history.innerHTML =
"<h3>No appointments found</h3>";

return;
}

let output = "";

appointments.forEach((a,index)=>{

output += `
<div class="history-card">
<h3>Appointment ${index+1}</h3>
<p><b>Patient:</b> ${a.patient}</p>
<p><b>Doctor:</b> ${a.doctor}</p>
<p><b>Date:</b> ${a.date}</p>
</div>
`;

});

history.innerHTML = output;
}
function addNotification(message){

let notifications =
JSON.parse(localStorage.getItem("notifications"))
|| [];

notifications.unshift(message);

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

}

function loadNotifications(){

let div =
document.getElementById("notificationList");

if(!div) return;

let notifications =
JSON.parse(localStorage.getItem("notifications"))
|| [];

if(notifications.length===0){

div.innerHTML =
"<h3>No Notifications</h3>";

return;
}

let html="";

notifications.forEach(n=>{

html += `
<div class="history-card">
<p>${n}</p>
</div>
`;

});

div.innerHTML = html;
}
function sendEmailNotification(patientEmail, message){

emailjs.send(
"service_ks1bnlg",
"template_48pe2z9",
{
patient_name: patientEmail,
message: message,
to_email: patientEmail
}
)
.then(function(response){

console.log("Email Sent Successfully");
alert("Email notification sent!");

})
.then(function(response){

alert("Email Sent Successfully");

})
.catch(function(error){

alert("Email Error: " + JSON.stringify(error));

});
alert("Failed to send email");

}
function testEmail(){
    sendEmailNotification(
        "nidhindgowda@gmail.com",
        "This is a test email from MyDoctor"
    );
}