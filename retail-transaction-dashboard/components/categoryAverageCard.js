
// Product Category with Average Total Amount Cards Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        .card {
            border: 1px solid #444;
            padding: 15px;
            margin: 10px 0;
        }

        h3 {
            margin: 0 0 8px 0;
        }
    </style>

    <div class="card">
        <h3 id="category"></h3>
        <p>Average Total Amount: <strong id="average"></strong></p>
    </div>
`;

class CategoryAverageCard extends HTMLElement {

    constructor() {

        super();

        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true)
        this.root.append(clone);

    }

    connectedCallback() {

        this.root.querySelector('#category').textContent = this.getAttribute('category');

        this.root.querySelector('#average').textContent = `$${Number(this.getAttribute('average')).toFixed(2)}`;
        
    }
}

customElements.define('category-average-card', CategoryAverageCard);