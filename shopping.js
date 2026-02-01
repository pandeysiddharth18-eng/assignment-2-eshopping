var container = document.getElementById("productContainer");
var sort = document.getElementById("sortSelect");
var category = document.getElementById("categorySelect");

var products = [
{name:"Laptop",price:60000,rating:4.5,category:"Electronics"},
{name:"Mobile",price:20000,rating:4.2,category:"Electronics"},
{name:"Headphone",price:2000,rating:4.1,category:"Electronics"},
{name:"Watch",price:3500,rating:4.0,category:"Electronics"},

{name:"Tshirt",price:500,rating:3.8,category:"Clothing"},
{name:"Jeans",price:1200,rating:4.3,category:"Clothing"},
{name:"Jacket",price:2500,rating:4.6,category:"Clothing"},
{name:"Shoes",price:3000,rating:4.4,category:"Clothing"},

{name:"Novel",price:300,rating:4.7,category:"Books"},
{name:"Pen",price:150,rating:4.2,category:"Books"},
{name:"Notebook",price:80,rating:3.9,category:"Books"},
{name:"Dictionary",price:700,rating:4.0,category:"Books"},

{name:"Chair",price:1500,rating:4.1,category:"Home"},
{name:"Table",price:4000,rating:4.5,category:"Home"},
{name:"Lamp",price:900,rating:3.7,category:"Home"},
{name:"Fan",price:2200,rating:4.3,category:"Home"},

{name:"Keyboard",price:800,rating:4.4,category:"Electronics"},
{name:"Mouse",price:400,rating:4.1,category:"Electronics"},
{name:"Bottle",price:250,rating:4.2,category:"Home"},
{name:"Shirt",price:900,rating:3.9,category:"Clothing"}
];

function show(list)
{
    container.innerHTML = "";

    for(var i=0;i<list.length;i++)
    {
        var p = list[i];

        var d = document.createElement("div");

        d.innerHTML =
        "Name: " + p.name + "<br>" +
        "Price: " + p.price + "<br>" +
        "Rating: " + p.rating + "<br>" +
        "Category: " + p.category;

        container.appendChild(d);
    }
}

function update()
{
    var temp = [];

    for(var i=0;i<products.length;i++)
    {
        temp.push(products[i]);
    }

    if(category.value != "all")
    {
        var arr = [];

        for(var i=0;i<temp.length;i++)
        {
            if(temp[i].category == category.value)
            {
                arr.push(temp[i]);
            }
        }

        temp = arr;
    }

    if(sort.value == "p1") temp.sort(function(a,b){return a.price-b.price});
    if(sort.value == "p2") temp.sort(function(a,b){return b.price-a.price});
    if(sort.value == "n1") temp.sort(function(a,b){return a.name.localeCompare(b.name)});
    if(sort.value == "n2") temp.sort(function(a,b){return b.name.localeCompare(a.name)});
    if(sort.value == "r1") temp.sort(function(a,b){return a.rating-b.rating});
    if(sort.value == "r2") temp.sort(function(a,b){return b.rating-a.rating});

    show(temp);
}

sort.addEventListener("change",update);
category.addEventListener("change",update);

show(products);
