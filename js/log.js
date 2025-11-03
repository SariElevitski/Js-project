//משתנה המכיל את מערך האנשים
let allpeople;
let bascet = [];
function saveName() {
  //מוחק פעולה כדי לקחת נתונים
  event.preventDefault();
  // לוקח את כל הדברים שמילא במערך
  let inputs = document.getElementsByClassName("fadeIn second");

  let obj = {
    name: inputs[0].value,
    email: inputs[1].value,
    password: inputs[2].value,
  };
  console.log(obj);

  //יצירת סל בעבור כל אדם חדש שנרשם
  localStorage.setItem(`basket${obj.email}`, bascet);
  //נמיר למחרוזת
  let objJson = JSON.stringify(obj);
  console.log(objJson);

  let allJson = localStorage.getItem("people");

  if (allJson != null) {
    //נהפוך אותה ממחרוזת למערך
    allpeople = JSON.parse(allJson);
  } else {
    //ניצור מערך ריק
    allpeople = [];
  }
  //לפני הוספה בדיקה שהאדם לא קיים
  let i = 0;
  for (i; i < allpeople.length; i++) {
    if (allpeople[i].email === obj.email)
      if (allpeople[i].password === obj.password) {
        alert("הינך רשום כבר");
        return;
      }
  }
  if (i != allpeople.length - 1) {
    //נוסיף את האדם החדש לסוף המערך
    allpeople.push(obj);
    //נמיר למחרוזת
    allJson = JSON.stringify(allpeople);
    //ונשמור את המערך החדש - המעודכן
    localStorage.setItem("people", allJson);
    alert("נרשמת בהצלחה!, הכנס")
    window.location = "../html/logIn.html";
  }
}


//פונקצית כניסה
function getName() {
  event.preventDefault();
  let inputs = document.getElementsByTagName("input");
  let person = {
    email: inputs[0].value,
    password: inputs[1].value,
  };
  let allJson = localStorage.getItem("people");
  allpeople = JSON.parse(allJson);
  let index
  for ( index = 0; index < allpeople.length; index++) {
    if (
      allpeople[index].email == person.email &&
      allpeople[index].password == person.password
    ) 
    {
          x = allpeople[index].name;
      sessionStorage.setItem("x", x);
      sessionStorage.setItem("email", allpeople[index].email);
      if(sessionStorage.getItem("anonimyBasket")!=null){
        let annonimyJson=sessionStorage.getItem("anonimyBasket")
        let annonimy=JSON.parse(annonimyJson);
       let Json= localStorage.getItem(`basket${person.email}`)
       let basket
       if(Json=='')
        basket=[]
      else
        basket=JSON.parse(Json);
       for (let index = 0; index < annonimy.length; index++) {
        basket.push(annonimy[index])
       }
       annonimyJson=JSON.stringify(basket);
       localStorage.setItem(`basket${person.email}`,annonimyJson)
       sessionStorage.removeItem('anonimyBasket');
      }
      window.location = "../html/allProducts.html";
      break
    }
    if (
      allpeople[index].email == person.email &&
      allpeople[index].password != person.password
    ) {
      inputs[1].value = "";
      alert("סיסמא שגויה ");
      break
    }
  } 
  if (index == allpeople.length) {
    alert("אינך רשום, הירשם");
    window.location = "../html/logUp.html";
  }
}
