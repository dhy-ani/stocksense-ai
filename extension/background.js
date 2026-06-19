chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.action !== "ANALYZE") return;

  (async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) throw new Error("No active tab found");

      const contentResponse = await chrome.tabs.sendMessage(tab.id, { action: "GET_TEXT" });
      if (!contentResponse?.success) {
        throw new Error(contentResponse?.error || "Content script did not respond");
      }

      const apiResponse = await fetch("http://localhost:8000/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: contentResponse.text }),
      });

      if (!apiResponse.ok) {
        throw new Error(`Backend returned HTTP ${apiResponse.status}`);
      }

      const data = await apiResponse.json();
      sendResponse({ success: true, ...data });
    } catch (e) {
      sendResponse({ success: false, error: e.message });
    }
  })();

  // Return true to keep the message channel open for the async response.
  return true;
});
