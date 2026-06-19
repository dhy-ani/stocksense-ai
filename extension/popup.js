const btn = document.getElementById("analyzeBtn");
const status = document.getElementById("status");

function setStatus(state, message) {
  status.className = state;
  if (state === "loading") {
    status.innerHTML = `<span class="pulse"></span>${message}`;
  } else {
    status.textContent = message;
  }
}

btn.addEventListener("click", async () => {
  btn.disabled = true;
  setStatus("loading", "Analyzing...");

  chrome.runtime.sendMessage({ action: "ANALYZE" }, (response) => {
    btn.disabled = false;

    if (chrome.runtime.lastError) {
      setStatus("error", `✗ ${chrome.runtime.lastError.message}`);
      return;
    }

    if (response?.success) {
      setStatus("success", `✓ Backend connected · ${response.char_count} chars extracted`);
    } else {
      setStatus("error", `✗ ${response?.error || "Unknown error"}`);
    }
  });
});
