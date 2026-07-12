const form=document.getElementById("coffeeForm");
const answerNext=document.getElementById("answerNext");
const messageBack=document.getElementById("messageBack");
const submitButton=document.getElementById("submitButton");
const progressBar=document.getElementById("progressBar");
const screens=[...document.querySelectorAll(".screen")];
const screenProgress={intro:20,question:45,plan:70,message:90,success:100,error:90};
function showScreen(name){screens.forEach(screen=>screen.classList.toggle("active",screen.dataset.screen===name));progressBar.style.width=`${screenProgress[name]||20}%`;window.scrollTo({top:0,behavior:"smooth"})}
document.addEventListener("click",event=>{const nextButton=event.target.closest("[data-next]");const backButton=event.target.closest("[data-back]");if(nextButton)showScreen(nextButton.dataset.next);if(backButton)showScreen(backButton.dataset.back)});
form.addEventListener("change",event=>{if(event.target.name!=="answer")return;answerNext.disabled=false;answerNext.dataset.next=event.target.value==="da"?"plan":"message";messageBack.dataset.back=event.target.value==="da"?"plan":"question"});
form.addEventListener("submit",async event=>{event.preventDefault();submitButton.disabled=true;submitButton.textContent="Šaljem...";const formData=new FormData(form);const payload=Object.fromEntries(formData.entries());try{const response=await fetch("/api/response",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok)throw new Error(result.error||"Došlo je do greške.");showScreen("success");form.reset();answerNext.disabled=true}catch(error){console.error(error);showScreen("error")}finally{submitButton.disabled=false;submitButton.textContent="Pošalji odgovor"}});
