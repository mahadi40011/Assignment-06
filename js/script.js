//Remove active class
const removeActiveClass = () => {
  const allCategoryBtn = document.querySelectorAll(".active");
  allCategoryBtn.forEach((categoryBtn) =>
    categoryBtn.classList.remove("active")
  );
};

//loading spinner
const loading = (status) => {
  if(status === true){
    document.getElementById("loading").classList.remove("hidden")
    document.getElementById("plant-card-container").classList.add("hidden")
  }
  else{
    document.getElementById("plant-card-container").classList.remove("hidden")
    document.getElementById("loading").classList.add("hidden")
  }
}

//Load all Category buttons
const loadCategoryBtns = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategoryBtns(data.categories));
};

//display category buttons
const displayCategoryBtns = (categoryBtns) => {
  //category btn container ke dhore ana holo
  const categoryBtnsContainer = document.getElementById(
    "category-btn-container"
  );
  categoryBtnsContainer.innerHTML = "";
  categoryBtnsContainer.innerHTML = `
  <div>
    <button id="category-btn-0" onclick="allPlants()" class="active hover:bg-[#15803D] hover:text-white hover:cursor-pointer bg-white lg:bg-transparent lg:w-full w-52 rounded-lg font-bold text-gray-700 lg:text-xl lg:text-left text-center lg:p-[10px] p-1 px-2">All Category</button>
  </div>
  `;

  //Every btn alada alada hoye display hobe
  categoryBtns.forEach((categoryBtn) => {
    const btn = document.createElement("div");
    btn.innerHTML = `
    <button id="category-btn-${categoryBtn.id}" onclick="plantsByCategory(${categoryBtn.id})" class="hover:bg-[#15803D] hover:text-white hover:cursor-pointer bg-white lg:bg-transparent lg:w-full w-52 rounded-lg font-semibold text-gray-700 lg:text-xl lg:text-left text-center lg:p-[10px] p-1 px-2">${categoryBtn.category_name}</button>
    `;
    categoryBtnsContainer.append(btn);
  });
};

//load default plans
const defaultLoadPlants = () => {
  loading(true)
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      displayDefault(data.plants);
    });
};

// Show all plants by default
const displayDefault = (plantCards) => {
  const plantCardContainer = document.getElementById("plant-card-container");
  plantCardContainer.innerHTML = "";

  plantCards.forEach((plantCard) => {
    const cardContainer = document.createElement("div");
    cardContainer.innerHTML = `
    <div class="rounded-lg bg-white p-4 shadow-md">
      <div class="h-44 ">
        <img class="h-full w-full rounded-lg" src="${plantCard.image}" alt="">
      </div>
      <div class="mt-3 space-y-2">
        <h2 class="font-bold cursor-pointer hover:text-blue-700 w-fit"  onclick="plantDetails(${
          plantCard.id
        })">${plantCard.name}</h2>
        <p class="text-sm text-justify text-gray-600">${
          plantCard.description
        }</p>
        <div class="flex justify-between items-center">
          <span class="bg-[#DCFCE7] py-1 px-3 rounded-xl text-[#15803D] border font-semibold">${
            plantCard.category
          }</span>
          <span class="font-bold">৳${plantCard.price}</span>
        </div>
      </div>
      <button onclick="addTOCart({name:'${plantCard.name}', price:${plantCard.price}})" class="btn bg-[#15803D] w-full rounded-full text-white text-base font-semibold lg:p-6 h-8 border-none shadow-none mt-3">Add to Cart</button>
    </div> 
    `;
    plantCardContainer.append(cardContainer);
  });
  loading(false)
};

//default display all plants function call
defaultLoadPlants();

//Load All plants
const allPlants = () => {
  loading(true)
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      const categoryBtn = document.getElementById("category-btn-0");
      categoryBtn.classList.add("active");
      displayPlants(data.plants);
    });
};

// Load plants by categories
const plantsByCategory = (id) => {
  loading(true)
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      const categoryBtn = document.getElementById(`category-btn-${id}`);
      categoryBtn.classList.add("active");
      displayPlants(data.plants);
    });
};

