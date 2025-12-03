import Product from "../components/Product";
import "./Catalog.css";
import {useEffect, useState } from "react";
import DataService from "../Services/dataService";

function Catalog(){
  const [products,setProducts]=useState([]);
  const [categories, setCategories] = useState([])
  const [prodsToDisplay, setProdsToDisplay] = useState([])

    useEffect(()=>{
      loadCatalog()
     },[]
  )
    function loadCatalog(){
        let service = new DataService()
        let data = service.getProducts()
        setProducts(data)
        setProdsToDisplay(data)
       
        let cats = ["Electronics", "Clothes","Shoes", "Grocery"]
       setCategories(cats)

    }
  function filterByCategory(category) {
    let filtered = products.filter(prod => prod.category === category);
    setProdsToDisplay(filtered);
}

return (
    <div className="catalog">
     <h1>Check out our amazing products</h1>

     <div className="category-filters">
       {categories.map(cat => (
         <button key={cat} className="category-btn" onClick={() => filterByCategory(cat)}>
           {cat}
         </button>
       ))}
     </div>
     
     {prodsToDisplay.map(prod => <Product key={prod.id} data={prod} />)}
</div>

);


}

export default Catalog;