
// Search Bar

import "../components/searchBar.js";

document.addEventListener('search', (event) => {

    const keyword = event.detail;
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();
        
        if (text.includes(keyword)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";
            
        }

    });

});
