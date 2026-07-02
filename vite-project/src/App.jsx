import { useEffect, useState } from "react";
import { getData } from "./Api";
import Table from "./Table";


const App = () => {
    const [products, setProducts]=useState([]);

    const getProducts= async ()=>{
        const res=await getData();
        setProducts(res.data);
    };

    useEffect(()=>{
        getProducts();
    },[]);
  return (
    <div>
        <h2>CRUD-Operations</h2>
        <button>Add Product</button>
        <Table products={products}/>
    </div>
  )
}
export default App;