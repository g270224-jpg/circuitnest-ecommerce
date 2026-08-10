# CircuitNest

CircuitNest is a responsive front-end e-commerce website for an independent
electronics store. Customers can browse products, filter them by category,
view product details, add items to a shopping cart, change quantities and
complete a demonstration checkout form.

The project was created for the CPU4104 Web Development summative assignment.
It uses HTML, CSS and JavaScript DOM manipulation only. It does not use a
framework, external JavaScript library, database or back-end service.

## Features

- Responsive home page with a branded hero banner and featured products
- Product listing containing 12 electronics products
- Category filters generated with JavaScript
- Individual product detail view
- Shopping cart with add, remove and quantity controls
- Automatically calculated cart quantity and total price
- Cart data saved in browser local storage
- Checkout and contact forms with client-side validation
- About and Contact pages
- Mobile navigation menu
- Accessible keyboard focus, labels, alternative text and live announcements

## Running the website

Lighthouse and some browser features require the website to be opened through
HTTP instead of directly from the filesystem.

1. Open Terminal.
2. Open the extracted `CircuitNest_Submission` folder in Terminal. On macOS or
   Linux, you can type `cd ` and drag the folder into the Terminal window.
   Then press Enter.

3. Start a local web server:

   ```bash
   python3 -m http.server 8000
   ```

4. Open the following address in a browser:

   ```text
   http://localhost:8000/Pages/index.html
   ```

5. Keep the Terminal window open while using the website. Press `Control+C`
   in Terminal to stop the server.

The website can also be opened with the VS Code Live Server extension.

## Project structure

```text
circuitnest/
├── Pages/
│   ├── index.html
│   ├── products.html
│   ├── product-detail.html
│   ├── cart.html
│   ├── about.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── media/
│   └── images/
├── evidence/
│   ├── BeforeAudit.report.html
│   ├── AfterAudit.report.html
│   ├── Problem1.png
│   ├── Fix1.png
│   ├── Problem2.png
│   ├── Fix2.png
│   └── README.md
├── presentation/
│   ├── CircuitNest_Presentation.pptx
│   └── CircuitNest_Speaker_Notes.txt
├── extra-media/
│   └── CircuitNest_Promo_49_Seconds.mp4
├── index.html
└── README.md
```

## Main pages

- `Pages/index.html` - home page and featured products
- `Pages/products.html` - all products and category filters
- `Pages/product-detail.html` - details for the selected product
- `Pages/cart.html` - cart controls, total and checkout form
- `Pages/about.html` - information about CircuitNest
- `Pages/contact.html` - contact information and validated contact form

## Accessibility and user experience

The website includes:

- Semantic elements such as `header`, `nav`, `main`, `section` and `footer`
- A skip link for keyboard users
- Descriptive page titles, headings and image alternative text
- Visible keyboard focus indicators
- Accessible names and states for interactive controls
- An ARIA live region for cart feedback
- Colour combinations checked against WCAG contrast requirements
- Touch targets sized for mobile use
- Reduced-motion support
- Mobile-first responsive layouts for phone, tablet and desktop screens

The `evidence` folder contains Lighthouse reports and two documented
before-and-after improvements.

## Testing

The website was tested at mobile, tablet and desktop widths. Product filtering,
product details, adding to cart, increasing and decreasing quantities, removing
items, total-price calculation and form validation were checked.

## Important note

This is a front-end demonstration. No real payment is processed and form data
is not transmitted to a server.

The 49-second promo in `extra-media` is optional and is not the required
presentation recording. Use the PowerPoint and speaker notes to record the
mandatory 8-10 minute presentation before uploading to Moodle.
