document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("donateEntryForm");
  const usernameInput = document.getElementById("creatorUsername");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = usernameInput.value.trim();

    if (!username) {
      alert("Masukkan username kreator terlebih dahulu.");
      return;
    }

    window.location.href = `donate.html?user=${encodeURIComponent(username)}`;
  });
});
