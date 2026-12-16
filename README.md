# Retail Transaction Dashboard

A web dashboard for exploring a dataset of 100,000 retail transactions, built with JavaScript and reusable Web Components.

## Features

- View sample transactions as expandable cards
- See the five largest transactions for each payment method
- Compare the average transaction amount across product categories
- Find the category with the largest single transaction
- Search the dashboard sections and refresh data without reloading the page

## Built with

HTML, CSS, JavaScript (ES modules, Fetch API, Web Components), Node.js and Express

## How to run

1. Start the server:
   ```
   cd .\retail-transaction-dashboard\
   cd server
   npm install
   node server.js
   ```
2. Open the project folder in VS Code and open `index.html` with the Live Server extension. Opening the file directly will not work, because browsers block JavaScript modules that way.

## Credits

Built for a Singapore Polytechnic programming module (FOP2, Fundamentals of Programming 2). 
The Express server and dataset were provided by SP.
