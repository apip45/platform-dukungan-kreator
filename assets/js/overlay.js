document.addEventListener("DOMContentLoaded", () => {
  const overlayAlert = document.getElementById("overlayAlert");
  const donorName = document.getElementById("alertDonorName");
  const donationAmount = document.getElementById("alertDonationAmount");
  const donorMessage = document.getElementById("alertMessage");
  const chromaToggle = document.getElementById("toggleChroma");

  let lastSeenId = sessionStorage.getItem("dukunganmu_overlay_seen_id") || null;
  let hideTimer = null;

  const showAlert = (donation) => {
    donorName.textContent = donation.name;
    donationAmount.textContent = window.DukungKamu.formatCurrency(donation.amount);
    donorMessage.textContent = donation.message;

    overlayAlert.classList.add("show");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      overlayAlert.classList.remove("show");
    }, 6000);
  };

  const checkForNewDonation = () => {
    const donations = window.DukungKamu.getDonations();
    if (!donations.length) return;
    const latest = donations[0];

    if (!lastSeenId) {
      lastSeenId = latest.id;
      sessionStorage.setItem("dukunganmu_overlay_seen_id", lastSeenId);
      return;
    }

    if (latest.id !== lastSeenId) {
      lastSeenId = latest.id;
      sessionStorage.setItem("dukunganmu_overlay_seen_id", lastSeenId);
      showAlert(latest);
    }
  };

  const setChromaFromQuery = () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("chroma") === "1") {
      document.body.classList.add("chroma");
    }
  };

  chromaToggle.addEventListener("click", () => {
    document.body.classList.toggle("chroma");
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "dukunganmu_donations") {
      checkForNewDonation();
    }
  });

  setChromaFromQuery();
  checkForNewDonation();
  setInterval(checkForNewDonation, 2000);
});
