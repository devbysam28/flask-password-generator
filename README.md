# CipherVault — Secure Password Generator

CipherVault is a professional, production-ready, self-hosted web application engineered to generate cryptographically secure, high-entropy passwords. Built with a robust Python Flask backend and an advanced, fluid, responsive glassmorphic dark theme frontend, the project prioritizes accessibility, real-time feedback, and dynamic strength profiling.

---

## 🚀 Key Features

*   **Cryptographically Secure Architecture:** Powered by Python's native `secrets` module, utilizing true system-level randomness (`os.urandom`) rather than predictable pseudo-random generation algorithms (`random`).
*   **Dynamic Strength Analysis:** Integrated with the industry-standard `zxcvbn` library to accurately evaluate entropy levels, crack times, and provide context-aware text warnings.
*   **Granular Character Controls:** Configurable parameters for Uppercase, Lowercase, Numeric, and Special Character classes, including a custom slider control extending from 6 to 64 character limits.
*   **Context Safety Filtering:** Option to entirely eliminate visually ambiguous alphanumeric pairings (such as `i`, `l`, `1`, `L`, `o`, `0`, `O`, `I`).
*   **State Persistence & Tracking:** Keeps an encrypted local log of the last 5 generated values utilizing browser `localStorage` variables natively.
*   **Modern Responsive Dark UI:** Formatted with premium variable styling, fluid animations, dynamic input gradients, responsive media query breakpoints, and instant micro-interactions.

---

## 🛠️ Tech Stack & Dependencies

*   **Backend framework:** Python Flask (v3.0.3)
*   **Complexity Scoring:** zxcvbn (v4.4.21)
*   **Frontend UI Styling:** CSS3 Custom Properties & Grid Specifications
*   **Asynchronous Engine:** Vanilla ECMA Script Fetch API Execution Layers
*   **Icon Assets Engine:** Font Awesome CDN Distributions

---

## 💻 Local Installation Guide

Follow these steps to deploy CipherVault locally on your machine.

### 1. Clone the Project Architecture
```bash
git clone [https://github.com/yourusername/flask-password-generator.git](https://github.com/yourusername/flask-password-generator.git)
cd flask-password-generator