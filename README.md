# زکوٰۃ کیلکیولیٹر حنفی

### Zakat Calculator Hanafi

A bilingual Islamic finance web application for calculating Zakat and related obligations according to Hanafi jurisprudence, with a special focus on users in Pakistan.

**Live application:** https://zakatcalculatorhanafi.lovable.app/  
**Urdu version:** https://zakatcalculatorhanafi.lovable.app/ur

> حنفی فقہ کے مطابق زکوٰۃ، فطرانہ، عشر، حقِ مہر اور وراثت کا حساب اردو اور انگریزی میں۔

---

## Overview

Zakat Calculator Hanafi helps users understand whether Zakat is due and calculate the payable amount through clear, guided forms. It separates zakatable wealth, personal necessities (*hajat-e-asliyah*), liabilities, nisab, and the lunar year (*hawl*), while presenting the result in a printable report.

The application is designed for everyday use on mobile phones as well as desktop computers, including slower internet connections and modest Android devices.

## Calculators and Features

- **Zakat calculator** — gold, silver, cash, bank balances, business assets, investments, receivables, and eligible liabilities, with nisab comparison and a 2.5% calculation.
- **Fitrana calculator** — household calculation based on the Hanafi half-*sa'* wheat standard.
- **Ushr calculator** — 10% for rain-fed produce and 5% for artificially irrigated produce, with guidance for mixed irrigation.
- **Haq Mehr calculator** — mahr value based on silver weight and current rates, including a warning below the Hanafi minimum of ten dirhams (30.618 grams of silver).
- **Inheritance calculator** — distribution of an estate among heirs according to Hanafi rules, including complex cases handled by the application.
- **Masarif-e-Zakat checker** — guided questions to help determine whether a person may receive Zakat, covering categories such as the poor, needy, debtor, and traveller.
- **Live gold and silver rates** — current rates are used for nisab and related calculations, with manual values available where the interface provides them.
- **Urdu and English** — complete bilingual interface, including right-to-left Urdu pages.
- **Printable reports** — results can be printed or downloaded as a PDF receipt with the entered information and final amount.
- **Installable web app** — the application can be installed on supported mobile devices for quick access from the home screen.
- **Responsive design** — layouts are adapted for mobile, tablet, and desktop screens.

## How to Use

1. Open the [live application](https://zakatcalculatorhanafi.lovable.app/) or the [Urdu version](https://zakatcalculatorhanafi.lovable.app/ur).
2. Choose the required calculator.
3. Enter each amount only once, in the section where it belongs.
4. Review the nisab, deductions, and final result shown by the calculator.
5. Print, download, or share the report if needed.

For Zakat, make sure one lunar year (*hawl*) has passed over qualifying wealth before treating the result as payable. Personal necessities such as a residence, household furniture, personal clothing, and tools of one's profession are generally not included in zakatable wealth.

## Fiqh Basis and Limitations

The calculations follow Hanafi jurisprudence. For cash and mixed assets, the silver nisab is used as the general basis, in line with the Hanafi approach applied in the application. Gold and silver nisab values are shown so users can compare them.

This application is a calculation aid, not a fatwa service. Inheritance shares, business assets, debts, pensions, shares, and other complex situations can depend on details that a form cannot fully capture. For such cases, consult a qualified and trusted scholar or mufti before acting on the result.

## Technology

- **Language:** TypeScript
- **Frontend:** React 19
- **Application framework:** TanStack Start, TanStack Router, and TanStack Query
- **Styling:** Tailwind CSS 4
- **Build tool:** Vite
- **Backend services:** Supabase
- **Reports:** jsPDF and html2canvas-pro
- **Testing:** Vitest

## Run Locally

Requirements:

- Node.js
- npm

Clone the repository and install dependencies:

```sh
git clone https://github.com/Datawithmamoon/zakatcalculatorhanafi.git
cd zakatcalculatorhanafi
npm install
```

Start the development server:

```sh
npm run dev
```

Other available commands:

```sh
npm run build
npm run preview
npm run lint
npm run format
```

Some deployed features use Supabase configuration through environment variables. Use your own project configuration for a separate deployment, and never commit secret keys or private credentials to the repository.

## Project Structure

```text
src/
  components/   Reusable interface and calculator components
  lib/          Calculation logic, rates, and shared utilities
  routes/       English and Urdu application routes
public/         Icons, manifest, robots file, and static assets
```

## Author

Developed and maintained by **Muhammad Mamoon Raza**.

## Disclaimer

Every effort is made to keep the calculations accurate and clearly explained. Rates and entered values should be checked before payment, and complex religious or financial matters should be confirmed with a qualified scholar.
