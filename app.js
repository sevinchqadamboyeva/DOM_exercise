// DOM - Document Object Model

// HTML tag lariga ulanish

// 1. TAG nomi bilan ulanish

// const title_with_tag_name = document.getElementsByTagName("h2");

// // 2. CLASS yordamida ulanish
// const title_with_class = document.getElementsByClassName("title");

// // 3. ID yordamida ulanish
// const title_with_ID = document.getElementById("myTitle");

// // querySelector va querySelectorAll
// const title = document.querySelectorAll("h2");

// // HTML tag yasash

// const text = document.createElement("p");
// // text.textContent = "Lorem ipsum";

// const content = document.querySelector(".content");
// content.appendChild(text);

// for of
// for
// forEach
// while
// do while
const list = document.querySelector("ol");

// 1-usul
let num = 1000;
// while (num > 0) {
//   const list_item = document.createElement("li");
//   list_item.textContent = "hiii";
//   list.appendChild(list_item);
//   num = num - 1;
// }

// 2-usul
do {
  const list_item = document.createElement("li");
  list_item.textContent = "hiii";
  list.appendChild(list_item);
  num = num - 1;
} while (num > 0);

// 3-usul
// const arr = Array.from({ length: 10000 });

// for (key of arr) {
//   const list_item = document.createElement("li");
//   list_item.textContent = "hiii";
//   list.appendChild(list_item);
// }

// // 4-usul

// for (let i = 0; i < arr.length; i++) {
//   const list_item = document.createElement("li");
//   list_item.textContent = "hiii";
//   list.appendChild(list_item);
// }

// // 5-usul

// arr.forEach((_) => {
//   const list_item = document.createElement("li");
//   list_item.textContent = "hiii";
//   list.appendChild(list_item);
// });
