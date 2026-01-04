function verifierCarte(user, numcard, code) {
  return new Promise((resolve, reject) => {
    const card = user.cards.find(
      c => c.numcard === numcard && c.code === code
    );

    if (!card) {
      reject("Carte invalide");
    } else {
      resolve({ user, card });
    }
  });
}



function verifierMontant(montant) {
  return new Promise((resolve, reject) => {
    if (isNaN(montant) || montant <= 0) {
      reject("Montant invalide");
    } else {
      resolve(montant);
    }
  });
}


function rechargerCarte(user, card, montant) {
  return new Promise(resolve => {

    card.balancecard += montant;

 
    user.balance = user.cards.reduce(
      (total, c) => total + c.balancecard,
      0
    );

    
    user.transactions.push({
      date: new Date().toLocaleDateString(),
      desc: `Recharge carte ${card.numcard}`,
      type: "+",
      amount: "+" + montant + " MAD"
    });

    sessionStorage.setItem("sessionUser", JSON.stringify(user));

    resolve("Recharge effectuée avec succès ✅");
  });
}