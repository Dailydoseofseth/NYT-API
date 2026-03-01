//NYT BEST SELLER OVERVIEW section
//https://developer.nytimes.com/docs/books-product/1/overview

// ✅Data is coming from two places: form & API
// ✅we can't make the API call until the user submits the form
// ✅Run onFormSubmit function
// ✅Then use submited data from onFormSubmit to call the API
// ✅Once we get the API data, render image, title, description

// Declared Vars
let apiKey = "Y8P1BQ87lReMvML9GxCCCAP9SucpPjECt9HgReSxPuAnI8Ap";
const form = document.querySelector("#nyt-form");
const container = document.querySelector(".card-container");

// event listener
form.addEventListener("submit", onFormSubmit);
// submit FUNC boilerplate
function onFormSubmit(event) {
  console.log("FORM HAS BEEN SUBMITTED!");
  event.preventDefault();
  const data = new FormData(event.target);
  console.log(data);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);
  form.reset();

  getNYTBooks(dataObject.genre);
}

// named Var with nested Arrow & Fetch (WITH LOCAL Scope URL)
const getNYTBooks = (genre) => {
  const url = `https://api.nytimes.com/svc/books/v3/lists/current/${genre}.json?api-key=${apiKey}`;

  fetch(url)
    .then((res) => res.json())
    .then((apiData) => {
      //directly grab the books array
      let books = apiData.results.books;
      //dependent FUNCs
      showData(books);
    })
    .catch((error) => console.error("Error:", error));
};

// RENDER func
function showData(books) {
  //create empty str ONLY IN MEMORY
  let html = "";

  for (let i = 0; i < books.length; i++) {
    let book = books[i];

    html += `
      <div class="book-card">
        <h5 class="book-title">${book.title}</h5>
        <img src="${book.book_image}" alt="${book.title}">
        <p class="book-author">${book.author}</p>
      </div>
    `;
  }

  container.innerHTML = html;
}
