
// Functions that request data from the server

/* Get first 5 retail records sorted by Customer ID (ascending) */

export async function getFirst5Retail() {

    const url = 'http://localhost:8081/retailData5';
    
    const response = await fetch(url);
    const data = await response.json();

    return data.sort((a, b) => a.customerID - b.customerID);

}


/*  Get all available payment methods */

export async function getPaymentMethod() {
    
    const url = 'http://localhost:8081/paymentMethod';

    const response = await fetch(url);
    const data = await response.json();

    return data;
}


/* Get top 5 retail records by payment method, sorted by total amount (descending) */

export async function getByPaymentMethod(paymentMethod) {

    const url = `http://localhost:8081/byPaymentMethod/${paymentMethod}`;

    const response = await fetch(url);
    const data = await response.json();

    return data.sort((a, b) => b.totalAmount - a.totalAmount).slice(0, 5);
}


/* Get all product categories */

export async function getProductCategories() {

    const url = 'http://localhost:8081/productCategory';

    const response = await fetch(url);
    const data = await response.json();

    return data;
}


/* Get retail records by product category */

export async function getByProductCategory(category) {

    const url = `http://localhost:8081/byProductCategory/${category}`;

    const response = await fetch(url);
    const data = await response.json();

    return data;
}