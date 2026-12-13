import "./App.css";
import "./index.css";

import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router";

import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import Login from "./Components/Login";

import Dashboard from "./Pages/Dashboard";
import Products from "./Pages/Products";
import AddProduct from "./Pages/AddProduct";
import LowStock from "./Pages/LowStock";
import Orders from "./Pages/Orders";
import Analytics from "./Pages/Analytics";
import Notifications from "./Pages/Notifications";



/* =====================================================
   PRODUCT IMAGE LINKS
   ===================================================== */

const productImages = {
  "Wireless Mouse":
    "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",

  Keyboard:
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",

  "A4 Notebook":
    "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85",

  "USB-C Cable":
    "https://tse3.mm.bing.net/th/id/OIP.xGSBuzqLQUhYFZB5sentCQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",

  "Ergonomic Desk Chair":
    "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=900&q=85",

  "Mechanical Pencil":
    "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=85",

  "27-inch 4K Monitor":
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",

  "Sticky Notes Pack":
    "https://images.unsplash.com/photo-1586282391129-76a6df230234?auto=format&fit=crop&w=900&q=85",

  "Noise Cancelling Headphones":
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",

  "Adjustable Laptop Stand":
    "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/311004_tsbrye.png",

  "Bluetooth Speaker":
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",

  "Desk Organizer":
    "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=85",
};

/* =====================================================
   DEFAULT PRODUCTS
   ===================================================== */

const defaultProducts = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 599,
    costPrice: 350,
    stock: 5,
    minStock: 10,
    sold30: 45,
    condition: "Good",
    image: productImages["Wireless Mouse"],
  },

  {
    id: 2,
    name: "Keyboard",
    category: "Electronics",
    price: 999,
    costPrice: 650,
    stock: 25,
    minStock: 10,
    sold30: 38,
    condition: "Good",
    image: productImages["Keyboard"],
  },

  {
    id: 3,
    name: "A4 Notebook",
    category: "Stationery",
    price: 80,
    costPrice: 45,
    stock: 7,
    minStock: 10,
    sold30: 24,
    condition: "Good",
    image: productImages["A4 Notebook"],
  },

  {
    id: 4,
    name: "USB-C Cable",
    category: "Accessories",
    price: 299,
    costPrice: 160,
    stock: 3,
    minStock: 8,
    sold30: 32,
    condition: "Good",
    image: productImages["USB-C Cable"],
  },

  {
    id: 5,
    name: "Ergonomic Desk Chair",
    category: "Furniture",
    price: 7499,
    costPrice: 5200,
    stock: 12,
    minStock: 5,
    sold30: 6,
    condition: "Good",
    image: productImages["Ergonomic Desk Chair"],
  },

  {
    id: 6,
    name: "Mechanical Pencil",
    category: "Stationery",
    price: 45,
    costPrice: 20,
    stock: 40,
    minStock: 10,
    sold30: 26,
    condition: "Good",
    image: productImages["Mechanical Pencil"],
  },

  {
    id: 7,
    name: "27-inch 4K Monitor",
    category: "Electronics",
    price: 18999,
    costPrice: 14500,
    stock: 8,
    minStock: 5,
    sold30: 12,
    condition: "Good",
    image: productImages["27-inch 4K Monitor"],
  },

  {
    id: 8,
    name: "Sticky Notes Pack",
    category: "Stationery",
    price: 120,
    costPrice: 65,
    stock: 48,
    minStock: 15,
    sold30: 18,
    condition: "Good",
    image: productImages["Sticky Notes Pack"],
  },

  {
    id: 9,
    name: "Noise Cancelling Headphones",
    category: "Electronics",
    price: 4999,
    costPrice: 3200,
    stock: 4,
    minStock: 8,
    sold30: 28,
    condition: "Good",
    image: productImages["Noise Cancelling Headphones"],
  },

  {
    id: 10,
    name: "Adjustable Laptop Stand",
    category: "Accessories",
    price: 1299,
    costPrice: 750,
    stock: 18,
    minStock: 8,
    sold30: 13,
    condition: "Good",
    image: productImages["Adjustable Laptop Stand"],
  },

  {
    id: 11,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 2199,
    costPrice: 1400,
    stock: 15,
    minStock: 7,
    sold30: 15,
    condition: "Good",
    image: productImages["Bluetooth Speaker"],
  },

  {
    id: 12,
    name: "Desk Organizer",
    category: "Furniture",
    price: 899,
    costPrice: 500,
    stock: 35,
    minStock: 8,
    sold30: 9,
    condition: "Good",
    image: productImages["Desk Organizer"],
  },
];


/* =====================================================
   PRODUCT DATA VERSION

   Forces the app to discard an older product dataset once
   when the product definitions are updated. This prevents
   localhost from continuing to display stale products.
   ===================================================== */
