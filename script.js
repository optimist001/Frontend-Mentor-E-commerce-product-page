const hambuger = document.querySelector('.hambuger');
const prevBtn = document.querySelector('.main-image .btns .prev');
const nextBtn = document.querySelector('.main-image .btns .next');
const closeBtn = document.querySelector('.nav .close');
const navBar = document.querySelector('header .nav');
const cart = document.querySelector('header .user .cart');
const basket = document.querySelector('header .basket');
const minus = document.querySelector('.minus');
const plus = document.querySelector('.plus');
const qty = document.querySelector('.btns label p');
const products = document.querySelectorAll('.products .main-image img');
const thumbnails = document.querySelectorAll('.products .thumbnail img');
const lightBox = document.querySelector('.light-box');
const lightBoxProd = document.querySelectorAll('.light-box .main-image img');
const lightBoxThumb = document.querySelectorAll('.light-box .thumbnail img');
const lightBoxClose = document.querySelector('.light-box .main-image .close');


let index = 0;

// event listener

hambuger.addEventListener('click', () =>{
    navBar.classList.add('active');
});

closeBtn.addEventListener('click', () =>{
    navBar.classList.remove('active');
});

cart.addEventListener('click', () =>{
    basket.classList.toggle('active');
});

minus.addEventListener('click', () =>{
    index--;
    if(index<0){
        index = 0;
    }
    qty.innerText = index;
});

plus.addEventListener('click', () =>{
    index++;
    qty.innerText = index;
});

// previous button on click event
prevBtn.addEventListener('click', () =>{
    index--;
    if(index < 0){
        index = lightBoxProd.length - 1;
    }
    updateProductsImage()
    updateLightBoxImage();
    updateLightBoxThumbImage();
});

// next button on click event
nextBtn.addEventListener('click', () =>{
    index++;
    if(index >= lightBoxProd.length){
        index = 0;
    }
    updateProductsImage()
    updateLightBoxImage();
    updateLightBoxThumbImage();
});


// function to change products preview image when next or previuos button is clicked

function updateProductsImage(){
    products.forEach(product => {
        product.classList.remove('active');
    });
    products[index].classList.add('active');
}

// function to display lightbox when products preview image is clicked

products.forEach(product=>{
    product.addEventListener('click', ()=>{
        lightBox.classList.add('active');
    })
})

// function to update product preview when thumbnail image is click

thumbnails.forEach(thumbnail=>{
    thumbnail.addEventListener('click', ()=>{
        products.forEach(product=>{
            product.classList.remove('active');
            let name = product.getAttribute('data-name');
            let target = thumbnail.getAttribute('data-target');
            if(name == target){
                product.classList.add('active');
            }
        });
    });
});



// light box interactive functions here

// function to change lightbox image when next or previuos button is clicked
function updateLightBoxImage(){
    lightBoxProd.forEach(product => {
        product.classList.remove('active');
    });
    lightBoxProd[index].classList.add('active');
}

// function to update active class thumbnail image when next or previuos button is clicked
function updateLightBoxThumbImage(){
    lightBoxThumb.forEach(thumbnail => {
        thumbnail.classList.remove('active');
    });
    lightBoxThumb[index].classList.add('active');
}

// light box close button on click event
lightBoxClose.addEventListener('click', ()=>{
    lightBox.classList.remove('active');
})

// function to update lightbox product preview when thumbnail image is click

lightBoxThumb.forEach(thumbnail=>{
    thumbnail.addEventListener('click', ()=>{
        lightBoxProd.forEach(product=>{
            product.classList.remove('active');
            let name = product.getAttribute('data-name');
            let target = thumbnail.getAttribute('data-target');
            if(name == target){
                product.classList.add('active');
            }
        });
    });
});