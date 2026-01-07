import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./ProductDetail.css";
import Loading from "../../components/Loading";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [product, setProduct] = useState<Product | null>(
    location.state?.product || null
  );
  const [loading, setLoading] = useState(!product);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!product) {
      fetchProduct();
    }
    fetchRelatedProducts();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );
      const data = await response.json();
      const productData = {
        id: data.id,
        title: data.title,
        price: Math.floor(Math.random() * 1000) + 10,
        description: data.body,
        category: ["Điện tử", "Thời trang", "Sách", "Gia dụng", "Thể thao"][
          Math.floor(Math.random() * 5)
        ],
      };
      setProduct(productData);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      const related = data
        .slice(0, 4)
        .filter((item: any) => item.id !== parseInt(id || "0"))
        .map((item: any) => ({
          id: item.id,
          title: item.title,
          price: Math.floor(Math.random() * 1000) + 10,
          description: item.body,
          category: ["Điện tử", "Thời trang", "Sách", "Gia dụng", "Thể thao"][
            Math.floor(Math.random() * 5)
          ],
        }));
      setRelatedProducts(related);
    } catch (error) {
      console.error("Error fetching related products:", error);
    }
  };

  if (loading) return <Loading message="Đang tải chi tiết sản phẩm..." />;
  if (!product) return <div className="error">Không tìm thấy sản phẩm</div>;

  return (
    <div className="product-detail fade-in">
      <button
        className="btn btn-outline back-btn"
        onClick={() => navigate("/user")}
      >
        ← Quay Lại Danh Sách
      </button>

      <div className="detail-container">
        <div className="detail-image">
          <div className="detail-image-placeholder"></div>
        </div>

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          <div className="detail-price">${product.price}</div>

          <div className="detail-description">
            <h3>Mô Tả</h3>
            <p>{product.description}</p>
            <p>{product.description}</p>
          </div>

          <div className="detail-actions">
            <button className="btn btn-primary btn-large">Thêm Vào Giỏ</button>
            <button className="btn btn-secondary btn-large">Yêu Thích</button>
          </div>

          <div className="detail-specs">
            <h3>Thông Tin Sản Phẩm</h3>
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Mã sản phẩm:</span>
                <span className="spec-value">#{product.id}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Danh mục:</span>
                <span className="spec-value">{product.category}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Tình trạng:</span>
                <span className="spec-value available">Còn hàng</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Vận chuyển:</span>
                <span className="spec-value">Miễn phí</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Sản Phẩm Liên Quan</h2>
          <div className="related-grid">
            {relatedProducts.map((related) => (
              <div
                key={related.id}
                className="related-card card"
                onClick={() => {
                  navigate(`/user/product/${related.id}`, {
                    state: { product: related },
                  });
                  window.scrollTo(0, 0);
                }}
              >
                <div className="related-image"></div>
                <h4>{related.title}</h4>
                <p className="related-price">${related.price}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
