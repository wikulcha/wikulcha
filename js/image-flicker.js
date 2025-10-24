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
            // Get settings from PHP
            var settings = typeof imageFlickerSettings !== 'undefined' ? imageFlickerSettings : {
                speed: 500,
                selector: 'img',
                mode: 'opacity'
            };

            this.speed = parseInt(settings.speed) || 500;
            this.selector = settings.selector || 'img';
            this.mode = settings.mode || 'opacity';

            console.log('Image Flicker Plugin initialized with settings:', settings);

            // Start flickering when DOM is ready
            this.startFlicker();
        },

        /**
         * Start the flickering effect
         */
        startFlicker: function() {
            var self = this;
            var $images = $(this.selector);

            if ($images.length === 0) {
                console.warn('Image Flicker: No images found with selector:', this.selector);
                return;
            }

            console.log('Image Flicker: Found', $images.length, 'images to flicker');

            // Apply flicker effect based on mode
            switch(this.mode) {
                case 'opacity':
                    this.flickerOpacity($images);
                    break;
                case 'visibility':
                    this.flickerVisibility($images);
                    break;
                case 'display':
                    this.flickerDisplay($images);
                    break;
                default:
                    this.flickerOpacity($images);
            }
        },

        /**
         * Flicker using opacity
         */
        flickerOpacity: function($images) {
            var self = this;
            $images.each(function() {
                var $img = $(this);

                // Continuous flicker loop
                setInterval(function() {
                    $img.animate({ opacity: 0 }, self.speed / 2, function() {
                        $img.animate({ opacity: 1 }, self.speed / 2);
                    });
                }, self.speed);

                // Add random offset to make it less synchronized
                var randomDelay = Math.random() * self.speed;
                setTimeout(function() {
                    $img.css('opacity', 0.5);
                }, randomDelay);
            });
        },

        /**
         * Flicker using visibility toggle
         */
        flickerVisibility: function($images) {
            var self = this;
            $images.each(function() {
                var $img = $(this);
                var visible = true;

                setInterval(function() {
                    visible = !visible;
                    $img.css('visibility', visible ? 'visible' : 'hidden');
                }, self.speed);

                // Add random offset
                var randomDelay = Math.random() * self.speed;
                setTimeout(function() {
                    $img.css('visibility', 'hidden');
                }, randomDelay);
            });
        },

        /**
         * Flicker using display toggle (most dramatic)
         */
        flickerDisplay: function($images) {
            var self = this;
            $images.each(function() {
                var $img = $(this);
                var visible = true;

                setInterval(function() {
                    visible = !visible;
                    $img.css('display', visible ? '' : 'none');
                }, self.speed);

                // Add random offset
                var randomDelay = Math.random() * self.speed;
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
