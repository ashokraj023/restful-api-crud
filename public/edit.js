const params =
new URLSearchParams(window.location.search);

const id = params.get("id");

async function loadProduct(){

    const res =
    await fetch(`/products/${id}`);

    const product =
    await res.json();

    document.getElementById("name").value =
    product.name;

    document.getElementById("price").value =
    product.price;
}

loadProduct();

document
.getElementById("editForm")
.addEventListener("submit", async(e)=>{

    e.preventDefault();

    await fetch(`/products/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            name:
            document.getElementById("name").value,

            price:
            document.getElementById("price").value

        })

    });

    window.location.href="/";
});