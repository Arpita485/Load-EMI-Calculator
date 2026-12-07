# Loan EMI Calculator (React + Vite)

Enter loan amount, annual interest rate and tenure (years or months). Shows monthly EMI, total interest and total payment. Invalid input shows an error and hides the result.

## Run
Needs Node.js 20+.

    npm install      # download dependencies (once)
    npm run dev      # start dev server, open http://localhost:5173
    npm test         # run unit tests
    npm run build    # production files go to dist/
    npm run preview  # serve dist/ locally to check the build

## Formula
EMI = P * r * (1+r)^n / ((1+r)^n - 1), where r = annual rate / 12 / 100 and n = months.
At 0% interest, EMI = P / n. Total interest = EMI * n - P.

## Limits
Amount > 0, rate 0-100%, tenure a whole number up to 600 months (50 years). Estimate only; ignores fees and taxes.

## Files
- src/EmiCalculator.jsx: UI and state
- src/emi.js: validation and EMI math
- src/styles.css: styles
- src/main.jsx: entry point
- tests/emi.test.js: unit tests
