function getElement(id) {
  const element = document.getElementById(id);
  return element;
}



//  Event Delegation

// document.getElementById("product-box").addEventListener("click",function(e){
//   if(e.target.className.includes("cart-btn")){
//     const cartBtn = e.target
//     const cartImg = cartBtn.parentNode.parentNode.children[0].children[0].src;
//     const cartTitle =
//       cartBtn.parentNode.parentNode.children[1].children[1].innerText;
//     const cartPrice =
//       cartBtn.parentNode.parentNode.children[1].children[2].children[0]
//         .innerText;


//     const totalPrice = getElement("total-price").innerText;
//     const currentPrice = Number(cartPrice) + Number(totalPrice);
//     getElement("total-price").innerText = currentPrice;

//     const cartContainer = getElement("cart-container");
//     const newCart = document.createElement("div");
//     newCart.innerHTML = `
//       <div class="bg-[#11111180] flex justify-between items-center rounded-lg p-3 mb-5" >
//               <img src="${cartImg}" alt="" class="w-15">
//               <div class="">
//                 <h2 class="font-semibold text-xl">${cartTitle}</h2>
//                 <p class=" text-xl text-[#11111180]"> <span>${cartPrice}</span> TK</p>
//               </div>
//             </div>
//     `;
//     cartContainer.append(newCart)
//     const productQuantity = getElement("quantity").innerText;
//     const quantityCount = Number(productQuantity) + 1;
//     getElement("quantity").innerText = quantityCount;
//   }
// })

// Traverse Technique

// const cartBtns = document.getElementsByClassName("cart-btn");
// // console.log(cartBtns);
// for (let cartBtn of cartBtns) {
//   // console.log(cartBtn);
//   cartBtn.addEventListener("click", function () {
//     const cartImg = cartBtn.parentNode.parentNode.children[0].children[0].src;
//     const cartTitle =
//       cartBtn.parentNode.parentNode.children[1].children[1].innerText;
//     const cartPrice =
//       cartBtn.parentNode.parentNode.children[1].children[2].children[0]
//         .innerText;


//     const totalPrice = getElement("total-price").innerText;
//     const currentPrice = Number(cartPrice) + Number(totalPrice);
//     getElement("total-price").innerText = currentPrice;

//     const cartContainer = getElement("cart-container");
//     const newCart = document.createElement("div");
//     newCart.innerHTML = `
//       <div class="bg-[#11111180] flex justify-between items-center rounded-lg p-3 mb-5" >
//               <img src="${cartImg}" alt="" class="w-15">
//               <div class="">
//                 <h2 class="font-semibold text-xl">${cartTitle}</h2>
//                 <p class=" text-xl text-[#11111180]"> <span>${cartPrice}</span> TK</p>
//               </div>
//             </div>
//     `;
//     cartContainer.append(newCart)
//     const productQuantity = getElement("quantity").innerText;
//     const quantityCount = Number(productQuantity) + 1;
//     getElement("quantity").innerText = quantityCount;
    

//   });
// }

// getElement("btn-clear").addEventListener('click',function(){
//       getElement('cart-container').innerHTML = "";
//       getElement("quantity").innerText = 0;
//       getElement("total-price").innerText = 0;

//     })




//traditional technique

// document.getElementById("buy-btn-1").addEventListener("click", function () {
//   //   console.log("buy btn clicked");
//   const btnTitle = getElement("card-title-1").innerText;
//   const btnPrice = getElement("card-price-1").innerText;
//   console.log(btnTitle, btnPrice);
//   const TotalPrice = getElement("total-price").innerText;
//   const currentTotal = Number(btnPrice) + Number(TotalPrice);
//   //   console.log(currentTotal)
//   getElement("total-price").innerText = currentTotal;

//   const cartContainer = getElement("cart-container");
//   const createElement = document.createElement("div");
//   createElement.innerHTML = `
// <div class="bg-[#11111180] flex justify-between items-center rounded-lg p-3 mb-5" >
//             <img src="./assets/kitchen-1.png" alt="" class="w-15">
//             <div class="">
//               <h2 class="font-semibold text-xl">K. Accessories</h2>
//               <p class=" text-xl text-[#11111180]"> <span>39.00</span> TK</p>
//             </div>
//           </div>
//   `;
//   cartContainer.append(createElement);

// });
