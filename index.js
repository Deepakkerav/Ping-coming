const pattren = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const  email = document.querySelector('#email');
const  msgerror = document.querySelector('#error');
const button = document.querySelector('#button');
button.addEventListener('click',()=>{
  if(pattren.test(email.value)){
     console.log(alert("The email is summit"))
  }
  else{
    msgerror.style.display = 'block';
  }
})