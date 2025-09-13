let balance = 0; 

function deposit() {
  let amount = Number(document.getElementById("depositAmount").value);
  if (amount > 0) {
    balance += amount;
    updateBalance();
  }
  document.getElementById("depositAmount").value = "";
}

function withdraw() {
  let amount = Number(document.getElementById("withdrawAmount").value);
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    updateBalance();
  } else {
    alert("Not enough balance!");
  }
  document.getElementById("withdrawAmount").value = "";
}

function updateBalance() {
  document.getElementById("balanceDisplay").innerText =
    "₹" + balance.toFixed(2);
}
