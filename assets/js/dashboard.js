document.addEventListener("DOMContentLoaded", () => {
  const balanceValue = document.getElementById("balanceValue");
  const donationTableBody = document.getElementById("donationTableBody");
  const emptyState = document.getElementById("emptyState");
  const copyButton = document.getElementById("copyLinkBtn");
  const donationLinkInput = document.getElementById("donationLinkInput");
  const withdrawButton = document.getElementById("withdrawBtn");

  let lastDonationId = null;

  const renderDonations = () => {
    const donations = window.DukungKamu.getDonations();
    if (donations.length) {
      lastDonationId = donations[0].id;
    }

    donationTableBody.innerHTML = "";

    if (!donations.length) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    donations.slice(0, 8).forEach((donation) => {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.className = "table-name";
      nameCell.textContent = donation.name;

      const amountCell = document.createElement("td");
      amountCell.className = "table-amount";
      amountCell.textContent = window.DukungKamu.formatCurrency(donation.amount);

      const messageCell = document.createElement("td");
      messageCell.textContent = donation.message;

      const timeCell = document.createElement("td");
      timeCell.className = "table-time";
      timeCell.textContent = window.DukungKamu.timeAgo(donation.createdAt);

      row.append(nameCell, amountCell, messageCell, timeCell);
      donationTableBody.appendChild(row);
    });
  };

  const renderBalance = () => {
    balanceValue.textContent = window.DukungKamu.formatCurrency(window.DukungKamu.getBalance());
  };

  const renderAll = () => {
    renderBalance();
    renderDonations();
  };

  const copyDonationLink = async () => {
    const link = donationLinkInput.value;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(link);
      } else {
        donationLinkInput.select();
        document.execCommand("copy");
      }
      alert("Link donasi berhasil disalin.");
    } catch (error) {
      alert("Gagal menyalin link. Silakan salin manual.");
    }
  };

  const checkForUpdates = () => {
    const donations = window.DukungKamu.getDonations();
    const latestId = donations[0] ? donations[0].id : null;
    if (latestId !== lastDonationId) {
      renderAll();
    }
  };

  copyButton.addEventListener("click", copyDonationLink);

  withdrawButton.addEventListener("click", () => {
    window.location.href = "payout.html";
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "dukunganmu_donations" || event.key === "dukunganmu_balance") {
      renderAll();
    }
  });

  renderAll();
  setInterval(checkForUpdates, 2000);
});
