var form = document.getElementById("form");
var input = document.getElementById("input");
var list = document.getElementById("list");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var text = input.value.trim();

  if (text === "") {
    return;
  }

  addTask(text);
  input.value = "";
  input.focus();
});

function addTask(text) {
  var item = document.createElement("li");
  item.className = "task";

  var title = document.createElement("span");
  title.textContent = text;

  var buttons = document.createElement("div");
  buttons.className = "task-buttons";

  var doneButton = document.createElement("button");
  doneButton.type = "button";
  doneButton.textContent = "v";
  doneButton.addEventListener("click", function () {
    item.classList.toggle("done");
  });

  var deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "x";
  deleteButton.addEventListener("click", function () {
    list.removeChild(item);
  });

  buttons.appendChild(doneButton);
  buttons.appendChild(deleteButton);

  item.appendChild(title);
  item.appendChild(buttons);

  list.appendChild(item);
}
