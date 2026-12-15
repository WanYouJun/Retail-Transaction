
// Retail Card Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        :host {
            display: flex; 
            flex-wrap: wrap;
            border: 1px solid #444;
        }
        div {
            padding: 0px 30px 30px 30px;
        }
        h3 {
            font-size: 2rem;
        }
        h5 {
            font-size: 1rem;
        }
        button {
            border: none;
            font-size: 1rem;
            background-color: orange;
            border-radius: 20%;
            padding: 5px 10px;
            cursor: pointer;
        }
        p {
            display: none;
        }
    </style>

    <div>
        <h3>Customer ID: <span id="customerID">0</span></h3>
        <hr>
        <h5>Price: $<span id="price">0</span></h5>
        <h5>Payment Method: <span id="payment">-</span></h5>
        <button id="detailsBtn">more...</button>
        <p id="moreInfo">
            Total Amount: $<span id="total">0</span>
        </p>
    </div>
`;

class RetailCard extends HTMLElement {

    constructor() {
        
        super();
        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true);
        this.root.append(clone);

        const btn = this.root.querySelector('#detailsBtn');

        btn.addEventListener('click', () => {

            const info = this.root.querySelector('#moreInfo');

            if (info.style.display === 'block') {

                info.style.display = 'none';

            } else {

                info.style.display = 'block';

            }

        });
    }

    static get observedAttributes() {
        return ['customerid', 'price', 'payment', 'total'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        
        switch (name) {

            case 'customerid':
                this.root.querySelector('#customerID').textContent = newValue;
                break;

            case 'price':
                this.root.querySelector('#price').textContent = Number(newValue).toFixed(2);
                break;

            case 'payment':
                this.root.querySelector('#payment').textContent = newValue;
                break;

            case 'total':
                this.root.querySelector('#total').textContent = Number(newValue).toFixed(2);
                break;
        }
    }
}

customElements.define('retail-card', RetailCard);