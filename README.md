# Loan EMI Calculator (React + Vite)

A responsive, frontend-only loan EMI calculator built with React and Vite. It calculates the monthly instalment, total interest and total payment in the browser; no backend or external service is required.

## Tech stack

- React 18
- Vite 5
- JavaScript and CSS

## Features

- Loan amount, annual interest rate and tenure inputs
- Tenure toggle between years and months
- Inline validation for required values, ranges and whole-number tenure
- Monthly EMI, total interest and total payment results
- Principal-versus-payment breakdown
- Reset control and responsive layout
- Pure JavaScript EMI calculation and validation helpers

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation and local development

```bash
npm install
npm run dev
```

The Vite development server is available at `http://localhost:5173` by default.

### Production build

```bash
npm run build
npm run preview
```

`npm run build` creates the production files in `dist/`. Use `npm run preview` to serve the built app locally.

## Project structure

```
emi-calculator/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── .gitignore
└── src/
    ├── main.jsx                 # React entry point
    ├── index.css                # global styles
    ├── App.jsx
    ├── App.css
    ├── utils/
    │   └── emi.js               # EMI formula, validation, currency formatting
    └── components/
        ├── EmiCalculator/
        │   ├── EmiCalculator.jsx   # form state, validation, wiring
        │   └── EmiCalculator.css
        ├── InputField/
        │   ├── InputField.jsx      # reusable labelled input with error text
        │   └── InputField.css
        └── ResultCard/
            ├── ResultCard.jsx      # EMI / interest / total display
            └── ResultCard.css
```

## How the EMI is calculated

Standard reducing-balance formula:

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate = annual rate / 12 / 100
- `n` = tenure in months

Then:

- Total payment = EMI × n
- Total interest = Total payment − P

If the interest rate is 0%, EMI = P / n.

**Example:** ₹5,00,000 at 8.5% for 5 years → EMI ≈ ₹10,258.27, total interest ≈ ₹1,15,496.

## Validation rules

| Field         | Rule                                         |
|---------------|----------------------------------------------|
| Loan amount   | Required, 1,000 – 10,00,00,000               |
| Interest rate | Required, 0 – 50 %                           |
| Tenure        | Required, whole number, 1–30 years or 1–360 months |

Errors appear once a field has been edited; the result card shows a prompt until all inputs are valid. Limits can be changed in `src/utils/emi.js` (`LIMITS`).

## Customising

- **Currency:** change `formatCurrency` in `src/utils/emi.js` (e.g. `en-US` / `USD`).
- **Defaults:** edit `DEFAULTS` in `EmiCalculator.jsx`.
