# Image Flicker WordPress Plugin

A WordPress plugin that creates a flickering effect on images. Useful for testing, bug reproduction, demonstrating visual issues, or creating intentional visual effects.

## Features

- **Multiple Flicker Profiles**: Create unlimited profiles with different settings
- **Profile Management**: Enable/disable individual profiles independently
- **Multiple Flicker Modes**: Opacity, visibility, and display toggling
- **Configurable Speed**: Adjust flicker speed in milliseconds per profile
- **Custom Selectors**: Target specific images using CSS selectors
- **Admin Interface**: Easy-to-use settings page in WordPress admin
- **Shortcode Support**: Quickly add test images with `[flicker_image]`
- **CSS Animations**: Additional CSS-based flicker effects
- **jQuery Integration**: Smooth animations using jQuery
- **Backward Compatible**: Existing settings automatically migrate to profile system

## Installation

### Method 1: Manual Installation

1. Download or clone this repository
2. Copy the entire plugin folder to `/wp-content/plugins/` on your WordPress site
3. Go to WordPress Admin > Plugins
4. Find "Image Flicker Effect" and click "Activate"

### Method 2: Upload via WordPress Admin

1. Go to WordPress Admin > Plugins > Add New
2. Click "Upload Plugin"
3. Choose the plugin ZIP file
4. Click "Install Now"
5. Click "Activate Plugin"

## Usage

### Admin Settings

1. Go to **Settings > Image Flicker** in WordPress admin
2. **Multiple Profile System**: Create and manage multiple flicker profiles
   - Each profile can target different images with different settings
   - Enable/disable profiles individually
   - Example: Create one profile for header logos (fast flicker) and another for post images (slow fade)

#### Creating a Profile

Each profile includes:
- **Profile Name**: Descriptive name for organization
- **Enable/Disable**: Toggle individual profiles on/off
- **Flicker Speed**: Set speed in milliseconds (e.g., 500 = half second)
- **Image Selector**: CSS selector for target images (default: `img`)
- **Flicker Mode**: Choose from opacity, visibility, or display

#### Profile Examples

**Header Logo Profile:**
- Name: "Header Logo Fast Flicker"
- Enabled: Yes
- Speed: 300ms
- Selector: `#site-logo img`
- Mode: Opacity

**Post Images Profile:**
- Name: "Post Images Slow Fade"
- Enabled: Yes
- Speed: 2000ms
- Selector: `.post-content img`
- Mode: Visibility

### Flicker Modes

- **Opacity**: Smoothly fades images in and out (most subtle)
- **Visibility**: Toggles visibility property (medium intensity)
- **Display**: Toggles display property (most dramatic, causes layout shift)

### Image Selectors

Target specific images using CSS selectors:

```
img                    # All images
.flicker-image        # Images with class "flicker-image"
#header img           # Images inside element with ID "header"
.post-content img     # Images inside posts
img[src*="logo"]      # Images with "logo" in the src
```

### Shortcode

Add a test image anywhere on your site:

```
[flicker_image]
```

Custom attributes:

```
[flicker_image url="https://example.com/image.jpg" alt="My Image" class="my-class"]
```

### CSS Classes (Alternative Method)

You can also apply flickering via CSS classes without enabling JavaScript:

```html
<img src="image.jpg" class="css-flicker" />
<img src="image.jpg" class="css-flicker-fast" />
<img src="image.jpg" class="css-flicker-slow" />
<img src="image.jpg" class="css-flicker-strobe" />
<img src="image.jpg" class="css-flicker-random" />
<img src="image.jpg" class="css-glitch" />
<img src="image.jpg" class="css-pulse" />
<img src="image.jpg" class="css-fade" />
```

## Use Cases

### 1. Bug Reproduction
Demonstrate image loading or rendering issues:
```
- Set selector to target problematic images
- Use visibility or display mode to replicate flickering bugs
- Share settings with developers for consistent reproduction
```

### 2. Performance Testing
Test how flickering images affect page performance:
```
- Enable on all images
- Set fast speed (100ms)
- Monitor browser performance metrics
```

### 3. Visual Effects
Create intentional flickering for artistic purposes:
```
- Target specific images with custom selector
- Use opacity mode for smooth effect
- Adjust speed for desired intensity
```

### 4. Accessibility Testing
Test how flickering affects accessibility:
```
- Identify potential seizure triggers
- Test screen reader behavior
- Validate WCAG compliance
```

## Configuration Examples

### Flicker all images slowly
```
Selector: img
Speed: 2000
Mode: opacity
```

### Flicker header logo only
```
Selector: #site-logo img
Speed: 500
Mode: visibility
```

### Strobe effect on featured images
```
Selector: .wp-post-image
Speed: 100
Mode: display
```

## Development

### File Structure
```
image-flicker/
├── image-flicker.php       # Main plugin file
├── js/
│   └── image-flicker.js    # JavaScript flickering logic
├── css/
│   └── image-flicker.css   # CSS animations and styling
└── README.md               # Documentation
```

### JavaScript API

Access the flicker controller via JavaScript:

```javascript
// Available globally
window.ImageFlicker.init();

// Flicker specific images
var $images = jQuery('.my-images');
window.ImageFlicker.flickerOpacity($images);
window.ImageFlicker.flickerVisibility($images);
window.ImageFlicker.flickerDisplay($images);
```

## Accessibility Warning

**Important**: Rapidly flickering or flashing content can trigger seizures in people with photosensitive epilepsy. The WCAG (Web Content Accessibility Guidelines) states that content should not flash more than 3 times per second.

**Recommendations**:
- Keep flicker speed above 333ms (3 times per second)
- Use opacity mode for gentler effect
- Provide option to disable animations
- Include warning on pages with flickering content

## Browser Compatibility

- Chrome/Edge: Fully supported
- Firefox: Fully supported
- Safari: Fully supported
- IE11: Basic support (no CSS animations)

## Requirements

- WordPress 5.0 or higher
- jQuery (included with WordPress)
- PHP 7.0 or higher

## Troubleshooting

### Flicker not working?

1. **Check if plugin is activated**: Go to Plugins page
2. **Enable in settings**: Settings > Image Flicker > Enable checkbox
3. **Check selector**: Use browser dev tools to verify CSS selector matches
4. **JavaScript errors**: Check browser console for errors
5. **jQuery conflict**: Ensure jQuery is loaded properly

### Performance issues?

- Increase flicker speed (higher ms value = slower flicker)
- Target fewer images with more specific selector
- Use CSS-based flickering instead of JavaScript
- Disable on mobile devices

### Images not found?

```javascript
// Check console for this message:
"Image Flicker: Found X images to flicker"

// If X is 0, your selector isn't matching any images
```

## License

GPL v2 or later - https://www.gnu.org/licenses/gpl-2.0.html

## Credits

Developed by Claude AI for educational and testing purposes.

## Changelog

### 1.0.0 (2024)
- Initial release
- Multiple flicker modes (opacity, visibility, display)
- Admin settings interface
- Shortcode support
- CSS animation classes
- jQuery-based animations

## Support

For issues, questions, or contributions, please visit the GitHub repository.

## Disclaimer

This plugin is intended for testing, development, and educational purposes. Use responsibly and be mindful of accessibility concerns when deploying flickering effects on production websites.
