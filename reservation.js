const name=document.getElementById("name");
const email=document.getElementById("email");
const phone=document.getElementById("phone");

const date=document.getElementById("date");
const today = new Date();
date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

const time=document.getElementById("time");
const guests=document.getElementById("guests");
const submitBtn=document.getElementById("submitBtn");
const confirmReservation= document.getElementById("confirmReservation");

let username;

submitBtn.onclick=function(event){
    event.preventDefault();
    
    if (!document.getElementById("reservationForm").reportValidity()) return;
    username=document.getElementById("name").value;

    if(
      name.value.trim()===""||
       email.value.trim()===""||
       phone.value.trim()===""||
       date.value.trim()===""||
       time.value.trim()===""||
       guests.value.trim()===""){
        confirmReservation.style.color="crimson"
        confirmReservation.textContent="Please fill in all the reservation fields"
       }
      
    else if (time.value < "07:00" || time.value > "22:00") {
    confirmReservation.textContent =
        "Please choose a time between 7:00 AM and 10:00 PM.";
       
    }   
    else{
        confirmReservation.style.color="seagreen";
        confirmReservation.textContent=`Your reservation is confirmed  ${username}`;
    }
}


