let products_data = [
    {
        id: 1,
        image: '../Assets/product_1.png',
        category: 'Vegetables',
        rating: '(4.5)',
        product_name: 'Fresh organic villa farm lomon 500gm pack',
        discount_price: '$120.25',
        old_price: '$123.25'
    },
    {
        id: 2,
        image: '../Assets/product_2.png',
        category: 'Snacks',
        rating: '(5.0)',
        product_name: 'Best snakes with hazel nut pack 200gm',
        discount_price: '$145',
        old_price: '$160'
    },
    {
        id: 3,
        image: '../Assets/product_3.png',
        category: 'Fruits',
        rating: '(4.5)',
        product_name: 'Fresh organic apple 1kg simla marming',
        discount_price: '$120.25',
        old_price: '$123.25'
    },
    {
        id: 4,
        image: '../Assets/product_4.png',
        category: 'Fruits',
        rating: '(3.2)',
        product_name: 'Organic fresh venila farm watermelon 5kg',
        discount_price: '$50.30',
        old_price: '$72.60'
    },
    {
        id: 5,
        image: '../Assets/product_5.png',
        category: 'Snacks',
        rating: '(5.0)',
        product_name: 'Sweet crunchy nut mix 250gm pack',
        discount_price: '$120.25',
        old_price: '$123.25'
    },
    {
        id: 6,
        image: '../Assets/product_6.png',
        category: 'Bakery',
        rating: '(5.0)',
        product_name: 'Delicious white baked fresh bread and toast',
        discount_price: '$20',
        old_price: '$22.10'
    },
    {
        id: 7,
        image: '../Assets/product_7.png',
        category: 'Bakery',
        rating: '(5.0)',
        product_name: 'Delicious white baked fresh bread and toast',
        discount_price: '$20',
        old_price: '$22.10'
    },
    {
        id: 8,
        image: '../Assets/product_8.png',
        category: 'Bakery',
        rating: '(5.0)',
        product_name: 'Delicious white baked fresh bread and toast',
        discount_price: '$20',
        old_price: '$22.10'
    },
    {
        id: 9,
        image: '../Assets/product_9.png',
        category: 'Bakery',
        rating: '(5.0)',
        product_name: 'Delicious white baked fresh bread and toast',
        discount_price: '$20',
        old_price: '$22.10'
    },
    {
        id: 10,
        image: '../Assets/product_10.png',
        category: 'Vegetables',
        rating: '(4.5)',
        product_name: 'Fresh organic villa farm lomon 500gm pack',
        discount_price: '$120.25',
        old_price: '$123.25'
    },
    {
        id: 11,
        image: '../Assets/product_11.png',
        category: 'Snacks',
        rating: '(5.0)',
        product_name: 'Best snakes with hazel nut pack',
        discount_price: '$145',
        old_price: '$150'
    },
    {
        id: 12,
        image: '../Assets/product_1.png',
        category: 'Fruits',
        rating: '(4.5)',
        product_name: 'Fresh organic apple 1kg simla marming',
        discount_price: '$120.25',
        old_price: '$123.25'
    },
]


let cart = [];
for (let index = 0; index <= products_data.length - 1; index++) {

let products_container = document.querySelector('.products-container');

let product_container = document.createElement('div');
product_container.classList.add('product-container');
products_container.appendChild(product_container);

let product_image = document.createElement('div');
product_image.classList.add('product-image');
product_container.appendChild(product_image);


let pro_image = document.createElement('img');
pro_image.src = products_data[index].image;
product_image.appendChild(pro_image);

let lock_icon = document.createElement('i');
lock_icon.classList.add('fa-solid');
lock_icon.classList.add('fa-lock');
product_image.appendChild(lock_icon);

let category_name = document.createElement('p');
category_name.classList.add('category');
category_name.innerText = products_data[index].category;
product_container.appendChild(category_name);

let product_rating = document.createElement('div');
product_rating.classList.add('product-rating');
product_container.appendChild(product_rating);

let div = document.createElement('div');
product_rating.appendChild(div);

for (let index = 0; index <= 4; index++) {
    let star = document.createElement('img');
    star.src = '../Assets/star_fill.png';
    div.appendChild(star);
}

let rating_text = document.createElement('span');
rating_text.innerText = products_data[index].rating;
div.appendChild(rating_text);

let pro_name = document.createElement('p');
pro_name.innerText = products_data[index].product_name;
pro_name.classList.add('product-name')
product_container.appendChild(pro_name);

let product_price = document.createElement('div');
product_price.classList.add('product-price');
product_container.appendChild(product_price);

let new_price = document.createElement('p')
new_price.classList.add('discount-price');
new_price.innerText = products_data[index].discount_price;
product_price.appendChild(new_price);

let high_price = document.createElement('p');
high_price.classList.add('old-price');
high_price.innerText = products_data[index].old_price;
product_price.appendChild(high_price);

product_container.addEventListener('click', ()=>{
cart.push(product_container);
console.log(cart);


localStorage.setItem('cart', JSON.stringify(cart));

const storedArray = JSON.parse(localStorage.getItem('cart'));
console.log(storedArray); // [1, 2, 3, 'hello', {name: 'John'}]
for (let index = 0; index <= cart.length; index++) {
    console.log(index)
    
}
})
}


// Store an array

// Retrieve the array
