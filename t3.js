import * as items from './item.js';


let cards = document.getElementById('cards');
async function Fetch() {
    let res = await items.itemsFetch();
    let item = await res.json();
    console.log(item);
    return new Promise((resolve, reject) => {
        if (res.ok) {
            resolve(item);

        } else {
            reject("alert");
        }
    });


}

Fetch().then((item) => {
    item.forEach((ele) => {
        let card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
        <div class="img"><img src='${ele.image}'></div>
        <div>
            <div class="name">${ele.title}</div>
            <div class="disc">${ele.description}</div>
        </div>
        <div class="price">$ ${ele.price}</div>
        <div class="button"><button data-id="${ele.id}">Add to Cart</button></div>
        `;
        cards.appendChild(card);
    });

    let buttons = document.querySelectorAll('.button button');
    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            let cart = JSON.parse(localStorage.getItem('cart')) ||[];
            console.log("cart");
            let product = item.find(ele => ele.id == parseInt(btn.dataset.id));
            let exist = cart.find(p => p.id == product.id);

            if (exist) {
                exist.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            location.href = 'cart.html';
        });
    });
}).catch(() => {
    alert("Content can't be loaded");
});





