
// Product Category with Highest Total Amount Card Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        .card {
            border: 1px solid #444;
            padding: 20px;
            max-width: 400px;
        }

        h2 {
            margin-top: 0;
        }

        .amount {
            font-size: 1.5rem;
            font-weight: bold;
        }
    </style>

    <div class="card">
        <h2>Category with Highest Total Amount</h2>
        <p>Category: <span id="category"></span></p>
        <p class="amount" id="amount"></p>
    </div>
`;

class HighestCategoryCard extends HTMLElement {

    constructor() {

        super();

        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true);
        this.root.append(clone);

    }

    connectedCallback() {

        this.root.querySelector('#category').textContent = this.getAttribute('category');

        this.root.querySelector('#amount').textContent = `$${Number(this.getAttribute('amount')).toFixed(2)}`;
        
    }
}

customElements.define('highest-category-card', HighestCategoryCard);