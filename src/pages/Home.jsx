import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("");

    const filteredProducts = products
        .filter(product =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter(product =>
            category === "All" || product.category === category
        )
        .sort((a, b) => {
            if (sort === "low") return a.price - b.price;
            if (sort === "high") return b.price - a.price;
            return 0;
        });

    return (
        <div className="container">
            <section className="hero">
                <h1>Discover Your Favourite Products</h1>
                <p>Find the best products at amazing prices.</p>
                <a href="#products" className="hero-btn">Shop Now</a>
            </section>

            <section id="products">
                <h2 className="section-title">Our Products</h2>

                <div className="filters">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Accessories">Accessories</option>
                    </select>

                    <select value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="">Sort By</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                </div>

                <div className="product-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <p className="empty-message">No products found!</p>
                    )}
                </div>
            </section>
        </div>
    );
}

export default Home;
