(() => {
  let pageText = "";

  try {
    pageText = (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 5000);
  } catch (e) {
    // Non-fatal — pageText stays empty; message handler will report the error.
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.action !== "GET_TEXT") return;

    try {
      const text = (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 5000);
      sendResponse({ success: true, text, url: window.location.href });
    } catch (e) {
      sendResponse({ success: false, error: e.message });
    }

    // Return true to keep the message channel open for async sendResponse.
    return true;
  });
})();
