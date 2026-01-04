const rechargeBtn = document.getElementById("rechargerBtn");
const montantInput = document.getElementById("montant");
const result = document.getElementById("result");
const numcardInput=document.getElementById("numcard");
const codeInput = document.getElementById("code");
function verifierUtilisateur() {
  return new Promise((resolve, reject) => {
    const data = sessionStorage.getItem("sessionUser");

    if (!data) {
      reject("Utilisateur non connecté");
    } else {
      resolve(JSON.parse(data));
    }
  });
}

rechargeBtn.addEventListener("click", () => {
const montant = Number(montantInput.value);
const numcard = Number(numcardInput.value);
  const code = codeInput.value;

  result.textContent = "Recharge en cours...";
  result.style.color = "black";

  verifierUtilisateur()
    .then(user => verifierCarte(user, numcard, code))
    .then(({ user, card }) =>
      verifierMontant(montant).then(() => ({ user, card }))
    )
    .then(({ user, card }) => rechargerCarte(user, card, montant))
    .then(message => {
      result.textContent = message;
    

      setTimeout(() => {
        window.location.href = "/src/view/dashboard.html";
      }, 1000);
    })
    .catch(err => {
      result.textContent = err;
     
    });
});