
// Refresh Button Web Component

const template = document.createElement('template');

template.innerHTML = `
    <style>
        button {
            padding: 10px 16px;
            font-size: 1rem;
            border: 1px solid #444;
            cursor: pointer;
        }

        button:hover {
            opacity: 0.85;
        }
    </style>

    <button id="refreshBtn">Refresh</button>
`;

class RefreshButton extends HTMLElement {

    constructor() {

        super();
        
        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true)
        this.root.append(clone);

        const refreshBtn = this.root.querySelector('#refreshBtn');

        refreshBtn.addEventListener('click', () => {

            this.dispatchEvent(new CustomEvent('refresh', {
                bubbles: true
            }));
        });

    }
}

customElements.define('refresh-button', RefreshButton);