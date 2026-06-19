<?php
/**
 * Plugin Name: Wing Services List
 * Description: Custom Gutenberg block for managing and displaying a list of services.
 * Version: 1.0.0
 * Requires at least: 5.8
 * Tested up to: 6.5
 */

if ( ! defined( 'ABSPATH' ) ) exit;

function wing_services_register_block() {
    wp_register_script(
        'wing-services-editor',
        plugins_url( 'assets/editor.js', __FILE__ ),
        array( 'wp-blocks', 'wp-element', 'wp-components', 'wp-block-editor' ),
        '1.0.0',
        true
    );

    wp_register_style(
        'wing-services-style',
        plugins_url( 'assets/style.css', __FILE__ ),
        array(),
        '1.0.0'
    );

    register_block_type( 'wing/services-list', array(
        'editor_script' => 'wing-services-editor',
        'style'         => 'wing-services-style',
    ) );
}
add_action( 'init', 'wing_services_register_block' );
