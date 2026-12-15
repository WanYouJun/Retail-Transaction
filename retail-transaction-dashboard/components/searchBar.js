
// Search Bar for different Sections

const template = document.createElement('template');

template.innerHTML = `
    <style>
        .search-box {
            margin-bottom: 30px;
            text-align: center;
        }

        input {
            width: 80%;
            padding: 10px;
            font-size: 1rem;
        }
    </style>

    <div class="search-box">
        <input type="text" placeholder="Search Page Sections...">
    </div>
`;

class SearchBar extends HTMLElement {
    constructor() {

        super();

        this.root = this.attachShadow({ mode: 'closed' });

        let clone = template.content.cloneNode(true);
        this.root.append(clone);

    }

    connectedCallback() {

        const input = this.root.querySelector('input');

        input.addEventListener('input', () => {

            this.dispatchEvent(new CustomEvent('search', {
                detail: input.value.toLowerCase(),
                bubbles: true
            }));

        });
    }
}

customElements.define('search-bar', SearchBar);