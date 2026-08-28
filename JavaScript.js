const show = document.querySelector("#toggleList");
const myList = document.querySelector("#myList");

show.addEventListener("click", function () {
    myList.classList.toggle("hidden");
})