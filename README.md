# Signup Validator

A signup form with client-side validation, built with vanilla HTML, CSS, and JavaScript.

## Features

- Validates name, email, password, and confirm-password fields
- Rule-based validation using reusable factory functions (`makeMinLength`, `makePattern`)
- Password must be at least 8 characters and include a number and an uppercase letter
- Fields are checked on blur, and the whole form is checked on submit
- Inline error messages and invalid-field highlighting
- Tracks the number of submit attempts

## Getting Started

No build step or dependencies. Clone the repo and open `index.html` in your browser.

```bash
git clone https://github.com/reinhardtc/signup-validator.git
```

## Built With

- HTML
- CSS
- JavaScript (ES6+)