const PRODUCT_DATA_VERSION = "2026-09-13-v1";
const PRODUCT_DATA_VERSION_KEY = "smartshelf_products_version";


/* =====================================================
   SAFE LOCAL STORAGE READER
   ===================================================== */

function readStorage(key, fallback) {
  try {
    const saved =
      localStorage.getItem(key);

    if (!saved) {
      return fallback;
    }

    return JSON.parse(saved);

  } catch {
    return fallback;
  }
}


/* =====================================================
   DEMO DATE
   ===================================================== */

function demoDate(daysAgo) {
  const date =
    new Date();

  date.setDate(
    date.getDate() - daysAgo
  );

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}


/* =====================================================
   DEMO ORDERS
   These are historical demo sales.
   They are NOT deducted from current stock.
   ===================================================== */

function makeDemoOrders() {
  return [
    {
      id: "ORD-1001",
      productId: 2,
      productName: "Keyboard",
      quantity: 2,
      total: 1998,
      cost: 1300,
      profit: 698,
      date: demoDate(5),
    },

    {
      id: "ORD-1002",
      productId: 1,
      productName: "Wireless Mouse",
      quantity: 3,
      total: 1797,
      cost: 1050,
      profit: 747,
      date: demoDate(4),
    },

    {
      id: "ORD-1003",
      productId: 4,
      productName: "USB-C Cable",
      quantity: 5,
      total: 1495,
      cost: 800,
      profit: 695,
      date: demoDate(3),
    },

    {
      id: "ORD-1004",
      productId: 9,
      productName: "Noise Cancelling Headphones",
      quantity: 2,
      total: 9998,
      cost: 6400,
      profit: 3598,
      date: demoDate(2),
    },

    {
      id: "ORD-1005",
      productId: 7,
      productName: "27-inch 4K Monitor",
      quantity: 1,
      total: 18999,
      cost: 14500,
      profit: 4499,
      date: demoDate(1),
    },

    {
      id: "ORD-1006",
      productId: 6,
      productName: "Mechanical Pencil",
      quantity: 12,
      total: 540,
      cost: 240,
      profit: 300,
      date: demoDate(0),
    },
  ];
}


/* =====================================================
   DEMO ACTIVITIES
   ===================================================== */

const demoActivities = [
  {
    id: "demo-activity-1",
    message:
      "Order ORD-1001 completed for Keyboard.",
    type: "success",
    time: demoDate(5),
  },

  {
    id: "demo-activity-2",
    message:
      "Wireless Mouse is below its minimum stock level.",
    type: "warning",
    time: demoDate(4),
  },

  {
    id: "demo-activity-3",
    message:
      "Order ORD-1004 completed for Noise Cancelling Headphones.",
    type: "success",
    time: demoDate(2),
  },

  {
    id: "demo-activity-4",
    message:
      "27-inch 4K Monitor sale recorded.",
    type: "success",
    time: demoDate(1),
  },
];


/* =====================================================
   MAIN APPLICATION
   ===================================================== */

