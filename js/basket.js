let divName = document.getElementById("name");
if (sessionStorage.getItem("x") != null) {
  let name = sessionStorage.getItem("x");
  divName.innerText = "😊" + "היי " + name + " טוב לראותך שוב ";
} else divName.innerText = "😊" + "היי טוב לראותך";

//במקרה שאין למשתמש זה סל עדיין
let anonimyBasket = [];
let email;
let sum = 0;
function createTable() {
  if (sessionStorage.getItem("email") != "none") {
    email = sessionStorage.getItem("email");
    if (
      localStorage.getItem(`basket${email}`) == "[]" ||
      localStorage.getItem(`basket${email}`) == ""
    ) {
      alert("אופס, אין דברים בסל" + "🤭");
      //חוזר כי אין לו צורך להמשיך לפונקציה
      window.location = "../html/allProducts.html";
    }
    else {
      // שולף את המייל מהסאשן של המשתמש הנוכחי
      //וע"י זה יש גישה למערך-סל שהוכן לו כאשר נרשם
      email = sessionStorage.getItem("email");
      let basketJson = localStorage.getItem(`basket${email}`);
      createBasket(basketJson);
    }
  } 
  else if (sessionStorage.getItem("anonimyBasket") != null) {
    let basketJson = sessionStorage.getItem("anonimyBasket");
    createBasket(basketJson);
  } else {
    alert("אופס, אין דברים בסל" + "🤭");
    //כדי שלא לאפשר לו לעבור לתשלום
    //חוזר לדף מוצרים
    window.location = "../html/allProducts.html";
  }
}

function createBasket(basketJson) {
  let basket = [];
  basket = JSON.parse(basketJson);
  let basketToDezign = [...basket];
  let table = document.getElementById("t");
  //ניצור מערך חדש שיכיל בתוכו כל קוד של אובייקט שמוצג כבר תוכד הריצה
  //ואז הלולאה תעבור עליו
  //ותבדוק אם הוא שווה לקוד של האובייקט הנוכחי שרוצה להיכנס לסל
  //אם כן היא מוסיפה לכמות ולא מכניסה אותו שוב לסל
  let arr = [];

  //לולאה שהולכת להציג כל אחד מהפריטים לסל
  basketToDezign.forEach((p) => {
    let row = document.createElement("tr");
    row.id = "*" + p.code;

    //הלולאה שבודקת אם המוצר כבר קיים בסל
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] == p.code) {
        //הוספה לכמות
        col = document.getElementById(p.code);
        console.log(col);
        sum += p.price;
        col.innerText++;
        //הוספה למחיר
        let col1 = document.getElementById("*$" + p.code);
        col1.innerText =
        //  parseInt עושה שלא ישרשר את המחיר אלא יוסיף
        parseInt(col1.innerText) + parseInt(Math.floor(p.price)) + " ₪ ";
        return;
      }
    }

    //מציג פרטים מסויימים עבור כל מוצר
    for (let prop in p) {
      let col = document.createElement("td");
      if (prop == "name") {
        col.innerText = p[prop];
        row.appendChild(col);
      }
      if (prop == "price") {
        sum += p[prop];
        col.id = "*$" + p.code;
        col.innerText = Math.floor(p[prop]) + " ₪ ";
        row.appendChild(col);
      } 
      else if (prop == "src") {
        let img = document.createElement("img");
        img.src = `../pictures/${p[prop]}`;
        col.appendChild(img);
        row.appendChild(col);
      }
    }

    col = document.createElement("td");
    col.innerText = 1;
    col.id = p.code;
    let delet = document.createElement("td");
    let b = document.createElement("button");
    b.innerText = "🗑️";
    b.addEventListener(
      "click",
      deleteItem.bind(null, `*${p.code}`, p.price, p.code)
    );
    delet.appendChild(b);
    //TDמוסיפים כל פעם את השורה שמורכבת מ
    //לטבלה
    row.appendChild(col);
    row.appendChild(delet);
    table.appendChild(row);
    //אם לא מצא אותו בכלל במערך- שיכניס אותו במקום הבא הריק
    arr.push(col.id);
  });
  //הוספת הסכום לתשלום לסאשן
  sessionStorage.setItem("sum", sum);
  let b = document.getElementById("price");
  b.innerText = ` לתשלום ${Math.floor(sum)} ₪`;
}

function deleteItem(idRow, price, amount) {
  let amount1 = document.getElementById(amount).innerText;
  sum = sum - price * amount1;

  let row = document.getElementById(idRow);
  row.innerHTML = "";

  let forPay = document.getElementById("price");
  forPay.innerText = `לתשלום ${Math.floor(sum)}₪`;

  //מחיקה גם מהסל עצמו
  if (sessionStorage.getItem("email") != "none") {
    let basketJson = localStorage.getItem(`basket${email}`);
    let basket = JSON.parse(basketJson);

    for (let index = 0; index < basket.length; index++) {
      let rem = "*" + basket[index].code;
      if (rem == idRow) basket.splice(index, 1);
    }
    basketJson = JSON.stringify(basket);
    localStorage.setItem(`basket${email}`, basketJson);
  } 
  else {
    let anonimyBasketJson = sessionStorage.getItem("anonimyBasket");
    let basket = JSON.parse(anonimyBasketJson);
    for (let index = 0; index < basket.length; index++) {
      let rem = "*" + basket[index].code;
      if (rem == idRow) basket.splice(index, 1);
    }
    anonimyBasketJson = JSON.stringify(basket);
    sessionStorage.setItem("anonimyBasket", anonimyBasketJson);
  }
}
//בלחיצה על כפתור לתשלום
function pay() {
  if (sessionStorage.getItem("email") == "none")
    window.location = "../html/logIn.html";
  else window.location = "../html/creditCard.html";
}
