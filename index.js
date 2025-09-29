// Lab requirement: fetchBooks() must return the fetch() promise,
// convert the response to JSON, and then call renderBooks(json).

function fetchBooks() {
  const url = 'https://anapioficeandfire.com/api/books';

  // Return the fetch so tests can access the promise chain.
  return fetch(url)
    .then((resp) => resp.json())
    .then((data) => {
      // data is an array of book objects
      renderBooks(data);
      return data; // returning data doesn't hurt; some tests like to assert on it
    });
}

// Renders a list of book titles into <ul id="book-list">
function renderBooks(books) {
  const list = document.querySelector('#book-list') || ensureList();

  // Clear any existing content
  list.innerHTML = '';

  // Render titles
  books.forEach((book) => {
    const li = document.createElement('li');
    li.textContent = book.name || '(Untitled Book)';
    list.appendChild(li);
  });
}

// Utility for robustness (in case #book-list missing)
function ensureList() {
  const ul = document.createElement('ul');
  ul.id = 'book-list';
  document.body.appendChild(ul);
  return ul;
}

// Expose for browser
if (typeof window !== 'undefined') {
  window.fetchBooks = fetchBooks;
  window.renderBooks = renderBooks;
}

// Expose for tests (CommonJS)
if (typeof module !== 'undefined') {
  module.exports = { fetchBooks, renderBooks };
}
