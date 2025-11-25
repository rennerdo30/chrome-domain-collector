document.addEventListener('DOMContentLoaded', () => {
  const domainListEl = document.getElementById('domainList');
  const countEl = document.getElementById('count');
  const searchInput = document.getElementById('search');
  const copyButton = document.getElementById('copy');
  const exportButton = document.getElementById('export');
  const clearButton = document.getElementById('clear');
  const toastEl = document.getElementById('toast');

  let currentTabId = null;
  let allDomains = [];

  // Helper to render the list
  const renderList = (domains) => {
    domainListEl.innerHTML = '';

    if (domains.length === 0) {
      domainListEl.innerHTML = '<div class="empty-state">No domains found</div>';
      return;
    }

    domains.forEach(domain => {
      const div = document.createElement('div');
      div.className = 'domain-item';
      div.textContent = domain;
      div.addEventListener('click', () => {
        navigator.clipboard.writeText(domain);
        showToast(`Copied: ${domain}`);
      });
      domainListEl.appendChild(div);
    });
  };

  // Helper to update count
  const updateCount = () => {
    countEl.textContent = allDomains.length;
  };

  // Helper to show toast
  const showToast = (message) => {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2000);
  };

  // Helper to filter domains
  const filterDomains = () => {
    const query = searchInput.value.toLowerCase();
    const filtered = allDomains.filter(d => d.toLowerCase().includes(query));
    renderList(filtered);
  };

  // Initialize
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    currentTabId = tabs[0].id;
    const key = `domains_${currentTabId}`;

    // Load initial data
    chrome.storage.local.get(key, (data) => {
      allDomains = data[key] || [];
      updateCount();
      filterDomains();
    });

    // Listen for changes
    chrome.storage.onChanged.addListener((changes) => {
      if (changes[key]) {
        allDomains = changes[key].newValue || [];
        updateCount();
        filterDomains();
      }
    });
  });

  // Search handler
  searchInput.addEventListener('input', filterDomains);

  // Copy handler
  copyButton.addEventListener('click', () => {
    if (allDomains.length === 0) return;
    navigator.clipboard.writeText(allDomains.join('\n'));
    showToast('All domains copied!');
  });

  // Export CSV handler
  exportButton.addEventListener('click', () => {
    if (allDomains.length === 0) return;

    const csvContent = "data:text/csv;charset=utf-8," + allDomains.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "domains.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // Clear handler
  clearButton.addEventListener('click', () => {
    if (currentTabId) {
      const key = `domains_${currentTabId}`;
      chrome.storage.local.remove(key);
      allDomains = [];
      updateCount();
      filterDomains();
      showToast('List cleared');
    }
  });
});