const name=document.getElementById("name");
const email=document.getElementById("email");
const phone=document.getElementById("phone");
const date=document.getElementById("date");
const time=document.getElementById("date");
const guests=document.getElementById("guests");
const submitBtn=document.getElementById("submitBtn");
const confirmReservation= document.getElementById("confirmReservation");

let username;

submitBtn.onclick=function(event){
    event.preventDefault();
    username=document.getElementById("name").value;
    if(
      name.value.trim()===""||
       email.value.trim()===""||
       phone.value.trim()===""||
       date.value.trim()===""||
       time.value.trim()===""||
       guests.value.trim()===""){
        confirmReservation.textContent="Please fill in all the reservation fields"
       }
    else{
        confirmReservation.textContent=`Your reservation is confirmed  ${username}`;
    }
}


