# Linux.SB Theme Extension

English | [简体中文](README.zh-CN.md)

A Tampermonkey userscript that adds built-in, image-based, and fully customizable themes to [Linux.SB](https://linux.sb/).

It integrates directly with the existing [theme switcher page](https://linux.sb/theme_switch) while keeping all userscript settings in the local Tampermonkey storage.

## Features

- Integrates with the existing Linux.SB theme switcher
- Includes multiple built-in themes
- Supports regular themes without background images
- Supports character themes with background images
- Provides a fully customizable theme editor
- Overrides all 36 CSS variables used by the website
- Uses image URLs directly without file uploads
- Configurable background overlay color and opacity
- Configurable content panel opacity
- Configurable post hover opacity
- Persists settings with Tampermonkey storage
- Does not modify the official theme stored in the user's account
- Automatically disables userscript overrides when an official theme is selected
- Supports desktop and mobile layouts

## Built-in Themes

### Regular Themes

- Twilight Violet
- Deep Ocean
- Sakura Pink
- Midnight Teal

### Image Themes

- Hatsune Miku
- Mikoto Misaka

Image themes include background images, overlays, translucent panels, and custom post hover effects.

## Custom Theme

Open the [Linux.SB theme switcher](https://linux.sb/theme_switch), locate the “Custom Theme” card, and click the edit button.

The editor supports:

- Theme name
- Page and panel colors
- Text and brand colors
- Border and status colors
- Shadows and focus effects
- Font sizes and border radii
- Background image URL
- Background overlay color and opacity
- Main panel opacity
- Post hover opacity

When the background image URL is empty, the custom theme works as a regular color theme.

When an image URL beginning with `http://` or `https://` is provided, image-theme styling is enabled automatically.

## Installation

### Requirements

Install a compatible userscript manager:

- [Tampermonkey](https://www.tampermonkey.net/)
- Violentmonkey or another compatible userscript manager

### Install the Userscript

1. Download `linux-sb-theme-demo.user.js` from this repository.
2. Open the file with Tampermonkey.
3. Confirm the installation.
4. Open or refresh:

   <https://linux.sb/theme_switch>

5. Select a theme from the userscript theme section.

## Usage

### Selecting a Theme

1. Open the [theme switcher page](https://linux.sb/theme_switch).
2. Find the userscript theme section.
3. Click the switch button on a theme card.

The selected theme is stored in Tampermonkey and remains active after refreshing the page.

### Restoring an Official Theme

Use either of the following methods:

- Select “Follow Official Theme”
- Select any official website theme

When an official theme is selected, the script clears the selected userscript theme and removes its style overrides.

The saved custom theme configuration is preserved for future use.

### Editing the Custom Theme

1. Find the “Custom Theme” card.
2. Click the edit button.
3. Modify the theme variables.
4. Click “Save and Apply”.

Use “Restore Defaults” to reset the custom theme configuration.

## How It Works

Linux.SB uses CSS variables under `:root` to control its visual theme.

The userscript generates an additional stylesheet based on the selected theme:

```css
:root {
  --brand: #39c5bb !important;
  --brand-hover: #20a99f !important;
  --bg: #e9fffc !important;
  --panel: #ffffff !important;
  --text: #243b4a !important;
}
```

These styles are applied only in the browser. The script does not modify website files or server-side account settings.

Image themes generate additional background styles:

```css
body {
  background:
    linear-gradient(
      rgba(255, 255, 255, 0.3),
      rgba(255, 255, 255, 0.3)
    ),
    url("https://example.com/background.jpg")
    center / cover fixed no-repeat !important;
}
```

Content panels use translucent backgrounds so the image remains visible without significantly reducing readability.

## Data Storage

The script uses the Tampermonkey storage API:

```javascript
GM_getValue
GM_setValue
GM_deleteValue
```

Stored data includes:

- Currently selected userscript theme
- Custom theme name
- Custom CSS variables
- Background image URL
- Image overlay settings
- Panel opacity settings

No configuration data is sent to an external server.

## Notes

- Background images are loaded directly from user-provided URLs.
- The image host must allow the browser to load the image.
- A background will stop working if the remote image is deleted or hotlinking is blocked.
- Custom CSS values are not fully parsed, so valid CSS values must be provided.
- Additional rules may require updates if Linux.SB changes its HTML or CSS structure.
- This project is not affiliated with or endorsed by Linux.SB.

## Development

The userscript entry file is:

```text
linux-sb-theme-demo.user.js
```

After modifying the script, update the userscript metadata version:

```javascript
// @version      1.3.0
```

Check the JavaScript syntax with Node.js:

```bash
node --check linux-sb-theme-demo.user.js
```

## License

This project is licensed under the [MIT License](LICENSE).
