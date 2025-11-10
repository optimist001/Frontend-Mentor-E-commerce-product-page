# Frontend Mentor - E-commerce product page solution

![Design preview for the E-commerce product page coding challenge](./design/desktop-preview.jpg)

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I Learnt](#builtWhat-I-Learnt)
  - [Continued development](#continued-development)
  - [Useful resources](#Issues)
- [Author](#author)

## Overview

## Welcome! 👋

Thanks for checking out this front-end coding challenge.

[Frontend Mentor](https://www.frontendmentor.io) challenges help you improve your coding skills by building realistic projects.

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![](./design/desktop-design.jpg)
![](./design/desktop-design-lightbox.jpg)
![](./design/mobile-design.jpg)
![](./design/mobile-menu.jpg)

### Links

- Solution URL: (https://github.com/optimist001/Frontend-Mentor-E-commerce-product-page)
- Live Site URL: (https://frontend-mentor-e-commerce.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Desktop-first workflow
- Javascript

### #What-I-Learnt

// I learnt to Switch the large product image by clicking on the small thumbnail images using a simple comditional statement by checking the conditions using getAttribute() method.

```js
let name = product.getAttribute("data-name");
let target = thumbnail.getAttribute("data-target");
if (name == target) {
  product.classList.add("active");
}
```

### Continued development

// close cart basket when an empty space is clicked on the page or menu item is active
// cart update/remove/add logic
// add number counter icon on top right edge of the cart icon that will be uodated whenever item is added or removed from cart

### Issues

- I want the border of the thumbnail to be thick and orange in color, also to have opacity when active.

  ```css
  .thumbnail img.active {
    opacity: 0.5;
    border: 2px solid var(--Orange);
  }
  ```

  But the opacity covers the entire image including the border so the border is hardly seen.

- Since the hero image and lightbox image are the same, I want to create a function that will work for both, so I used one function for both of them but when I iterated through them its length is doubled. So I have to write seperate funtion for them which increase the functions I write, variables I decleared - more codes.
- I have to call main image with one name, lightbox image with another name so I have to create multiple variables.
- Each time I clicked on the thumbnail image, I aim to remove classlist from the previous active one and add active class to the clicked one.
- I want the active indicator to show on the thumbnail image that is being displayed on the products preview. I want the thumbnail image that I clicked to have the active class.

## Author

- Github: https://github.com/optimist001
- Facebook: https://www.facebook.com/profile.php?id=100080476668132
- Twitter: https://x.com/olakitanibrahe2
- LinkedIn: https://www.linkedin.com/in/tiamiyu-ibraheem?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app
