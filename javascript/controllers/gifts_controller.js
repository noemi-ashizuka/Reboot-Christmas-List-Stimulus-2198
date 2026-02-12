import { Controller } from "@hotwired/stimulus";

export default class extends Controller {

  static targets = ["list", "nameInput", "priceInput", "selectIdea", "ideasList"]

  connect() {
    // console.log(this.nameInputTarget.value, this.priceInputTarget.value);
  }
  
  addItem(event) {
    // prevent default refreshing
    event.preventDefault();
    // get the input values
    const name = this.nameInputTarget.value;
    const price = this.priceInputTarget.value;
    // console.log(this.nameInputTarget.value, this.priceInputTarget.value);
    // make a list item
    const listItem = `<li
          class="gift-item" data-action="click->gifts#toggleStrike">${name} - ¥${price}</li>
        `
    // console.log(listItem);
    // insert the list item in the list
    this.listTarget.insertAdjacentHTML("beforeend", listItem);
    event.currentTarget.reset();
  }

  toggleStrike(event) {
    event.currentTarget.classList.toggle("strike");
  }

  search(event) {
    event.preventDefault();
    // get the input value
    const keyword = this.selectIdeaTarget.value;
    // console.log(keyword);
    const url = `https://fakestoreapi.com/products/category/${keyword}`
    // call the API to get the data
    fetch(url)
    .then(response => response.json())
    .then((data) => {
      // console.log(data);
      this.ideasListTarget.innerHTML = "";
      data.forEach((item) => {
        const listItem = `
        <div class="d-flex align-items-center">
          <li>${item.title} - €${item.price}</li>
          <button class="btn btn-info btn-sm ms-2 text-white" data-action="click->gifts#moveItem">Add</button>
        </div>
        `
        this.ideasListTarget.insertAdjacentHTML("beforeend", listItem)
      })
      
    });
  }

  moveItem(event) {
    const itemDiv = event.currentTarget.parentElement;
    const li = itemDiv.querySelector("li");
    console.log(li);
    
    this.listTarget.appendChild(li);
    itemDiv.remove();
  }
}


// Add a new Item through the form

// select all the elements that we need (form, list set targets in html)
// add a data-action to the form (listen to a submit)
// in the action (function) inside the controller
// get the input values
// make a list item
// insert the list item in the list

// Add an Item through the API

// select elements I need (select input, ideasList)
// add data action to the form
// get the input value
// call the API to get the data
// put the data in the ideasList
