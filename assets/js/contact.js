const form = document.getElementById("formContact");
const bouton = form.querySelector('input[type="submit"]');
const statut = document.getElementById("statut");

emailjs.init({ publicKey: "yVePYdybxUSyGGbpR" });

form.addEventListener("submit", (e) => {
  e.preventDefault();

  bouton.disabled = true;
  statut.textContent = "Envoi en cours…";

  emailjs.sendForm("service_9lcp37w", "template_6jp1yoa", form)
    .then(() => {
      statut.textContent = "Message envoyé, merci !";
      form.reset();
    })
    .catch((err) => {
      console.error(err);
      statut.textContent = "Oups, l'envoi a échoué. Réessaie ou écris-moi par mail.";
    })
    .finally(() => {
      bouton.disabled = false;
    });
});