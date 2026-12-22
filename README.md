# SafeSpend Website

Official landing page for **SafeSpend** (`fiffy.com.app`) — a 100% on-device daily budgeting engine for Android built by Harsh Raj.

## Project Structure

```text
safespend_website/
├── index.html                    # Semantic HTML markup
├── README.md                     # Project & release documentation
├── assets/
│   ├── css/
│   │   └── styles.css            # Design tokens, dark mode, animations & controls
│   ├── js/
│   │   ├── tailwind-config.js    # Tailwind CSS CDN theme extensions
│   │   ├── config.js             # APK download path, version, file size & SHA-256
│   │   ├── data.js               # Banks, UPI apps, pipeline, spam feed & SMS presets
│   │   └── main.js               # Interactive UI, simulators, modal & download handler
│   └── images/
│       └── logo.png              # Favicon & Open Graph preview image
└── downloads/
    └── app-debug.apk             # Attached Android APK build (48 MB)
```

## APK Details

- **Source file:** `downloads/app-debug.apk`
- **Downloaded filename:** `SafeSpend-v1.0.0.apk`
- **Size:** 50,301,305 bytes (~48 MB)
- **SHA-256:** `104f8cd3554ad53ef26b8f01f74ad8ac69f0212c017e72965b4f71e8054a20a4`

To publish a new APK version, replace the file in `downloads/` and update `SAFESPEND_CONFIG` inside `assets/js/config.js`. All download buttons, metadata labels, and SHA-256 copy fields update automatically.

## Local Preview

Open `index.html` directly in a browser, or run any static server from the project root:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.
