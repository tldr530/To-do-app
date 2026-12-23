// 01

// const fruits = document.querySelector("#fruits");

// const apple = document.createElement("li");

// apple.textContent = "apple";

// fruits.appendChild(apple);

// 02

// const colors = document.querySelector("#colors");

// function addColor(name) {
//   const color = document.createElement("li");
//   color.textContent = name;
//   colors.appendChild(color);
// }

// addColor("Улаан");
// addColor("Ногоон");
// addColor("Цэнхэр");

// 03

// const addBtn = document.querySelector("#addBtn");
// const lists = document.querySelector("#list");

// let lineNumber = 0;

// addBtn.addEventListener("click", function () {
//   const list = document.createElement("li");
//   lineNumber += 1;
//   list.textContent = `Мөр ${lineNumber}`;
//   lists.appendChild(list);
// });

// 04

// const inputName = document.querySelector("#nameInput");
// const nameBtn = document.querySelector("#nameBtn");
// const lists = document.querySelector("#names");

// nameBtn.addEventListener("click", function () {
//   name = inputName.value;

//   if (name != "") {
//     const list = document.createElement("li");
//     list.textContent = name;
//     lists.appendChild(list);
//     inputName.value = "";
//   }
// });

// 05

// const cards = document.querySelector("#cards");

// function addCard(title, text) {
//   const header = document.createElement("h3");
//   header.textContent = title;
//   cards.appendChild(header);

//   const para = document.createElement("p");
//   para.textContent = text;
//   cards.appendChild(para);
// }

// addCard("Муур", "Гэрийн тэжээвэр амьтан");

// 06

const taskInput = document.querySelector("#taskInput");
const taskBtn = document.querySelector("#taskBtn");
const tasks = document.querySelector("#tasks");

taskBtn.addEventListener("click", function () {
  taskVal = taskInput.value;

  if (taskVal != "") {
    const task = document.createElement("li");
    task.textContent = taskVal;
    tasks.appendChild(task);
    taskInput.value = "";

    const rmBtn = document.createElement("button");
    rmBtn.textContent = "X";
    task.appendChild(rmBtn);

    rmBtn.addEventListener("click", function () {
      task.remove();
    });
  }
});
