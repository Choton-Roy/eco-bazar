"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  MdAdd, MdEdit, MdDelete, MdCloudUpload,
  MdCheckCircle, MdSearch, MdInventory
} from "react-icons/md";

interface Product {
  _id: string;
  name: string;
  category: string;
  basePrice: number;
  currentPrice: number;
  quantity: number;
  unit: string;
  stock: string;
  images: string[];
  harvestDate: string;
  isActive: boolean;
}

const categories = [
  "Vegetables", "Fruits", "Meat & Fish",
  "Bread & Bakery", "Dairy & Eggs", "Beverages", "Organic"
];

export default function AdminProducts() {
  const [products,  setProducts]  = useState<Product[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [showForm,  setShowForm]  = useState(false);
  const [editItem,  setEditItem]  = useState<Product | null>(null);
  const [success,   setSuccess]   = useState("");
  const [query,     setQuery]     = useState("");
  const [uploading, setUploading] = useState(false);
  const [imageUrl,  setImageUrl]  = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name:           "",
    category:       "Vegetables",
    description:    "",
    basePrice:      "",
    quantity:       "",
    unit:           "kg",
    harvestDate:    "",
    certifications: "",
  });

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    setLoading(true);
    const res  = await fetch("/api/products");
    const data = await res.json();
    setProducts(data.products || []);
    setLoading(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const res  = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (data.success) setImageUrl(data.url);
    setUploading(false);
  };

  const resetForm = () => {
    setForm({
      name: "", category: "Vegetables", description: "",
      basePrice: "", quantity: "", unit: "kg",
      harvestDate: "", certifications: "",
    });
    setImageUrl("");
    setEditItem(null);
    setShowForm(false);
  };

  const handleSubmit = async () => {
    if (!form.name || !form.basePrice || !form.harvestDate) {
      alert("Name, price and harvest date are required!");
      return;
    }

    const body = {
      vendorId:       "admin",
      name:           form.name,
      description:    form.description,
      category:       form.category,
      basePrice:      parseFloat(form.basePrice),
      quantity:       parseInt(form.quantity) || 0,
      unit:           form.unit,
      harvestDate:    form.harvestDate,
      certifications: form.certifications
        .split(",").map(c => c.trim()).filter(Boolean),
      images: imageUrl ? [imageUrl] : [],
    };

    const url    = editItem ? `/api/products/${editItem._id}` : "/api/products";
    const method = editItem ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      setSuccess(editItem ? "✅ Product updated!" : "✅ Product added!");
      resetForm();
      loadProducts();
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  const handleEdit = (product: Product) => {
    setEditItem(product);
    setForm({
      name:           product.name,
      category:       product.category,
      description:    "",
      basePrice:      product.basePrice.toString(),
      quantity:       product.quantity.toString(),
      unit:           product.unit,
      harvestDate:    product.harvestDate?.split("T")[0] || "",
      certifications: "",
    });
    setImageUrl(product.images?.[0] || "");
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    loadProducts();
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="font-poppins space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-black text-[#1A1A1A]">
            Product Management
          </h1>
          <p className="text-[13px] text-[#999] mt-0.5">
            {products.length} products in MongoDB
          </p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(!showForm); }}
          className="flex items-center gap-2 bg-[#6C63FF] hover:bg-[#5a52e0] text-white font-bold text-[13px] px-4 py-2.5 rounded-xl transition-all shadow-md"
        >
          <MdAdd className="text-[18px]" />
          Add Product
        </button>
      </div>

      {/* Success */}
      {success && (
        <div className="bg-[#F0FBF0] border border-[#C8E6C9] rounded-xl px-4 py-3 flex items-center gap-2">
          <MdCheckCircle className="text-[#00B207] text-[20px]" />
          <p className="text-[13px] font-semibold text-[#2C742F]">{success}</p>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm">
          <h3 className="text-[15px] font-bold text-[#1A1A1A] mb-4">
            {editItem ? "✏️ Edit Product" : "🌿 Add New Product"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Image Upload */}
            <div className="sm:col-span-2">
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Product Image
              </label>
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-[#E0E0E0] rounded-xl p-4 text-center cursor-pointer hover:border-[#6C63FF] hover:bg-purple-50 transition-all"
              >
                {uploading ? (
                  <div className="flex items-center justify-center gap-2 py-2">
                    <div className="w-5 h-5 border-2 border-[#6C63FF] border-t-transparent rounded-full animate-spin" />
                    <span className="text-[13px] text-[#666]">
                      Uploading to Cloudinary...
                    </span>
                  </div>
                ) : imageUrl ? (
                  <div className="flex items-center gap-3">
                    <img src={imageUrl} alt="preview"
                      className="w-16 h-16 object-cover rounded-lg" />
                    <div className="text-left">
                      <p className="text-[12px] font-semibold text-[#00B207]">
                        ✅ Uploaded to Cloudinary!
                      </p>
                      <p className="text-[11px] text-[#999]">Click to change</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-2">
                    <MdCloudUpload className="text-[32px] text-[#CCC] mx-auto mb-1" />
                    <p className="text-[13px] text-[#666]">Click to upload image</p>
                    <p className="text-[11px] text-[#999]">Auto-saves to Cloudinary</p>
                  </div>
                )}
              </div>
              <input
                ref={fileRef} type="file" accept="image/*"
                className="hidden" onChange={handleImageUpload}
              />
            </div>

            {/* Name */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Product Name *
              </label>
              <input
                type="text" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Organic Tomatoes"
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Category
              </label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors bg-white"
              >
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Base Price ($) *
              </label>
              <input
                type="number" value={form.basePrice}
                onChange={e => setForm({ ...form, basePrice: e.target.value })}
                placeholder="e.g. 25"
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors"
              />
            </div>

            {/* Quantity + Unit */}
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                  Quantity
                </label>
                <input
                  type="number" value={form.quantity}
                  onChange={e => setForm({ ...form, quantity: e.target.value })}
                  placeholder="100"
                  className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors"
                />
              </div>
              <div className="w-24">
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                  Unit
                </label>
                <select
                  value={form.unit}
                  onChange={e => setForm({ ...form, unit: e.target.value })}
                  className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors bg-white"
                >
                  {["kg","piece","dozen","liter","pack"].map(u => (
                    <option key={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Harvest Date */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Harvest Date *
              </label>
              <input
                type="date" value={form.harvestDate}
                onChange={e => setForm({ ...form, harvestDate: e.target.value })}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors"
              />
            </div>

            {/* Certifications */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Certifications (comma separated)
              </label>
              <input
                type="text" value={form.certifications}
                onChange={e => setForm({ ...form, certifications: e.target.value })}
                placeholder="USDA Organic, Non-GMO"
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Product description..."
                rows={3}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#6C63FF] transition-colors resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            <button onClick={handleSubmit}
              className="flex-1 bg-[#6C63FF] hover:bg-[#5a52e0] text-white font-bold py-3 rounded-xl text-[14px] transition-all">
              {editItem ? "Update Product ✅" : "Add Product ✅"}
            </button>
            <button onClick={resetForm}
              className="px-6 border border-[#E0E0E0] rounded-xl text-[13px] font-semibold text-[#555] hover:bg-[#F5F5F5] transition-all">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="flex items-center bg-white border border-[#E0E0E0] rounded-2xl overflow-hidden px-4 gap-2">
        <MdSearch className="text-[#999] text-[20px] flex-shrink-0" />
        <input
          type="text" value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search products..."
          className="flex-1 py-3 outline-none text-[13px] text-[#333] placeholder-[#BBB]"
        />
      </div>

      {/* Products List */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-20 bg-white rounded-2xl animate-pulse border border-[#F0F0F0]" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-[#F0F0F0]">
          <MdInventory className="text-[48px] text-[#CCC] mx-auto mb-2" />
          <p className="text-[14px] font-bold text-[#1A1A1A]">No products found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((product) => (
            <div key={product._id}
              className="bg-white rounded-2xl p-4 border border-[#F0F0F0] shadow-sm flex gap-4 items-center hover:shadow-md transition-shadow">

              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                <img
                  src={product.images?.[0] || "/images/hot1.png"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-bold text-[#1A1A1A]">{product.name}</p>
                <p className="text-[12px] text-[#999]">
                  {product.category} • {product.unit} • Stock: {product.quantity}
                </p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  product.stock === "In Stock"  ? "bg-[#F0FBF0] text-[#00B207]"  :
                  product.stock === "Low Stock" ? "bg-orange-50 text-orange-500" :
                  "bg-red-50 text-red-500"
                }`}>
                  {product.stock}
                </span>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-[16px] font-black text-[#1A1A1A]">
                  ${product.currentPrice}
                </p>
                <p className="text-[11px] text-[#999] line-through">
                  ${product.basePrice}
                </p>
              </div>

              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => handleEdit(product)}
                  className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center justify-center transition-all">
                  <MdEdit className="text-[16px]" />
                </button>
                <button onClick={() => handleDelete(product._id)}
                  className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center transition-all">
                  <MdDelete className="text-[16px]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}