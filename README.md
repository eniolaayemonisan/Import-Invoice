# Invoice Import UI

A responsive invoice import interface built from a Figma design using HTML and CSS.

## Overview

This project recreates an invoice import flow where users can review invoices before adding them to their existing database.

The interface includes different states of the import experience, including:

* Invoice upload
* Uploading/progress state
* Upload failure state
* Ready-to-import invoice list
* Import confirmation
* Cancel and continue actions

## Features

* Invoice file upload interface
* Upload progress indicator
* Error and retry state
* Invoice preview table
* Invoice status indicators
* Responsive table with horizontal scrolling
* Reusable CSS classes for different UI states
* SVG icons

## Built With

* HTML5
* CSS3
* Flexbox
* SVG
* VS Code

## Design

The interface was translated from a Figma design, using CSS to recreate:

* Layout and spacing
* Typography
* Borders and radius
* Buttons
* Table components
* Status states
* Responsive behaviour

## Project Structure

```text
Import-Invoice/
├── invoice.html
├── uploading.html
├── ready.html
├── Failed.html
├── unsupported.html
├── invoice.css
└── README.md

## Getting Started

Clone or download the project and open `index.html` in a browser.

No dependencies or build tools are required.

## What I Learned

This project helped me practise translating product design concepts into frontend code, particularly:

* Mapping Figma frames to HTML containers
* Translating Auto Layout into Flexbox
* Structuring HTML tables using `table`, `thead`, `tbody`, `tr`, `th`, and `td`
* Using CSS selectors to style specific components
* Working with SVG icons
* Managing spacing using the CSS box model
* Creating reusable and component-specific styles
* Understanding Flexbox's main and cross axes
