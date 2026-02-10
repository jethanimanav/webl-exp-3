function changeText() {
    document.getElementById("domPara").innerText =
        "This text was dynamically updated using JavaScript DOM manipulation on my portfolio website.";
}


// Food items for dynamic list
const foodItems = ["Samosa", "Vada Pav", "Sandwich"];
let index = 0;

// Task 2: Add list item (Food List)
function addItem() {
    if (index < foodItems.length) {
        const li = document.createElement("li");
        li.innerText = foodItems[index];
        document.getElementById("itemList").appendChild(li);
        index++;
    } else {
        alert("All food items are already added!");
    }
}

// Task 3: Remove last list item
function removeItem() {
    const list = document.getElementById("itemList");
    if (list.lastChild) {
        list.removeChild(list.lastChild);
        index--;
    }
}

// Task 4: Change background color
function changeBg(color) {
    document.body.style.background = color;
}
