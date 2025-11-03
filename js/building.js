let divName=document.getElementById('name')
if(sessionStorage.getItem('x')!=null){
let name=sessionStorage.getItem('x')
divName.innerText="😊"+"היי "+name+" טוב לראותך שוב "
}
else
divName.innerText="😊"+"היי, טוב לראותך"

allJson = localStorage.getItem("products");
//המרה חזרה-למערך אוביקטים
allDitails = JSON.parse(allJson);
let productToDezign = [...allDitails];

function filterCategory() {
  //שמרנו בסשן את המשתנה שלחצו עליו, וכך נוכל לדעת לפי מה לסנן
  let choose = sessionStorage.getItem("choose");
  if (choose == "מוצרים") create();
  //create()-עושה סינון לפי קטגוריה ושולח ליצירת העמוד
  productToDezign = allDitails.filter((x) => x.category == choose);
  create();
}

function create() {
  let allDitails1 = [...productToDezign];
  let r;
  let sec = document.getElementsByTagName("section")[0];  
  //הוספת תמונות למסך
  //יוצרים דיבים בתוך הסקשן, מוסיפים תמונות
  //מחיר ושם מהאוביקטים במחסנית
  while (allDitails1.length > 0) {
    r = Math.floor(Math.random() * allDitails1.length);
    let div = document.createElement("div");
    let img = document.createElement("img");
    img.src = `../pictures/${allDitails1[r].src}`;
        //ניצור מאזין לתמונה
        // כשילחצו עליו ישלח לפונקציה
    //  שמעבירה לעמוד פרטי מוצר
    img.addEventListener("click", moreDitails.bind(null, allDitails1[r]));
    div.appendChild(img);
    let name = document.createElement("p");
    name.innerText = allDitails1[r].name;
    let price = document.createElement("p");
    price.innerText = " ₪ " + Math.floor(allDitails1[r].price);
    div.appendChild(name);
    div.appendChild(price);
    //כפתור הוספה לסל
    let a = document.createElement("a");
    a.href = "#popup1";
    let b = document.createElement("button");
    b.className = "button";
    b.innerText = "הוספה לסל";
    a.appendChild(b);
    
    //הוספת מאזין לכפתור הוסף לסל
    a.addEventListener("click", addBasket.bind(null, allDitails1[r]));
    div.appendChild(a);
    sec.appendChild(div);
    allDitails1.splice(r, 1);
  }
}

//  הפונקציה שמעבירה לפרטי מוצר
function moreDitails(product) {
  let productJson = JSON.stringify(product);
  sessionStorage.setItem("currentProduct", productJson);
  window.location = "../html/productDitails.html";
}

//יצירת סל אנונימי בסאשן
let anonimyBasket;
let basket;
if (sessionStorage.getItem("email") == null)
  sessionStorage.setItem("email", "none");
//פונקציה שמוסיפה לסל
//אנונימי במקרה שהמשתמש לא התחבר- לסאשן
//במקרה שהמשתמש התחבר לסל האישי שקיים בלוקל

function addBasket(obj) {
  //מקבל את הדיב של ההודעה שנמצא בHTML
  let d = document.getElementById("popup1");
  d.style.display = "block";
  //מעלים את ההודעה אחרי 1.2 שניות
  setTimeout(() => {
    d.style.display = "none";
  }, 1200);
  if (sessionStorage.getItem("email") != "none") {
    // שולף את המייל מהסאשן של המשתמש הנוכחי
    //וע"י זה יש גישה למערך-סל שהוכן לו כאשר נרשם
    email = sessionStorage.getItem("email");
    let basketJson = localStorage.getItem(`basket${email}`);
    if (basketJson != "") basket = JSON.parse(basketJson);
    else basket = [];
    basket.push(obj);
    basketJson = JSON.stringify(basket);
    localStorage.setItem(`basket${email}`, basketJson);
  }
  //במקרה שלא נרשם, מתמלא מערך שמוגדר אנונימי בסאשן
  else {
    //אם אין את המשתנה הזה בסאשן
    if (sessionStorage.getItem("anonimyBasket") == null) anonimyBasket = [];
    //אם יש את המשתנה
    else {
      basket = sessionStorage.getItem("anonimyBasket");
      anonimyBasket = JSON.parse(basket);
    }
    anonimyBasket.push(obj);
    anonimyBasketJson = JSON.stringify(anonimyBasket);
    sessionStorage.setItem("anonimyBasket", anonimyBasketJson);
  }
}
