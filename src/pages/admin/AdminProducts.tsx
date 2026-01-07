import { useState, useEffect } from "react";
import "./AdminProducts.css";
import Modal from "../../components/Modal";
import Loading from "../../components/Loading";
import Pagination from "../../components/Pagination";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image?: string;
}

const ITEMS_PER_PAGE = 6;

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({});
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      const productsData = data.slice(0, 20).map((item: any) => ({
        id: item.id,
        title: item.title,
        price: Math.floor(Math.random() * 1000) + 10,
        description: item.body,
        category: ["Điện tử", "Thời trang", "Sách", "Gia dụng", "Thể thao"][
          Math.floor(Math.random() * 5)
        ],
      }));
      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({});
    setShowModal(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;

    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE",
      });
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingProduct) {
        await fetch(
          `https://jsonplaceholder.typicode.com/posts/${editingProduct.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );
        setProducts(
          products.map((p) =>
            p.id === editingProduct.id ? { ...p, ...formData } : p
          )
        );
      } else {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );
        const newProduct = await response.json();
        setProducts([
          { ...newProduct, ...formData, id: products.length + 1 },
          ...products,
        ]);
      }
      setShowModal(false);
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  if (loading) return <Loading message="Đang tải sản phẩm..." />;

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = products.slice(startIndex, endIndex);

  return (
    <div className="admin-products fade-in">
      <div className="page-header">
        <h1>Quản Lý Sản Phẩm</h1>
        <button className="btn btn-primary" onClick={handleAdd}>
          Thêm Sản Phẩm
        </button>
      </div>

      <div className="products-grid">
        {currentProducts.map((product) => (
          <div key={product.id} className="product-card card">
            <div className="product-header">
              <h3>{product.title}</h3>
              <span className="product-price">${product.price}</span>
            </div>
            <p className="product-category"> {product.category}</p>
            <p className="product-description">
              {product.description.substring(0, 100)}...
            </p>
            <div className="product-actions">
              <button
                className="btn btn-secondary"
                onClick={() => handleEdit(product)}
              >
                Sửa
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(product.id)}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        title={editingProduct ? "Sửa Sản Phẩm" : "Thêm Sản Phẩm Mới"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên sản phẩm</label>
            <input
              type="text"
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
          </div>
          <div className="form-group">
            <label>Giá ($)</label>
            <input
              type="number"
              value={formData.price || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: parseFloat(e.target.value),
                })
              }
              required
              min="0"
              step="0.01"
            />
          </div>
          <div className="form-group">
            <label>Danh mục</label>
            <select
              value={formData.category || ""}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              required
            >
              <option value="">Chọn danh mục</option>
              <option value="Điện tử">Điện tử</option>
              <option value="Thời trang">Thời trang</option>
              <option value="Sách">Sách</option>
              <option value="Gia dụng">Gia dụng</option>
              <option value="Thể thao">Thể thao</option>
            </select>
          </div>
          <div className="form-group">
            <label>Mô tả</label>
            <textarea
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
              rows={4}
            />
          </div>
          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">
              Lưu
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowModal(false)}
            >
              Hủy
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProducts;
