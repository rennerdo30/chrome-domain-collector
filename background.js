// background.js

// Helper to get the storage key for a tab
const getTabKey = (tabId) => `domains_${tabId}`;

chrome.webRequest.onCompleted.addListener(
  async (details) => {
    if (details.tabId === -1) return;

    const tabId = details.tabId;
    const key = getTabKey(tabId);
    
    try {
      const url = new URL(details.url);
      const hostname = url.hostname;

      // Fetch existing domains for this tab
      const result = await chrome.storage.local.get(key);
      const domains = new Set(result[key] || []);

      if (!domains.has(hostname)) {
        domains.add(hostname);
        // Save back to storage
        await chrome.storage.local.set({ [key]: Array.from(domains) });
      }
    } catch (e) {
      console.error("Error processing request:", e);
    }
  },
  { urls: ["<all_urls>"] }
);

// Cleanup when tabs close
chrome.tabs.onRemoved.addListener((tabId) => {
  const key = getTabKey(tabId);
  chrome.storage.local.remove(key);
});