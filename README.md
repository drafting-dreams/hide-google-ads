# Hide Google Ads on Cambridge Dictionary

This is a minimal Chrome extension that runs on `https://dictionary.cambridge.org/` and hides elements matching `[data-google-query-id]`.

## Load the extension

1. Open `chrome://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this project folder

## Behavior

- Runs on `https://dictionary.cambridge.org/*`
- Injects CSS on initial page load
- Re-runs the injection when the URL changes through path, query, or hash updates
