let products = {
  data: [
    {
      productName: 'Regular White T-Shirt',
      category: 'Topwear',
      price: '30',
      Image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'
    },
    {
      productName: 'Beige Short Skirt',
      category: 'Bottomwear',
      price: '49',
      Image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1'
    },
    {
      productName: 'Sporty Smart Watch',
      category: 'Watch',
      price: '99',
      Image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
    },
    {
      productName: 'Basic Knitted Top',
      category: 'Topwear',
      price: '29',
      Image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246'
    },
    {
      productName: 'Black Leather Jacket',
      category: 'jacket',
      price: '129',
      Image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5'
    },
    {
      productName: 'Stylish Pink Trousers',
      category: 'Bottomwear',
      price: '89',
      Image: 'https://images.unsplash.com/photo-1542060748-10c28b62716c'
    },
    {
      productName: 'Brown Mens jacket',
      category: 'jacket',
      price: '189',
      Image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea'
    },
    {
      productName: 'Comfy Gray Pants',
      category: 'Bottomwear',
      price: '45',
      Image: 'https://images.unsplash.com/photo-1602810318383-e386cc6f9f9e'
    }
  ]
};

for(let i of products.data){
  let card = document.createElement("div");
  card.classList.add('card', i.category,'hide');
  let imgContainer = document.createElement("div");
  imgContainer.classList.add("image-container");
  let image = document.createElement("img");
  image.setAttribute("src", i.Image);
  imgContainer.appendChild(image);
  card.appendChild(imgContainer);
  //container
  let container = document.createElement("div");
  container.classList.add("container");
  //product name
  let name = document.createElement("h5");
  name.classList.add("product-name");
  name.innerText = i.productName.toUpperCase();
  container.appendChild(name);
  //product price
  let price = document.createElement("h6");
  price.classList.add("product-price");
  price.innerText = i.price+"$";
  container.appendChild(price);
  card.appendChild(container);
  document.getElementById("products").appendChild(card);
}
//passed parameter from button (parameter same as category)
function filterProduct(value){
let cards = document.querySelectorAll(".card");
  //loop through all cards
  cards.forEach((card) => {
    //if value is equal to category
    if(value == "all"){
      card.classList.remove("hide");
    }
    else if(card.classList.contains(value)){
      card.classList.remove("hide");
    }
    else{
      card.classList.add("hide");
    }

  })

  let buttons = document.querySelectorAll(".button-value");
  buttons.forEach((button) => {
    //check if value equals innerText
    if(value.toLowerCase() ===button.innerText.toLowerCase()){
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}
//search button click
document.getElementById('search').addEventListener("click", ()=>{
  let searchInput = document.getElementById('search-input').value;
  let elements = document.querySelectorAll(".product-name");
  let cards = document.querySelectorAll(".card");

  elements.forEach((element, index) => {
    //check if text includes the search value
    if(element.innerText.includes(searchInput.toUpperCase())){
      cards[index].classList.remove("hide");
    }
    else{
      cards[index].classList.add("hide");
    }
  });
});

window.onload = ()=>{
  filterProduct("all");
}