function SmartShelfApp() {

  const navigate = useNavigate();
  const location = useLocation();

  /* ===================================================
     APPEARANCE: LIGHT / DARK MODE
     =================================================== */
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("smartshelf_theme");
    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("smartshelf_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === "light" ? "dark" : "light");
  };


  /* ===================================================
     LOGIN
     =================================================== */

  const [isLoggedIn, setIsLoggedIn] =
    useState(
      () =>
        localStorage.getItem(
          "smartshelf_user"
        ) !== null
    );


  const [user, setUser] =
    useState(() =>
      readStorage(
        "smartshelf_user",
        null
      )
    );

  /* ===================================================
     PRODUCTS
     =================================================== */

  const [products, setProducts] =
    useState(() => {

      const saved =
        readStorage(
          "smartshelf_products",
          null
        );

      const savedVersion =
        localStorage.getItem(
          PRODUCT_DATA_VERSION_KEY
        );

      /*
        IMPORTANT:
        If the stored product data belongs to an older
        version, load the current defaultProducts.
        This removes the old product list that was causing
        localhost and the updated app to show different data.
      */
      if (
        savedVersion !== PRODUCT_DATA_VERSION ||
        !Array.isArray(saved) ||
        saved.length === 0
      ) {
        localStorage.setItem(
          PRODUCT_DATA_VERSION_KEY,
          PRODUCT_DATA_VERSION
        );

        return defaultProducts;
      }

      /*
        Keep the user's saved stock/price values, but always
        match records by name first and always use the correct
        image for the product name.
      */
      return saved.map((product, index) => {
        const matchingDefault =
          defaultProducts.find(
            (item) => item.name === product.name
          ) ||
          defaultProducts.find(
            (item) => item.id === product.id
          ) ||
          defaultProducts[index % defaultProducts.length];

        return {
          ...matchingDefault,
          ...product,
          price: Number(
            product.price ?? matchingDefault?.price ?? 0
          ),
          costPrice: Number(
            product.costPrice ?? matchingDefault?.costPrice ?? 0
          ),
          stock: Number(product.stock ?? 0),
          minStock: Number(
            product.minStock ?? matchingDefault?.minStock ?? 0
          ),
          sold30: Number(
            product.sold30 ?? matchingDefault?.sold30 ?? 0
          ),
          batches: Array.isArray(product.batches) ? product.batches : [],
          condition:
            product.condition ||
            matchingDefault?.condition ||
            "Good",
          image:
            productImages[product.name] ||
            matchingDefault?.image ||
            product.image ||
            "",
        };
      });

    });

  /* ===================================================
     CRITICAL INVENTORY ALERT
     Only shows on Low Stock; returns on refresh until dismissed.
     =================================================== */

  const [showInventoryAlert, setShowInventoryAlert] = useState(false);

  const criticalProduct = [...products].filter((product) => {
    const stock = Number(product.stock || 0);
    const minimum = Number(product.minStock || 0);
    return stock === 0 || (minimum > 0 && stock < minimum);
  }).sort((a, b) => {
    const stockA = Number(a.stock || 0);
    const stockB = Number(b.stock || 0);
    if (stockA === 0 && stockB !== 0) return -1;
    if (stockB === 0 && stockA !== 0) return 1;

    const minA = Number(a.minStock || 0);
    const minB = Number(b.minStock || 0);
    const ratioA = minA > 0 ? stockA / minA : 1;
    const ratioB = minB > 0 ? stockB / minB : 1;
    return ratioA - ratioB;
  })[0] || null;

  const dismissInventoryAlert = () => {
    localStorage.setItem("smartshelf_inventory_alert_dismissed", "true");
    setShowInventoryAlert(false);
  };

  useEffect(() => {
    const wasDismissed =
      localStorage.getItem("smartshelf_inventory_alert_dismissed") === "true";

    const shouldShow =
      isLoggedIn &&
      location.pathname === "/low-stock" &&
      Boolean(criticalProduct) &&
      !wasDismissed;

    setShowInventoryAlert(shouldShow);
  }, [
    isLoggedIn,
    location.pathname,
    criticalProduct?.id,
    criticalProduct?.stock,
    criticalProduct?.minStock,
  ]);

  /* ===================================================
     ORDERS
     =================================================== */

  const [orders, setOrders] =
    useState(() => {

      const saved =
        readStorage(
          "smartshelf_orders",
          null
        );


      /*
        If there are no saved orders,
        automatically load demo orders.
      */

      if (
        !Array.isArray(saved) ||
        saved.length === 0
      ) {

        return makeDemoOrders();

      }


      return saved;

    });


  /* ===================================================
     ACTIVITIES
     =================================================== */

  const [activities, setActivities] =
    useState(() => {

      const saved =
        readStorage(
          "smartshelf_activities",
          null
        );


      if (
        !Array.isArray(saved) ||
        saved.length === 0
      ) {

        return demoActivities;

      }


      return saved;

    });


  /* ===================================================
     SEARCH
     =================================================== */

  const [searchTerm, setSearchTerm] =
    useState("");


  /* ===================================================
     SIDEBAR
     =================================================== */

  const [sidebarOpen, setSidebarOpen] =
    useState(true);


  /* ===================================================
     SAVE PRODUCTS
     =================================================== */

  useEffect(() => {

    localStorage.setItem(
      "smartshelf_products",
      JSON.stringify(products)
    );

    localStorage.setItem(
      PRODUCT_DATA_VERSION_KEY,
      PRODUCT_DATA_VERSION
    );

  }, [products]);


  /* ===================================================
     SAVE ORDERS
     =================================================== */

  useEffect(() => {

    localStorage.setItem(
      "smartshelf_orders",
      JSON.stringify(orders)
    );

  }, [orders]);


  /* ===================================================
     SAVE ACTIVITIES
     =================================================== */

  useEffect(() => {

    localStorage.setItem(
      "smartshelf_activities",
      JSON.stringify(activities)
    );

  }, [activities]);


  /* ===================================================
     LOGIN
     =================================================== */

  const handleLogin =
    (email) => {

      const userData = {

        name:
          "Manager",

        role:
          "Inventory Manager",

        email:
          email,

      };


      localStorage.setItem(
        "smartshelf_user",
        JSON.stringify(userData)
      );


      setUser(
        userData
      );


      setIsLoggedIn(
        true
      );


      /*
        Always go to Dashboard
        after successful login.
      */

      navigate(
        "/",
        {
          replace: true,
        }
      );

    };


  /* ===================================================
     LOGOUT
     =================================================== */

  const handleLogout =
    () => {

      /*
        Remove authentication.
      */

      localStorage.removeItem(
        "smartshelf_user"
      );


      setUser(null);

      setIsLoggedIn(false);

      setSearchTerm("");


      /*
        IMPORTANT:
        Change the browser URL too.

        This fixes:
        /orders → logout → still /orders
      */

      navigate(
        "/",
        {
          replace: true,
        }
      );

    };


  /* ===================================================
     ACTIVITY
     =================================================== */

  const addActivity =
    (
      message,
      type = "info"
    ) => {

      const activity = {

        id:
          Date.now(),

        message:
          message,

        type:
          type,

        time:
          new Date().toLocaleString(
            "en-IN",
            {
              dateStyle:
                "medium",

              timeStyle:
                "short",
            }
          ),

      };


      setActivities(
        (previous) => [

          activity,

          ...previous,

        ].slice(0, 30)
      );

    };


  /* ===================================================
     ADD PRODUCT
     =================================================== */

  const handleAddProduct =
    (newProduct) => {

      const product = {

        ...newProduct,

        id:
          Date.now(),

        price:
          Number(
            newProduct.price ||
              0
          ),

        costPrice:
          Number(
            newProduct.costPrice ||
              0
          ),

        stock:
          Number(
            newProduct.stock ||
              0
          ),

        minStock:
          Number(
            newProduct.minStock ||
              0
          ),

        sold30:
          0,

        condition:
          newProduct.condition ||
          "Good",

        image:
          newProduct.image ||
          "",

      };


      setProducts(
        (previous) => [

          product,

          ...previous,

        ]
      );


      addActivity(
        `${product.name} was added to the inventory.`,
        "success"
      );

    };


  /* ===================================================
     UPDATE PRODUCT BATCHES
     =================================================== */

  const handleUpdateBatches = (productId, batches) => {
    const validBatches = Array.isArray(batches) ? batches : [];

    setProducts((previous) =>
      previous.map((item) => {
        if (Number(item.id) !== Number(productId)) return item;

        const stock = validBatches.reduce(
          (total, batch) => total + Math.max(0, Number(batch.remainingQuantity || 0)),
          0
        );

        const latestBatch = [...validBatches].sort(
          (a, b) => new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0)
        )[0];

        return {
          ...item,
          batches: validBatches,
          stock,
          ...(latestBatch
            ? {
                price: Number(latestBatch.sellingPrice ?? item.price ?? 0),
                costPrice: Number(latestBatch.purchasePrice ?? item.costPrice ?? 0),
              }
            : {}),
        };
      })
    );
  };

  /* ===================================================
     EDIT PRODUCT
     =================================================== */

  const handleEditProduct = (product) => {
    if (!product) return;

    const name = window.prompt("Product name:", product.name);
    if (name === null) return;

    const priceInput = window.prompt("Selling price (₹):", String(product.price));
    if (priceInput === null) return;

    const isBatchTracked = Array.isArray(product.batches) && product.batches.length > 0;
    const stockInput = isBatchTracked
      ? String(product.stock)
      : window.prompt("Stock quantity:", String(product.stock));
    if (stockInput === null) return;

    const price = Number(priceInput);
    const stock = Number(stockInput);

    if (!name.trim() || !Number.isFinite(price) || price < 0 || !Number.isFinite(stock) || stock < 0) {
      window.alert("Please enter a valid product name, price, and stock quantity.");
      return;
    }

    setProducts((previous) =>
      previous.map((item) => {
        if (Number(item.id) !== Number(product.id)) return item;
        const batches = Array.isArray(item.batches) ? [...item.batches] : [];
        if (batches.length) {
          const latestIndex = batches.reduce((latest, batch, index) =>
            new Date(batch.purchaseDate || 0) >= new Date(batches[latest].purchaseDate || 0)
              ? index
              : latest, 0
          );
          batches[latestIndex] = { ...batches[latestIndex], sellingPrice: price };
        }
        return { ...item, name: name.trim(), price, stock, batches };
      })
    );

    addActivity(`${name.trim()} product details were updated.`, "success");
  };

  /* ===================================================
     DELETE PRODUCT
     =================================================== */

  const handleDeleteProduct = (product) => {
    if (!product) return;

    const confirmed = window.confirm(`Delete "${product.name}" from inventory?`);
    if (!confirmed) return;

    setProducts((previous) =>
      previous.filter((item) => Number(item.id) !== Number(product.id))
    );

    addActivity(`${product.name} was deleted from the inventory.`, "warning");
  };

  /* ===================================================
     CREATE SALE / ORDER
     =================================================== */

  const createOrder =
    (
      productId,
      quantity
    ) => {

      const numericProductId =
        Number(productId);

      const numericQuantity =
        Number(quantity);


      /* Validate quantity */

      if (
        !Number.isFinite(
          numericQuantity
        ) ||
        numericQuantity < 1
      ) {

        return {

          success:
            false,

          message:
            "Quantity must be at least 1.",

        };

      }


      /* Find product */

      const selectedProduct =
        products.find(
          (product) =>
            Number(product.id) ===
            numericProductId
        );


      if (
        !selectedProduct
      ) {

        return {

          success:
            false,

          message:
            "Product not found.",

        };

      }


      /* Available stock */

      const selectedBatches = Array.isArray(selectedProduct.batches)
        ? selectedProduct.batches
        : [];
      const todayForStock = new Date();
      todayForStock.setHours(0, 0, 0, 0);
      const availableStock = selectedBatches.length
        ? selectedBatches.reduce((total, batch) => {
            const expiry = batch.expiryDate
              ? new Date(`${batch.expiryDate}T00:00:00`)
              : null;
            const isExpired = expiry && expiry < todayForStock;
            return total + (isExpired ? 0 : Math.max(0, Number(batch.remainingQuantity || 0)));
          }, 0)
        : Number(selectedProduct.stock || 0);


      /* Prevent overselling */

      if (
        numericQuantity >
        availableStock
      ) {

        return {

          success:
            false,

          message:
            `Only ${availableStock} units are available.`,

        };

      }


      /* Calculate sale. Batch-tracked products use their own prices
         and consume stock by earliest expiry date (FEFO). */

      const productBatches = selectedBatches;

      let batchAllocations = [];
      let total = 0;
      let cost = 0;

      if (productBatches.length) {
        let unitsToAllocate = numericQuantity;
        const orderedBatches = [...productBatches].sort((a, b) => {
          const expiryA = a.expiryDate ? new Date(a.expiryDate).getTime() : Number.MAX_SAFE_INTEGER;
          const expiryB = b.expiryDate ? new Date(b.expiryDate).getTime() : Number.MAX_SAFE_INTEGER;
          if (expiryA !== expiryB) return expiryA - expiryB;
          return new Date(a.purchaseDate || 0) - new Date(b.purchaseDate || 0);
        });

        for (const batch of orderedBatches) {
          if (unitsToAllocate <= 0) break;
          const batchExpiry = batch.expiryDate
            ? new Date(`${batch.expiryDate}T00:00:00`)
            : null;
          if (batchExpiry && batchExpiry < todayForStock) continue;
          const available = Math.max(0, Number(batch.remainingQuantity || 0));
          if (!available) continue;
          const quantityFromBatch = Math.min(available, unitsToAllocate);
          const sellingPrice = Number(batch.sellingPrice ?? selectedProduct.price ?? 0);
          const purchasePrice = Number(batch.purchasePrice ?? selectedProduct.costPrice ?? 0);

          batchAllocations.push({
            batchId: batch.id,
            quantity: quantityFromBatch,
            sellingPrice,
            purchasePrice,
          });
          total += sellingPrice * quantityFromBatch;
          cost += purchasePrice * quantityFromBatch;
          unitsToAllocate -= quantityFromBatch;
        }

        if (unitsToAllocate > 0) {
          return {
            success: false,
            message: `Only ${numericQuantity - unitsToAllocate} units are available in the current batches.`,
          };
        }
      } else {
        total = Number(selectedProduct.price || 0) * numericQuantity;
        cost = Number(selectedProduct.costPrice || 0) * numericQuantity;
      }

      const profit = total - cost;


      /* Generate next order number */

      const highestOrderNumber =
        orders.reduce(
          (
            highest,
            order
          ) => {

            const match =
              String(
                order.id || ""
              ).match(
                /(\d+)$/
              );


            if (!match) {

              return highest;

            }


            return Math.max(
              highest,
              Number(
                match[1]
              )
            );

          },

          1000
        );


      const nextOrderNumber =
        highestOrderNumber +
        1;


      /* Create order */

      const order = {

        id:
          `ORD-${nextOrderNumber}`,

        productId:
          selectedProduct.id,

        productName:
          selectedProduct.name,

        quantity:
          numericQuantity,

        total:
          total,

        cost:
          cost,

        profit:
          profit,

        batchAllocations:
          batchAllocations,

        date:
          new Date().toLocaleDateString(
            "en-IN",
            {
              day:
                "2-digit",

              month:
                "short",

              year:
                "numeric",
            }
          ),

      };


      /* =============================================
         UPDATE STOCK
         ============================================= */

      setProducts(
        (previous) =>
          previous.map(
            (product) => {

              if (
                Number(
                  product.id
                ) !==
                numericProductId
              ) {

                return product;

              }


              if (Array.isArray(product.batches) && product.batches.length) {
                const allocationById = new Map(
                  batchAllocations.map((allocation) => [String(allocation.batchId), allocation.quantity])
                );
                const batches = product.batches.map((batch) => ({
                  ...batch,
                  remainingQuantity: Math.max(
                    0,
                    Number(batch.remainingQuantity || 0) -
                      Number(allocationById.get(String(batch.id)) || 0)
                  ),
                }));
                return {
                  ...product,
                  batches,
                  stock: batches.reduce(
                    (sum, batch) => sum + Number(batch.remainingQuantity || 0),
                    0
                  ),
                  sold30: Number(product.sold30 || 0) + numericQuantity,
                };
              }

              return {
                ...product,
                stock: Number(product.stock || 0) - numericQuantity,
                sold30: Number(product.sold30 || 0) + numericQuantity,
              };

            }
          )
      );


      /* =============================================
         ADD ORDER
         ============================================= */

      setOrders(
        (previous) => [

          order,

          ...previous,

        ]
      );


      /* =============================================
         ADD ACTIVITY
         ============================================= */

      addActivity(

        `${order.id}: ${numericQuantity} × ${selectedProduct.name} sold for ₹${total.toLocaleString("en-IN")}.`,

        "success"

      );


      /* =============================================
         LOW STOCK WARNING
         ============================================= */

      const remainingStock =
        availableStock -
        numericQuantity;


      if (
        remainingStock <
        Number(
          selectedProduct.minStock ||
            0
        )
      ) {

        addActivity(

          `${selectedProduct.name} is now below its minimum stock level.`,

          "warning"

        );

      }


      return {

        success:
          true,

        order:
          order,

      };

    };


  /* ===================================================
     RESTOCK
     =================================================== */

  const handleRestock =
    (
      productId,
      quantity
    ) => {

      const qty =
        Number(quantity);


      if (
        !Number.isFinite(qty) ||
        qty <= 0
      ) {

        return;

      }


      const product =
        products.find(
          (item) =>
            Number(item.id) ===
            Number(productId)
        );


      if (!product) {

        return;

      }


      setProducts(
        (previous) =>
          previous.map(
            (item) => {

              if (
                Number(item.id) !==
                Number(productId)
              ) {

                return item;

              }


              if (Array.isArray(item.batches) && item.batches.length) {
                const newBatch = {
                  id: `B-${Date.now()}`,
                  quantityReceived: qty,
                  remainingQuantity: qty,
                  purchasePrice: Number(item.costPrice || 0),
                  sellingPrice: Number(item.price || 0),
                  purchaseDate: new Date().toISOString().slice(0, 10),
                  supplier: "",
                  expiryDate: "",
                };
                const batches = [...item.batches, newBatch];
                return {
                  ...item,
                  batches,
                  stock: batches.reduce(
                    (sum, batch) => sum + Number(batch.remainingQuantity || 0),
                    0
                  ),
                };
              }

              return {
                ...item,
                stock: Number(item.stock || 0) + qty,
              };

            }
          )
      );


      addActivity(

        `${product.name} was restocked with ${qty} units.`,

        "success"

      );

    };


 /* ===================================================
   INVENTORY REPORT
   =================================================== */