//display plants
const displayPlants = (plantCards) => {
  const plantCardContainer = document.getElementById("plant-card-container");
  plantCardContainer.innerHTML = "";

  plantCards.forEach((plantCard) => {
    const cardContainer = document.createElement("div");
    cardContainer.innerHTML = `
    <div class="rounded-lg bg-white p-4 shadow-md">
      <div class="h-44 ">
        <img class="h-full w-full rounded-lg" src="${plantCard.image}" alt="">
      </div>
      <div class="mt-3 space-y-2">
        <h2 class="font-bold cursor-pointer hover:text-blue-700 w-fit"  onclick="plantDetails(${
          plantCard.id
        })">${plantCard.name}</h2>
        <p class="text-sm text-justify text-gray-600">${
          plantCard.description
        }</p>
        <div class="flex justify-between items-center">
          <span class="bg-[#DCFCE7] py-1 px-3 rounded-xl text-[#15803D] border font-semibold">${
            plantCard.category
          }</span>
          <span class="font-bold">৳${plantCard.price}</span>
        </div>
      </div>
      <button onclick="addTOCart({name:'${plantCard.name}', price:${plantCard.price}})" class="btn bg-[#15803D] w-full rounded-full text-white text-base font-semibold lg:p-6 h-8 border-none shadow-none mt-3">Add to Cart</button>
    </div> 
    `;
    plantCardContainer.append(cardContainer);
  });
  loading(false)
};

//Load Plants details
const plantDetails = (id) => {
  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then((res) => res.json())
    .then((data) => displayPlantDetails(data.plants));
};

//modal
// display plants details
const displayPlantDetails = (details) => {
  const modal = document.getElementById("plant_details");
  modal.innerHTML = "";

  const detailsCard = document.createElement("div");
  detailsCard.innerHTML = `
  <div class="modal-box lg:space-y-3 space-y-1">
    <h3 class="lg:text-3xl text-2xl font-bold">${details.name}</h3>
    <div class="lg:h-60 h-48">
      <img class="h-full w-full rounded-lg" src="${details.image}" alt="">
    </div>
    <h3 class="lg:text-xl text-base"><span class="font-bold">Category: </span>${details.category}</h3>
    <h3 class="lg:text-xl text-base"><span class="font-bold">Price: </span>৳${details.price}</h3>
    <p class=" lg:text-xl text-base"><span class="font-bold">Description: </span>${details.description}</p>
    <div class="modal-action">
      <form method="dialog">
        <button class="btn hover:bg-[#15803D] hover:text-white">Close</button>
      </form>
    </div>
  </div>
  `;
  modal.append(detailsCard);
  modal.showModal();
};

// cart section
//empty array, ekhane item gulo object hishebe thakbe
let cartDataArray = [];

//item cartDataArray te add hobe. (add to Button click hole)
const addTOCart = (item) => {
  const have = cartDataArray.find((i) => i.name === item.name);
  if (have) {
    have.quantity += 1;
  } else {
    item.quantity = 1;
    cartDataArray.push(item);
  }
  generateCart();
};

//item cartDataArray theke remove hobe (cross button click hole)
const removeFromCart = (itemName) => {
  cartDataArray = cartDataArray.filter((i) => i.name !== itemName);
  generateCart();
};

//all cartDataArray object cart er design e show korbe
const generateCart = () => {
  const cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML = "";
  let total = 0;

  cartDataArray.forEach((item) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    const itemCart = document.createElement("div");
    itemCart.innerHTML = `
    <div class="bg-[#F0FDF4] py-2 px-3 rounded-lg">
      <div class="flex justify-between items-center">
        <h4 class="font-bold lg:text-xl text-lg">${item.name}</h4>
        <div class="cursor-pointer bg-[#FACC15] hover:bg-[#15803D] hover:text-white rounded w-6 inline-block text-center">
          <i onclick="removeFromCart('${item.name}')" class="fa-solid fa-xmark "></i>
        </div>
      </div>
      <div class="flex justify-between items-center">
        <h2 class="font-bold lg:text-base text-sm">
          Subtotal: <span>৳${subtotal}</span>
        </h2>
        <p class="font-semibold lg:text-base text-sm">
          <span>৳${item.price}</span> x <span>${item.quantity}</span>
        </p>
      </div>
    </div> 
    `;
    cartContainer.append(itemCart);
  });
  document.getElementById("total").textContent = total;
};

loadCategoryBtns();
