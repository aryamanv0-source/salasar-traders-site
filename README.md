# Salasar Traders Website

This project is a Next.js application for Salasar Traders, a supplier of PVC pipes, GI pipes, and HDPE sprinkler pipes based in Nagpur, Maharashtra. The website serves as a B2B platform to showcase products and facilitate inquiries.

## Project Structure

```
salasar-traders-site
├── src
│   ├── app
│   │   ├── page.tsx          # Main entry point for the application
│   │   ├── layout.tsx        # Layout structure wrapping all pages
│   │   ├── globals.css       # Global CSS styles including Tailwind CSS
│   │   ├── products
│   │   │   └── page.tsx      # Products page displaying product categories
│   │   ├── about
│   │   │   └── page.tsx      # About page with company information
│   │   ├── contact
│   │   │   └── page.tsx      # Contact page with contact information
│   │   └── enquiry
│   │       └── page.tsx      # Enquiry form for customer requests
│   ├── components
│   │   ├── Navbar.tsx        # Navigation bar component
│   │   ├── Footer.tsx        # Footer component
│   │   ├── Hero.tsx          # Hero section component
│   │   ├── ProductCard.tsx    # Individual product card component
│   │   └── ContactForm.tsx    # Contact form component
│   └── lib
│       └── data.ts           # Data and constants used throughout the application
├── public
│   └── images                # Directory for images used in the project
├── package.json              # npm configuration file
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone https://github.com/aryamanv0-source/salasar-traders-site.git
   ```

2. Navigate to the project directory:
   ```
   cd salasar-traders-site
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000` to view the application.

## Features

- Responsive design tailored for B2B interactions.
- Product catalog showcasing various pipe categories.
- Easy navigation with a user-friendly interface.
- Contact and enquiry forms for customer inquiries.

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.