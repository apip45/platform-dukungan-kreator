document.addEventListener("DOMContentLoaded", () => {
  const donationForm = document.getElementById("donationForm");
  const nameInput = document.getElementById("donorName");
  const amountInput = document.getElementById("donationAmount");
  const messageInput = document.getElementById("donationMessage");
  const openModalButton = document.getElementById("openPaymentModal");
  const paymentModal = document.getElementById("paymentModal");
  const closeModalButton = document.getElementById("closeModal");
  const simulateButton = document.getElementById("simulateSuccess");
  const successModal = document.getElementById("successModal");
  const closeSuccessButton = document.getElementById("closeSuccess");
  const successOkButton = document.getElementById("successOk");
  const creatorName = document.getElementById("creatorName");
  const creatorHandle = document.getElementById("creatorHandle");
  const modalName = document.getElementById("modalName");
  const modalAmount = document.getElementById("modalAmount");
  const modalMethod = document.getElementById("modalMethod");

  const amountButtons = Array.from(document.querySelectorAll("[data-amount]"));

  const updateAmountButtons = (value) => {
    amountButtons.forEach((button) => {
      const amount = Number(button.dataset.amount);
      button.classList.toggle("is-active", amount === value);
    });
  };

  amountButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = Number(button.dataset.amount);
      amountInput.value = value;
      updateAmountButtons(value);
    });
  });

  amountInput.addEventListener("input", () => {
    const value = Number(amountInput.value);
    updateAmountButtons(value);
  });

  const getSelectedMethod = () => {
    const checked = document.querySelector("input[name='paymentMethod']:checked");
    return checked ? checked.value : "QRIS";
  };

  const getCreatorUsername = () => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("user");
    const trimmed = raw ? raw.trim() : "";
    return trimmed || "kreator1";
  };

  const creatorUsername = getCreatorUsername();
  if (creatorName) {
    creatorName.textContent = creatorUsername === "kreator1" ? "Kreator 1" : creatorUsername;
  }
  if (creatorHandle) {
    creatorHandle.textContent = `@${creatorUsername}`;
  }

  const updateBodyLock = () => {
    const locked = !paymentModal.classList.contains("hidden") || !successModal.classList.contains("hidden");
    document.body.classList.toggle("overflow-hidden", locked);
  };

  const openModal = () => {
    const amount = Number(amountInput.value);
    if (!amount || amount < 1000) {
      alert("Masukkan nominal dukungan minimal Rp1.000.");
      return;
    }

    modalName.textContent = nameInput.value.trim() || "Anonim";
    modalAmount.textContent = window.DukungKamu.formatCurrency(amount);
    modalMethod.textContent = getSelectedMethod();

    paymentModal.classList.remove("hidden");
    updateBodyLock();
  };

  const closeModal = () => {
    paymentModal.classList.add("hidden");
    updateBodyLock();
  };

  const openSuccessModal = () => {
    successModal.classList.remove("hidden");
    updateBodyLock();
  };

  const closeSuccessModal = () => {
    successModal.classList.add("hidden");
    updateBodyLock();
    donationForm.reset();
    updateAmountButtons(null);
  };

  const completePayment = () => {
    const name = nameInput.value.trim() || "Anonim";
    const amount = Number(amountInput.value);
    const message = messageInput.value.trim() || "Terima kasih sudah mendukung!";

    if (!amount || amount < 1000) {
      alert("Nominal dukungan belum valid.");
      return;
    }

    const donation = {
      id: `donation-${Date.now()}`,
      name,
      amount,
      message,
      recipient: creatorUsername,
      createdAt: Date.now()
    };

    window.DukungKamu.addDonation(donation);
    closeModal();
    openSuccessModal();
  };

  openModalButton.addEventListener("click", openModal);
  closeModalButton.addEventListener("click", closeModal);
  simulateButton.addEventListener("click", completePayment);
  closeSuccessButton.addEventListener("click", closeSuccessModal);
  successOkButton.addEventListener("click", closeSuccessModal);

  paymentModal.addEventListener("click", (event) => {
    if (event.target === paymentModal) {
      closeModal();
    }
  });

  successModal.addEventListener("click", (event) => {
    if (event.target === successModal) {
      closeSuccessModal();
    }
  });
});
