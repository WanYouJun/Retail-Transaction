
// Payment Method Filter Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        select {
            padding: 8px;
            font-size: 1rem;
            margin-bottom: 15px;
        }
    </style>

    <select id="paymentSelect">
        <option value="">-- Select Payment Method --</option>
    </select>
`;

class PaymentSelect extends HTMLElement {

    constructor() {

        super();

        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true);
        this.root.append(clone);
        
    }

    set options(methods) {

        const select = this.root.querySelector('#paymentSelect');

        methods.forEach(element => {

            const option = document.createElement('option');
            option.value = element[1];   
            option.textContent = element[0]; 
            select.appendChild(option);

        });

        select.addEventListener('change', () => {

            this.dispatchEvent(new CustomEvent('payment-selected', {
                detail: select.value,
                bubbles: true
            }));
            
        });
    }
}

customElements.define('payment-select', PaymentSelect);