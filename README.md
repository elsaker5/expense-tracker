# Expense Tracker

A small expense tracker I built with plain JavaScript. You add an expense with a description, an amount and a category, and the app keeps the list saved in your browser so it is still there when you come back.

Live demo: https://elsaker5.github.io/expense-tracker/

This is one of my practice projects while I work through front-end development, so I kept it simple on purpose: no framework and no build tools.

## Features

- Add an expense with a description, an amount and a category (Food, Transport, Bills, Other)
- Delete an expense from the list
- Filter the list by category using the chips above it
- Running total and item count that match the filter you are viewing
- Expenses are saved in localStorage, so a refresh does not lose them
- Empty state when there is nothing to show yet

## Built with

- HTML
- CSS, written in a style block inside `index.html`
- Bootstrap 5.3.3 from the CDN, used for the form controls and a few utility classes
- Vanilla JavaScript, no framework
- localStorage for saving the expenses

## Files

- `index.html` holds the markup and the styles
- `js/index.js` holds the logic: adding, deleting, filtering, the total and saving to localStorage

## Run it locally

Clone the repo and open `index.html` in your browser:

```
git clone https://github.com/elsaker5/expense-tracker.git
```

There is no install step, no build step and no server needed.
This was my third practice project while reviewing javaScript before moving on to React
