/**
 * Image Flicker Effect - JavaScript
 *
 * Creates a flickering effect on images based on configured settings.
 * Supports multiple flicker modes: opacity, visibility, and display.
 */

(function($) {
    'use strict';

    /**
     * Image Flicker Handler
     */
    var ImageFlicker = {

        /**
         * Initialize the flicker effect
         */
        init: function() {
            // Get profiles from PHP
            var settings = typeof imageFlickerSettings !== 'undefined' ? imageFlickerSettings : {};
            this.profiles = settings.profiles || [];

            console.log('Image Flicker Plugin initialized with', this.profiles.length, 'profile(s):', this.profiles);

            // Start flickering when DOM is ready
            this.startFlicker();
        },

        /**
         * Start the flickering effect for all profiles
         */
        startFlicker: function() {
            var self = this;

            if (this.profiles.length === 0) {
                console.warn('Image Flicker: No profiles configured');
                return;
            }

            // Apply each profile
            this.profiles.forEach(function(profile, index) {
                self.applyProfile(profile, index);
            });
        },

        /**
         * Apply a single profile
         */
        applyProfile: function(profile, index) {
            var $images = $(profile.selector);

            if ($images.length === 0) {
                console.warn('Image Flicker: Profile "' + profile.name + '" - No images found with selector:', profile.selector);
                return;
            }

            console.log('Image Flicker: Profile "' + profile.name + '" - Found', $images.length, 'images to flicker');

            var speed = parseInt(profile.speed) || 500;
            var mode = profile.mode || 'opacity';

            // Apply flicker effect based on mode
            switch(mode) {
                case 'opacity':
                    this.flickerOpacity($images, speed);
                    break;
                case 'visibility':
                    this.flickerVisibility($images, speed);
                    break;
                case 'display':
                    this.flickerDisplay($images, speed);
                    break;
                default:
                    this.flickerOpacity($images, speed);
            }
        },

        /**
         * Flicker using opacity
         */
        flickerOpacity: function($images, speed) {
            $images.each(function() {
                var $img = $(this);

                // Continuous flicker loop
                setInterval(function() {
                    $img.animate({ opacity: 0 }, speed / 2, function() {
                        $img.animate({ opacity: 1 }, speed / 2);
                    });
                }, speed);

                // Add random offset to make it less synchronized
                var randomDelay = Math.random() * speed;
                setTimeout(function() {
                    $img.css('opacity', 0.5);
                }, randomDelay);
            });
        },

        /**
         * Flicker using visibility toggle
         */
        flickerVisibility: function($images, speed) {
            $images.each(function() {
                var $img = $(this);
                var visible = true;

                setInterval(function() {
                    visible = !visible;
                    $img.css('visibility', visible ? 'visible' : 'hidden');
                }, speed);

                // Add random offset
                var randomDelay = Math.random() * speed;
                setTimeout(function() {
                    $img.css('visibility', 'hidden');
                }, randomDelay);
            });
        },

        /**
         * Flicker using display toggle (most dramatic)
         */
        flickerDisplay: function($images, speed) {
            $images.each(function() {
                var $img = $(this);
                var visible = true;

                setInterval(function() {
                    visible = !visible;
                    $img.css('display', visible ? '' : 'none');
                }, speed);

                // Add random offset
                var randomDelay = Math.random() * speed;
                setTimeout(function() {
                    $img.css('display', 'none');
                }, randomDelay);
            });
        },

        /**
         * Advanced flicker patterns (bonus features)
         */
        flickerRandom: function($images) {
            var self = this;
            $images.each(function() {
                var $img = $(this);

                setInterval(function() {
                    var randomOpacity = Math.random();
                    $img.css('opacity', randomOpacity);
                }, self.speed / 4);
            });
        },

        /**
         * Strobe effect (rapid flicker)
         */
        flickerStrobe: function($images) {
            var self = this;
            var strobeSpeed = Math.max(50, self.speed / 10);

            $images.each(function() {
                var $img = $(this);
                var on = true;

                setInterval(function() {
                    on = !on;
                    $img.css('opacity', on ? 1 : 0);
                }, strobeSpeed);
            });
        }
    };

    /**
     * Initialize when document is ready
     */
    $(document).ready(function() {
        ImageFlicker.init();
    });

    /**
     * Also handle dynamically loaded images
     */
    $(window).on('load', function() {
        // Re-initialize for any images loaded after DOM ready
        console.log('Image Flicker: Window loaded, checking for new images');
    });

    // Expose to global scope for manual control
    window.ImageFlicker = ImageFlicker;

})(jQuery);
