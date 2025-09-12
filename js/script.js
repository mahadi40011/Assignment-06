//Load all Category buttons
console.log("hello");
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

  //Every btn alada alada hoye display hobe
  categoryBtns.forEach((categoryBtn) => {
    const btn = document.createElement("div");
    btn.innerHTML = `
    <button class="hover:bg-[#15803D] hover:text-white hover:cursor-pointer bg-white lg:bg-transparent lg:w-full w-52 rounded-lg font-semibold text-gray-700 lg:text-xl lg:text-left text-center lg:p-[10px] p-1 px-2">${categoryBtn.category_name}</button>
    `;
    categoryBtnsContainer.append(btn);
  });
};

loadCategoryBtns();
