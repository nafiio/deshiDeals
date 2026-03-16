function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

// Event Delegation
getElement("product-box").addEventListener("click", function (e) {
  if (e.target.className.includes("cart-btn")) {
    cartButton = e.target;
    const cardImg =
      cartButton.parentNode.parentNode.children[0].children[0].src;
    console.log(cardImg);
    const cardTitle =
      cartButton.parentNode.parentNode.children[1].children[1].innerText;
    console.log(cardTitle);
    const cardPrice =
      cartButton.parentNode.parentNode.children[1].children[2].children[0]
        .innerText;
    console.log(Number(cardPrice));

    const totalPrice = getElement("total-price").innerText;
    // console.log(totalPrice)

    let currentPrice = Number(totalPrice) + Number(cardPrice);
    // console.log(currentPrice);

    getElement("total-price").innerText = currentPrice;

    const cartContainer = getElement("cart-container");
    const newCart = document.createElement("div");

    newCart.innerHTML = `
    <div class="bg-[#11111180] flex justify-between items-center rounded-lg p-3 mb-5" >
              <img src="${cardImg}" alt="" class="w-15">
              <div class="">
                <h2 class="font-semibold text-xl">${cardTitle}</h2>
                <p class=" text-xl text-[#11111180]"> <span>${cardPrice}</span> TK</p>
              </div>
            </div>
    `;

    cartContainer.append(newCart);

    const quantity = getElement("quantity").innerText;
    const count = Number(quantity) + 1;
    getElement("quantity").innerText = count;
  }
});

// Traverse technique

// const cartBtns = document.getElementsByClassName("cart-btn");
// // console.log(cartBtns);
// for (let cartButton of cartBtns) {
// cartButton.addEventListener("click", function () {
//   const cardImg =
//     cartButton.parentNode.parentNode.children[0].children[0].src;
//     console.log(cardImg);
//   const cardTitle =
//     cartButton.parentNode.parentNode.children[1].children[1].innerText;
//     console.log(cardTitle)
//   const cardPrice =
//     cartButton.parentNode.parentNode.children[1].children[2].children[0]
//       .innerText;
//   console.log(Number(cardPrice))

//   const totalPrice = getElement("total-price").innerText;
//   // console.log(totalPrice)

//   let currentPrice = Number(totalPrice) + Number(cardPrice);
//   console.log(currentPrice);

//   getElement("total-price").innerText = currentPrice;

//   const cartContainer = getElement("cart-container");
//   const newCart = document.createElement("div");

//   newCart.innerHTML = `
//   <div class="bg-[#11111180] flex justify-between items-center rounded-lg p-3 mb-5" >
//             <img src="${cardImg}" alt="" class="w-15">
//             <div class="">
//               <h2 class="font-semibold text-xl">${cardTitle}</h2>
//               <p class=" text-xl text-[#11111180]"> <span>${cardPrice}</span> TK</p>
//             </div>
//           </div>
//   `;

//   cartContainer.append(newCart);

//   const quantity = getElement("quantity").innerText;
//   const count = Number(quantity) + 1;
//   getElement("quantity").innerText = count;
// });
// }

getElement("btn-clear").addEventListener("click", function () {
  getElement("cart-container").innerText = "";
  getElement("total-price").innerText = 0;
  getElement("quantity").innerText = 0;
});
