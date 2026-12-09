import React, { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  CheckSquare,
  Copy,
  Edit2,
  Eye,
  Filter,
  Image as ImageIcon,
  Loader2,
  Package,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
  UploadCloud,
  Video,
  X
} from "lucide-react";
import { api, ApiError } from "../../api";
import { Product, StoreSettings } from "../../types";
import { useAuth } from "../../context/AuthContext";
import { useCategories } from "../../context/CategoryContext";
import { useSettings } from "../../context/SettingsContext";
import { useLanguage } from "../../context/LanguageContext";

interface ProductFormData {
  id?: number;
  title: string;
  handle: string;
  regenerateHandle?: boolean;
  price: string;
  compare: string;
  costPrice: string;
  supplier: string;
  categoryId: string;
  brand: string;
  sku: string;
  stock: string;
  lowStockThreshold: string;
  condition: "NEW" | "USED" | "REFURBISHED";
  storage: string;
  ram: string;
  color: string;
  spec: string;
  screen: string;
  battery: string;
  camera: string;
  network: string;
  warranty: string;
  processor: string;
  description: string;
  finishes: string[];
  images: string[];
  isActive: boolean;
  isFeatured: boolean;
}

const INITIAL_FORM: ProductFormData = {
  title: "",
  handle: "",
  regenerateHandle: false,
  price: "",
  compare: "",
  costPrice: "",
  supplier: "",
  categoryId: "",
  brand: "Apple",
  sku: "",
  stock: "10",
  lowStockThreshold: "5",
  condition: "NEW",
  storage: "128GB",
  ram: "8GB",
  color: "",
  spec: "",
  screen: "",
  battery: "",
  camera: "",
  network: "5G",
  warranty: "1 Year Official Warranty",
  processor: "",
  description: "",
  finishes: [],
  images: [],
  isActive: true,
  isFeatured: false
};

