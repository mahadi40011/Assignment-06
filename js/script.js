//Remove active class
const removeActiveClass = () => {
  const allCategoryBtn = document.querySelectorAll(".active");
  allCategoryBtn.forEach((categoryBtn) =>
    categoryBtn.classList.remove("active")
  );
};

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
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) =>  {
      removeActiveClass();
      displayDefault(data.plants)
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
        <h2 class="font-bold cursor-pointer hover:text-blue-700 w-fit"  onclick="plantDetails(${plantCard.id})">${plantCard.name}</h2>
        <p class="text-sm text-justify text-gray-600">${plantCard.description}</p>
        <div class="flex justify-between items-center">
          <span class="bg-[#DCFCE7] py-2 px-4 rounded-full font-semibold">${plantCard.category}</span>
          <span class="font-semibold">৳${plantCard.price}</span>
        </div>
      </div>
      <button
        class="btn bg-[#15803D] w-full rounded-full text-white text-base font-semibold lg:p-6 h-8 border-none shadow-none mt-3"
      >
        Add to Cart
      </button>
    </div> 
    `;
    plantCardContainer.append(cardContainer);
  });
};

//default display all plants function call
defaultLoadPlants();

//Load All plants
const allPlants = () => {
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
        <h2 class="font-bold cursor-pointer hover:text-blue-700 w-fit"  onclick="plantDetails(${plantCard.id})">${plantCard.name}</h2>
        <p class="text-sm text-justify text-gray-600">${plantCard.description}</p>
        <div class="flex justify-between items-center">
          <span class="bg-[#DCFCE7] py-2 px-4 rounded-full font-semibold">${plantCard.category}</span>
          <span class="font-semibold">৳${plantCard.price}</span>
        </div>
      </div>
      <button
        class="btn bg-[#15803D] w-full rounded-full text-white text-base font-semibold lg:p-6 h-8 border-none shadow-none mt-3"
      >
        Add to Cart
      </button>
    </div> 
    `;
    plantCardContainer.append(cardContainer);
  });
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

loadCategoryBtns();
