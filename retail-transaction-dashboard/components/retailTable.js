
// Retail Record by Payment Method Table Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        .table {
            border: 1px solid #ccc;
        }

        .header {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            padding: 10px;
            font-weight: bold;
            background-color: #f0f0f0;
            border-bottom: 2px solid #ccc;
            text-align: center;
        }
    </style>

    <div class="table">
        <div class="header">
            <div>Customer ID</div>
            <div>Price</div>
            <div>Payment Method</div>
            <div>Total Amount</div>
        </div>
        <slot></slot>
    </div>
`;

class RetailTable extends HTMLElement {
    constructor() {

        super();
        
        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true)
        this.root.append(clone);

    }
}

customElements.define('retail-table', RetailTable);