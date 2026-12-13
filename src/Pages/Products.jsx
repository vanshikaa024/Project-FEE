
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  Package,
  SlidersHorizontal,
  X,
  Layers,
  CalendarDays,
} from "lucide-react";

function Products({
  products = [],
  searchTerm: navbarSearchTerm = "",
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdateBatches,
}) {
  const [search, setSearch] = useState(navbarSearchTerm);
  const [category, setCategory] = useState("all");
  const [stockStatus, setStockStatus] = useState("all");
  const [sortBy, setSortBy] = useState("best-selling");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showBatchManager, setShowBatchManager] = useState(false);
  const [editingBatchId, setEditingBatchId] = useState(null);

  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    minStock: "",
    image: "",
  });

  const emptyBatchForm = {
    quantityReceived: "",
    remainingQuantity: "",
    purchasePrice: "",
    sellingPrice: "",
    purchaseDate: new Date().toISOString().slice(0, 10),
    supplier: "",
    expiryDate: "",
  };

  const [batchForm, setBatchForm] = useState(emptyBatchForm);

  useEffect(() => {
    setSearch(navbarSearchTerm);
  }, [navbarSearchTerm]);

  const categories = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [products]);

  const getStockStatus = (product) => {
    const stock = Number(product.stock || 0);
    const minStock = Number(product.minStock || 0);

    if (stock <= 0) return "out";
    if (stock <= minStock) return "low";

    return "in";
  };

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = products.filter((product) => {
      const matchesSearch =
        String(product.name || "")
          .toLowerCase()
          .includes(query) ||
        String(product.category || "")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        category === "all" || product.category === category;

      const status = getStockStatus(product);

      const matchesStatus =
        stockStatus === "all" || status === stockStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    result = [...result];

    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) => Number(a.price || 0) - Number(b.price || 0)
        );
        break;

      case "price-high":
        result.sort(
          (a, b) => Number(b.price || 0) - Number(a.price || 0)
        );
        break;

      case "stock-low":
        result.sort(
          (a, b) => Number(a.stock || 0) - Number(b.stock || 0)
        );
        break;

      case "stock-high":
        result.sort(
          (a, b) => Number(b.stock || 0) - Number(a.stock || 0)
        );
        break;

      case "best-selling":
        result.sort(
          (a, b) => Number(b.sold30 || 0) - Number(a.sold30 || 0)
        );
        break;

      case "name":
        result.sort((a, b) =>
          String(a.name || "").localeCompare(String(b.name || ""))
        );
        break;

      default:
        break;
    }

    return result;
  }, [products, search, category, stockStatus, sortBy]);

  const openBatchManager = (product) => {
    setSelectedProduct(product);
    setShowBatchManager(true);
    setEditingBatchId(null);
    setBatchForm({ ...emptyBatchForm });
  };

  const closeBatchManager = () => {
    setShowBatchManager(false);
    setSelectedProduct(null);
    setEditingBatchId(null);
    setBatchForm({ ...emptyBatchForm });
  };

  const handleBatchFormChange = (event) => {
    const { name, value } = event.target;

    setBatchForm((current) => ({
      ...current,
      [name]: value,
      ...(name === "quantityReceived" && !editingBatchId
        ? { remainingQuantity: value }
        : {}),
    }));
  };

  const handleSaveBatch = (event) => {
    event.preventDefault();

    if (!selectedProduct) return;

    const quantityReceived = Number(batchForm.quantityReceived);
    const remainingQuantity = Number(batchForm.remainingQuantity);
    const purchasePrice = Number(batchForm.purchasePrice);
    const sellingPrice = Number(batchForm.sellingPrice);

    if (
      !Number.isFinite(quantityReceived) || quantityReceived <= 0 ||
      !Number.isFinite(remainingQuantity) || remainingQuantity < 0 ||
      remainingQuantity > quantityReceived ||
      !Number.isFinite(purchasePrice) || purchasePrice < 0 ||
      !Number.isFinite(sellingPrice) || sellingPrice < 0
    ) {
      window.alert(
        "Enter valid quantities and prices. Remaining quantity cannot exceed quantity received."
      );
      return;
    }

    let batches = Array.isArray(selectedProduct.batches)
      ? [...selectedProduct.batches]
      : [];

    // Convert existing untracked stock into an opening batch only once.
    if (batches.length === 0 && Number(selectedProduct.stock || 0) > 0) {
      const openingStock = Number(selectedProduct.stock || 0);

      batches.push({
        id: `OPENING-${selectedProduct.id}`,
        quantityReceived: openingStock,
        remainingQuantity: openingStock,
        purchasePrice: Number(selectedProduct.costPrice || 0),
        sellingPrice: Number(selectedProduct.price || 0),
        purchaseDate: "",
        supplier: "",
        expiryDate: "",
        isOpeningBatch: true,
      });
    }

    const batchData = {
      quantityReceived,
      remainingQuantity,
      purchasePrice,
      sellingPrice,
      purchaseDate: batchForm.purchaseDate,
      supplier: batchForm.supplier.trim(),
      expiryDate: batchForm.expiryDate || "",
    };

    if (editingBatchId) {
      batches = batches.map((batch) =>
        String(batch.id) === String(editingBatchId)
          ? { ...batch, ...batchData }
          : batch
      );
    } else {
      batches.push({
        id: `B-${Date.now()}`,
        ...batchData,
      });
    }

    onUpdateBatches?.(selectedProduct.id, batches);

    setSelectedProduct((current) => ({
      ...current,
      batches,
      stock: batches.reduce(
        (sum, batch) => sum + Number(batch.remainingQuantity || 0),
        0
      ),
    }));

    setEditingBatchId(null);
    setBatchForm({ ...emptyBatchForm });
  };

  const handleEditBatch = (batch) => {
    setEditingBatchId(batch.id);

    setBatchForm({
      quantityReceived: String(
        batch.quantityReceived ?? batch.remainingQuantity ?? 0
      ),
      remainingQuantity: String(batch.remainingQuantity ?? 0),
      purchasePrice: String(batch.purchasePrice ?? 0),
      sellingPrice: String(batch.sellingPrice ?? 0),
      purchaseDate: batch.purchaseDate || "",
      supplier: batch.supplier || "",
      expiryDate: batch.expiryDate || "",
    });
  };

  const handleDeleteBatch = (batch) => {
    if (!selectedProduct) return;

    if (batch.isOpeningBatch) {
      window.alert(
        "The opening stock batch cannot be deleted. You can edit its quantities instead."
      );
      return;
    }

    if (
      !window.confirm(
        `Delete batch ${batch.id}? Its remaining stock will be removed.`
      )
    ) {
      return;
    }

    const batches = (selectedProduct.batches || []).filter(
      (item) => String(item.id) !== String(batch.id)
    );

    onUpdateBatches?.(selectedProduct.id, batches);

    setSelectedProduct((current) => ({
      ...current,
      batches,
      stock: batches.reduce(
        (sum, item) => sum + Number(item.remainingQuantity || 0),
        0
      ),
    }));

    if (String(editingBatchId) === String(batch.id)) {
      setEditingBatchId(null);
      setBatchForm({ ...emptyBatchForm });
    }
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setEditForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "",
      price: String(product.price ?? ""),
      minStock: String(product.minStock ?? 0),
      image: product.image || "",
    });
  };

  const closeEditProduct = () => {
    setEditingProduct(null);
    setEditForm({
      name: "",
      description: "",
      category: "",
      price: "",
      minStock: "",
      image: "",
    });
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;
    setEditForm((current) => ({ ...current, [name]: value }));
  };

  const handleEditImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      window.alert("Please select a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      window.alert("Image size must be below 2MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setEditForm((current) => ({
        ...current,
        image: String(reader.result || ""),
      }));
    };
    reader.onerror = () => window.alert("Unable to read this image. Please try another file.");
    reader.readAsDataURL(file);
  };

  const handleSaveProductEdit = (event) => {
    event.preventDefault();
    if (!editingProduct) return;

    const price = Number(editForm.price);
    const minStock = Number(editForm.minStock);

    if (
      !editForm.name.trim() ||
      !editForm.category.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isFinite(minStock) ||
      minStock < 0
    ) {
      window.alert("Please enter a valid name, category, selling price and minimum stock level.");
      return;
    }

    const updatedProduct = {
      ...editingProduct,
      name: editForm.name.trim(),
      description: editForm.description.trim(),
      category: editForm.category.trim(),
      price,
      minStock,
      image: editForm.image,
      // Batch quantities, purchase prices and expiry dates remain unchanged.
      batches: Array.isArray(editingProduct.batches)
        ? editingProduct.batches
        : [],
    };

    onEditProduct?.(updatedProduct);
    closeEditProduct();
  };

  const getExpiryStatus = (batch) => {
    if (!batch.expiryDate) return "Not applicable";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(`${batch.expiryDate}T00:00:00`);
    const daysLeft = Math.ceil((expiry - today) / 86400000);

    if (daysLeft < 0) return "Expired";
    if (daysLeft <= 30) return "Expiring soon";

    return "Safe";
  };

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setStockStatus("all");
    setSortBy("best-selling");
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "all" ||
    stockStatus !== "all" ||
    sortBy !== "best-selling";

  const lowStockCount = products.filter(
    (product) => getStockStatus(product) === "low"
  ).length;

  const outOfStockCount = products.filter(
    (product) => getStockStatus(product) === "out"
  ).length;

  const inStockCount = products.filter(
    (product) => getStockStatus(product) === "in"
  ).length;

  return (
    <div className="products-page">
      <div className="products-heading">
        <div>
          <div className="products-title-row">
            <h1>Products</h1>
            <span className="products-count-badge">
              {products.length} items
            </span>
          </div>

          <p>Manage and organize your inventory</p>
        </div>

        <button
          type="button"
          className="products-add-btn"
          onClick={onAddProduct}
        >
          <Plus size={19} />
          <span>Add Product</span>
        </button>
      </div>

      <div className="products-overview">
        <div className="products-overview-card">
          <div className="products-overview-icon total">
            <Package size={20} />
          </div>

          <div>
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>

        <div className="products-overview-card">
          <div className="products-overview-icon available">
            <Package size={20} />
          </div>

          <div>
            <span>In Stock</span>
            <strong>{inStockCount}</strong>
          </div>
        </div>

        <div className="products-overview-card">
          <div className="products-overview-icon warning">
            <Package size={20} />
          </div>

          <div>
            <span>Low Stock</span>
            <strong>{lowStockCount}</strong>
          </div>
        </div>

        <div className="products-overview-card">
          <div className="products-overview-icon danger">
            <Package size={20} />
          </div>

          <div>
            <span>Out of Stock</span>
            <strong>{outOfStockCount}</strong>
          </div>
        </div>
      </div>

      <section className="products-filter-card">
        <div className="products-filter-heading">
          <div className="products-filter-heading-icon">
            <SlidersHorizontal size={18} />
          </div>

          <div>
            <h2>Find Products</h2>
            <p>Search, filter, and sort your inventory.</p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="products-reset-btn"
              onClick={clearFilters}
            >
              <X size={15} />
              Reset filters
            </button>
          )}
        </div>

        <div className="products-toolbar">
          <label className="products-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search by product name or category..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />

            {search && (
              <button
                type="button"
                className="products-clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </label>

          <label className="products-select">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <ChevronDown size={16} />
          </label>

          <label className="products-select">
            <select
              value={stockStatus}
              onChange={(event) => setStockStatus(event.target.value)}
              aria-label="Filter by stock status"
            >
              <option value="all">All Stock Status</option>
              <option value="in">In Stock</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>

            <ChevronDown size={16} />
          </label>

          <label className="products-select products-sort">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort products"
            >
              <option value="best-selling">Best-Selling</option>
              <option value="name">Name: A to Z</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock-low">Stock: Low to High</option>
              <option value="stock-high">Stock: High to Low</option>
            </select>

            <ChevronDown size={16} />
          </label>
        </div>
      </section>

      <div className="products-results-info">
        <div>
          <h2>All Products</h2>
          <p>
            Showing{" "}
            <strong>{filteredProducts.length}</strong>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

        <span className="products-results-label">
          {filteredProducts.length} results
        </span>
      </div>

      <section className="products-table-card">
        <div className="products-table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th>SOLD</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const status = getStockStatus(product);

                return (
                  <tr key={product.id}>
                    <td>
                      <div className="products-name-cell">
                        <div className="products-image">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <Package size={24} />
                          )}
                        </div>

                        <div className="products-name-details">
                          <span className="products-name">
                            {product.name}
                          </span>

                          <span className="products-id">
                            ID: {product.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`products-category products-category-${String(
                          product.category || "other"
                        )
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")}`}
                      >
                        {product.category || "Uncategorized"}
                      </span>
                    </td>

                    <td className="products-price">
                      {formatPrice(product.price)}
                    </td>

                    <td>
                      <span className="products-stock-number">
                        {Number(product.stock || 0)}
                      </span>
                    </td>

                    <td>
                      <span className={`products-status ${status}`}>
                        <span className="products-status-dot" />

                        {status === "in" && "In Stock"}
                        {status === "low" && "Low Stock"}
                        {status === "out" && "Out of Stock"}
                      </span>
                    </td>

                    <td>
                      <span className="products-sold">
                        {Number(product.sold30 || 0)}
                      </span>
                    </td>

                    <td>
                      <div className="products-actions">
                        <button
                          type="button"
                          className="products-action-btn edit"
                          title={`Edit ${product.name}`}
                          aria-label={`Edit ${product.name}`}
                          onClick={() => openEditProduct(product)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className={`products-action-btn batch ${
                            product.batches?.length > 0
                              ? "has-batches"
                              : "no-batches"
                          }`}
                          title={`Manage batches for ${product.name}`}
                          aria-label={`Manage batches for ${product.name}`}
                          onClick={() => openBatchManager(product)}
                        >
                          <Layers size={17} />
                        </button>

                        <button
                          type="button"
                          className="products-action-btn delete"
                          title={`Delete ${product.name}`}
                          aria-label={`Delete ${product.name}`}
                          onClick={() => onDeleteProduct?.(product)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="products-empty">
                    <div className="products-empty-icon">
                      <Package size={30} />
                    </div>

                    <strong>No products found</strong>

                    <span>
                      Try a different search term or change your filters.
                    </span>

                    <button
                      type="button"
                      onClick={clearFilters}
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="products-table-footer">
          <span>
            Displaying all {filteredProducts.length} matching products
          </span>

          <span className="products-footer-status">
            <span />
            Inventory updated
          </span>
        </div>
      </section>

      {showBatchManager && selectedProduct && (
        <div
          className="batch-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBatchManager();
            }
          }}
        >
          <section
            className="batch-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="batch-modal-title"
          >
            <div className="batch-modal-heading">
              <div>
                <span className="batch-modal-eyebrow">
                  PRODUCT INVENTORY
                </span>

                <h2 id="batch-modal-title">Manage Batches</h2>

                <p>
                  {selectedProduct.name} ·{" "}
                  {Number(selectedProduct.stock || 0)} units in stock
                </p>
              </div>

              <button
                type="button"
                className="batch-modal-close"
                onClick={closeBatchManager}
                aria-label="Close batch manager"
              >
                <X size={20} />
              </button>
            </div>

            <div className="batch-modal-content">
              <div className="batch-list-heading">
                <div>
                  <h3>Existing batches</h3>
                  <p>
                    Each batch keeps its own purchase price, selling price
                    and optional expiry date.
                  </p>
                </div>

                <span className="batch-count">
                  {(selectedProduct.batches || []).length} batches
                </span>
              </div>

              {(selectedProduct.batches || []).length > 0 ? (
                <div className="batch-list">
                  {(selectedProduct.batches || []).map((batch) => {
                    const expiryStatus = getExpiryStatus(batch);

                    return (
                      <article className="batch-item" key={batch.id}>
                        <div className="batch-item-top">
                          <div>
                            <strong>{batch.id}</strong>

                            {batch.isOpeningBatch && (
                              <span className="batch-opening-label">
                                Opening stock
                              </span>
                            )}
                          </div>

                          <div className="batch-item-actions">
                            <button
                              type="button"
                              onClick={() => handleEditBatch(batch)}
                              aria-label={`Edit ${batch.id}`}
                              title="Edit batch"
                            >
                              <Pencil size={15} />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteBatch(batch)}
                              aria-label={`Delete ${batch.id}`}
                              title="Delete batch"
                              disabled={batch.isOpeningBatch}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div className="batch-item-grid">
                          <div>
                            <span>Remaining</span>
                            <strong>
                              {Number(batch.remainingQuantity || 0)} units
                            </strong>
                          </div>

                          <div>
                            <span>Purchase price</span>
                            <strong>
                              {formatPrice(batch.purchasePrice)}
                            </strong>
                          </div>

                          <div>
                            <span>Selling price</span>
                            <strong>
                              {formatPrice(batch.sellingPrice)}
                            </strong>
                          </div>

                          <div>
                            <span>Purchase date</span>
                            <strong>
                              {batch.purchaseDate || "Not recorded"}
                            </strong>
                          </div>

                          <div>
                            <span>Supplier</span>
                            <strong>
                              {batch.supplier || "Not specified"}
                            </strong>
                          </div>

                          <div>
                            <span>Expiry</span>
                            <strong>
                              {batch.expiryDate || "Not applicable"}
                            </strong>
                          </div>
                        </div>

                        <span
                          className={`batch-expiry-status ${expiryStatus
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >
                          {expiryStatus}
                        </span>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="batch-empty-state">
                  <Layers size={25} />
                  <strong>No batches added yet</strong>

                  <span>
                    Add a batch when new stock arrives. Your current stock
                    will be saved as an opening batch automatically.
                  </span>
                </div>
              )}

              <form className="batch-form" onSubmit={handleSaveBatch}>
                <div className="batch-form-heading">
                  <div>
                    <h3>
                      {editingBatchId ? "Edit batch" : "Add new batch"}
                    </h3>

                    <p>
                      Expiry date is optional. Leave it blank for products
                      that do not expire.
                    </p>
                  </div>

                  {editingBatchId && (
                    <button
                      type="button"
                      className="batch-cancel-edit"
                      onClick={() => {
                        setEditingBatchId(null);
                        setBatchForm({ ...emptyBatchForm });
                      }}
                    >
                      Cancel edit
                    </button>
                  )}
                </div>

                <div className="batch-form-grid">
                  <label>
                    Quantity received
                    <input
                      name="quantityReceived"
                      type="number"
                      min="1"
                      step="1"
                      value={batchForm.quantityReceived}
                      onChange={handleBatchFormChange}
                      required
                    />
                  </label>

                  <label>
                    Remaining quantity
                    <input
                      name="remainingQuantity"
                      type="number"
                      min="0"
                      step="1"
                      value={batchForm.remainingQuantity}
                      onChange={handleBatchFormChange}
                      required
                    />
                  </label>

                  <label>
                    Purchase price (₹)
                    <input
                      name="purchasePrice"
                      type="number"
                      min="0"
                      step="0.01"
                      value={batchForm.purchasePrice}
                      onChange={handleBatchFormChange}
                      required
                    />
                  </label>

                  <label>
                    Selling price (₹)
                    <input
                      name="sellingPrice"
                      type="number"
                      min="0"
                      step="0.01"
                      value={batchForm.sellingPrice}
                      onChange={handleBatchFormChange}
                      required
                    />
                  </label>

                  <label>
                    Purchase date
                    <input
                      name="purchaseDate"
                      type="date"
                      value={batchForm.purchaseDate}
                      onChange={handleBatchFormChange}
                    />
                  </label>

                  <label>
                    Supplier (optional)
                    <input
                      name="supplier"
                      type="text"
                      placeholder="Supplier name"
                      value={batchForm.supplier}
                      onChange={handleBatchFormChange}
                    />
                  </label>

                  <label className="batch-expiry-field">
                    Expiry date (optional)
                    <input
                      name="expiryDate"
                      type="date"
                      value={batchForm.expiryDate}
                      onChange={handleBatchFormChange}
                    />
                  </label>
                </div>

                <div className="batch-form-footer">
                  <span>
                    <CalendarDays size={15} />
                    No expiry date = Not applicable
                  </span>

                  <button
                    type="submit"
                    className="products-add-btn"
                  >
                    <Plus size={17} />
                    {editingBatchId ? "Save changes" : "Add batch"}
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      )}

      {editingProduct && (
        <div
          className="edit-product-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEditProduct();
          }}
        >
          <section
            className="edit-product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-product-title"
          >
            <div className="edit-product-header">
              <div>
                <span>PRODUCT MANAGEMENT</span>
                <h2 id="edit-product-title">Edit Product</h2>
                <p>Update the details of your existing product.</p>
              </div>
              <button type="button" onClick={closeEditProduct} aria-label="Close edit product">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSaveProductEdit}>
              <div className="edit-product-body">
                <div className="edit-image-section">
                  <label>Product Image</label>
                  <div className="edit-image-preview">
                    {editForm.image ? (
                      <img src={editForm.image} alt={`${editForm.name || "Product"} preview`} />
                    ) : (
                      <Package size={45} />
                    )}
                  </div>

                  <label className="edit-image-upload">
                    <Pencil size={16} />
                    Change Image
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      hidden
                      onChange={handleEditImage}
                    />
                  </label>

                  {editForm.image && (
                    <button
                      type="button"
                      className="edit-remove-image"
                      onClick={() => setEditForm((current) => ({ ...current, image: "" }))}
                    >
                      Remove image
                    </button>
                  )}
                  <small>JPG, PNG or WEBP · Maximum 2MB</small>
                </div>

                <div className="edit-fields">
                  <label>
                    Product Name *
                    <input
                      name="name"
                      type="text"
                      value={editForm.name}
                      onChange={handleEditChange}
                      maxLength={100}
                      required
                    />
                  </label>

                  <label>
                    Description
                    <textarea
                      name="description"
                      value={editForm.description}
                      onChange={handleEditChange}
                      rows="3"
                      maxLength={500}
                    />
                  </label>

                  <label>
                    Category *
                    <input
                      name="category"
                      type="text"
                      value={editForm.category}
                      onChange={handleEditChange}
                      list="edit-product-categories"
                      required
                    />
                    <datalist id="edit-product-categories">
                      {categories.map((item) => (
                        <option key={item} value={item} />
                      ))}
                    </datalist>
                  </label>

                  <div className="edit-fields-row">
                    <label>
                      Selling Price (₹) *
                      <input
                        name="price"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={editForm.price}
                        onChange={handleEditChange}
                        required
                      />
                    </label>

                    <label>
                      Minimum Stock Level *
                      <input
                        name="minStock"
                        type="number"
                        min="0"
                        step="1"
                        value={editForm.minStock}
                        onChange={handleEditChange}
                        required
                      />
                    </label>
                  </div>

                  <div className="edit-batch-notice">
                    <Layers size={17} />
                    <span>
                      Existing batch quantities, purchase prices and expiry dates will be preserved.
                    </span>
                  </div>
                </div>
              </div>

              <div className="edit-product-footer">
                <button type="button" className="edit-cancel-btn" onClick={closeEditProduct}>
                  Cancel
                </button>
                <button type="submit" className="edit-save-btn">
                  Save Changes
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

export default Products;
