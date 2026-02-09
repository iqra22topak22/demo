let  cloths = document.getElementById("cloth");
let reviews = document.getElementById("reviews")
let contact = document.getElementById("contact")
let blog= document.getElementById("blog");


cloths.addEventListener("click" , function(){
    cloths.style.color="red";
    reviews.style.color="black"
    contact.style.color="black"
    blog.style.color="black"
})

reviews.addEventListener("click" , function(){
    cloths.style.color="black";
    reviews.style.color="red";
    contact.style.color="black"
    blog.style.color="black"
})

contact.addEventListener("click", function(){
    cloths.style.color="black";
    reviews.style.color="black";
    contact.style.color="red";
    blog.style.color="black";
})

blog.addEventListener("click", function(){
    cloths.style.color="black";
    reviews.style.color="black";
    contact.style.color="black";
    blog.style.color="red";
})

let login = document.getElementById("login");

login.addEventListener("click", function(){
    document.querySelector(".loginPage").style.display="block";

})




let loged= document.getElementById("loged");
loged.addEventListener("click",function(){
    let email = document.getElementById("email")
    let pass = document.getElementById("password")

    if(email.value == "" || pass.value == ""){
        alert("Please Enter Your Email Password")
    }else{
        alert("You Loged In")
        document.querySelector(".loginPage").style.display="none";
    }
})

let submit = document.getElementById("submit");
submit.addEventListener("click", function(){
    let names = document.getElementById("name");
    let password = document.getElementById("Password");

    if(names.value == "" || password.value == ""){
          alert("Please Enter name and Password")
    }else{
        alert("Thanks For Connecting")
       
    }
})

// Hamburger Menu
let menuIcon = document.getElementById("menu-icon");
let navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Cart
let cartIcon = document.querySelector("#cart-icon");
let cart = document.querySelector(".cart");
let closeCart = document.querySelector("#close-cart");

cartIcon.onclick = () => {
    cart.classList.add("active");
};

closeCart.onclick = () => {
    cart.classList.remove("active");
};

if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", ready);
} else {
    ready();
}

function ready() {
    var removeCartButtons = document.getElementsByClassName("cart-remove");
    for (var i = 0; i < removeCartButtons.length; i++) {
        var button = removeCartButtons[i];
        button.addEventListener("click", removeCartItem);
    }

    var quantityInputs = document.getElementsByClassName("cart-quantity");
    for (var i = 0; i < quantityInputs.length; i++) {
        var input = quantityInputs[i];
        input.addEventListener("change", quantityChanged);
    }

    var addCart = document.getElementsByClassName("add-cart");
    for (var i = 0; i < addCart.length; i++) {
        var button = addCart[i];
        button.addEventListener("click", addCartClicked);
    }

    document
        .getElementsByClassName("btn-buy")[0]
        .addEventListener("click", buyButtonClicked);
}

function buyButtonClicked() {
    alert("Your Order is placed");
    var cartContent = document.getElementsByClassName("cart-content")[0];
    while (cartContent.hasChildNodes()) {
        cartContent.removeChild(cartContent.firstChild);
    }
    updatetotal();
}

function removeCartItem(event) {
    var buttonClicked = event.target;
    buttonClicked.parentElement.remove();
    updatetotal();
}

function quantityChanged(event) {
    var input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1;
    }
    updatetotal();
}

function addCartClicked(event) {
    var button = event.target;
    var shopProducts = button.parentElement;
    var title = shopProducts.getElementsByClassName("cardText")[0].getElementsByTagName("p")[0].innerText;
    var price = shopProducts.getElementsByClassName("cardText")[0].getElementsByTagName("h2")[0].innerText;
    var productImg = shopProducts.parentElement.getElementsByTagName("img")[0].src;
    addProductToCart(title, price, productImg);
    updatetotal();
}

function addProductToCart(title, price, productImg) {
    var cartShopBox = document.createElement("div");
    cartShopBox.classList.add("cart-box");
    var cartItems = document.getElementsByClassName("cart-content")[0];
    var cartItemsNames = cartItems.getElementsByClassName("cart-product-title");
    for (var i = 0; i < cartItemsNames.length; i++) {
        if (cartItemsNames[i].innerText == title) {
            alert("You have already add this item to cart");
            return;
        }
    }
    var cartBoxContent = `
                        <img src="${productImg}" alt="" class="cart-img">
                        <div class="detail-box">
                            <div class="cart-product-title">${title}</div>
                            <div class="cart-price">${price}</div>
                            <input type="number" value="1" class="cart-quantity">
                        </div>
                        <i class="fa-solid fa-trash cart-remove"></i>`;
    cartShopBox.innerHTML = cartBoxContent;
    cartItems.append(cartShopBox);
    cartShopBox
        .getElementsByClassName("cart-remove")[0]
        .addEventListener("click", removeCartItem);
    cartShopBox
        .getElementsByClassName("cart-quantity")[0]
        .addEventListener("change", quantityChanged);
}

function updatetotal() {
    var cartContent = document.getElementsByClassName("cart-content")[0];
    var cartBoxes = cartContent.getElementsByClassName("cart-box");
    var total = 0;
    for (var i = 0; i < cartBoxes.length; i++) {
        var cartBox = cartBoxes[i];
        var priceElement = cartBox.getElementsByClassName("cart-price")[0];
        var quantityElement = cartBox.getElementsByClassName("cart-quantity")[0];
        var price = parseFloat(priceElement.innerText.replace("$", ""));
        var quantity = quantityElement.value;
        total = total + price * quantity;
    }
    total = Math.round(total * 100) / 100;
    document.getElementsByClassName("total-price")[0].innerText = "$" + total;
}

