const pattern =
  /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const email = document.querySelector("#email");
const msgerror = document.querySelector("#error");
const button = document.querySelector("#button");
button.addEventListener("click", () => {
  if (pattern.test(email.value)) {
    // ?. that are says of optional channing
    document.querySelector('.sum')?.remove();
    const p = document.createElement("p");
    p.innerText = "Form is Sumited";
    p.classList.add('sum')
    document.body.appendChild(p);
    setTimeout(() => {
       p.remove()
    }, (3000));
    msgerror.style.display='none';
    
    
  } else {
    msgerror.style.display = "block";
  }
});
