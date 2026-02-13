import React from "react";
import ProductCard from "./ProductCard";


function App() {
return (
<div style={{ display: "flex", gap: "20px", padding: "20px" }}>
<ProductCard
name="Wireless Mouse"
price={799}
category="Electronics"
inStock={true}
image="https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400"
/>
<ProductCard
name="Shirt"
price={749}
category="Clothes"
inStock={true}
image="https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400
"
/>


<ProductCard
name="Headphones"
price={1499}
category="Accessories"
inStock={false}
image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400
"
/>
</div>
);
}


export default App;