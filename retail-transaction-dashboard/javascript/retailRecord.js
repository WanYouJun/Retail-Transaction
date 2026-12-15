
// Load first 5 Retail Records sorted by Customer ID

import { getFirst5Retail } from "./api.js";
import "../components/retailCards.js";
import "../components/refreshButton.js";

async function loadRetail() {

    const container = document.getElementById("retailContainer");

    let data;

    try {
        data = await getFirst5Retail();
    } catch (error) {
        container.textContent = "Could not load data. Check that the server is running, then refresh.";
        return;
    }

    // Clear only once the new data is ready, so fast refreshes cannot add duplicates
    container.innerHTML = "";

    data.forEach(element => {

        const card = document.createElement("retail-card");

        card.setAttribute("customerid", element.customerID);
        card.setAttribute("price", element.price);
        card.setAttribute("payment", element.paymentMethod);
        card.setAttribute("total", element.totalAmount);

        container.appendChild(card);

    });

}

document.addEventListener('refresh', loadRetail);

loadRetail();