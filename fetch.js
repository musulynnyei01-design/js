// async function getdata(){
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await res.json();
//     console.log(data)
// }
// getdata()

async function dataa(){
    const res = await fetch('https://fakestoreapi.com/products/');
const data = await res.json();

data.forEach((item) => {
    const img = document.createElement("img");
    img.src = item.image;

    const title = document.createElement("p");
    title.textContent = item.title;

    document.body.appendChild(title);
    document.body.appendChild(img);
});

}

dataa();

