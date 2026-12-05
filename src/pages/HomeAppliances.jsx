import { useEffect, useState } from "react";
import api from "../config/axios";
import { ProductPage } from "./ProductPage";

export function HomeAppliances() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get("/api/product/list");
    
                if (response.data.success) {
                    const home =
                        response.data.products.filter(
                            product => product.category === "Home-appliances"
                        );
    
                    setProducts(home);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
    
        fetchProducts();
}, []);

    return (
        <ProductPage
            title="Home-appliances"
            products={products}
            loading={loading}
        />
    );
}
