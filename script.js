const addToDo = () => {
  let toDo = document.querySelector(".to-do").value;
  let ulList = document.querySelector(".to-do-list"),
    listItem = document.createElement("li");
  if (toDo.length < 3) {
    alert("write in full !!!");
  } else {
    listItem.innerHTML =
      toDo +
      `<span onclick="edit(this.parentElement)" class ="edit"> o'zgaruvchi </span>
       <span onclick="complete(this.parentElement)" class="delete"> bajarildi </span>`;
    ulList.appendChild(listItem);
    document.querySelector(".to-do").value = "";
  }
};
const complete = (el) => {
    el.style.textDecoration = "line-through";
}
const edit = (el) => {
    let pr = prompt("o'zgartiladigan qiymatni yozing !!!");
    while (pr < 3){
        alert("maydoni bo'sh bo'lishi mumkin emas!!!");
        pr = prompt("o'zgartiladigan qiymatni yozing !!!");
    }
    el.innerHTML = pr + 
    `<span onclick="edit(this.parentElement)" class ="edit"> o'zgaruvchi </span>
     <span onclick="complete(this.parentElement)" class="delete"> bajarildi </span>`;
     el.style.textDecoration = "none";
};