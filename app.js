const addButton = document.querySelector("#addButton");
const count = document.querySelector("#count");
const input = document.querySelector("#input");
const taskList = document.querySelector("#taskList");

let number = 0;

input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("addButton").click();
  }
});

addButton.addEventListener("click", function () {
  inputVal = input.value;

  if (inputVal != "") {
    number += 1;
    count.textContent = number;
    input.value = "";

    const list = document.createElement("div");
    taskList.appendChild(list);
    list.id = "list";

    const task = document.createElement("button");
    task.textContent = inputVal;
    list.appendChild(task);
    task.className = "task";
    task.id = "task";

    const removeButton = document.createElement("button");
    removeButton.textContent = "X";
    list.appendChild(removeButton);
    removeButton.id = "removeBtn";

    removeButton.addEventListener("click", function () {
      number -= 1;
      count.textContent = number;
      list.remove();
    });

    task.addEventListener("click", function () {
      task.classList.toggle("done");
    });
  }
});
