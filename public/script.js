const form = document.getElementById("coffeeForm");
const answerNext = document.getElementById("answerNext");
const messageBack = document.getElementById("messageBack");
const submitButton = document.getElementById("submitButton");
const progressBar = document.getElementById("progressBar");
const screens = [...document.querySelectorAll(".screen")];

const screenProgress = {
  intro: 20,
  question: 45,
  plan: 70,
  message: 90,
  success: 100,
  error: 90
};

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === name);
  });

  progressBar.style.width = `${screenProgress[name] || 20}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const nextButton = event.target.closest("[data-next]");
  const backButton = event.target.closest("[data-back]");

  if (nextButton) {
    showScreen(nextButton.dataset.next);
  }

  if (backButton) {
    showScreen(backButton.dataset.back);
  }
});

form.addEventListener("change", (event) => {
  if (event.target.name !== "answer") return;

  answerNext.disabled = false;

  answerNext.dataset.next =
    event.target.value === "da" ? "plan" : "message";

  messageBack.dataset.back =
    event.target.value === "da" ? "plan" : "question";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitButton.disabled = true;
  submitButton.textContent = "Šaljem...";

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  const now = new Date();

  const sentDate = now.toLocaleDateString("sr-RS", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  const sentTime = now.toLocaleTimeString("sr-RS", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const templateParams = {
    answer: payload.answer || "Nije izabrano",

    drink:
      payload.drink ||
      payload.place ||
      "Nije izabrano",

    place:
      payload.venue ||
      payload.place ||
      "Nije izabrano",

    message:
      payload.message ||
      "Nema dodatne poruke",

    date:
      payload.date ||
      sentDate,

    time:
      payload.time ||
      sentTime
  };

  try {
    await emailjs.send(
      "service_7znp605",
      "template_9sz4jwg",
      templateParams
    );

    showScreen("success");
    form.reset();
    answerNext.disabled = true;
  } catch (error) {
    console.error("EmailJS greška:", error);
    showScreen("error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Pošalji odgovor";
  }
});