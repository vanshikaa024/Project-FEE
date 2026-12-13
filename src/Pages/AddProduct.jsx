
import { useState, useEffect } from "react";
import {
  ArrowLeft, ImagePlus, RefreshCw, Trash2, Plus,
  Eye, Package, CalendarDays, Save, X, TrendingUp
} from "lucide-react";

const defaultCategories = [
  "Food & Beverages",
  "Household",
  "Personal Care",
  "Electronics",
  "Stationery"
];

const suppliers = [
  "ABC Wholesale",
  "XYZ Distributors",
  "Local Supplier"
];

function AddProduct({ onCancel, onSave }) {
  const [categories, setCategories] = useState(() => {
    return JSON.parse(localStorage.getItem("smartshelf_categories"))
      || defaultCategories;
  });

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    sellingPrice: "",
    minStock: "",
    quantity: "",
    purchasePrice: "",
    supplier: "",
    purchaseDate: new Date().toISOString().slice(0, 10),
    expiryDate: ""
  });

  const [image, setImage] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [showCategoryInput, setShowCategoryInput] = useState(false);

  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("smartshelf_products")) || [];
  });

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const addCategory = () => {
    const category = newCategory.trim();

    if (!category) return;

    if (categories.some(c => c.toLowerCase() === category.toLowerCase())) {
      alert("Category already exists.");
      return;
    }

    const updated = [...categories, category];

    setCategories(updated);
    localStorage.setItem("smartshelf_categories", JSON.stringify(updated));

    setForm(prev => ({ ...prev, category }));
    setNewCategory("");
    setShowCategoryInput(false);
  };

  const sellingPrice = Number(form.sellingPrice) || 0;
  const purchasePrice = Number(form.purchasePrice) || 0;
  const profit = sellingPrice - purchasePrice;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.category ||
        !form.sellingPrice || !form.quantity ||
        !form.purchasePrice || !form.purchaseDate) {
      alert("Please fill all required fields.");
      return;
    }

    if (sellingPrice <= 0 || purchasePrice <= 0 ||
        Number(form.quantity) <= 0) {
      alert("Prices and quantity must be greater than zero.");
      return;
    }

    if (form.expiryDate && form.expiryDate < form.purchaseDate) {
      alert("Expiry date cannot be before purchase date.");
      return;
    }

    const product = {
      id: Date.now(),
      name: form.name.trim(),
      description: form.description,
      category: form.category,
      image,
      sellingPrice,
      minStock: Number(form.minStock) || 0,
      stock: Number(form.quantity),
      batches: [
        {
          batchId: Date.now(),
          quantity: Number(form.quantity),
          remainingQuantity: Number(form.quantity),
          purchasePrice,
          supplier: form.supplier,
          purchaseDate: form.purchaseDate,
          expiryDate: form.expiryDate || null
        }
      ]
    };

    const updatedProducts = [...products, product];

    localStorage.setItem(
      "smartshelf_products",
      JSON.stringify(updatedProducts)
    );

    setProducts(updatedProducts);

    if (onSave) {
      onSave(product);
    } else {
      alert("Product added successfully!");
      setForm({
        name: "",
        description: "",
        category: "",
        sellingPrice: "",
        minStock: "",
        quantity: "",
        purchasePrice: "",
        supplier: "",
        purchaseDate: new Date().toISOString().slice(0, 10),
        expiryDate: ""
      });
      setImage("");
    }
  };

  return (
    <div className="add-product-page">

      <div className="add-product-heading">
        <button className="back-btn" onClick={onCancel}>
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1>Add Product</h1>
          <p>Add a new product to your inventory</p>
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
                    <img src={image} alt="Product preview" />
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
                    {image ? "Replace" : "Upload Image"}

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
                    placeholder="Enter product name"
                    required
                  />
                </div>

                <div className="field">
                  <label>Description (Optional)</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={updateField}
                    placeholder="Enter product description"
                    rows="3"
                  />
                </div>

                <div className="field">
                  <label>Category *</label>

                  <div className="category-row">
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

                    <button
                      type="button"
                      className="new-category-btn"
                      onClick={() => setShowCategoryInput(!showCategoryInput)}
                    >
                      <Plus size={16} />
                      Add New
                    </button>
                  </div>

                  {showCategoryInput && (
                    <div className="new-category-input">
                      <input
                        value={newCategory}
                        onChange={e => setNewCategory(e.target.value)}
                        placeholder="Enter category name"
                      />
                      <button type="button" onClick={addCategory}>
                        Add
                      </button>
                    </div>
                  )}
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
                      placeholder="0.00"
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
                      placeholder="10"
                    />
                    <small>Alert when stock is low</small>
                  </div>
                </div>

              </div>
            </div>

            <div className="batch-card">
              <h3>
                <Package size={22} />
                Initial Stock & Batch Details
              </h3>

              <div className="three-fields">

                <div className="field">
                  <label>Stock Quantity *</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    value={form.quantity}
                    onChange={updateField}
                    placeholder="100"
                    required
                  />
                  <small>Initial stock quantity</small>
                </div>

                <div className="field">
                  <label>Purchase Price (₹) *</label>
                  <input
                    type="number"
                    name="purchasePrice"
                    min="0.01"
                    step="0.01"
                    value={form.purchasePrice}
                    onChange={updateField}
                    placeholder="0.00"
                    required
                  />
                  <small>Price paid to supplier</small>
                </div>

                <div className="field">
                  <label>Supplier</label>
                  <select
                    name="supplier"
                    value={form.supplier}
                    onChange={updateField}
                  >
                    <option value="">Select supplier</option>
                    {suppliers.map(supplier => (
                      <option key={supplier} value={supplier}>
                        {supplier}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="three-fields date-fields">

                <div className="field">
                  <label>Purchase Date *</label>
                  <input
                    type="date"
                    name="purchaseDate"
                    value={form.purchaseDate}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="field">
                  <label>Expiry Date (Optional)</label>
                  <input
                    type="date"
                    name="expiryDate"
                    min={form.purchaseDate}
                    value={form.expiryDate}
                    onChange={updateField}
                  />
                </div>

                <div className="expiry-note">
                  <CalendarDays size={20} />
                  Expiry date is optional for non-perishable products.
                </div>

              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn">
                <Save size={18} />
                Save Product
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
                <img src={image} alt="Product" />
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
                Number(form.quantity) > 0 ? "in-stock" : "out-stock"
              }>
                {Number(form.quantity) > 0 ? "In Stock" : "No Stock"}
              </span>
            </div>

            <hr />

            <h4>
              <Package size={19} />
              Batch Information
            </h4>

            <div className="batch-info">
              <p>Quantity: {form.quantity || 0} units</p>
              <p>Purchase Price: ₹{purchasePrice.toFixed(2)} per unit</p>
              <p>Supplier: {form.supplier || "Not selected"}</p>
              <p>Purchase Date: {form.purchaseDate || "—"}</p>
              <p>Expiry Date: {form.expiryDate || "—"}</p>
            </div>

            <div className="profit-box">
              <h4>
                <TrendingUp size={18} />
                Expected Profit per Unit
              </h4>

              <strong className={profit < 0 ? "negative-profit" : ""}>
                ₹{profit.toFixed(2)}
              </strong>

              <small>
                (₹{sellingPrice.toFixed(2)} − ₹{purchasePrice.toFixed(2)})
              </small>
            </div>

          </aside>

        </div>
      </form>
    </div>
  );
}

export default AddProduct;
