# Wing Services List

A WordPress plugin that registers a custom Gutenberg block called **Wing Services List**. It allows content editors to build and manage a list of services directly inside the block editor, with full control over layout, images, and spacing.

## Features

- **Service management** — Add, edit and remove service items directly from the block editor
- **Per-service fields** — Title, short description, and image (selected from the WordPress media library)
- **Flexible grid** — Choose between 2, 3 or 4 columns via the block sidebar
- **Full-width support** — Native Gutenberg `alignfull` and `alignwide` support
- **Responsive layout** — Automatically collapses to 2 columns on tablet and 1 column on mobile
- **Responsive spacing controls** — Independent padding values (top, bottom, left, right) per breakpoint (Desktop / Tablet / Mobile), supporting any CSS unit (`px`, `rem`, `%`, etc.)
- **Images display correctly** — Uses `object-fit: contain` so images of any dimension display fully without cropping
- **Block validation** — Fully compatible with Gutenberg's save/edit lifecycle; no unexpected content errors on re-edit

## Installation

1. Download or clone this repository
2. Upload the `wing-services-list` folder to `/wp-content/plugins/`
3. Activate the plugin from **Plugins → Installed Plugins** in WordPress admin
4. Open any page or post in Gutenberg, search for **Wing Services List** and insert the block

## Usage

Once the block is inserted:

- **Block canvas** — Edit the heading, subheading, and each service item inline
- **Sidebar → Grid Settings** — Choose the number of columns (2, 3, or 4)
- **Sidebar → Spacing Settings** — Set padding per breakpoint using any CSS unit

## Screenshots

![Example – 3 columns layout](Example.png)
![Example – alternate view](Example%202.png)

## Requirements

- WordPress 5.8+
- PHP 7.4+
- No build step required — the block is written with `wp.element` (no JSX compilation needed)

## Notes

- Spacing values entered in the Tablet or Mobile tabs cascade down from Desktop if left empty — so you only need to override the breakpoints that differ
- Images are rendered with `object-fit: contain` inside a fixed-height container, ensuring no cropping regardless of image dimensions
- The background color of the section defaults to `#e5e5e5` and can be changed directly in `style.css`
