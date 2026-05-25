document.addEventListener('DOMContentLoaded', () => {
  const domainListEl = document.getElementById('domainList');
  const countEl = document.getElementById('count');
  const uniqueTldsEl = document.getElementById('uniqueTlds');
  const searchInput = document.getElementById('search');
  const copyButton = document.getElementById('copy');
  const exportButton = document.getElementById('export');
  const clearButton = document.getElementById('clear');
  const smartFilterInput = document.getElementById('smartFilter');
  const hiddenProvidersEl = document.getElementById('hiddenProviders');
  const toastEl = document.getElementById('toast');
  const toastTextEl = document.getElementById('toastText');

  let currentTabId = null;
  let allDomains = [];
  let smartFilterEnabled = true;

  // Extract TLD from domain
  const getTld = (domain) => {
    const parts = domain.split('.');
    return parts.length > 1 ? parts[parts.length - 1] : domain;
  };

  const getVisibleDomains = () => (
    smartFilterEnabled ? getSmartDomains(allDomains) : [...allDomains].sort((a, b) => a.localeCompare(b))
  );

  const getHiddenProviderCount = () => allDomains.length - getSmartDomains(allDomains).length;

  // Get unique TLDs count
  const getUniqueTlds = (domains) => {
    const tlds = new Set(domains.map(getTld));
    return tlds.size;
  };

  // Get first letter for icon
  const getIconLetter = (domain) => {
    const cleaned = domain.replace(/^www\./, '');
    return cleaned.charAt(0).toUpperCase();
  };

  // Render the domain list
  const renderList = (domains) => {
    domainListEl.innerHTML = '';

    if (domains.length === 0) {
      domainListEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
            </svg>
          </div>
          <h3>No domains yet</h3>
          <p>Browse the web to start collecting domains</p>
        </div>
      `;
      return;
    }

    domains.forEach(domain => {
      const div = document.createElement('div');
      div.className = 'domain-item';
      div.innerHTML = `
        <div class="domain-icon">${getIconLetter(domain)}</div>
        <span class="domain-text">${domain}</span>
        <span class="copy-hint">Click to copy</span>
      `;
      div.addEventListener('click', () => {
        navigator.clipboard.writeText(domain);
        showToast(`Copied: ${domain}`);
      });
      domainListEl.appendChild(div);
    });
  };

  // Update statistics
  const updateStats = () => {
    const visibleDomains = getVisibleDomains();
    countEl.textContent = visibleDomains.length;
    uniqueTldsEl.textContent = getUniqueTlds(visibleDomains);
    hiddenProvidersEl.textContent = getHiddenProviderCount();
  };

  // Show toast notification
  const showToast = (message) => {
    toastTextEl.textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2000);
  };

  // Filter domains based on search
  const filterDomains = () => {
    const query = searchInput.value.toLowerCase();
    const filtered = getVisibleDomains().filter(d => d.toLowerCase().includes(query));
    renderList(filtered);
  };

  // Initialize
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    currentTabId = tabs[0].id;
    const key = `domains_${currentTabId}`;

    // Load initial data
    chrome.storage.local.get(key, (data) => {
      allDomains = data[key] || [];
      updateStats();
      filterDomains();
    });

    // Listen for storage changes
    chrome.storage.onChanged.addListener((changes) => {
      if (changes[key]) {
        allDomains = changes[key].newValue || [];
        updateStats();
        filterDomains();
      }
    });
  });

  // Search handler
  searchInput.addEventListener('input', filterDomains);

  smartFilterInput.addEventListener('change', () => {
    smartFilterEnabled = smartFilterInput.checked;
    updateStats();
    filterDomains();
  });

  // Copy all domains
  copyButton.addEventListener('click', () => {
    const visibleDomains = getVisibleDomains();
    if (visibleDomains.length === 0) {
      showToast('No domains to copy');
      return;
    }
    navigator.clipboard.writeText(visibleDomains.join('\n'));
    showToast(`Copied ${visibleDomains.length} domains!`);
  });

  // Export to CSV
  exportButton.addEventListener('click', () => {
    const visibleDomains = getVisibleDomains();
    if (visibleDomains.length === 0) {
      showToast('No domains to export');
      return;
    }

    const csvContent = 'data:text/csv;charset=utf-8,Domain\n' + visibleDomains.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `domains_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported to CSV!');
  });

  // Clear all domains
  clearButton.addEventListener('click', () => {
    if (currentTabId) {
      const key = `domains_${currentTabId}`;
      chrome.storage.local.remove(key);
      allDomains = [];
      updateStats();
      filterDomains();
      showToast('List cleared');
    }
  });
});
