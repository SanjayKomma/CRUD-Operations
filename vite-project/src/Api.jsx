import axios from "axios"
const baseUrl = "https://6a46955da268c8be2ce820bb.mockapi.io/products/products";
export async function getData(){
    return await axios.get(baseUrl);
}