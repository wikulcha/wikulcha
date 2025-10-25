<?php
/**
 * Plugin Name: Image Flicker Effect
 * Plugin URI: https://github.com/wikulcha/wikulcha
 * Description: Demonstrates image flickering effect on WordPress websites. Useful for testing, bug reproduction, or intentional visual effects.
 * Version: 1.0.0
 * Author: Claude
 * Author URI: https://claude.ai
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: image-flicker
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

class Image_Flicker_Plugin {

    /**
     * Plugin version
     */
    const VERSION = '1.0.0';

    /**
     * Instance of this class
     */
    private static $instance = null;

    /**
     * Get instance
     */
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    /**
     * Constructor
     */
    private function __construct() {
        add_action('wp_enqueue_scripts', array($this, 'enqueue_scripts'));
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('admin_init', array($this, 'register_settings'));
    }

    /**
     * Enqueue scripts and styles
     */
    public function enqueue_scripts() {
        // Get profiles
        $profiles = $this->get_profiles();
        $enabled_profiles = array_filter($profiles, function($profile) {
            return !empty($profile['enabled']);
        });

        // Only load if there are enabled profiles
        if (!empty($enabled_profiles)) {
            wp_enqueue_script(
                'image-flicker-js',
                plugins_url('js/image-flicker.js', __FILE__),
                array('jquery'),
                self::VERSION,
                true
            );

            wp_enqueue_style(
                'image-flicker-css',
                plugins_url('css/image-flicker.css', __FILE__),
                array(),
                self::VERSION
            );

            // Pass profiles to JavaScript
            wp_localize_script('image-flicker-js', 'imageFlickerSettings', array(
                'profiles' => array_values($enabled_profiles)
            ));
        }
    }

    /**
     * Get flicker profiles
     */
    private function get_profiles() {
        $profiles = get_option('image_flicker_profiles', array());

        // If empty, create default profile from old settings (backward compatibility)
        if (empty($profiles)) {
            $profiles = array(
                array(
                    'name' => 'Default Profile',
                    'enabled' => get_option('image_flicker_enabled', '0') === '1',
                    'speed' => get_option('image_flicker_speed', '500'),
                    'selector' => get_option('image_flicker_selector', 'img'),
                    'mode' => get_option('image_flicker_mode', 'opacity')
                )
            );
        }

        return $profiles;
    }

    /**
     * Save profiles
     */
    private function save_profiles($profiles) {
        update_option('image_flicker_profiles', $profiles);
    }

    /**
     * Add admin menu
     */
    public function add_admin_menu() {
        add_options_page(
            'Image Flicker Settings',
            'Image Flicker',
            'manage_options',
            'image-flicker',
            array($this, 'settings_page')
        );
    }

    /**
     * Register settings
     */
    public function register_settings() {
        register_setting('image_flicker_settings', 'image_flicker_profiles');

        // Keep old settings for backward compatibility
        register_setting('image_flicker_settings', 'image_flicker_enabled');
        register_setting('image_flicker_settings', 'image_flicker_speed');
        register_setting('image_flicker_settings', 'image_flicker_selector');
        register_setting('image_flicker_settings', 'image_flicker_mode');
    }

    /**
     * Settings page
     */
    public function settings_page() {
        ?>
        <div class="wrap">
            <h1>Image Flicker Settings</h1>
            <form method="post" action="options.php">
                <?php settings_fields('image_flicker_settings'); ?>
                <?php do_settings_sections('image_flicker_settings'); ?>

                <table class="form-table">
                    <tr valign="top">
                        <th scope="row">Enable Flicker Effect</th>
                        <td>
                            <input type="checkbox" name="image_flicker_enabled" value="1" <?php checked(get_option('image_flicker_enabled'), '1'); ?> />
                            <p class="description">Enable or disable the flickering effect on the frontend.</p>
                        </td>
                    </tr>

                    <tr valign="top">
                        <th scope="row">Flicker Speed (ms)</th>
                        <td>
                            <input type="number" name="image_flicker_speed" value="<?php echo esc_attr(get_option('image_flicker_speed', '500')); ?>" />
                            <p class="description">Speed of flicker in milliseconds (default: 500ms)</p>
                        </td>
                    </tr>

                    <tr valign="top">
                        <th scope="row">Image Selector</th>
                        <td>
                            <input type="text" name="image_flicker_selector" value="<?php echo esc_attr(get_option('image_flicker_selector', 'img')); ?>" class="regular-text" />
                            <p class="description">CSS selector for images to flicker (e.g., "img", ".flicker-image", "#header img")</p>
                        </td>
                    </tr>

                    <tr valign="top">
                        <th scope="row">Flicker Mode</th>
                        <td>
                            <select name="image_flicker_mode">
                                <option value="opacity" <?php selected(get_option('image_flicker_mode', 'opacity'), 'opacity'); ?>>Opacity</option>
                                <option value="visibility" <?php selected(get_option('image_flicker_mode'), 'visibility'); ?>>Visibility</option>
                                <option value="display" <?php selected(get_option('image_flicker_mode'), 'display'); ?>>Display</option>
                            </select>
                            <p class="description">Method to use for flickering effect</p>
                        </td>
                    </tr>
                </table>

                <?php submit_button(); ?>
            </form>

            <hr>

            <h2>Quick Test</h2>
            <p>Use the following shortcode to add a test image that will flicker:</p>
            <code>[flicker_image url="https://via.placeholder.com/400x300"]</code>
        </div>
        <?php
    }
}

// Initialize plugin
Image_Flicker_Plugin::get_instance();

// Shortcode for testing
add_shortcode('flicker_image', function($atts) {
    $atts = shortcode_atts(array(
        'url' => 'https://via.placeholder.com/400x300',
        'alt' => 'Flickering test image',
        'class' => 'flicker-test-image'
    ), $atts);

    return sprintf(
        '<img src="%s" alt="%s" class="%s" />',
        esc_url($atts['url']),
        esc_attr($atts['alt']),
        esc_attr($atts['class'])
    );
});
