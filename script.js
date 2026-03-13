const draggable_list = document.getElementById("draggable-list");
const check = document.getElementById("check");

const richestPeople = [
  "Elon Musk",
  "Larry Page",
  "Sergey Brin",
  "Jeff Bezos",
  "Mark Zuckerberg",
  "Larry Ellison",
  "Bernard Arnault",
  "Jim Walton",
  "Warren Buffett",
  "Rob Walton",
];

const listItems = [];
let dragStartIndex;

createList();

function createList() {
  const shuffled = [...richestPeople]
    .map((a) => ({ value: a, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((a) => a.value);

  draggable_list.innerHTML = "";
  listItems.length = 0;

  shuffled.forEach((person, index) => {
    const listItem = document.createElement("li");
    listItem.setAttribute("data-index", index);

    // ✅ number is now INSIDE draggable item, so it moves with name
    listItem.innerHTML = `
      <div class="dragabble" draggable="true">
        <span class="number">${index + 1}</span>
        <div class="content">
          <p class="person-name">${person}</p>
          <i class="fa-solid fa-grip-lines"></i>
        </div>
      </div>
    `;

    listItems.push(listItem);
    draggable_list.appendChild(listItem);
  });

  addEventListener();
}

function dragStart() {
  dragStartIndex = +this.closest("li").getAttribute("data-index");
}

function dragEnter() {
  this.classList.add("over");
}

function dragOver(e) {
  e.preventDefault();
}

function dragLeave() {
  this.classList.remove("over");
}

function dragDrop() {
  const dropEndIndex = +this.getAttribute("data-index");
  swapWholeItems(dragStartIndex, dropEndIndex);
  this.classList.remove("over");
}

// ✅ Swap the WHOLE draggable item (number + name + icon)
function swapWholeItems(fromIndex, toIndex) {
  const itemOne = listItems[fromIndex].querySelector(".dragabble");
  const itemTwo = listItems[toIndex].querySelector(".dragabble");

  listItems[fromIndex].appendChild(itemTwo);
  listItems[toIndex].appendChild(itemOne);
}

function checkOrder() {
  listItems.forEach((listItem, index) => {
    const personName = listItem.querySelector(".person-name").innerText.trim();

    if (personName !== richestPeople[index]) {
      listItem.classList.add("wrong");
      listItem.classList.remove("right");
    } else {
      listItem.classList.remove("wrong");
      listItem.classList.add("right");
    }
  });
}

function addEventListener() {
  const dragabbles = document.querySelectorAll(".dragabble");
  const dragListItems = document.querySelectorAll(".draggable-list li");

  dragabbles.forEach((dragabble) => {
    dragabble.addEventListener("dragstart", dragStart);
  });

  dragListItems.forEach((item) => {
    item.addEventListener("dragover", dragOver);
    item.addEventListener("drop", dragDrop);
    item.addEventListener("dragenter", dragEnter);
    item.addEventListener("dragleave", dragLeave);
  });
}

check.addEventListener("click", checkOrder);
