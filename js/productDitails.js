
//פונקציה שיוצרת את פרטי המוצר
function createOne() {
  //יוצרים דיב שיכיל בתוכו את הכל
  let container = document.createElement("div");
  container.className = "container";

  //pניגשים לכל הנתונים באוביקט ששמור בסאשן ומציגים ב
  let ditails = sessionStorage.getItem("currentProduct");
  let objDitails = JSON.parse(ditails);
  let aside = document.createElement("aside");

  let name = document.createElement("p");
  name.innerText = objDitails.name;
  aside.appendChild(name);

  let category = document.createElement("p");
  category.innerText ="קטגוריה: "+ objDitails.category;
  aside.appendChild(category);
  let durability = document.createElement("p");
  durability.innerText ="עמידות: " +objDitails.durability
  aside.appendChild(durability);

  let price = document.createElement("p");
  price.innerText ="מחיר: " + Math.floor(objDitails.price) +  " ₪ ";
  aside.appendChild(price);

  //הוספת התמונה
  let img = document.createElement("img");
  img.src = `../pictures/${objDitails.src}`;

  //כפתור הוספה לסל
  let a = document.createElement("a");
  a.href = "#popup1";
  let b = document.createElement("button");
  b.className = "button";
  b.innerText = "הוספה לסל";
  a.appendChild(b);

  //הוספת מאזין לכפתור הוסף לסל
  a.addEventListener("click", addBasket.bind(null, objDitails));

  //הוספה למסך
  aside.appendChild(a);
  container.appendChild(aside);
  container.appendChild(img);
  document.body.appendChild(container);
}
