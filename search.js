var productContainer=document.getElementById("products")
var search=document.getElementById("search-phone")
var search = document.querySelector(".searching input")
var productslist=productContainer.querySelectorAll("div")

search.addEventListener("keyup",function(){
    var enteredValue=event.target.value.toUpperCase()

    for(count=0;count<productslist.length;count=count+1)
    {
        var productname=productslist[count].querySelector("h3").textContent
        if(productname.toUpperCase().indexOf(enteredValue)<0)
        {
            productslist[count].style.display="none"
        }
        else{
            productslist[count].style.display="block"
        }
    }
})