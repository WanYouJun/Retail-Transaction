
// Load Product Categories with Average Total Amount

import { getProductCategories, getByProductCategory } from "./api.js";
import "../components/categoryAverageCard.js";
import "../components/refreshButton.js";

const container = document.getElementById('averageContainer');

// Counts requests, so that only the newest one is displayed
let latestRequest = 0;

async function loadCategoryAverages() {

    const request = ++latestRequest;
    container.textContent = "Loading...";

    try {

        const cards = await createCards();

        // Skip this result if a newer refresh has started
        if (request === latestRequest) {
            container.replaceChildren(...cards);
        }

    } catch (error) {

        if (request === latestRequest) {
            container.textContent = "Could not load data. Check that the server is running, then refresh.";
        }
    }
}

async function createCards() {

    const cards = [];

    const categories = await getProductCategories();

    for (let i = 0; i < categories.length; i++) {

        const displayName = categories[i][0];
        const endpoint = categories[i][1];

        const data = await getByProductCategory(endpoint);

        let total = 0;

        data.forEach(element => {

            total += element.totalAmount;

        })

        const average = total / data.length;

        const card = document.createElement('category-average-card');
        card.setAttribute('category', displayName);
        card.setAttribute('average', average);

        cards.push(card);

    }

    return cards;
}

document.addEventListener('refresh', loadCategoryAverages);

loadCategoryAverages();