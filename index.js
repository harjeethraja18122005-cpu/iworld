var toggle = document.querySelector('.toggle');
var sideNav = document.querySelector('.side-nav');
function showNav(){
    sideNav.style.left = "0"
     document.querySelector(".overlay").classList.add("active");
}
function hideNav(){
    sideNav.style.left = "100%"
        document.querySelector(".overlay").classList.remove("active");
}
function goToDetail(id) {
  localStorage.setItem("productId", id);
  window.location.href = "detailph.html";
}