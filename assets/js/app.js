(function () {
  const STORAGE_KEYS = {
    donations: "dukunganmu_donations",
    balance: "dukunganmu_balance"
  };

  const DEFAULT_BALANCE = 150000;

  const DEFAULT_DONATIONS = [
    {
      id: "seed-1",
      name: "Rian",
      amount: 25000,
      message: "Semangat live-nya!",
      recipient: "kreator1",
      createdAt: Date.now() - 10 * 60 * 1000
    },
    {
      id: "seed-2",
      name: "Alya",
      amount: 40000,
      message: "Keren banget progressnya.",
      recipient: "kreator1",
      createdAt: Date.now() - 45 * 60 * 1000
    },
    {
      id: "seed-3",
      name: "Tama",
      amount: 15000,
      message: "Buat kopi malam ini ya!",
      recipient: "kreator1",
      createdAt: Date.now() - 2 * 60 * 60 * 1000
    }
  ];

  const toNumber = (value) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  };

  const formatCurrency = (value) => {
    try {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
      }).format(value);
    } catch (error) {
      return `Rp${value.toLocaleString("id-ID")}`;
    }
  };

  const timeAgo = (timestamp) => {
    const diffMs = Date.now() - timestamp;
    const diffMinutes = Math.floor(diffMs / 60000);
    if (diffMinutes < 1) return "baru saja";
    if (diffMinutes < 60) return `${diffMinutes} menit lalu`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours} jam lalu`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} hari lalu`;
  };

  const getBalance = () => {
    const stored = localStorage.getItem(STORAGE_KEYS.balance);
    if (stored === null) return DEFAULT_BALANCE;
    const parsed = toNumber(stored);
    return parsed === null ? DEFAULT_BALANCE : parsed;
  };

  const setBalance = (value) => {
    const normalized = Math.max(0, Math.round(value));
    localStorage.setItem(STORAGE_KEYS.balance, String(normalized));
  };

  const getDonations = () => {
    const raw = localStorage.getItem(STORAGE_KEYS.donations);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  };

  const saveDonations = (donations) => {
    localStorage.setItem(STORAGE_KEYS.donations, JSON.stringify(donations));
  };

  const seedData = () => {
    const donations = getDonations();
    if (!donations.length) {
      saveDonations(DEFAULT_DONATIONS);
    }
    if (localStorage.getItem(STORAGE_KEYS.balance) === null) {
      setBalance(DEFAULT_BALANCE);
    }
  };

  const addDonation = (donation) => {
    const donations = getDonations();
    donations.unshift(donation);
    saveDonations(donations);
    setBalance(getBalance() + donation.amount);
  };

  window.DukungKamu = {
    formatCurrency,
    timeAgo,
    getBalance,
    setBalance,
    getDonations,
    addDonation,
    seedData
  };

  document.addEventListener("DOMContentLoaded", () => {
    seedData();
  });
})();
