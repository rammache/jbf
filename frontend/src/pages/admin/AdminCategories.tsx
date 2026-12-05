import React, { useState, useEffect, useCallback } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  Edit2,
  FolderTree,
  ImageIcon,
  Loader2,
  Package,
  Plus,
  RefreshCw,
  Search,
  Tag,
  Trash2,
  X
} from "lucide-react";
import { api, ApiError } from "../../api";
import { Category } from "../../types";
import { useCategories } from "../../context/CategoryContext";
import { useLanguage } from "../../context/LanguageContext";

export const AdminCategories: React.FC = () => {
  const { refreshCategories: refreshStorefrontCategories } = useCategories();
  const { t } = useLanguage();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [bannerMessage, setBannerMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Reorder state
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);

  // Create / Edit modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formSortOrder, setFormSortOrder] = useState(0);
  const [formIsActive, setFormIsActive] = useState(true);
  const [formRegenerateSlug, setFormRegenerateSlug] = useState(false);
  const [submittingForm, setSubmittingForm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Delete modal state
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  const [reassignTargetId, setReassignTargetId] = useState<number | "">("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Fetch admin categories
  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get<{ success: boolean; data: Category[] }>("/api/admin/categories");
      if (res.success && Array.isArray(res.data)) {
        setCategories(res.data);
      }
    } catch (err: any) {
      setBannerMessage({
        type: "error",
        text: err instanceof ApiError ? err.message : t("admin.categories.loadFailed")
      });
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Clear banner automatically
  useEffect(() => {
    if (bannerMessage) {
      const timer = setTimeout(() => setBannerMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [bannerMessage]);

  // Open Create Modal
  const handleOpenCreate = () => {
    setEditingCategory(null);
    setFormName("");
    setFormSlug("");
    setFormDescription("");
    setFormImage("");
    const nextOrder = categories.length > 0 ? Math.max(...categories.map((c) => c.sortOrder ?? 0)) + 1 : 0;
    setFormSortOrder(nextOrder);
    setFormIsActive(true);
    setFormRegenerateSlug(false);
    setFormError(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (category: Category) => {
    setEditingCategory(category);
    setFormName(category.name);
    setFormSlug(category.slug);
    setFormDescription(category.description || "");
    setFormImage(category.image || "");
    setFormSortOrder(category.sortOrder ?? 0);
    setFormIsActive(category.isActive ?? true);
    setFormRegenerateSlug(false);
    setFormError(null);
    setIsModalOpen(true);
  };

  // Submit Create or Edit Form
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormError(t("admin.categories.nameRequired"));
      return;
    }

    setSubmittingForm(true);
    setFormError(null);

    try {
      if (editingCategory) {
        // Edit mode
        await api.put(`/api/admin/categories/${editingCategory.id}`, {
          name: formName.trim(),
          slug: formSlug.trim() ? formSlug.trim() : undefined,
          description: formDescription.trim() || null,
          image: formImage.trim() || null,
          sortOrder: Number(formSortOrder),
          isActive: formIsActive,
          regenerateSlug: formRegenerateSlug
        });
        setBannerMessage({ type: "success", text: t("admin.categories.updatedSuccess", { name: formName.trim() }) });
      } else {
        // Create mode
        await api.post("/api/admin/categories", {
          name: formName.trim(),
          slug: formSlug.trim() ? formSlug.trim() : undefined,
          description: formDescription.trim() || null,
          image: formImage.trim() || null,
          sortOrder: Number(formSortOrder),
          isActive: formIsActive
        });
        setBannerMessage({ type: "success", text: t("admin.categories.createdSuccess", { name: formName.trim() }) });
      }

      setIsModalOpen(false);
      await fetchCategories();
      await refreshStorefrontCategories();
    } catch (err: any) {
      setFormError(err instanceof ApiError ? err.message : t("admin.categories.saveFailed"));
    } finally {
      setSubmittingForm(false);
    }
  };

  // Instant Active Toggle
  const handleToggleActive = async (category: Category) => {
    try {
      const nextActive = !category.isActive;
      await api.put(`/api/admin/categories/${category.id}`, {
        isActive: nextActive
      });

      setCategories((prev) =>
        prev.map((c) => (c.id === category.id ? { ...c, isActive: nextActive } : c))
      );
      await refreshStorefrontCategories();
      setBannerMessage({
        type: "success",
        text: t("admin.categories.statusUpdated", {
          name: category.name,
          state: nextActive ? t("admin.common.active") : t("admin.common.inactive")
        })
      });
    } catch (err: any) {
      setBannerMessage({
        type: "error",
        text: err instanceof ApiError ? err.message : t("admin.categories.statusFailed")
      });
    }
  };

  // Reordering categories
  const handleMoveCategory = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    const updated = [...categories];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);

    // Update sortOrder values to match new positions
    const reordered = updated.map((cat, i) => ({
      ...cat,
      sortOrder: i
    }));

    setCategories(reordered);
    setHasOrderChanges(true);
  };

  const handleSaveOrder = async () => {
    setSavingOrder(true);
    try {
      const orders = categories.map((cat, i) => ({
        id: cat.id,
        sortOrder: i
      }));

      await api.put("/api/admin/categories/reorder", { orders });
      setHasOrderChanges(false);
      await refreshStorefrontCategories();
      setBannerMessage({ type: "success", text: t("admin.categories.orderSaved") });
    } catch (err: any) {
      setBannerMessage({
        type: "error",
        text: err instanceof ApiError ? err.message : t("admin.categories.orderSaveFailed")
      });
    } finally {
      setSavingOrder(false);
    }
  };

  // Open Delete Modal
  const handleOpenDelete = (category: Category) => {
    setDeletingCategory(category);
    setReassignTargetId("");
    setDeleteError(null);
  };

  // Confirm Delete
  const handleConfirmDelete = async () => {
    if (!deletingCategory) return;
    setIsDeleting(true);
    setDeleteError(null);

    const productCount = deletingCategory._count?.products ?? 0;

    try {
      const payload =
        productCount > 0 && reassignTargetId !== ""
          ? { reassignToCategoryId: Number(reassignTargetId) }
          : undefined;

      await api.delete(`/api/admin/categories/${deletingCategory.id}`, {
        json: payload
      });

      setBannerMessage({
        type: "success",
        text: t("admin.categories.deletedSuccess", { name: deletingCategory.name })
      });
      setDeletingCategory(null);
      await fetchCategories();
      await refreshStorefrontCategories();
    } catch (err: any) {
      setDeleteError(err instanceof ApiError ? err.message : t("admin.categories.deleteFailed"));
    } finally {
      setIsDeleting(false);
    }
  };

  // Filtered categories
  const filteredCategories = categories.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.slug.toLowerCase().includes(q) ||
      (c.description || "").toLowerCase().includes(q)
    );
  });

  const totalProducts = categories.reduce((sum, c) => sum + (c._count?.products ?? 0), 0);
  const activeCount = categories.filter((c) => c.isActive).length;
  const otherCategories = deletingCategory
    ? categories.filter((c) => c.id !== deletingCategory.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Top Banner Alert */}
      {bannerMessage && (
        <div
          role="alert"
          className={`flex items-center justify-between rounded-lg p-4 text-xs font-semibold shadow-sm ${
            bannerMessage.type === "success"
              ? "border border-green-200 bg-green-50 text-green-900"
              : "border border-red-200 bg-red-50 text-red-900"
          }`}
        >
          <div className="flex items-center gap-2">
            {bannerMessage.type === "success" ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-600" />
            )}
            <p>{bannerMessage.text}</p>
          </div>
          <button
            type="button"
            onClick={() => setBannerMessage(null)}
            className="rounded p-1 hover:bg-black/5"
            aria-label={t("admin.layout.dismissAlert")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Header and Action Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight text-[#15161d]">
            {t("admin.categories.title")}
          </h2>
          <p className="text-xs text-gray-500">
            {t("admin.categories.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {hasOrderChanges && (
            <button
              type="button"
              onClick={handleSaveOrder}
              disabled={savingOrder}
              className="inline-flex items-center gap-2 rounded bg-amber-600 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-amber-700 disabled:opacity-70"
            >
              {savingOrder ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              {t("admin.categories.saveNewOrder")}
            </button>
          )}

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 rounded bg-[#0077fe] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#005fc9]"
          >
            <Plus className="h-4 w-4" />
            {t("admin.categories.newCategory")}
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">{t("admin.categories.totalCategories")}</span>
            <FolderTree className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#15161d]">{categories.length}</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">{t("admin.categories.activeDepartments")}</span>
            <Tag className="h-4 w-4 text-green-600" />
          </div>
          <p className="mt-2 text-2xl font-black text-green-700">{activeCount}</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">{t("admin.categories.inactive")}</span>
            <Tag className="h-4 w-4 text-gray-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-gray-500">{categories.length - activeCount}</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">{t("admin.categories.categorizedProducts")}</span>
            <Package className="h-4 w-4 text-[#0077fe]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#15161d]">{totalProducts}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute start-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder={t("admin.categories.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded border border-gray-300 py-1.5 ps-9 pe-3 text-xs focus:border-[#0077fe] focus:outline-none"
          />
        </div>
        <p className="text-xs font-semibold text-gray-500">
          {t("admin.categories.showingCount", { shown: filteredCategories.length, total: categories.length })}
        </p>
      </div>

      {/* Categories List */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-[#0077fe]" />
            <p className="text-xs font-semibold text-gray-500">{t("admin.categories.loading")}</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-2 p-6 text-center">
            <FolderTree className="h-10 w-10 text-gray-300" />
            <p className="text-sm font-bold text-gray-700">{t("admin.categories.noFound")}</p>
            <p className="text-xs text-gray-400">
              {searchQuery ? t("admin.categories.tryClear") : t("admin.categories.clickNew")}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-gray-200 text-xs">
              {filteredCategories.map((cat, index) => {
                const productCount = cat._count?.products ?? 0;
                return (
                  <div key={cat.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {cat.image ? (
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-11 w-11 flex-shrink-0 rounded border border-gray-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded border border-dashed border-gray-200 bg-gray-50 text-gray-400">
                            <ImageIcon className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-[#15161d] truncate">{cat.name}</p>
                          <p className="font-mono text-[10px] text-gray-400 truncate">/{cat.slug}</p>
                          {cat.description && (
                            <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">{cat.description}</p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleActive(cat)}
                        className={`flex-shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
                          cat.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${cat.isActive ? "bg-green-600" : "bg-gray-400"}`} />
                        {cat.isActive ? t("admin.common.active") : t("admin.common.inactive")}
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                          <Package className="h-3 w-3" /> {productCount}
                        </span>
                        <div className="inline-flex items-center gap-1 rounded border border-gray-200 px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => handleMoveCategory(index, "up")}
                            disabled={index === 0}
                            className="p-0.5 text-gray-400 hover:text-gray-700 disabled:opacity-30"
                            title={t("admin.categories.moveUp")}
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-mono text-[11px] font-bold text-gray-600">
                            {cat.sortOrder ?? index}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleMoveCategory(index, "down")}
                            disabled={index === categories.length - 1}
                            className="p-0.5 text-gray-400 hover:text-gray-700 disabled:opacity-30"
                            title={t("admin.categories.moveDown")}
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(cat)}
                          className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#15161d]"
                          title={t("admin.categories.editCategoryTitle")}
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDelete(cat)}
                          className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                          title={t("admin.categories.deleteCategoryTitle")}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-start text-xs">
              <thead className="border-b border-gray-200 bg-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-3 px-4 text-center w-20">{t("admin.categories.colOrder")}</th>
                  <th className="py-3 px-4">{t("admin.categories.colImage")}</th>
                  <th className="py-3 px-4">{t("admin.categories.colCategory")}</th>
                  <th className="py-3 px-4">{t("admin.categories.colDescription")}</th>
                  <th className="py-3 px-4 text-center">{t("admin.categories.colProducts")}</th>
                  <th className="py-3 px-4 text-center">{t("admin.categories.colStatus")}</th>
                  <th className="py-3 px-4 text-end">{t("admin.categories.colActions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCategories.map((cat, index) => {
                  const productCount = cat._count?.products ?? 0;

                  return (
                    <tr key={cat.id} className="transition hover:bg-gray-50/70">
                      {/* Reorder arrows */}
                      <td className="py-3 px-4 text-center">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveCategory(index, "up")}
                            disabled={index === 0}
                            className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700 disabled:opacity-30 disabled:hover:bg-transparent"
                            title={t("admin.categories.moveUp")}
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-mono text-[11px] font-bold text-gray-600">
                            {cat.sortOrder ?? index}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleMoveCategory(index, "down")}
                            disabled={index === categories.length - 1}
                            className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700 disabled:opacity-30 disabled:hover:bg-transparent"
                            title={t("admin.categories.moveDown")}
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Image Thumbnail */}
                      <td className="py-3 px-4">
                        {cat.image ? (
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-10 w-10 rounded border border-gray-200 object-cover shadow-xs"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded border border-dashed border-gray-200 bg-gray-50 text-gray-400">
                            <ImageIcon className="h-4 w-4" />
                          </div>
                        )}
                      </td>

                      {/* Category Name & Slug */}
                      <td className="py-3 px-4">
                        <p className="font-bold text-[#15161d]">{cat.name}</p>
                        <p className="font-mono text-[10px] text-gray-400">/{cat.slug}</p>
                      </td>

                      {/* Description */}
                      <td className="py-3 px-4 text-gray-600 max-w-xs truncate">
                        {cat.description || <span className="italic text-gray-400">{t("admin.categories.noDescription")}</span>}
                      </td>

                      {/* Product Count */}
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            productCount > 0
                              ? "bg-blue-50 text-blue-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          <Package className="h-3 w-3" />
                          {productCount}
                        </span>
                      </td>

                      {/* Active Status Toggle */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(cat)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
                            cat.isActive
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          }`}
                          title={cat.isActive ? t("admin.categories.clickToDeactivate") : t("admin.categories.clickToActivate")}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              cat.isActive ? "bg-green-600" : "bg-gray-400"
                            }`}
                          />
                          {cat.isActive ? t("admin.common.active") : t("admin.common.inactive")}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-end">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(cat)}
                            className="rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#15161d]"
                            title={t("admin.categories.editCategoryTitle")}
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenDelete(cat)}
                            className="rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                            title={t("admin.categories.deleteCategoryTitle")}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 bg-gray-50">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#15161d]">
                {editingCategory
                  ? t("admin.categories.modalEditTitle", { name: editingCategory.name })
                  : t("admin.categories.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="overflow-y-auto p-6 space-y-4 text-xs">
              {formError && (
                <div className="rounded border border-red-200 bg-red-50 p-3 text-red-800 font-semibold flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                  <p>{formError}</p>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block font-bold text-gray-700 mb-1 uppercase tracking-wider text-[10px]">
                  {t("admin.categories.nameLabel")}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t("admin.categories.namePlaceholder")}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded border border-gray-300 p-2 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block font-bold text-gray-700 mb-1 uppercase tracking-wider text-[10px]">
                  {t("admin.categories.slugLabel")}
                </label>
                <input
                  type="text"
                  placeholder={t("admin.categories.slugPlaceholder")}
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  className="w-full rounded border border-gray-300 p-2 font-mono text-xs focus:border-[#0077fe] focus:outline-none"
                />
                <p className="mt-1 text-[10px] text-gray-400">
                  {t("admin.categories.slugHelp")}
                </p>
              </div>

              {/* Slug stability checkbox on Edit */}
              {editingCategory && (
                <div className="rounded border border-amber-200 bg-amber-50/60 p-3">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formRegenerateSlug}
                      onChange={(e) => setFormRegenerateSlug(e.target.checked)}
                      className="mt-0.5 rounded border-gray-300 text-[#0077fe] focus:ring-[#0077fe]"
                    />
                    <div>
                      <span className="font-bold text-amber-900">
                        {t("admin.categories.regenerateSlugLabel")}
                      </span>
                      <p className="text-[10px] text-amber-700 leading-tight mt-0.5">
                        {t("admin.categories.regenerateSlugHelp")}
                      </p>
                    </div>
                  </label>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block font-bold text-gray-700 mb-1 uppercase tracking-wider text-[10px]">
                  {t("admin.categories.descriptionLabel")}
                </label>
                <textarea
                  rows={3}
                  placeholder={t("admin.categories.descriptionPlaceholder")}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full rounded border border-gray-300 p-2 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              {/* Image URL & Preview */}
              <div>
                <label className="block font-bold text-gray-700 mb-1 uppercase tracking-wider text-[10px]">
                  {t("admin.categories.imageLabel")}
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder={t("admin.categories.imagePlaceholder")}
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="flex-1 rounded border border-gray-300 p-2 text-xs focus:border-[#0077fe] focus:outline-none"
                  />
                  {formImage && (
                    <button
                      type="button"
                      onClick={() => setFormImage("")}
                      className="rounded border border-gray-300 px-2 text-gray-500 hover:bg-gray-100"
                    >
                      {t("admin.common.clear")}
                    </button>
                  )}
                </div>

                {formImage && (
                  <div className="mt-2 flex items-center gap-3 rounded border border-gray-200 bg-gray-50 p-2">
                    <img
                      src={formImage}
                      alt="Preview"
                      className="h-12 w-12 rounded object-cover border border-gray-200"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-gray-700 truncate">{formName || t("admin.categories.categoryCoverFallback")}</p>
                      <p className="text-[10px] text-gray-400">{t("admin.categories.livePreview")}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sort Order & Active */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1 uppercase tracking-wider text-[10px]">
                    {t("admin.categories.sortOrderLabel")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formSortOrder}
                    onChange={(e) => setFormSortOrder(Number(e.target.value))}
                    className="w-full rounded border border-gray-300 p-2 text-xs focus:border-[#0077fe] focus:outline-none"
                  />
                </div>

                <div className="flex items-center sm:pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formIsActive}
                      onChange={(e) => setFormIsActive(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-[#0077fe] focus:ring-[#0077fe]"
                    />
                    <span className="font-bold text-gray-700">{t("admin.categories.isActiveLabel")}</span>
                  </label>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded border border-gray-300 px-4 py-2 font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100"
                >
                  {t("admin.common.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submittingForm}
                  className="inline-flex items-center gap-2 rounded bg-[#0077fe] px-5 py-2 font-bold uppercase tracking-wider text-white hover:bg-[#005fc9] disabled:opacity-70"
                >
                  {submittingForm && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingCategory ? t("admin.common.saveChanges") : t("admin.categories.createCategoryBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION & REASSIGN MODAL */}
      {deletingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl overflow-hidden">
            <div className="border-b border-gray-200 px-6 py-4 bg-red-50/50 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-black uppercase tracking-wider text-[#15161d]">
                {t("admin.categories.deleteModalTitle", { name: deletingCategory.name })}
              </h3>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {deleteError && (
                <div className="rounded border border-red-200 bg-red-50 p-3 text-red-800 font-semibold flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                  <p>{deleteError}</p>
                </div>
              )}

              {(deletingCategory._count?.products ?? 0) > 0 ? (
                <>
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900 space-y-2">
                    <p className="font-bold">
                      {t("admin.categories.cannotDeleteWarning", { count: deletingCategory._count?.products ?? 0 })}
                    </p>
                    <p className="text-[11px] leading-relaxed text-amber-800">
                      {t("admin.categories.reassignExplanation")}
                    </p>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1 uppercase tracking-wider text-[10px]">
                      {t("admin.categories.reassignToLabel")}
                    </label>
                    <select
                      value={reassignTargetId}
                      onChange={(e) => setReassignTargetId(e.target.value ? Number(e.target.value) : "")}
                      className="w-full rounded border border-gray-300 p-2 text-xs focus:border-[#0077fe] focus:outline-none"
                    >
                      <option value="">{t("admin.categories.chooseDestination")}</option>
                      {otherCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({t("admin.categories.productsCurrently", { count: c._count?.products ?? 0 })})
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <p className="text-gray-600 leading-relaxed">
                  {t("admin.categories.confirmDeleteText", { name: deletingCategory.name })}{" "}
                  {t("admin.categories.actionUndone")}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setDeletingCategory(null)}
                  className="rounded border border-gray-300 px-4 py-2 font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100"
                >
                  {t("admin.common.cancel")}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  disabled={
                    isDeleting ||
                    ((deletingCategory._count?.products ?? 0) > 0 && reassignTargetId === "")
                  }
                  className="inline-flex items-center gap-2 rounded bg-red-600 px-4 py-2 font-bold uppercase tracking-wider text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {(deletingCategory._count?.products ?? 0) > 0
                    ? t("admin.categories.reassignAndDelete")
                    : t("admin.categories.deleteCategoryBtn")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
