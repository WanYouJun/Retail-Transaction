
// Load Payment Method Filter and corresponding Table + Rows

import { getPaymentMethod, getByPaymentMethod } from "./api.js";
import "../components/paymentFilter.js";
import "../components/retailTable.js";
import "../components/retailRow.js";
import "../components/refreshButton.js";

const paymentSelector = document.querySelector("payment-select");
const table = document.getElementById("table");

let currentPaymentMethod = null;

// Counts requests, so that only the newest one is displayed
let latestRequest = 0;

function showMessage(text) {
    const message = document.createElement('p');
    message.textContent = text;
    table.replaceChildren(message);
}

async function paymentMethodSelector() {

    try {
        paymentSelector.options = await getPaymentMethod();
    } catch (error) {
        showMessage("Could not load data. Check that the server is running, then reload the page.");
    }

}

async function loadPaymentTable(paymentMethod) {

    const request = ++latestRequest;

    table.innerHTML = "";

    if (!paymentMethod) {
        return;
    }

    let data;

    try {
        data = await getByPaymentMethod(paymentMethod);
    } catch (error) {
        if (request === latestRequest) {
            showMessage("Could not load data. Check that the server is running, then refresh.");
        }
        return;
    }

    // A newer request has started, so ignore this one
    if (request !== latestRequest) {
        return;
    }

    data.forEach(element => {

        const row = document.createElement('retail-row');

        row.setAttribute('customerid', element.customerID);
        row.setAttribute('price', element.price);
        row.setAttribute('payment', element.paymentMethod);
        row.setAttribute('total', element.totalAmount);

        table.appendChild(row);

    });
} 

paymentSelector.addEventListener('payment-selected', (event) => {

    currentPaymentMethod = event.detail;
    loadPaymentTable(currentPaymentMethod);

});

document.addEventListener('refresh', () => {

    if (currentPaymentMethod) {
        loadPaymentTable(currentPaymentMethod);
    }

});

paymentMethodSelector();