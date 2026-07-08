// import { img } from "framer-motion/client";
import product from "../assets/Collection.png"

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        image: product,
        description: "The Headphones is very loud"
    },
    {
       id: 2,
        name: "Shoes",
        price: 99.99,
        image: product,
        description: "The Headphones is very loud"
    },
     {
       id: 3,
        name: "Shoes",
        price: 99.99,
        image: product,
        description: "The Headphones is very loud"
    },
     {
       id: 4,
        name: "Shoes",
        price: 99.99,
        image: product,
        description: "The Headphones is very loud"
    },
];

export function getproducts() {
    return products;
}