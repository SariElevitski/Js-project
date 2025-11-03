function remove() {
  // מוחק את הסל של המשתמש
  email = sessionStorage.getItem("email");
  let basketJson = localStorage.getItem(`basket${email}`);
  basket = JSON.parse(basketJson);
  basket = [];
  basketJson = JSON.stringify(basket);
  localStorage.setItem(`basket${email}`, basketJson);
}
