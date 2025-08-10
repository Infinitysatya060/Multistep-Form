let tgl = document.getElementById("toggleSwitch");

let monthvalue = ["$9", "$10", "$12"];
let yearvalue = ["$90", "$120", "$150"];
let monthPrice = document.querySelectorAll(".price");

let offer = document.querySelectorAll(".price-c");

let monthAdd = ["+$1", "+$2", "+$3"];
let yearAdd = ["+$10", "+$20", "+$30"];

let priceAdd = document.querySelectorAll(".add-price");
const pricelement = Array.from(priceAdd);

tgl.addEventListener("click", () => {
  if (tgl.checked) {
    for (let i = 0; i < yearvalue.length; i++) {
      monthPrice[i].innerHTML = `${yearvalue[i]}/yr`;
    }

    offer.forEach((span) => {
      span.textContent = "2 month free";
    });

    for (let i = 0; i < yearAdd.length; i++) {
      pricelement[i].innerHTML = `${yearAdd[i]}`;
    }
  } else {
    for (let i = 0; i < monthvalue.length; i++) {
      monthPrice[i].innerHTML = ` ${monthvalue[i]}/mo`;
    }
    offer.forEach((span) => {
      span.textContent = " ";
    });

    for (let i = 0; i < monthAdd.length; i++) {
      pricelement[i].innerHTML = `${monthAdd[i]}`;
    }
  }

  calculateTotalPrice();
});

let cards = document.querySelectorAll(".card");

let header1 = document.querySelector(".header1");
let price1 = document.querySelector(".price1");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((b) => b.classList.remove("active2"));
    card.classList.add("active2");

    const title = card.querySelector(".card-title").textContent;
    const price = card.querySelector(".price").textContent;

    header1.innerHTML = title;
    price1.innerHTML = price;

    calculateTotalPrice();
  });
});

let checkBoxes = document.querySelectorAll(".check-box");

checkBoxes.forEach((check, index) => {
  check.addEventListener("change", () => {
    const parent = check.closest('.add-box');
    const title = parent.querySelector('.add-title').textContent;
    const price = parent.querySelector('.add-price').textContent;

    const itemId = `item-${index}`;

    if (check.checked) {
      addItemToAddPrice(title, price, itemId);
    } else {
      removeItemFromAddPrice(itemId);
    }

    calculateTotalPrice();
  });
});

function addItemToAddPrice(title, price, id) {
  const container = document.querySelector('.addprice');

  if (container.querySelector(`[data-id="${id}"]`)) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'fi-box';
  wrapper.dataset.id = id;

  const left = document.createElement('div');
  left.className = 'leftsie';

  const pTitle = document.createElement('p');
  pTitle.className = 'header1';
  pTitle.innerText = title;

  left.appendChild(pTitle);

  const pPrice = document.createElement('p');
  pPrice.className = 'price1';
  pPrice.innerText = price;

  wrapper.appendChild(left);
  wrapper.appendChild(pPrice);
  container.appendChild(wrapper);
}

function removeItemFromAddPrice(id) {
  const container = document.querySelector('.addprice');
  const item = container.querySelector(`[data-id="${id}"]`);
  if (item) item.remove();
}
//extract the price
function extractPrice(str) {
  const match = str.match(/\d+/);
  return match ? parseInt(match[0]) : 0;
}
//calculate total value
function calculateTotalPrice() {
  let total = 0;

  const mainPriceElement = document.querySelector(".price1");
  if (mainPriceElement) {
    total += extractPrice(mainPriceElement.innerText);
  }

  const addonPrices = document.querySelectorAll(".addprice .price1");
  addonPrices.forEach((priceElem) => {
    total += extractPrice(priceElem.innerText);
  });

  const totalPriceElement = document.querySelector(".total-price");
  if (totalPriceElement) {
    totalPriceElement.innerText = `$${total}`;
  }
}
//multi for, step
let steps = document.querySelectorAll('.stp');
let nextButton = document.querySelectorAll('.form-btn');
let prevButton = document.querySelectorAll('.form-btn2');
let sidebar = document.querySelectorAll('.step');

const nameInput = document.querySelector(".step1 input[type='text']");
const emailInput = document.querySelectorAll(".step1 input[type='text']")[1];
const phoneInput = document.querySelector(".step1 input[type='number']");

let currentstep = 0;

function showstep(index) {
  steps.forEach((step, i) => {
    step.classList.remove('current');
    sidebar[i].classList.remove('active');
  });

  steps[index].classList.add('current');
  sidebar[index].classList.add('active');
}

nextButton.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (currentstep === 0) {
      if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        phoneInput.value.trim() === ""
      ) {
        alert("Please fill all the fields before proceeding.");
        e.preventDefault();
        return;
      }
    }

    if (currentstep < steps.length - 1) {
      currentstep++;
      showstep(currentstep);
    }
  });
});

prevButton.forEach((button) => {
  button.addEventListener("click", () => {
    if (currentstep > 0) {
      currentstep--;
      showstep(currentstep);
    }
  });
});

showstep(currentstep);


let step4 = document.querySelector('.step4');
let confirm = document.querySelector('.Confirm');
let thanku = document.querySelector('.thanku');

let displ = document.querySelector('.displa');

confirm.addEventListener('click',()=>{
  thanku.classList.remove('show'); 
 displ.classList.add('act');
})





