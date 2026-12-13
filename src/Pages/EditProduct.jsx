
import { useState } from "react";
import {
  ArrowLeft, ImagePlus, RefreshCw, Trash2,
  Save, X, Eye, Package, TrendingUp
} from "lucide-react";
import "./AddProduct.css";

function EditProduct({ product, onCancel, onSave }) {
  const categories = JSON.parse(
    localStorage.getItem("smartshelf_categories")
  ) || [
    "Food & Beverages",
    "Household",
    "Personal Care",
    "Electronics",
    "Stationery"
  ];

  const [form, setForm] = useState({
    name: product.name || "",
    description: product.description || "",
    category: product.category || "",
    sellingPrice: product.sellingPrice ?? "",
    minStock: product.minStock ?? 0
  });

  const [image, setImage] = useState(product.image || "");

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const sellingPrice = Number(form.sellingPrice) || 0;

  const firstBatch = product.batches?.[0];
  const purchasePrice = Number(firstBatch?.purchasePrice) || 0;

  const profit = sellingPrice - purchasePrice;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.category ||
        !form.sellingPrice || sellingPrice <= 0) {
      alert("Please enter valid product details.");
      return;
    }

    const updatedProduct = {
      ...product,
      name: form.name.trim(),
      description: form.description,
      category: form.category,
      sellingPrice,
      minStock: Number(form.minStock) || 0,
      image,

      // Preserve all existing batches.
      batches: product.batches || []
    };

    const products = JSON.parse(
      localStorage.getItem("smartshelf_products")
    ) || [];

    const updatedProducts = products.map(p =>
      p.id === product.id ? updatedProduct : p
    );

    localStorage.setItem(
      "smartshelf_products",
      JSON.stringify(updatedProducts)
    );

    onSave(updatedProduct);
  };

  return (
    <div className="add-product-page">

      <div className="add-product-heading">
        <button
          className="back-btn"
          type="button"
          onClick={onCancel}
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1>Edit Product</h1>
          <p>Update existing product details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="product-layout">

          <div className="product-main">

            <div className="product-details-card">

              <div className="image-section">
                <h3>Product Image</h3>

                <div className="image-preview-box">
                  {image ? (
                    <img src={image} alt={form.name} />
                  ) : (
                    <div className="image-placeholder">
                      <ImagePlus size={38} />
                      <span>No image selected</span>
                    </div>
                  )}
                </div>

                <div className="image-actions">
                  <label className="upload-btn">
                    <RefreshCw size={17} />
                    Replace Image
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImage}
                      hidden
                    />
                  </label>

                  {image && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => setImage("")}
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  )}
                </div>

                <small>JPG, PNG, WEBP · Maximum 2MB</small>
              </div>

              <div className="product-fields">

                <div className="field">
                  <label>Product Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="field">
                  <label>Description (Optional)</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={updateField}
                    rows="3"
                  />
                </div>

                <div className="field">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select category</option>

                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="two-fields">

                  <div className="field">
                    <label>Selling Price (₹) *</label>
                    <input
                      type="number"
                      name="sellingPrice"
                      min="0.01"
                      step="0.01"
                      value={form.sellingPrice}
                      onChange={updateField}
                      required
                    />
                    <small>Price charged to customers</small>
                  </div>

                  <div className="field">
                    <label>Minimum Stock Level</label>
                    <input
                      type="number"
                      name="minStock"
                      min="0"
                      value={form.minStock}
                      onChange={updateField}
                    />
                    <small>Alert when stock is low</small>
                  </div>

                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn">
                <Save size={18} />
                Save Changes
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={onCancel}
              >
                <X size={18} />
                Cancel
              </button>
            </div>

          </div>

          <aside className="product-preview-card">

            <h3>
              <Eye size={21} />
              Product Preview
            </h3>

            <div className="large-preview">
              {image ? (
                <img src={image} alt={form.name} />
              ) : (
                <Package size={65} />
              )}
            </div>

            <h2>{form.name || "Product Name"}</h2>

            <span className="category-tag">
              {form.category || "Category"}
            </span>

            <div className="preview-price-row">
              <strong>₹{sellingPrice.toFixed(2)}</strong>
              <span className={
                product.stock > 0 ? "in-stock" : "out-stock"
              }>
                {product.stock > 0 ? "In Stock" : "No Stock"}
              </span>
            </div>

            <hr />

            <h4>
              <Package size={19} />
              Existing Batch Information
            </h4>

            <div className="batch-info">
              <p>Available Stock: {product.stock} units</p>
              <p>Purchase Price: ₹{purchasePrice.toFixed(2)} per unit</p>
              <p>Number of Batches: {product.batches?.length || 0}</p>
            </div>

            <div className="profit-box">
              <h4>
                <TrendingUp size={18} />
                Expected Profit per Unit
              </h4>

              <strong className={
                profit < 0 ? "negative-profit" : ""
              }>
                ₹{profit.toFixed(2)}
              </strong>

              <small>
                Selling Price − First Batch Purchase Price
              </small>
            </div>

          </aside>

        </div>
      </form>
    </div>
  );
}

export default EditProduct;
