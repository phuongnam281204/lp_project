import { useState, useEffect } from "react";
import "./UserProducts.css";
import ProductCard from "../../components/ProductCard";
import SearchBar from "../../components/SearchBar";
import FilterBar from "../../components/FilterBar";
import Loading from "../../components/Loading";
import Pagination from "../../components/Pagination";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
}

const ITEMS_PER_PAGE = 9;

const UserProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const categories = [
    "Tất cả",
    "Điện tử",
    "Thời trang",
    "Sách",
    "Gia dụng",
    "Thể thao",
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      const productsData = data.slice(0, 30).map((item: any) => ({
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

  const filteredProducts = products
    .filter((p) => filter === "Tất cả" || p.category === filter)
    .filter(
      (p) =>
        searchQuery === "" ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Reset to page 1 when filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery]);

  if (loading) return <Loading message="Đang tải sản phẩm..." />;

  return (
    <div className="user-products fade-in">
      <div className="products-header">
        <h1>Danh Sách Sản Phẩm</h1>
        <p className="subtitle">
          Khám phá những sản phẩm tuyệt vời với giá cả hấp dẫn
        </p>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Tìm kiếm sản phẩm..."
      />

      <FilterBar
        categories={categories}
        activeFilter={filter}
        onFilterChange={setFilter}
      />

      <div className="products-grid">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>
            Không tìm thấy sản phẩm
            {searchQuery && ` phù hợp với "${searchQuery}"`}
          </p>
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default UserProducts;
