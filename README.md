# Domain Collector

<p align="center">
  <img src="icons/logo.svg" alt="Domain Collector Logo" width="128" height="128">
</p>

<p align="center">
  <strong>A Chrome extension that tracks and collects unique domains visited in your browser tabs.</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#usage">Usage</a> •
  <a href="#privacy">Privacy</a> •
  <a href="#contributing">Contributing</a> •
  <a href="#license">License</a>
</p>

---

## Features

- **Real-time Tracking** — Automatically collects unique domains as you browse
- **Per-tab Storage** — Each tab maintains its own domain list
- **Smart Provider Filter** — Hide common shared infrastructure domains from copy/export
- **Search & Filter** — Quickly find specific domains in your list
- **One-click Copy** — Copy individual domains or the entire list
- **CSV Export** — Download your domains as a CSV file
- **Statistics** — View domain count and unique TLD metrics
- **Modern UI** — Clean, dark-themed interface with smooth animations

## Installation

### From Source

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/chrome-domain-collector.git
   ```

2. Open Chrome and navigate to `chrome://extensions`

3. Enable **Developer mode** in the top right corner

4. Click **Load unpacked** and select the cloned directory

### From Chrome Web Store

*Coming soon*

## Usage

1. Click the Domain Collector icon in your browser toolbar
2. Browse the web normally — domains are collected automatically
3. Use the popup to:
   - **Search** domains using the search bar
   - **Copy** individual domains by clicking them
   - Toggle **Smart filter** to hide or show shared providers
   - **Copy All** to clipboard with the Copy button
   - **Export** to CSV for external use
   - **Clear** the list when you're done

## Privacy

Domain Collector is designed with privacy in mind:

- **Local Storage Only** — All data is stored locally in your browser
- **No External Requests** — No data is ever sent to external servers
- **Per-tab Isolation** — Domain data is isolated per tab
- **Automatic Cleanup** — Data is automatically removed when tabs close
- **No Tracking** — The extension does not track your browsing history

## Project Structure

```
chrome-domain-collector/
├── manifest.json      # Extension manifest (MV3)
├── background.js      # Service worker for domain collection
├── popup.html         # Extension popup UI
├── popup.js           # Popup logic and interactions
├── providerFilters.js # Shared provider filtering rules
├── icons/
│   ├── logo.svg       # Source logo
│   ├── icon16.png     # 16x16 icon
│   ├── icon32.png     # 32x32 icon
│   ├── icon48.png     # 48x48 icon
│   └── icon128.png    # 128x128 icon
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ for developers and security researchers
</p>
