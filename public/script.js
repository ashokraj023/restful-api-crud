const api = "/products";

const form = document.getElementById("productForm");
const productsDiv = document.getElementById("products");

async function loadProducts() {

    const res = await fetch(api);
    const products = await res.json();

    productsDiv.innerHTML = "";

    products.forEach(product => {

        productsDiv.innerHTML += `
        <div class="card">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>

            <div class="btns">
                <button class="edit"
                    onclick="editProduct('${product._id}')">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteProduct('${product._id}')">
                    Delete
                </button>
            </div>
        </div>
        `;
    });
}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;

    await fetch(api,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name,
            price
        })
    });

    form.reset();
    loadProducts();
});

async function deleteProduct(id){

    await fetch(`${api}/${id}`,{
        method:"DELETE"
    });

    loadProducts();
}

function editProduct(id){
    window.location.href =
    `edit.html?id=${id}`;
}

loadProducts();