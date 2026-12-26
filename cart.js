let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;
cart.forEach(item => {
    let subtotal = item.quantity * item.price;
    total += subtotal;
    $("#cart").append(`
         <div class="card">
            <div class="card-body">
                <img class="img" src="${item.picture}" alt="">
            </div>
            <div><h3>${item.name}</h3></div>
            <div><h5>${item.price}</h5></div>
            <div><p>${subtotal}</p></div>
        </div>
        `);
        $("#total").text(total);
});