const generateReport = () => {
  /* ---------------------------------------------
     INVENTORY SUMMARY
     --------------------------------------------- */

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.stock || 0),
    0
  );

  const totalSold = products.reduce(
    (total, product) =>
      total + Number(product.sold30 || 0),
    0
  );

  const inventoryValue = products.reduce(
    (total, product) =>
      total +
      Number(product.costPrice || 0) *
        Number(product.stock || 0),
    0
  );

  const revenue = orders.reduce(
    (total, order) =>
      total + Number(order.total || 0),
    0
  );

  const profit = orders.reduce(
    (total, order) =>
      total + Number(order.profit || 0),
    0
  );


  /* ---------------------------------------------
     LOW STOCK PRODUCTS

     1–5 units = Low Stock
     --------------------------------------------- */

  const lowStock = products.filter((product) => {
    const stock = Number(product.stock || 0);

    return stock >= 1 && stock <= 5;
  });


  /* ---------------------------------------------
     OUT OF STOCK PRODUCTS
     --------------------------------------------- */

  const outOfStock = products.filter(
    (product) =>
      Number(product.stock || 0) === 0
  );


  /* ---------------------------------------------
     DATE
     --------------------------------------------- */

  const generatedDate = new Date().toLocaleString(
    "en-IN",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );


  /* ---------------------------------------------
     FORMAT PRODUCT NAME COLUMN
     --------------------------------------------- */

  const productColumnWidth = Math.max(
    30,
    ...lowStock.map(
      (product) =>
        String(product.name || "").length
    )
  );


  /* ---------------------------------------------
     LOW STOCK TABLE
     --------------------------------------------- */

  const lowStockRows = lowStock.map(
    (product) => {
      const name = String(
        product.name || ""
      ).padEnd(productColumnWidth);

      const stock = String(
        product.stock || 0
      ).padStart(7);

      const minimum = String(
        product.minStock || 0
      ).padStart(8);

      return `${name} ${stock} ${minimum}`;
    }
  );


  /* ---------------------------------------------
     OUT OF STOCK TABLE
     --------------------------------------------- */

  const outOfStockRows = outOfStock.map(
    (product) =>
      `${String(product.name || "").padEnd(
        productColumnWidth
      )} ${String(0).padStart(7)} ${String(
        product.minStock || 0
      ).padStart(8)}`
  );


  /* ---------------------------------------------
     REPORT CONTENT
     --------------------------------------------- */

  const report = [
    "SMARTSHELF INVENTORY REPORT",
    "================================================",
    "",
    `Generated: ${generatedDate}`,
    "",
    "",
    "INVENTORY SUMMARY",
    "------------------------------------------------",
    `Total Products              : ${products.length}`,
    `Stock Units                 : ${totalStock}`,
    `Units Sold (30 Days)        : ${totalSold}`,
    `Inventory Value             : ₹${inventoryValue.toLocaleString(
      "en-IN"
    )}`,
    `Total Orders                : ${orders.length}`,
    `Sales Revenue               : ₹${revenue.toLocaleString(
      "en-IN"
    )}`,
    `Gross Profit                : ₹${profit.toLocaleString(
      "en-IN"
    )}`,
    `Restocking Required         : ${lowStock.length}`,
    `Out Of Stock                : ${outOfStock.length}`,
    "",
    "",
    "LOW STOCK PRODUCTS",
    "------------------------------------------------",
    `${"Product".padEnd(
      productColumnWidth
    )} ${"Stock".padStart(7)} ${"Minimum".padStart(
      8
    )}`,
    "------------------------------------------------",
    ...(lowStockRows.length > 0
      ? lowStockRows
      : ["No low stock products."]),
    "",
    "",
    "OUT OF STOCK PRODUCTS",
    "------------------------------------------------",
    `${"Product".padEnd(
      productColumnWidth
    )} ${"Stock".padStart(7)} ${"Minimum".padStart(
      8
    )}`,
    "------------------------------------------------",
    ...(outOfStockRows.length > 0
      ? outOfStockRows
      : ["No out of stock products."]),
    "",
    "",
    "================================================",
    "END OF REPORT",
    "================================================",
  ].join("\n");


  /* ---------------------------------------------
     DOWNLOAD REPORT
     --------------------------------------------- */

  const blob = new Blob(
    [report],
    {
      type: "text/plain;charset=utf-8",
    }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    "SmartShelf_Inventory_Report.txt";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);


  /* ---------------------------------------------
     REPORT ACTIVITY
     --------------------------------------------- */

  addActivity(
    "Inventory report was generated.",
    "info"
  );
};

  /* ===================================================
     LOGGED-OUT ROUTING
     =================================================== */

  if (!isLoggedIn) {

    return (

      <div className="app-layout" data-theme={theme}>
      <Routes>

        <Route
          path="/"
          element={
            <Login
              onLogin={
                handleLogin
              }
            />
          }
        />


        {/*
          Any route entered while logged out
          goes back to the login page at "/".
        */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>
      </div>

    );

  }


  /* ===================================================
     LOGGED-IN APPLICATION
     =================================================== */

  return (

    <div className="app-layout" data-theme={theme}>


      {/* =============================================
          SIDEBAR
          ============================================= */}

      <Sidebar
        sidebarOpen={
          sidebarOpen
        }

        user={
          user
        }

        onLogout={
          handleLogout
        }

        onGenerateReport={
          generateReport
        }
      />


      {/* =============================================
          MAIN AREA
          ============================================= */}

      <div
        className={
          sidebarOpen
            ? "main-area sidebar-open"
            : "main-area sidebar-closed"
        }
      >


        {/* ===========================================
            NAVBAR
            =========================================== */}

        <Navbar
          sidebarOpen={
            sidebarOpen
          }

          setSidebarOpen={
            setSidebarOpen
          }

          user={
            user
          }

          products={
            products
          }

          searchTerm={
            searchTerm
          }

          setSearchTerm={
            setSearchTerm
          }

          theme={theme}

          onToggleTheme={toggleTheme}
        />


        {/* ===========================================
            PAGE CONTENT
            =========================================== */}

        <main className="page-content">

          <Routes>


            {/* =======================================
                DASHBOARD
                ======================================= */}

            <Route
              path="/"
              element={

                <Dashboard

                  products={
                    products
                  }

                  orders={
                    orders
                  }

                  activities={
                    activities
                  }

                />

              }
            />


            {/* =======================================
                PRODUCTS
                ======================================= */}

            <Route
              path="/products"
              element={

                <Products
                  products={products}
                  searchTerm={searchTerm}
                  onAddProduct={() => navigate("/add-product")}
                  onEditProduct={handleEditProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onUpdateBatches={handleUpdateBatches}
                />

              }
            />


            {/* =======================================
                ADD PRODUCT
                ======================================= */}

            <Route
              path="/add-product"
              element={

                <AddProduct

                  onAddProduct={
                    handleAddProduct
                  }

                />

              }
            />


            {/* =======================================
                LOW STOCK
                ======================================= */}

            <Route
              path="/low-stock"
              element={

                <LowStock

                  products={
                    products
                  }

                  setProducts={
                    setProducts
                  }

                  addActivity={
                    addActivity
                  }

                />

              }
            />


            {/* =======================================
                ORDERS
                ======================================= */}

            <Route
              path="/orders"
              element={

                <Orders

                  products={
                    products
                  }

                  orders={
                    orders
                  }

                  createOrder={
                    createOrder
                  }

                />

              }
            />


            {/* =======================================
                ANALYTICS
                ======================================= */}

            <Route
              path="/analytics"
              element={

                <Analytics

                  products={
                    products
                  }

                  orders={
                    orders
                  }

                />

              }
            />


            {/* =======================================
                NOTIFICATIONS
                ======================================= */}

            <Route
              path="/notifications"
              element={

                <Notifications

                  activities={
                    activities
                  }

                  products={
                    products
                  }

                />

              }
            />


            {/* =======================================
                UNKNOWN AUTHENTICATED ROUTE
                ======================================= */}

            <Route
              path="*"
              element={
                <Navigate
                  to="/"
                  replace
                />
              }
            />

          </Routes>

          {showInventoryAlert && criticalProduct && (
            <div
              className="inventory-alert-overlay"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  dismissInventoryAlert();
                }
              }}
            >
              <section
                className="inventory-alert-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="inventory-alert-title"
              >
                <button
                  type="button"
                  className="inventory-alert-close"
                  aria-label="Dismiss inventory alert"
                  onClick={() => setShowInventoryAlert(false)}
                >
                  ×
                </button>

                <div className="inventory-alert-icon" aria-hidden="true">!</div>
                <p className="inventory-alert-eyebrow">INVENTORY ATTENTION</p>
                <h2 id="inventory-alert-title">
                  {Number(criticalProduct.stock || 0) === 0
                    ? "Product out of stock"
                    : "Critical stock alert"}
                </h2>
                <p className="inventory-alert-description">
                  This is the most urgent product that needs your attention.
                </p>

                <div className="inventory-alert-product">
                  {criticalProduct.image ? (
                    <img
                      src={criticalProduct.image}
                      alt={criticalProduct.name}
                      className="inventory-alert-product-image"
                    />
                  ) : (
                    <div className="inventory-alert-product-placeholder" aria-hidden="true">
                      {String(criticalProduct.name || "P").charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="inventory-alert-product-info">
                    <strong>{criticalProduct.name}</strong>
                    <span>{criticalProduct.category || "Uncategorized"}</span>
                  </div>

                  <span className={`inventory-alert-status ${Number(criticalProduct.stock || 0) === 0 ? "is-out" : ""}`}>
                    {Number(criticalProduct.stock || 0) === 0 ? "Out of stock" : "Low stock"}
                  </span>
                </div>

                <div className="inventory-alert-stats">
                  <div>
                    <span>Available stock</span>
                    <strong>{Number(criticalProduct.stock || 0)} units</strong>
                  </div>
                  <div>
                    <span>Minimum required</span>
                    <strong>{Number(criticalProduct.minStock || 0)} units</strong>
                  </div>
                  <div>
                    <span>Units to replenish</span>
                    <strong>
                      {Math.max(
                        0,
                        Number(criticalProduct.minStock || 0) -
                        Number(criticalProduct.stock || 0)
                      )} units
                    </strong>
                  </div>
                </div>

                <div className="inventory-alert-actions">
                  <button
                    type="button"
                    className="inventory-alert-dismiss"
                    onClick={() => setShowInventoryAlert(false)}
                  >
                    Dismiss
                  </button>
                  <button
                    type="button"
                    className="inventory-alert-view"
                    onClick={() => navigate("/low-stock")}
                  >
                    View Low Stock
                  </button>
                </div>
              </section>
            </div>
          )}

        </main>

      </div>

    </div>

  );

}


/* =====================================================
   ROOT APP

   BrowserRouter is ALWAYS mounted.

   This is the important logout fix.
   ===================================================== */

function App() {

  return (

    <BrowserRouter>

      <SmartShelfApp />

    </BrowserRouter>

  );

}


export default App;