export const AdminProducts: React.FC = () => {
  const { admin } = useAuth();
  const isReadOnly = admin?.role === "STAFF";
  const isSuperAdmin = admin?.role === "SUPER_ADMIN";
  const { categories, refreshCategories } = useCategories();
  const { settings, refreshSettings, applySettings, formatPrice } = useSettings();
  const { t, currencySymbol } = useLanguage();

  const conditionLabel = (condition: string) => {
    if (condition === "REFURBISHED") return t("admin.products.conditionRefurbished");
    if (condition === "USED") return t("admin.products.conditionUsed");
    return t("admin.products.conditionNew");
  };

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Pagination & Filters
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // KPI counts
  const [kpis, setKpis] = useState({
    total: 0,
    active: 0,
    lowStock: 0,
    outOfStock: 0
  });

  // Bulk selection
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkActionLoading, setBulkActionLoading] = useState(false);
  const [frontDisplayLoading, setFrontDisplayLoading] = useState(false);

  // Form Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [formData, setFormData] = useState<ProductFormData>(INITIAL_FORM);
  const [formError, setFormError] = useState("");
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"basic" | "pricing" | "media" | "specs" | "description">("basic");

  // Image upload state
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [newFinishInput, setNewFinishInput] = useState("");

  // Delete modal state
  const [deleteModalProduct, setDeleteModalProduct] = useState<Product | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Load products from API
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: page.toString(),
        limit: "15",
        sortBy,
        sortOrder
      });

      if (search.trim()) params.append("search", search.trim());
      if (categoryFilter) params.append("categoryId", categoryFilter);
      if (statusFilter !== "all") params.append("status", statusFilter);

      const res = await api.get<{
        products: Product[];
        pagination: { page: number; limit: number; total: number; totalPages: number };
        kpis: { total: number; active: number; lowStock: number; outOfStock: number };
      }>(`/api/admin/products?${params.toString()}`);

      setProducts(res.products);
      setTotalPages(res.pagination.totalPages);
      setTotalCount(res.pagination.total);
      if (res.kpis) {
        setKpis(res.kpis);
      }
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.loadFailed"));
    } finally {
      setLoading(false);
    }
  }, [page, search, categoryFilter, statusFilter, sortBy, sortOrder, t]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Open Create Modal
  const openCreateModal = () => {
    setFormMode("create");
    setFormData({
      ...INITIAL_FORM,
      categoryId: categories[0]?.id ? String(categories[0].id) : ""
    });
    setFormError("");
    setActiveTab("basic");
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (product: Product) => {
    setFormMode("edit");
    const catId = typeof product.category === "object" ? product.category.id : product.categoryId || "";
    setFormData({
      id: product.id,
      title: product.title,
      handle: product.handle,
      regenerateHandle: false,
      price: product.price.toString(),
      compare: product.compare !== null && product.compare !== undefined ? product.compare.toString() : "",
      costPrice: product.costPrice !== null && product.costPrice !== undefined ? product.costPrice.toString() : "",
      supplier: product.supplier || "",
      categoryId: String(catId),
      brand: product.brand || "",
      sku: product.sku || "",
      stock: (product.stock ?? 0).toString(),
      lowStockThreshold: (product.lowStockThreshold ?? 5).toString(),
      condition: (product.condition as any) || "NEW",
      storage: product.storage || "",
      ram: product.ram || "",
      color: product.color || "",
      spec: product.spec || "",
      screen: product.screen || "",
      battery: product.battery || "",
      camera: product.camera || "",
      network: product.network || "",
      warranty: product.warranty || "",
      processor: product.processor || "",
      description: product.description || "",
      finishes: product.finishes ? [...product.finishes] : [],
      images: product.images ? [...product.images] : [],
      isActive: product.isActive ?? true,
      isFeatured: product.isFeatured ?? product.featured ?? false
    });
    setFormError("");
    setActiveTab("basic");
    setIsModalOpen(true);
  };

  // One-click quick toggle active
  const handleToggleActive = async (product: Product) => {
    try {
      const nextActive = !product.isActive;
      await api.put(`/api/admin/products/${product.id}`, { isActive: nextActive });
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, isActive: nextActive } : p))
      );
      setSuccessMessage(
        t("admin.products.toggledStatus", {
          title: product.title,
          state: nextActive ? t("admin.common.active") : t("admin.common.inactive")
        })
      );
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.toggleStatusFailed"));
    }
  };

  // One-click quick toggle featured
  const handleToggleFeatured = async (product: Product) => {
    try {
      const nextFeatured = !(product.isFeatured ?? product.featured);
      await api.put(`/api/admin/products/${product.id}`, { isFeatured: nextFeatured });
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, isFeatured: nextFeatured, featured: nextFeatured } : p))
      );
      await refreshSettings();
      setSuccessMessage(
        nextFeatured
          ? t("admin.products.markedFeatured", { title: product.title })
          : t("admin.products.removedFeatured", { title: product.title })
      );
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.toggleFeaturedFailed"));
    }
  };

  // Toggle front-of-website display mode: Video vs Image Vedette
  const handleToggleFrontDisplay = async (useVideo: boolean) => {
    setFrontDisplayLoading(true);
    setError("");
    try {
      const res = await api.patch<{ success?: boolean; data?: StoreSettings }>(
        "/api/admin/settings/hero-display",
        { heroVideoEnabled: useVideo }
      );
      if (res?.data) {
        applySettings(res.data);
      }
      await refreshSettings({ silent: true });
      setSuccessMessage(
        useVideo
          ? t("admin.products.frontModeUpdatedVideo")
          : t("admin.products.frontModeUpdatedImage")
      );
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.toggleStatusFailed"));
    } finally {
      setFrontDisplayLoading(false);
    }
  };

  // Explicitly promote a starred/active product to the front of the website
  const handleSetFrontProduct = async (product: Product) => {
    setFrontDisplayLoading(true);
    setError("");
    try {
      const res = await api.patch<{ success?: boolean; data?: StoreSettings }>(
        "/api/admin/settings/hero-display",
        { heroProductId: product.id }
      );
      if (res?.data) {
        applySettings(res.data);
      }
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id
            ? { ...p, isFeatured: true, featured: true, isActive: true }
            : p
        )
      );
      await refreshSettings({ silent: true });
      setSuccessMessage(t("admin.products.frontProductSet", { title: product.title }));
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.toggleFeaturedFailed"));
    } finally {
      setFrontDisplayLoading(false);
    }
  };

  // Duplicate product
  const handleDuplicate = async (product: Product) => {
    try {
      const res = await api.post<{ success: boolean; product: Product; message: string }>(
        `/api/admin/products/${product.id}/duplicate`
      );
      setSuccessMessage(t("admin.products.duplicatedMsg", { title: res.product.title }));
      fetchProducts();
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.duplicateFailed"));
    }
  };

  // Multi-image upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImage(true);
    setFormError("");

    try {
      const uploadFormData = new FormData();
      for (let i = 0; i < files.length; i++) {
        uploadFormData.append("images", files[i]);
      }

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: uploadFormData,
        credentials: "include"
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t("admin.products.uploadFailed"));
      }

      if (data.urls && Array.isArray(data.urls)) {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, ...data.urls]
        }));
      }
    } catch (err: any) {
      setFormError(err.message || t("admin.products.uploadFailed"));
    } finally {
      setUploadingImage(false);
      // Reset input
      e.target.value = "";
    }
  };

  // Add image URL manually
  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, imageUrlInput.trim()]
    }));
    setImageUrlInput("");
  };

  // Remove image
  const handleRemoveImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  // Set primary image (move to index 0)
  const handleSetPrimaryImage = (index: number) => {
    if (index === 0) return;
    setFormData((prev) => {
      const next = [...prev.images];
      const [item] = next.splice(index, 1);
      next.unshift(item);
      return { ...prev, images: next };
    });
  };

  // Move image left/right
  const handleMoveImage = (index: number, direction: "left" | "right") => {
    setFormData((prev) => {
      const next = [...prev.images];
      const targetIndex = direction === "left" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= next.length) return prev;
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      return { ...prev, images: next };
    });
  };

  // Add finish / color tag
  const handleAddFinish = () => {
    if (!newFinishInput.trim()) return;
    if (!formData.finishes.includes(newFinishInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        finishes: [...prev.finishes, newFinishInput.trim()]
      }));
    }
    setNewFinishInput("");
  };

  // Remove finish
  const handleRemoveFinish = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      finishes: prev.finishes.filter((f) => f !== tag)
    }));
  };

  // Submit product create/edit
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Validation
    if (!formData.title.trim()) {
      setFormError(t("admin.products.titleRequired"));
      setActiveTab("basic");
      return;
    }

    const priceNum = parseFloat(formData.price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setFormError(t("admin.products.priceInvalid"));
      setActiveTab("pricing");
      return;
    }

    const compareNum = formData.compare.trim() ? parseFloat(formData.compare) : null;
    if (compareNum !== null) {
      if (isNaN(compareNum) || compareNum <= priceNum) {
        setFormError(t("admin.products.compareInvalid"));
        setActiveTab("pricing");
        return;
      }
    }

    const catIdNum = parseInt(formData.categoryId, 10);
    if (isNaN(catIdNum) || catIdNum <= 0) {
      setFormError(t("admin.products.categoryInvalid"));
      setActiveTab("basic");
      return;
    }

    const stockNum = parseInt(formData.stock, 10);
    if (isNaN(stockNum) || stockNum < 0) {
      setFormError(t("admin.products.stockInvalid"));
      setActiveTab("pricing");
      return;
    }

    const lowStockNum = parseInt(formData.lowStockThreshold, 10);

    setFormSubmitting(true);

    try {
      const payload: any = {
        title: formData.title.trim(),
        price: priceNum,
        compare: compareNum,
        costPrice: formData.costPrice.trim() ? parseFloat(formData.costPrice) : null,
        supplier: formData.supplier.trim() || null,
        categoryId: catIdNum,
        brand: formData.brand.trim() || "Jabour",
        sku: formData.sku.trim() || null,
        stock: stockNum,
        lowStockThreshold: isNaN(lowStockNum) ? 5 : lowStockNum,
        condition: formData.condition,
        storage: formData.storage.trim() || null,
        ram: formData.ram.trim() || null,
        color: formData.color.trim() || null,
        spec: formData.spec.trim(),
        screen: formData.screen.trim() || null,
        battery: formData.battery.trim() || null,
        camera: formData.camera.trim() || null,
        network: formData.network.trim() || null,
        warranty: formData.warranty.trim() || null,
        processor: formData.processor.trim() || null,
        description: formData.description.trim() || null,
        finishes: formData.finishes,
        images: formData.images,
        isActive: formData.isActive,
        isFeatured: formData.isFeatured
      };

      if (formMode === "create") {
        if (formData.handle.trim()) payload.handle = formData.handle.trim();
        await api.post("/api/admin/products", payload);
        setSuccessMessage(t("admin.products.createdMsg", { title: formData.title }));
      } else {
        if (formData.regenerateHandle) payload.regenerateHandle = true;
        else if (formData.handle.trim()) payload.handle = formData.handle.trim();
        await api.put(`/api/admin/products/${formData.id}`, payload);
        setSuccessMessage(t("admin.products.updatedMsg", { title: formData.title }));
      }

      setIsModalOpen(false);
      fetchProducts();
      refreshCategories();
      refreshSettings();
    } catch (err: any) {
      setFormError(err instanceof ApiError ? err.message : t("admin.products.saveFailed"));
    } finally {
      setFormSubmitting(false);
    }
  };

  // Delete product (checks archive rule)
  const confirmDelete = async () => {
    if (!deleteModalProduct) return;
    setDeleteLoading(true);

    try {
      const res = await api.delete<{
        success: boolean;
        archived: boolean;
        deleted: boolean;
        message: string;
      }>(`/api/admin/products/${deleteModalProduct.id}`);

      setSuccessMessage(res.message);
      setDeleteModalProduct(null);
      fetchProducts();
      refreshSettings();
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.deleteFailed"));
    } finally {
      setDeleteLoading(false);
    }
  };

  // Bulk actions
  const handleBulkAction = async (action: "activate" | "deactivate" | "archive" | "delete") => {
    if (selectedIds.length === 0) return;

    if (action === "delete") {
      if (!window.confirm(t("admin.products.bulkConfirmDelete", { count: selectedIds.length }))) {
        return;
      }
    }

    setBulkActionLoading(true);
    try {
      const res = await api.post<{ success: boolean; message: string }>("/api/admin/products/bulk", {
        ids: selectedIds,
        action
      });
      setSuccessMessage(res.message);
      setSelectedIds([]);
      fetchProducts();
      refreshSettings();
    } catch (err: any) {
      setError(err instanceof ApiError ? err.message : t("admin.products.bulkFailed"));
    } finally {
      setBulkActionLoading(false);
    }
  };

  // Toggle select all
  const handleSelectAll = () => {
    if (selectedIds.length === products.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(products.map((p) => p.id));
    }
  };

  // Toggle single item
  const handleToggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Notifications */}
      {successMessage && (
        <div className="flex items-center justify-between rounded-md bg-green-50 p-4 text-sm font-medium text-green-800 border border-green-200">
          <div className="flex items-center space-x-2">
            <Check className="h-5 w-5 text-green-600" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            className="text-green-600 hover:text-green-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-between rounded-md bg-red-50 p-4 text-sm font-medium text-red-800 border border-red-200">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError("")}
            className="text-red-600 hover:text-red-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Header and Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-black uppercase tracking-tight text-[#15161d]">
              {t("admin.products.title")}
            </h1>
            {isReadOnly && (
              <span className="rounded-full border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-700">
                {t("admin.settings.roles.STAFF")}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">
            {t("admin.products.subtitle")}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => fetchProducts()}
            disabled={loading}
            className="inline-flex items-center space-x-2 rounded border border-gray-300 bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-50 shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>{t("admin.common.refresh")}</span>
          </button>
          {!isReadOnly && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center space-x-2 rounded bg-[#0077fe] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#b0001e] transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>{t("admin.products.addProduct")}</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{t("admin.products.totalProducts")}</span>
            <Package className="h-4 w-4 text-gray-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-gray-900">{kpis.total}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-green-600">{t("admin.products.activeLive")}</span>
            <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-gray-900">{kpis.active}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">{t("admin.products.lowStockKpi")}</span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-amber-600">{kpis.lowStock}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">{t("admin.products.outOfStockKpi")}</span>
            <span className="flex h-2 w-2 rounded-full bg-red-600" />
          </div>
          <p className="mt-2 text-2xl font-black text-red-600">{kpis.outOfStock}</p>
        </div>
      </div>

      {/* Front-of-Website Showcase Bar (Vedette Product & Video vs Image Vedette) */}
      {isSuperAdmin && (() => {
        const featuredList = products.filter((p) => (p.isFeatured ?? p.featured) && p.isActive !== false);
        const frontProduct =
          (settings.heroProductId
            ? featuredList.find((p) => p.id === settings.heroProductId)
            : undefined) || featuredList[0];
        const isVideoActive = Boolean(settings.heroVideoEnabled);

        return (
          <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg border border-amber-200 bg-amber-50 flex items-center justify-center">
                {frontProduct?.images?.[0] ? (
                  <img
                    src={frontProduct.images[0]}
                    alt={frontProduct.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Star className="h-5 w-5 text-amber-500 fill-amber-400" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[#0077fe]">
                    <Sparkles className="h-3 w-3" />
                    {t("admin.products.frontShowcaseTitle")}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#15161d] truncate">
                  {frontProduct ? (
                    <>
                      <span className="text-gray-500 font-medium">{t("admin.products.frontProductLabel")} </span>
                      {frontProduct.title}
                    </>
                  ) : (
                    <span className="text-gray-500 font-medium">{t("admin.products.noFrontProduct")}</span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={frontDisplayLoading}
                onClick={() => handleToggleFrontDisplay(false)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  !isVideoActive
                    ? "border-[#0077fe] bg-[#0077fe] text-white shadow-sm"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>{t("admin.products.modeImageVedette")}</span>
              </button>

              <button
                type="button"
                disabled={frontDisplayLoading}
                onClick={() => handleToggleFrontDisplay(true)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  isVideoActive
                    ? "border-[#0077fe] bg-[#0077fe] text-white shadow-sm"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Video className="h-3.5 w-3.5" />
                <span>{t("admin.products.modeVideo")}</span>
              </button>
            </div>
          </div>
        );
      })()}

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col gap-3 rounded-lg bg-white p-4 shadow-sm border border-gray-200 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("admin.products.searchPlaceholder")}
              className="w-full rounded border border-gray-300 ps-9 pe-4 py-2 text-xs focus:border-[#0077fe] focus:outline-none"
            />
          </div>
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              className="text-xs text-gray-500 hover:text-gray-800"
            >
              {t("admin.common.clear")}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <div className="flex items-center gap-1 w-full sm:w-auto">
            <Filter className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              className="w-full sm:w-auto rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-700 focus:border-[#0077fe] focus:outline-none"
            >
              <option value="">{t("admin.products.allCategories")}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-700 focus:border-[#0077fe] focus:outline-none"
          >
            <option value="all">{t("admin.products.statusAll")}</option>
            <option value="active">{t("admin.products.statusActive")}</option>
            <option value="draft">{t("admin.products.statusDraft")}</option>
            <option value="low_stock">{t("admin.products.statusLowStock")}</option>
            <option value="out_of_stock">{t("admin.products.statusOutOfStock")}</option>
            <option value="archived">{t("admin.products.statusArchived")}</option>
          </select>

          {/* Sort By */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [sb, so] = e.target.value.split("-");
              setSortBy(sb);
              setSortOrder(so as "asc" | "desc");
              setPage(1);
            }}
            className="rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-700 focus:border-[#0077fe] focus:outline-none"
          >
            <option value="createdAt-desc">{t("admin.products.sortNewest")}</option>
            <option value="createdAt-asc">{t("admin.products.sortOldest")}</option>
            <option value="price-asc">{t("admin.products.sortPriceAsc")}</option>
            <option value="price-desc">{t("admin.products.sortPriceDesc")}</option>
            <option value="stock-asc">{t("admin.products.sortStockAsc")}</option>
            <option value="stock-desc">{t("admin.products.sortStockDesc")}</option>
            <option value="title-asc">{t("admin.products.sortTitleAsc")}</option>
          </select>
        </div>
      </div>

      {/* Bulk Action Toolbar */}
      {!isReadOnly && selectedIds.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg bg-blue-50 px-4 py-3 border border-blue-200">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
            <CheckSquare className="h-4 w-4 text-blue-600" />
            <span>{t("admin.products.selectedCount", { count: selectedIds.length })}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={bulkActionLoading}
              onClick={() => handleBulkAction("activate")}
              className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-green-700 border border-green-300 hover:bg-green-50 shadow-sm"
            >
              {t("admin.products.activate")}
            </button>
            <button
              type="button"
              disabled={bulkActionLoading}
              onClick={() => handleBulkAction("deactivate")}
              className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 border border-gray-300 hover:bg-gray-50 shadow-sm"
            >
              {t("admin.products.deactivate")}
            </button>
            <button
              type="button"
              disabled={bulkActionLoading}
              onClick={() => handleBulkAction("delete")}
              className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-red-600 border border-red-300 hover:bg-red-50 shadow-sm"
            >
              {t("admin.products.deleteArchive")}
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="ms-2 text-xs text-gray-500 hover:text-gray-800"
            >
              {t("admin.common.cancel")}
            </button>
          </div>
        </div>
      )}

      {/* Products List */}
      <div className="overflow-hidden rounded-lg bg-white shadow-sm border border-gray-200">
        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100 text-xs">
          {loading ? (
            <div className="py-12 text-center text-gray-500">
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#0077fe]" />
              <span className="mt-2 block font-medium">{t("admin.products.loading")}</span>
            </div>
          ) : products.length === 0 ? (
            <div className="py-12 px-4 text-center text-gray-500">
              <Package className="mx-auto h-8 w-8 text-gray-300" />
              <p className="mt-2 font-semibold text-gray-700">{t("admin.products.noFound")}</p>
              <p className="text-xs text-gray-400">{t("admin.products.noFoundHelp")}</p>
            </div>
          ) : (
            products.map((product) => {
              const isSelected = selectedIds.includes(product.id);
              const isFeatured = product.isFeatured ?? product.featured ?? false;
              const primaryImage = product.images?.[0] || "";
              const categoryName = typeof product.category === "object" ? product.category.name : product.category;
              const isOutOfStock = product.stock <= 0;
              const isLowStock = !isOutOfStock && product.stock <= (product.lowStockThreshold ?? 5);

              return (
                <div key={product.id} className={`p-4 space-y-3 ${isSelected ? "bg-blue-50/40" : ""}`}>
                  <div className="flex items-start gap-3">
                    {!isReadOnly && (
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(product.id)}
                        className="mt-1 rounded border-gray-300 text-[#0077fe] focus:ring-[#0077fe]"
                      />
                    )}
                    <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded border border-gray-200 bg-gray-100">
                      {primaryImage ? (
                        <img src={primaryImage} alt={product.title} className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-gray-400">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-gray-900 truncate">{product.title}</p>
                      <p className="text-[11px] text-gray-500 truncate">
                        {product.brand} · {categoryName || t("admin.products.uncategorized")}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
                        {isOutOfStock ? (
                          <span className="inline-flex items-center rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
                            {t("admin.products.outOfStockBadge")}
                          </span>
                        ) : isLowStock ? (
                          <span className="inline-flex items-center rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            {t("admin.products.lowStockBadge", { count: product.stock })}
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-800">
                            {t("admin.products.inStockBadge", { count: product.stock })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                      {isReadOnly ? (
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            product.isActive
                              ? "bg-blue-50 text-[#0077fe]"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {product.isActive ? t("admin.products.statusActive") : t("admin.products.statusDraft")}
                        </span>
                      ) : (
                        <button
                          type="button"
                          dir="ltr"
                          onClick={() => handleToggleActive(product)}
                          title={product.isActive ? t("admin.products.clickToDeactivate") : t("admin.products.clickToActivate")}
                          className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${product.isActive ? "bg-[#0077fe]" : "bg-gray-300"}`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${product.isActive ? "translate-x-4" : "translate-x-0"}`}
                          />
                        </button>
                      )}
                      {isReadOnly ? (
                        <span className={`p-1 ${isFeatured ? "text-amber-500" : "text-gray-300"}`}>
                          <Star className={`h-4 w-4 ${isFeatured ? "fill-amber-400" : ""}`} />
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(product)}
                          title={isFeatured ? t("admin.products.removeFeatured") : t("admin.products.markFeatured")}
                          className={`p-1 transition-colors ${isFeatured ? "text-amber-500" : "text-gray-300 hover:text-gray-500"}`}
                        >
                          <Star className={`h-4 w-4 ${isFeatured ? "fill-amber-400" : ""}`} />
                        </button>
                      )}
                      {isFeatured && settings.heroProductId === product.id && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                          {t("admin.products.frontBadge")}
                        </span>
                      )}
                      {isSuperAdmin && isFeatured && settings.heroProductId !== product.id && product.isActive && (
                        <button
                          type="button"
                          onClick={() => handleSetFrontProduct(product)}
                          className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 hover:bg-amber-100"
                        >
                          {t("admin.products.setFrontTooltip")}
                        </button>
                      )}
                    </div>

                    {!isReadOnly && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          title={t("admin.products.editTooltip")}
                          className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#15161d]"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(product)}
                          title={t("admin.products.duplicateTooltip")}
                          className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-blue-600"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteModalProduct(product)}
                          title={t("admin.products.deleteTooltip")}
                          className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full divide-y divide-gray-200 text-start text-xs">
            <thead className="bg-[#15161d] text-white uppercase tracking-wider font-bold">
              <tr>
                {!isReadOnly && (
                  <th scope="col" className="w-10 px-3 py-3.5 text-center">
                    <input
                      type="checkbox"
                      checked={products.length > 0 && selectedIds.length === products.length}
                      onChange={handleSelectAll}
                      className="rounded border-gray-400 text-[#0077fe] focus:ring-[#0077fe]"
                    />
                  </th>
                )}
                <th scope="col" className="px-3 py-3.5">
                  {t("admin.products.colInfo")}
                </th>
                <th scope="col" className="px-3 py-3.5">
                  {t("admin.products.colCategory")}
                </th>
                <th scope="col" className="px-3 py-3.5">
                  {t("admin.products.colPriceCompare")}
                </th>
                <th scope="col" className="px-3 py-3.5">
                  {t("admin.products.colStockLevel")}
                </th>
                <th scope="col" className="px-3 py-3.5 text-center">
                  {t("admin.products.colActive")}
                </th>
                <th scope="col" className="px-3 py-3.5 text-center">
                  {t("admin.products.colFeatured")}
                </th>
                {!isReadOnly && (
                  <th scope="col" className="sticky end-0 z-10 bg-[#15161d] px-3 py-3.5 text-end">
                    {t("admin.products.colActions")}
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={isReadOnly ? 6 : 8} className="py-12 text-center text-gray-500">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#0077fe]" />
                    <span className="mt-2 block font-medium">{t("admin.products.loading")}</span>
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={isReadOnly ? 6 : 8} className="py-12 text-center text-gray-500">
                    <Package className="mx-auto h-8 w-8 text-gray-300" />
                    <p className="mt-2 font-semibold text-gray-700">{t("admin.products.noFound")}</p>
                    <p className="text-xs text-gray-400">
                      {t("admin.products.noFoundHelp")}
                    </p>
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const isSelected = selectedIds.includes(product.id);
                  const isFeatured = product.isFeatured ?? product.featured ?? false;
                  const primaryImage = product.images?.[0] || "";
                  const categoryName = typeof product.category === "object" ? product.category.name : product.category;

                  const isOutOfStock = product.stock <= 0;
                  const isLowStock = !isOutOfStock && product.stock <= (product.lowStockThreshold ?? 5);

                  return (
                    <tr
                      key={product.id}
                      className={`group hover:bg-gray-50/80 transition-colors ${isSelected ? "bg-red-50/30" : ""
                        }`}
                    >
                      {!isReadOnly && (
                        <td className="px-3 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleSelect(product.id)}
                            className="rounded border-gray-300 text-[#0077fe] focus:ring-[#0077fe]"
                          />
                        </td>
                      )}

                      <td className="px-3 py-3">
                        <div className="flex items-center space-x-3">
                          <div className="h-11 w-11 flex-shrink-0 overflow-hidden rounded border border-gray-200 bg-gray-100">
                            {primaryImage ? (
                              <img
                                src={primaryImage}
                                alt={product.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-gray-400">
                                <ImageIcon className="h-5 w-5" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 max-w-[180px] lg:max-w-[220px] xl:max-w-xs">
                            <div className="font-bold text-gray-900 truncate" title={product.title}>
                              {product.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-gray-500">
                              <span className="font-medium text-gray-700">{product.brand}</span>
                              {product.sku && (
                                <>
                                  <span>•</span>
                                  <span className="font-mono text-gray-500">SKU: {product.sku}</span>
                                </>
                              )}
                              {product.condition && (
                                <>
                                  <span>•</span>
                                  <span className="rounded bg-gray-100 px-1 py-0.2 text-[10px] uppercase font-semibold text-gray-600">
                                    {conditionLabel(product.condition)}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-3">
                        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">
                          {categoryName || t("admin.products.uncategorized")}
                        </span>
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="font-bold text-gray-900">{formatPrice(product.price)}</div>
                        {product.compare && product.compare > product.price && (
                          <div className="flex items-center space-x-1.5 text-[11px]">
                            <span className="text-gray-400 line-through">
                              {formatPrice(product.compare)}
                            </span>
                            <span className="font-semibold text-red-600">
                              -{Math.round(((product.compare - product.price) / product.compare) * 100)}%
                            </span>
                          </div>
                        )}
                      </td>

                      <td className="px-3 py-3 whitespace-nowrap">
                        {isOutOfStock ? (
                          <span className="inline-flex items-center rounded bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-700">
                            {t("admin.products.outOfStockBadge")}
                          </span>
                        ) : isLowStock ? (
                          <span className="inline-flex items-center rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                            {t("admin.products.lowStockBadge", { count: product.stock })}
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-800">
                            {t("admin.products.inStockBadge", { count: product.stock })}
                          </span>
                        )}
                      </td>

                      <td className="px-3 py-3 text-center">
                        {isReadOnly ? (
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              product.isActive
                                ? "bg-blue-50 text-[#0077fe]"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {product.isActive ? t("admin.products.statusActive") : t("admin.products.statusDraft")}
                          </span>
                        ) : (
                          <button
                            type="button"
                            dir="ltr"
                            onClick={() => handleToggleActive(product)}
                            title={product.isActive ? t("admin.products.clickToDeactivate") : t("admin.products.clickToActivate")}
                            className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${product.isActive ? "bg-[#0077fe]" : "bg-gray-300"
                              }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${product.isActive ? "translate-x-4" : "translate-x-0"
                                }`}
                            />
                          </button>
                        )}
                      </td>

                      <td className="px-3 py-3 text-center">
                        <div className="inline-flex flex-col items-center gap-1">
                          {isReadOnly ? (
                            <span className={`p-1 ${isFeatured ? "text-amber-500" : "text-gray-300"}`}>
                              <Star className={`h-5 w-5 ${isFeatured ? "fill-amber-400" : ""}`} />
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleToggleFeatured(product)}
                              title={isFeatured ? t("admin.products.removeFeatured") : t("admin.products.markFeatured")}
                              className={`p-1 transition-colors ${isFeatured
                                  ? "text-amber-500 hover:text-amber-600"
                                  : "text-gray-300 hover:text-gray-500"
                                }`}
                            >
                              <Star className={`h-5 w-5 ${isFeatured ? "fill-amber-400" : ""}`} />
                            </button>
                          )}
                          {isFeatured && settings.heroProductId === product.id && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-800 whitespace-nowrap">
                              {t("admin.products.frontBadge")}
                            </span>
                          )}
                          {isSuperAdmin && isFeatured && settings.heroProductId !== product.id && product.isActive && (
                            <button
                              type="button"
                              onClick={() => handleSetFrontProduct(product)}
                              title={t("admin.products.setFrontTooltip")}
                              className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 hover:bg-amber-100 max-w-[96px] leading-tight"
                            >
                              {t("admin.products.setFrontTooltip")}
                            </button>
                          )}
                        </div>
                      </td>

                      {!isReadOnly && (
                        <td className="sticky end-0 z-10 bg-white group-hover:bg-gray-50 px-3 py-3 text-end whitespace-nowrap shadow-[-6px_0_8px_-6px_rgba(0,0,0,0.08)]">
                          <div className="flex items-center justify-end space-x-1">
                            <button
                              type="button"
                              onClick={() => openEditModal(product)}
                              title={t("admin.products.editTooltip")}
                              aria-label={t("admin.products.editTooltip")}
                              className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#15161d]"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDuplicate(product)}
                              title={t("admin.products.duplicateTooltip")}
                              aria-label={t("admin.products.duplicateTooltip")}
                              className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-blue-600"
                            >
                              <Copy className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteModalProduct(product)}
                              title={t("admin.products.deleteTooltip")}
                              aria-label={t("admin.products.deleteTooltip")}
                              className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
            <div className="text-xs text-gray-500">
              {t("admin.products.showingPage", { page, total: totalPages, count: totalCount })}
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                {t("admin.common.previous")}
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                {t("admin.common.next")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CREATE / EDIT PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl bg-white shadow-2xl border border-gray-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h3 className="text-lg font-black uppercase tracking-tight text-[#15161d]">
                  {formMode === "create"
                    ? t("admin.products.modalAddTitle")
                    : t("admin.products.modalEditTitle", { title: formData.title })}
                </h3>
                <p className="text-xs text-gray-500">
                  {t("admin.products.modalSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Tab Navigation */}
            <div className="flex flex-wrap border-b border-gray-200 bg-gray-50/80 px-4 sm:px-6">
              {[
                { id: "basic", label: t("admin.products.tabBasic") },
                { id: "pricing", label: t("admin.products.tabPricing") },
                { id: "media", label: t("admin.products.tabMedia", { count: formData.images.length }) },
                { id: "specs", label: t("admin.products.tabSpecs") },
                { id: "description", label: t("admin.products.tabDescription") }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`border-b-2 px-3 sm:px-4 py-2.5 sm:py-3 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === tab.id
                      ? "border-[#0077fe] text-[#0077fe]"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              {formError && (
                <div className="rounded-md bg-red-50 p-3 text-xs font-medium text-red-700 border border-red-200 flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* TAB 1: BASIC INFO */}
              {activeTab === "basic" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.productTitleLabel")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder={t("admin.products.productTitlePlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.brandLabel")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.brand}
                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                        placeholder={t("admin.products.brandPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.categoryLabel")} <span className="text-red-500">*</span>
                      </label>
                      <select
                        required
                        value={formData.categoryId}
                        onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      >
                        <option value="">{t("admin.products.selectCategory")}</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.skuLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.sku}
                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        placeholder={t("admin.products.skuPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm font-mono focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.conditionLabel")}
                      </label>
                      <select
                        value={formData.condition}
                        onChange={(e) => setFormData({ ...formData, condition: e.target.value as any })}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      >
                        <option value="NEW">{t("admin.products.conditionNew")}</option>
                        <option value="REFURBISHED">{t("admin.products.conditionRefurbished")}</option>
                        <option value="USED">{t("admin.products.conditionUsed")}</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.handleLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.handle}
                        onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                        placeholder={t("admin.products.handlePlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm font-mono text-gray-600 focus:border-[#0077fe] focus:outline-none"
                      />
                      {formMode === "edit" && (
                        <label className="mt-1.5 flex items-center space-x-2 text-xs text-gray-600">
                          <input
                            type="checkbox"
                            checked={formData.regenerateHandle}
                            onChange={(e) => setFormData({ ...formData, regenerateHandle: e.target.checked })}
                            className="rounded text-[#0077fe] focus:ring-[#0077fe]"
                          />
                          <span>{t("admin.products.regenerateHandle")}</span>
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Active & Featured Flags */}
                  <div className="flex flex-wrap items-center gap-6 rounded-lg bg-gray-50 p-4 border border-gray-200">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                        className="rounded h-4 w-4 text-[#0077fe] focus:ring-[#0077fe]"
                      />
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-800">
                        {t("admin.products.activeOnStorefront")}
                      </span>
                    </label>

                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isFeatured}
                        onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                        className="rounded h-4 w-4 text-[#0077fe] focus:ring-[#0077fe]"
                      />
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-800">
                        {t("admin.products.featuredOnHome")}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* TAB 2: PRICING & INVENTORY */}
              {activeTab === "pricing" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.sellingPriceLabel", { currency: currencySymbol })} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder={t("admin.products.sellingPricePlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm font-bold focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.comparePriceLabel", { currency: currencySymbol })} <span className="text-gray-400 font-normal">{t("admin.products.comparePriceOptional")}</span>
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        value={formData.compare}
                        onChange={(e) => setFormData({ ...formData, compare: e.target.value })}
                        placeholder={t("admin.products.comparePricePlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                      {formData.compare && parseFloat(formData.compare) <= parseFloat(formData.price || "0") && (
                        <p className="mt-1 text-xs text-red-600 font-medium">
                          {t("admin.products.comparePriceWarning")}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.costPriceLabel", { currency: currencySymbol })} <span className="text-gray-400 font-normal">{t("admin.products.costPriceHint")}</span>
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.costPrice}
                        onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                        placeholder={t("admin.products.costPricePlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.supplierLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.supplier}
                        onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                        placeholder={t("admin.products.supplierPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.stockQtyLabel")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        required
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm font-bold focus:border-[#0077fe] focus:outline-none"
                      />
                      <p className="mt-1 text-[11px] text-gray-500">
                        {t("admin.products.stockQtyHint")}
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.lowStockThresholdLabel")}
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={formData.lowStockThreshold}
                        onChange={(e) => setFormData({ ...formData, lowStockThreshold: e.target.value })}
                        placeholder={t("admin.products.lowStockThresholdPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: MEDIA / IMAGES */}
              {activeTab === "media" && (
                <div className="space-y-4">
                  {/* Upload Controls */}
                  <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center hover:border-[#0077fe] transition-colors">
                    <UploadCloud className="mx-auto h-8 w-8 text-gray-400" />
                    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-gray-700">
                      {t("admin.products.uploadTitle")}
                    </p>
                    <p className="text-[11px] text-gray-400">{t("admin.products.uploadHint")}</p>
                    <label className="mt-3 inline-flex cursor-pointer items-center space-x-1.5 rounded bg-[#15161d] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-black">
                      <Plus className="h-4 w-4" />
                      <span>{uploadingImage ? t("admin.products.uploading") : t("admin.products.selectFiles")}</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileUpload}
                        disabled={uploadingImage}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Manual URL input */}
                  <div className="flex items-center space-x-2">
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder={t("admin.products.imageUrlPlaceholder")}
                      className="flex-1 rounded border border-gray-300 px-3 py-1.5 text-xs focus:border-[#0077fe] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="rounded bg-gray-800 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-black"
                    >
                      {t("admin.products.addUrl")}
                    </button>
                  </div>

                  {/* Image Gallery & Reordering */}
                  {formData.images.length === 0 ? (
                    <div className="py-8 text-center text-xs text-gray-400">
                      {t("admin.products.noImages")}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {formData.images.map((imgUrl, index) => (
                        <div
                          key={index}
                          className="relative group rounded-lg border border-gray-200 bg-white p-2 shadow-sm"
                        >
                          <div className="relative aspect-square w-full overflow-hidden rounded bg-gray-100">
                            <img
                              src={imgUrl}
                              alt={`Product upload ${index + 1}`}
                              className="h-full w-full object-cover"
                            />
                            {index === 0 && (
                              <span className="absolute top-1.5 start-1.5 rounded bg-[#0077fe] px-1.5 py-0.5 text-[9px] font-black uppercase text-white shadow">
                                {t("admin.products.coverPhoto")}
                              </span>
                            )}
                          </div>

                          <div className="mt-2 flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-1">
                              {index > 0 && (
                                <button
                                  type="button"
                                  onClick={() => handleMoveImage(index, "left")}
                                  title={t("admin.products.moveLeft")}
                                  className="rounded p-1 text-gray-500 hover:bg-gray-100"
                                >
                                  <ArrowDown className="h-3 w-3 -rotate-90" />
                                </button>
                              )}
                              {index < formData.images.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleMoveImage(index, "right")}
                                  title={t("admin.products.moveRight")}
                                  className="rounded p-1 text-gray-500 hover:bg-gray-100"
                                >
                                  <ArrowUp className="h-3 w-3 rotate-90" />
                                </button>
                              )}
                            </div>

                            <div className="flex items-center space-x-1">
                              {index !== 0 && (
                                <button
                                  type="button"
                                  onClick={() => handleSetPrimaryImage(index)}
                                  className="text-[10px] text-blue-600 hover:underline"
                                >
                                  {t("admin.products.makeCover")}
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                className="p-1 text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PHONE SPECIFICATIONS */}
              {activeTab === "specs" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.storageLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.storage}
                        onChange={(e) => setFormData({ ...formData, storage: e.target.value })}
                        placeholder={t("admin.products.storagePlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.ramLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.ram}
                        onChange={(e) => setFormData({ ...formData, ram: e.target.value })}
                        placeholder={t("admin.products.ramPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.screenLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.screen}
                        onChange={(e) => setFormData({ ...formData, screen: e.target.value })}
                        placeholder={t("admin.products.screenPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.batteryLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.battery}
                        onChange={(e) => setFormData({ ...formData, battery: e.target.value })}
                        placeholder={t("admin.products.batteryPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.cameraLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.camera}
                        onChange={(e) => setFormData({ ...formData, camera: e.target.value })}
                        placeholder={t("admin.products.cameraPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.processorLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.processor}
                        onChange={(e) => setFormData({ ...formData, processor: e.target.value })}
                        placeholder={t("admin.products.processorPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.networkLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.network}
                        onChange={(e) => setFormData({ ...formData, network: e.target.value })}
                        placeholder={t("admin.products.networkPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.warrantyLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.warranty}
                        onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
                        placeholder={t("admin.products.warrantyPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        {t("admin.products.specSummaryLabel")}
                      </label>
                      <input
                        type="text"
                        value={formData.spec}
                        onChange={(e) => setFormData({ ...formData, spec: e.target.value })}
                        placeholder={t("admin.products.specSummaryPlaceholder")}
                        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#0077fe] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Colors / Finishes Picker */}
                  <div className="rounded-lg bg-gray-50 p-4 border border-gray-200">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      {t("admin.products.finishesLabel")}
                    </label>
                    <div className="mt-2 flex items-center space-x-2">
                      <input
                        type="text"
                        value={newFinishInput}
                        onChange={(e) => setNewFinishInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddFinish();
                          }
                        }}
                        placeholder={t("admin.products.finishesPlaceholder")}
                        className="w-full max-w-xs rounded border border-gray-300 px-3 py-1.5 text-xs focus:border-[#0077fe] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddFinish}
                        className="rounded bg-gray-800 px-3 py-1.5 text-xs font-bold uppercase text-white hover:bg-black"
                      >
                        {t("admin.products.addFinish")}
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {formData.finishes.map((finish) => (
                        <span
                          key={finish}
                          className="inline-flex items-center space-x-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-800 border border-gray-300 shadow-sm"
                        >
                          <span>{finish}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFinish(finish)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: DESCRIPTION */}
              {activeTab === "description" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      {t("admin.products.descriptionLabel")}
                    </label>
                    <textarea
                      rows={8}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder={t("admin.products.descriptionPlaceholder")}
                      className="mt-1 w-full rounded border border-gray-300 p-3 text-sm focus:border-[#0077fe] focus:outline-none"
                    />
                  </div>

                  {/* LIVE PREVIEW OF PRODUCT CARD */}
                  <div className="mt-6 border-t border-gray-200 pt-4">
                    <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
                      <Eye className="h-4 w-4 text-[#0077fe]" />
                      <span>{t("admin.products.livePreviewTitle")}</span>
                    </div>

                    <div className="max-w-xs rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                        {formData.images[0] ? (
                          <img
                            src={formData.images[0]}
                            alt="Preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-gray-400">
                            <ImageIcon className="h-8 w-8" />
                          </div>
                        )}
                        {formData.compare && parseFloat(formData.compare) > parseFloat(formData.price || "0") && (
                          <span className="absolute top-2 start-2 rounded bg-[#0077fe] px-2 py-0.5 text-[10px] font-black uppercase text-white shadow">
                            {t("admin.products.saleBadge")}
                          </span>
                        )}
                      </div>

                      <div className="mt-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          {categories.find((c) => String(c.id) === formData.categoryId)?.name || t("admin.products.previewCategoryFallback")}
                        </span>
                        <h4 className="font-bold text-gray-900 truncate">
                          {formData.title || t("admin.products.previewTitleFallback")}
                        </h4>
                        <p className="text-xs text-gray-500 truncate">
                          {formData.spec || `${formData.storage || ""} · ${formData.ram || ""}`.trim()}
                        </p>
                        <div className="mt-2 flex items-baseline space-x-2">
                          <span className="text-lg font-black text-gray-900">
                            {formatPrice(formData.price || 0)}
                          </span>
                          {formData.compare && parseFloat(formData.compare) > parseFloat(formData.price || "0") && (
                            <span className="text-xs text-gray-400 line-through">
                              {formatPrice(formData.compare)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded border border-gray-300 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100"
                >
                  {t("admin.common.cancel")}
                </button>
                <div className="flex items-center space-x-2">
                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="inline-flex items-center space-x-1.5 rounded bg-[#0077fe] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow hover:bg-[#b0001e] disabled:opacity-50"
                  >
                    {formSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{formMode === "create" ? t("admin.products.createProductBtn") : t("admin.common.saveChanges")}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE / ARCHIVE CONFIRMATION MODAL */}
      {deleteModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl border border-gray-200 space-y-4">
            <div className="flex items-center space-x-3 text-red-600">
              <AlertTriangle className="h-6 w-6" />
              <h3 className="text-lg font-bold text-gray-900">{t("admin.products.deleteModalTitle")}</h3>
            </div>

            <p className="text-sm text-gray-600">
              {t("admin.products.deleteModalConfirm")}{" "}
              <strong className="text-gray-900">"{deleteModalProduct.title}"</strong>?
            </p>

            <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800 border border-amber-200">
              <p className="font-semibold">{t("admin.products.orderProtectionTitle")}</p>
              <p className="mt-1">
                {t("admin.products.orderProtectionDesc")}
              </p>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalProduct(null)}
                className="rounded border border-gray-300 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100"
              >
                {t("admin.common.cancel")}
              </button>
              <button
                type="button"
                disabled={deleteLoading}
                onClick={confirmDelete}
                className="inline-flex items-center space-x-1.5 rounded bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleteLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{t("admin.products.deleteArchive")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
