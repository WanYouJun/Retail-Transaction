
// Retail Record by Payment Method Row Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        .row {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            padding: 10px;
            border-bottom: 1px solid #ccc;
            text-align: center;
        }
    </style>

    <div class="row">
        <div id="customerID"></div>
        <div id="price"></div>
        <div id="payment"></div>
        <div id="total"></div>
    </div>
`;

class RetailRow extends HTMLElement {

    constructor() {

        super();

        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true);
        this.root.append(clone);
        
    }

    connectedCallback() {

        this.root.querySelector('#customerID').textContent = this.getAttribute('customerid');

        this.root.querySelector('#price').textContent = `$${Number(this.getAttribute('price')).toFixed(2)}`;

        this.root.querySelector('#payment').textContent = this.getAttribute('payment');

        this.root.querySelector('#total').textContent = `$${Number(this.getAttribute('total')).toFixed(2)}`;
    }
}

customElements.define('retail-row', RetailRow);