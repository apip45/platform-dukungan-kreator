document.addEventListener("DOMContentLoaded", () => {
  const payoutForm = document.getElementById("payoutForm");
  const walletNumberInput = document.getElementById("walletNumber");
  const withdrawAmountInput = document.getElementById("withdrawAmount");
  const currentBalance = document.getElementById("currentBalance");

  const renderBalance = () => {
    const balance = window.DukungKamu.getBalance();
    currentBalance.textContent = window.DukungKamu.formatCurrency(balance);
  };

  payoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const walletNumber = walletNumberInput.value.trim();
    const withdrawAmount = Number(withdrawAmountInput.value);
    const balance = window.DukungKamu.getBalance();

    if (!walletNumber) {
      alert("Nomor e-wallet wajib diisi.");
      return;
    }

    if (!withdrawAmount || withdrawAmount < 1000) {
      alert("Masukkan nominal pencairan minimal Rp1.000.");
      return;
    }

    if (withdrawAmount > balance) {
      alert("Nominal pencairan melebihi saldo tersedia.");
      return;
    }

    window.DukungKamu.setBalance(balance - withdrawAmount);
    renderBalance();
    alert("Permintaan pencairan berhasil diajukan.");

    payoutForm.reset();
  });

  renderBalance();
});
