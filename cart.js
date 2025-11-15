let cart = document.getElementById('page');
let btn1 = document.getElementById('shop');
let btn2 = document.getElementById('order');
let total = document.getElementById('total');
let products = [];
let totalsum = 0;

function loadCart() {
    products = JSON.parse(localStorage.getItem('cart')) || [];
    renderCart();
}

function renderCart() {
    totalsum = 0;
    cart.innerHTML = '';
    display();
    products.forEach((ele, index) => {
        totalsum += (ele.price * ele.quantity);
        let card = document.createElement('div');
        card.classList.add('page');
        card.innerHTML = `
        <div class="item">
            <div class="first"><div class="img2"><img src='${ele.image}'></div></div>
            <div class="info">
                <div class="name">${ele.title}</div>
                <div class="price">
                    <p>${ele.price}</p>
                    <button class="add" data-id="${index}">+</button>
                    <p class="quantity">${ele.quantity}</p>
                    <button class="sub" data-id="${index}">-</button>
                    <p>Total: $<span class="total">${(ele.price * ele.quantity).toFixed(2)}</span></p>
                </div>
            </div>
            <div class="remove" data-id="${index}"><button>Remove</button></div>
        </div>`;
        cart.appendChild(card);
    });

    total.innerText = `Your Total = $${totalsum.toFixed(2)}`;
}

function refrech(products) {
    localStorage.removeItem('cart');
    if (products.length != []) {
        localStorage.removeItem('cart');
        localStorage.setItem('cart', JSON.stringify(products));
        renderCart();
    } else {
        renderCart();
    }
}

cart.addEventListener('click', (e) => {
    let index;



    let removeBtn = e.target.closest('.remove');
    if (removeBtn) {
        index = removeBtn.dataset.id;
        totalsum -= (products[index].quantity * products[index].price);
        products.splice(index, 1);
        console.log(products);
        refrech(products);
    }

    let addBtn = e.target.closest('.add');
    if (addBtn) {
        index = addBtn.dataset.id;
        products[index].quantity += 1
        refrech(products);

    }

    let decreaseBtn = e.target.closest('.sub');
    if (decreaseBtn) {
        index = decreaseBtn.dataset.id;
        if (products[index].quantity > 1) {
            products[index].quantity -= 1
            refrech(products);
        }

    }




});

shop.addEventListener('click', () => {
    history.back();
});


function display() {
    if (products.length==0) {
        btn2.style.display = 'none';
        total.style.display = 'none';
        let card = document.createElement('div');
        card.classList.add('empty');
        card.innerHTML = `
        <div>
            Your cart is empty!
        </div>`;
        cart.appendChild(card);

    }

}
btn2.addEventListener('click', () => {
    Swal.fire({
        title: "Sweet Shopping",
        icon: "success",
        draggable: true
    });
    localStorage.removeItem('cart');
    products = [];
    totalsum = 0;
    renderCart();
});


loadCart();
