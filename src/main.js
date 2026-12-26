
let data = [];

let resultRootElement = document.querySelector('.totalItems');
console.log(data);

fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())
            .then( json =>{
                data = json;
                console.log(data);}
            )

 document.querySelector('#searchItem').addEventListener('keyup', ()=>{

    
    let searchTerm = document.querySelector('#searchItem').value;
    let resultArray = [];

    if(String(searchTerm).trim().length > 0 ){
    
    resultArray = data.filter(product => String(product.title).includes(searchTerm));
    renderProducts(resultArray);}
    else {
      removeElements();
    }
})

function renderProducts(products){
     
    removeElements()
    products.forEach(product =>{
        renderSingleProduct(product);
    })

}


function renderSingleProduct(product){
    let divEle = document.createElement('div');
    let image = document.createElement('img');
    let name =  document.createElement('h4');
    let para = document.createElement('p');
    let button = document.createElement('button');

    image.src = product.image;
    name.innerText = product.title;
    para.innerText = product.price;
    button.innerText = 'purchase';

    divEle.appendChild(image);
    divEle.appendChild(name);
    divEle.appendChild(para);
    divEle.appendChild(button);
    divEle.className = 'item';

    resultRootElement.appendChild(divEle);
}

function removeElements(){

  document.querySelectorAll('.item').forEach(prod =>{ 
    prod.remove();
})
}