
// Load Product Category with highest Total Amount

import { getProductCategories, getByProductCategory } from "./api.js";
import "../components/highestCategoryCard.js";
import "../components/refreshButton.js";

const container = document.getElementById('highestCategory');

// Counts requests, so that only the newest one is displayed
let latestRequest = 0;

async function loadHighestCategory() {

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

    const categories = await getProductCategories();

    let highestCategory = '';
    let highestTotal = 0;

    for (let i = 0; i < categories.length; i++) {

        const displayName = categories[i][0];
        const endpoint = categories[i][1];

        const data = await getByProductCategory(endpoint);

        data.forEach(element => {

            if (element.totalAmount > highestTotal) {

                highestTotal = element.totalAmount;
                highestCategory = displayName;

            }

        });
    }

    const card = document.createElement('highest-category-card');
    card.setAttribute('category', highestCategory);
    card.setAttribute('amount', highestTotal);

    return [card];
}

document.addEventListener('refresh', loadHighestCategory);

loadHighestCategory();