<?php

/**
 * Plugin Name:       Smart Store
 * Description:      Smart Store
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            Mahbub Hussain
 * License:           GPL-2.0-or-later
 * Text Domain:      smart-store
 *
 * @package SmartStore
 */

if (! defined('ABSPATH')) {
	exit;
}

function smart_store_register_all_blocks()
{
	$build_path = __DIR__ . '/build';
	$blocks = glob($build_path . '/*/block.json');
	if ($blocks) {
		foreach ($blocks as $block_path) {
			register_block_type(dirname($block_path));
		}
	}
}
add_action('init', 'smart_store_register_all_blocks');
