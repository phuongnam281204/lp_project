import { Link } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/user/product/${product.id}`}
      className="product-card card"
      state={{ product }}
    >
      <div className="product-image">
        <div className="product-image-placeholder"></div>
      </div>
      <div className="product-content">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">
          {product.description.substring(0, 80)}...
        </p>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <span className="view-details">View Details →</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
