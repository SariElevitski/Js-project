
//יצרנו תמונות על המסך עם אנימציה מקודפן
//הוספנו כאן פונקציה שמחליפה כל 2 שניות את התמונות
//עי זה שהיא לוקחת אותם מהאובייקטים השמורים בלוקל
let JasonAllObj = localStorage.getItem("products");

//המרה חזרה-למערך אוביקטים
let allObj = JSON.parse(JasonAllObj);

//יוצרים מערך ריק שבו ישמרו ה9 ניתובים של התמונות הרנדומליות
let arr = [];
let r;
let timer;
timer = setInterval(() => {changePic();}, 2000);
  
function changePic() {
  //ממלאים 9 תמונות רנדומליות
  //וכל פעם מוחקים מהמערך את האובייקט כך שלא יווצר ה
  //מצב שתמונה מופיעה פעמיים על המסך
  for (let i = 0; i < 9; i++) {
    r = Math.floor(Math.random() * allObj.length);
    arr[i] = allObj[r].src;
    allObj.splice(r, 1);
  }
  //מעדכנים חזרה את המערך שיהיה מוכן במלואו לפעם הבאה
  allObj = JSON.parse(JasonAllObj);
  let img;
  for (let i = 1; i < 10; i++) {
    if (i == 5) {
      img = document.getElementById(`#${i}`);
      img.src = "../pictures/logo.png";
    } else {
      //שולפת את התמונה מהמסך ומשנה לה ניתוב
      img = document.getElementById(`#${i}`);
      img.src = `../pictures/${arr[i - 1]}`;
    }
  }
}
