let product = {
    "id": 2,
    "title": "Eyeshadow Palette with Mirror",
    "description": "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    "category": "beauty",
    "price": 19.99,
    "discountPercentage": 18.19,
    "rating": 2.86,
    "stock": 34,
    "tags": [
        "beauty",
        "eyeshadow"
    ],
    "brand": "Glamour Beauty",
    "sku": "BEA-GLA-EYE-002",
    "weight": 9,
    "dimensions": {
        "width": 9.26,
        "height": 22.47,
        "depth": 27.67
    },
    "warrantyInformation": "1 year warranty",
    "shippingInformation": "Ships in 2 weeks",
    "availabilityStatus": "In Stock",
    "reviews": [
        {
            "rating": 5,
            "comment": "Great product!",
            "date": "2025-04-30T09:41:02.053Z",
            "reviewerName": "Savannah Gomez",
            "reviewerEmail": "savannah.gomez@x.dummyjson.com"
        },
        {
            "rating": 4,
            "comment": "Awesome product!",
            "date": "2025-04-30T09:41:02.053Z",
            "reviewerName": "Christian Perez",
            "reviewerEmail": "christian.perez@x.dummyjson.com"
        },
        {
            "rating": 1,
            "comment": "Poor quality!",
            "date": "2025-04-30T09:41:02.053Z",
            "reviewerName": "Nicholas Bailey",
            "reviewerEmail": "nicholas.bailey@x.dummyjson.com"
        }
    ],
    "returnPolicy": "7 days return policy",
    "minimumOrderQuantity": 20,
    "meta": {
        "createdAt": "2025-04-30T09:41:02.053Z",
        "updatedAt": "2025-04-30T09:41:02.053Z",
        "barcode": "9170275171413",
        "qrCode": "https://cdn.dummyjson.com/public/qr-code.png"
    },
    "images": [
        "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp"
    ],
    "thumbnail": "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp"
}

// accessing object values
// print title
console.log(product.title);
// print dimensions value
console.log(product.dimensions.height);

let keys=Object.keys(product); // for keys - array
console.log(keys);
let values=Object.values(product); // for values - array
console.log(values);
let entries=Object.entries(product); // for key-value pair(entries) - array
console.log(entries);


// manipulation
product.title = "Black Eyeshadow";
console.log(product["title"]);

console.log(product);

// creating a new object using prototype from old object

let newProduct = Object.create(product);
console.log(newProduct);
console.log(newProduct.title);

let person = {
    name: "raj",
    age: 34,
    phone: 1234567890,
    details: function () {
        console.log("The person name is ", this.name, "and age is", this.age);
    },
};

person.__proto__.gender="male"; 
console.log(person);

let newPerson = Object.create(person);
console.log(newPerson);
console.log(newPerson.name);
newPerson.details();

