import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Search,
  CheckCircle,
  Clock,
  Truck,
  Package,
  XCircle,
  RotateCcw,
  AlertCircle,
  Eye,
  Loader2,
  Trash2,
  MessageCircle,
  Printer,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  X
} from "lucide-react";
import { api } from "../../api";
import { Order, OrderStatus, AdminOrdersResponse } from "../../types";
import { useAuth } from "../../context/AuthContext";
import { useSettings } from "../../context/SettingsContext";
import { useLanguage } from "../../context/LanguageContext";

const STATUS_CONFIG: Record<
  OrderStatus,
  { color: string; bg: string; border: string; icon: any }
> = {
  PENDING: {
    color: "text-amber-800",
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: Clock
  },
  CONFIRMED: {
    color: "text-blue-800",
    bg: "bg-blue-50",
    border: "border-blue-200",
    icon: CheckCircle
  },
  PROCESSING: {
    color: "text-indigo-800",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    icon: Package
  },
  SHIPPED: {
    color: "text-purple-800",
    bg: "bg-purple-50",
    border: "border-purple-200",
    icon: Truck
  },
  DELIVERED: {
    color: "text-green-800",
    bg: "bg-green-50",
    border: "border-green-200",
    icon: CheckCircle
  },
  CANCELLED: {
    color: "text-red-800",
    bg: "bg-red-50",
    border: "border-red-200",
    icon: XCircle
  },
  RETURNED: {
    color: "text-gray-800",
    bg: "bg-gray-100",
    border: "border-gray-300",
    icon: RotateCcw
  }
};

const STATUS_LIST: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED"
];

export const AdminOrders: React.FC = () => {
  const { admin } = useAuth();
  const isReadOnly = admin?.role === "STAFF";
  const { formatPrice } = useSettings();
  const { t, language } = useLanguage();
  const statusLabel = (status: OrderStatus) => t(`admin.orders.statusLabels.${status}`);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Pagination
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [totalRevenue, setTotalRevenue] = useState(0);

  // Modals
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch orders
  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.set("page", page.toString());
      params.set("pageSize", pageSize.toString());
      if (selectedStatus !== "ALL") {
        params.set("status", selectedStatus);
      }
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim());
      }

      const res = await api.get<AdminOrdersResponse>(`/api/admin/orders?${params.toString()}`);
      if (res.success) {
        setOrders(res.data);
        setTotalPages(res.totalPages || 1);
        setTotalOrders(res.total || 0);
        setStatusCounts(res.statusCounts || {});
        setTotalRevenue(res.totalRevenue || 0);

        // Keep selected order in sync if modal is open
        if (selectedOrder) {
          const updated = res.data.find((o) => o.id === selectedOrder.id);
          if (updated) setSelectedOrder(updated);
        }
      }
    } catch (err: any) {
      setError(err.message || t("admin.orders.loadFailed"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [page, selectedStatus, debouncedSearch]);

  // Handle status update
  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setActionLoading(true);
    setActionSuccess(null);
    try {
      const res = await api.put<{ success: boolean; message: string; data: Order }>(
        `/api/admin/orders/${orderId}/status`,
        { status: newStatus }
      );
      if (res.success) {
        setActionSuccess(res.message);
        setTimeout(() => setActionSuccess(null), 3000);
        await fetchOrders();
      }
    } catch (err: any) {
      alert(err.message || t("admin.orders.updateStatusFailed"));
    } finally {
      setActionLoading(false);
    }
  };

  // Handle order cancellation
  const handleConfirmCancel = async () => {
    if (!orderToCancel) return;
    setActionLoading(true);
    try {
      const res = await api.post<{ success: boolean; message: string }>(
        `/api/admin/orders/${orderToCancel.id}/cancel`,
        {}
      );
      if (res.success) {
        setOrderToCancel(null);
        await fetchOrders();
      }
    } catch (err: any) {
      alert(err.message || t("admin.orders.cancelFailed"));
    } finally {
      setActionLoading(false);
    }
  };

  // Handle order deletion
  const handleConfirmDelete = async () => {
    if (!orderToDelete) return;
    setActionLoading(true);
    try {
      const res = await api.delete<{ success: boolean; message: string }>(
        `/api/admin/orders/${orderToDelete.id}`
      );
      if (res.success) {
        setOrderToDelete(null);
        if (selectedOrder?.id === orderToDelete.id) {
          setSelectedOrder(null);
        }
        await fetchOrders();
      }
    } catch (err: any) {
      alert(err.message || t("admin.orders.deleteFailed"));
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-[#0077fe]" /> {t("admin.orders.title")}
            </h1>
            {isReadOnly && (
              <span className="rounded-full border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-700">
                {t("admin.settings.roles.STAFF")}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {t("admin.orders.subtitle")}
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              {t("admin.orders.totalOrders")}
            </span>
            <ShoppingCart className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-black text-gray-900 mt-1">{statusCounts.ALL || 0}</p>
          <span className="text-[10px] text-gray-500">{t("admin.orders.allRegistered")}</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
              {t("admin.orders.pending")}
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-amber-700 mt-1">{statusCounts.PENDING || 0}</p>
          <span className="text-[10px] text-gray-500">{t("admin.orders.awaitingConfirm")}</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
              {t("admin.orders.inDelivery")}
            </span>
            <Truck className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-black text-indigo-700 mt-1">
            {(statusCounts.PROCESSING || 0) + (statusCounts.SHIPPED || 0)}
          </p>
          <span className="text-[10px] text-gray-500">{t("admin.orders.processingTransit")}</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-green-600 uppercase tracking-wider">
              {t("admin.orders.delivered")}
            </span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-black text-green-700 mt-1">{statusCounts.DELIVERED || 0}</p>
          <span className="text-[10px] text-gray-500">{t("admin.orders.completedPaid")}</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#0077fe] uppercase tracking-wider">
              {t("admin.orders.codVolume")}
            </span>
            <DollarSign className="w-4 h-4 text-[#0077fe]" />
          </div>
          <p className="text-2xl font-black text-[#0077fe] mt-1">{formatPrice(totalRevenue)}</p>
          <span className="text-[10px] text-gray-500">{t("admin.orders.activeOrderValue")}</span>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 space-y-3">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <button
              onClick={() => {
                setSelectedStatus("ALL");
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${selectedStatus === "ALL"
                  ? "bg-[#15161d] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              {t("admin.orders.allOrdersTab", { count: statusCounts.ALL || 0 })}
            </button>
            {STATUS_LIST.map((st) => (
              <button
                key={st}
                onClick={() => {
                  setSelectedStatus(st);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition flex-shrink-0 flex items-center gap-1 ${selectedStatus === st
                    ? "bg-[#0077fe] text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                <span>{statusLabel(st)}</span>
                <span className="text-[10px] px-1.5 py-0.2 bg-black/10 rounded-full">
                  {statusCounts[st] || 0}
                </span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute start-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("admin.orders.searchPlaceholder")}
                className="w-full ps-9 pe-4 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0077fe] bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute end-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action Success Alert */}
        {actionSuccess && (
          <div className="mx-4 mt-4 p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" /> {actionSuccess}
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mx-4 mt-4 p-3 bg-red-50 border border-red-200 text-red-800 rounded-lg text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" /> {error}
          </div>
        )}

        {/* Orders List */}
        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100 text-xs">
          {loading ? (
            <div className="py-12 text-center text-gray-400">
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#0077fe]" />
              <p className="mt-2 text-xs">{t("admin.orders.loading")}</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="py-12 px-4 text-center text-gray-400">
              <ShoppingCart className="w-10 h-10 mx-auto text-gray-300" />
              <p className="mt-2 text-sm font-bold text-gray-600">{t("admin.orders.noFound")}</p>
              <p className="text-xs text-gray-400">
                {debouncedSearch || selectedStatus !== "ALL"
                  ? t("admin.orders.noFoundFilter")
                  : t("admin.orders.noFoundEmpty")}
              </p>
            </div>
          ) : (
            orders.map((order) => {
              const statusConf = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
              return (
                <div key={order.id} className="p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="font-mono font-bold text-[#15161d] hover:text-[#0077fe] flex items-center gap-1"
                    >
                      <span>{order.orderNumber}</span>
                      <Eye className="w-3.5 h-3.5 text-[#0077fe]" />
                    </button>

                    {isReadOnly ? (
                      <span
                        className={`inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-full border ${statusConf.bg} ${statusConf.color} ${statusConf.border}`}
                      >
                        {statusLabel(order.status)}
                      </span>
                    ) : (
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value as OrderStatus)}
                        disabled={actionLoading}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${statusConf.bg} ${statusConf.color} ${statusConf.border}`}
                      >
                        {STATUS_LIST.map((st) => (
                          <option key={st} value={st}>
                            {statusLabel(st)}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-gray-900 truncate">{order.customerName}</p>
                      <p className="text-[11px] text-gray-500 font-mono">{order.customerPhone}</p>
                      <p className="text-[11px] text-gray-400 truncate">{order.city || "—"}</p>
                    </div>
                    <div className="text-end flex-shrink-0">
                      <p className="font-bold text-gray-900 text-sm">{formatPrice(order.totalAmount)}</p>
                      <p className="text-[10px] text-gray-400">
                        {order.paymentMethod === "CARD" ? t("admin.orders.cardOnDelivery") : t("admin.orders.cashOnDelivery")}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-0.5 text-[11px] text-gray-600 bg-gray-50 rounded-lg p-2.5">
                    {order.items.slice(0, 2).map((item) => (
                      <p key={item.id} className="truncate">
                        <span className="font-semibold">{item.quantity}x</span> {item.productTitle}
                      </p>
                    ))}
                    {order.items.length > 2 && (
                      <p className="text-[10px] text-gray-400">
                        {t("admin.orders.moreItems", { count: order.items.length - 2 })}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString(language === "ar" ? "ar-MA" : "fr-MA", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 text-gray-500 hover:text-[#0077fe] hover:bg-gray-100 rounded transition"
                        title={t("admin.orders.viewDetails")}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!isReadOnly && order.status !== "CANCELLED" && (
                        <button
                          type="button"
                          onClick={() => setOrderToCancel(order)}
                          className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                          title={t("admin.orders.cancelOrderTooltip")}
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}
                      {!isReadOnly && (
                        <button
                          type="button"
                          onClick={() => setOrderToDelete(order)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                          title={t("admin.orders.deleteOrderTooltip")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-start border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3 px-4">{t("admin.orders.colOrderHash")}</th>
                <th className="py-3 px-4">{t("admin.orders.colCustomer")}</th>
                <th className="py-3 px-4">{t("admin.orders.colItems")}</th>
                <th className="py-3 px-4">{t("admin.orders.colTotalCod")}</th>
                <th className="py-3 px-4">{t("admin.orders.colStatus")}</th>
                <th className="py-3 px-4">{t("admin.orders.colDate")}</th>
                <th className="py-3 px-4 text-end">{t("admin.orders.colActions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#0077fe]" />
                    <p className="mt-2 text-xs">{t("admin.orders.loading")}</p>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400">
                    <ShoppingCart className="w-10 h-10 mx-auto text-gray-300" />
                    <p className="mt-2 text-sm font-bold text-gray-600">{t("admin.orders.noFound")}</p>
                    <p className="text-xs text-gray-400">
                      {debouncedSearch || selectedStatus !== "ALL"
                        ? t("admin.orders.noFoundFilter")
                        : t("admin.orders.noFoundEmpty")}
                    </p>
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const statusConf = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;

                  return (
                    <tr key={order.id} className="hover:bg-gray-50/80 transition">
                      {/* Order Number */}
                      <td className="py-3.5 px-4 font-mono">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="font-bold text-[#15161d] hover:text-[#0077fe] flex items-center gap-1 group"
                        >
                          <span>{order.orderNumber}</span>
                          <Eye className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition text-[#0077fe]" />
                        </button>
                      </td>

                      {/* Customer Details */}
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-gray-900">{order.customerName}</p>
                        <p className="text-[11px] text-gray-500 font-mono">{order.customerPhone}</p>
                        <p className="text-[11px] text-gray-400">
                          {order.city || "—"}
                        </p>
                      </td>

                      {/* Items Preview */}
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="space-y-0.5">
                          {order.items.slice(0, 2).map((item) => (
                            <p key={item.id} className="truncate text-gray-700">
                              <span className="font-semibold">{item.quantity}x</span>{" "}
                              {item.productTitle}
                              {item.selectedFinish ? ` (${item.selectedFinish})` : ""}
                            </p>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-[10px] text-gray-400 font-medium">
                              {t("admin.orders.moreItems", { count: order.items.length - 2 })}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Financial Total */}
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-gray-900 text-sm">
                          {formatPrice(order.totalAmount)}
                        </p>
                        <span className="text-[10px] text-gray-400">
                          {order.paymentMethod === "CARD"
                            ? t("admin.orders.cardOnDelivery")
                            : t("admin.orders.cashOnDelivery")}
                        </span>
                      </td>

                      {/* Status Selector Badge */}
                      <td className="py-3.5 px-4">
                        {isReadOnly ? (
                          <span
                            className={`inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-full border ${statusConf.bg} ${statusConf.color} ${statusConf.border}`}
                          >
                            {statusLabel(order.status)}
                          </span>
                        ) : (
                          <div className="relative inline-block">
                            <select
                              value={order.status}
                              onChange={(e) =>
                                handleUpdateStatus(order.id, e.target.value as OrderStatus)
                              }
                              disabled={actionLoading}
                              className={`text-xs font-bold px-2.5 py-1 rounded-full border appearance-none pe-6 cursor-pointer focus:outline-none ${statusConf.bg} ${statusConf.color} ${statusConf.border}`}
                            >
                              {STATUS_LIST.map((st) => (
                                <option key={st} value={st}>
                                  {statusLabel(st)}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </td>

                      {/* Date */}
                      <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                        <p className="font-medium">
                          {new Date(order.createdAt).toLocaleDateString(language === "ar" ? "ar-MA" : "fr-MA", {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </p>
                        <p className="text-[10px] text-gray-400">
                          {new Date(order.createdAt).toLocaleTimeString(language === "ar" ? "ar-MA" : "fr-MA", {
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </p>
                      </td>

                      {/* Action Menu */}
                      <td className="py-3.5 px-4 text-end">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 text-gray-500 hover:text-[#0077fe] hover:bg-gray-100 rounded transition"
                            title={t("admin.orders.viewDetails")}
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {!isReadOnly && order.status !== "CANCELLED" && (
                            <button
                              type="button"
                              onClick={() => setOrderToCancel(order)}
                              className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                              title={t("admin.orders.cancelOrderTooltip")}
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}

                          {!isReadOnly && (
                            <button
                              type="button"
                              onClick={() => setOrderToDelete(order)}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                              title={t("admin.orders.deleteOrderTooltip")}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <span>
              {t("admin.orders.showingPage", { page, total: totalPages, count: totalOrders })}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-40 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-40 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ================= ORDER DETAILS MODAL ================= */}
      {selectedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-center justify-center"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          />

          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden z-10 border border-gray-200">
            {/* Modal Header */}
            <div className="p-5 bg-[#15161d] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {t("admin.orders.modalTitle")}
                </span>
                <h2 className="text-lg font-black font-mono mt-0.5">
                  #{selectedOrder.orderNumber}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="p-1.5 text-gray-400 hover:text-white transition"
                  title={t("admin.orders.printSlip")}
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
              {/* Status Update Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 gap-3">
                <div>
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                    {t("admin.orders.fulfillmentStatus")}
                  </span>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {t("admin.orders.cancelRestoresStock")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isReadOnly ? (
                    <span
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                        (STATUS_CONFIG[selectedOrder.status] || STATUS_CONFIG.PENDING).bg
                      } ${
                        (STATUS_CONFIG[selectedOrder.status] || STATUS_CONFIG.PENDING).color
                      } ${
                        (STATUS_CONFIG[selectedOrder.status] || STATUS_CONFIG.PENDING).border
                      }`}
                    >
                      {statusLabel(selectedOrder.status)}
                    </span>
                  ) : (
                    <select
                      value={selectedOrder.status}
                      onChange={(e) =>
                        handleUpdateStatus(selectedOrder.id, e.target.value as OrderStatus)
                      }
                      disabled={actionLoading}
                      className="text-xs font-bold px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-[#0077fe]"
                    >
                      {STATUS_LIST.map((st) => (
                        <option key={st} value={st}>
                          {statusLabel(st)}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Customer Contact & Delivery Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2 text-xs">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    {t("admin.orders.customerInfo")}
                  </span>
                  <p className="font-bold text-gray-900 text-sm">{selectedOrder.customerName}</p>
                  <div className="space-y-1 text-gray-600">
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <a href={`mailto:${selectedOrder.customerEmail}`} className="hover:underline">
                        {selectedOrder.customerEmail}
                      </a>
                    </p>
                    <p className="flex items-center gap-2 font-mono">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <a href={`tel:${selectedOrder.customerPhone}`} className="hover:underline">
                        {selectedOrder.customerPhone}
                      </a>
                    </p>
                  </div>

                  {/* One-click WhatsApp link for Jabour */}
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/${selectedOrder.customerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
                        t("admin.orders.whatsappPrefill", {
                          name: selectedOrder.customerName,
                          orderNumber: selectedOrder.orderNumber
                        })
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> {t("admin.orders.whatsappCustomer")}
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-2 text-xs">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    {t("admin.orders.shippingDestination")}
                  </span>
                  <div className="space-y-1 text-gray-700">
                    <p className="font-bold flex items-center gap-1.5 text-gray-900">
                      <MapPin className="w-3.5 h-3.5 text-[#0077fe]" />
                      {selectedOrder.city || "—"}
                    </p>
                    <p className="ps-5 text-gray-600">{selectedOrder.customerAddress}</p>
                  </div>
                  {selectedOrder.notes && (
                    <div className="mt-2 p-2 bg-amber-50 rounded border border-amber-200 text-amber-900 text-[11px]">
                      <strong>{t("admin.orders.notesLabel")}</strong> {selectedOrder.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                  {t("admin.orders.purchasedItems", { count: selectedOrder.items.length })}
                </span>
                <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100 text-xs">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="p-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {item.product?.images?.[0] ? (
                          <img
                            src={item.product.images[0]}
                            alt={item.productTitle}
                            className="w-12 h-12 object-cover rounded border bg-white"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded border bg-gray-50 flex items-center justify-center text-gray-400">
                            <Package className="w-5 h-5" />
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-gray-900">{item.productTitle}</p>
                          <p className="text-[11px] text-gray-500">
                            {t("admin.orders.qtyLabel")} <span className="font-semibold text-gray-800">{item.quantity}</span>
                            {item.selectedFinish && ` · ${t("admin.orders.finishLabel")} ${item.selectedFinish}`}
                            {item.product?.sku && ` · ${t("admin.orders.skuLabel")} ${item.product.sku}`}
                          </p>
                        </div>
                      </div>
                      <div className="text-end">
                        <p className="font-bold text-gray-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <p className="text-[10px] text-gray-400">{t("admin.orders.eachLabel", { price: formatPrice(item.price) })}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Totals */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>{t("admin.orders.subtotal")}</span>
                  <span className="font-bold text-gray-900">
                    {formatPrice(selectedOrder.subtotal || selectedOrder.totalAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t("admin.orders.deliveryFee")}</span>
                  <span className="font-bold text-green-700">
                    {selectedOrder.shippingFee === 0 ? t("admin.common.free") : formatPrice(selectedOrder.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm pt-2 border-t font-black text-gray-900">
                  <span>{t("admin.orders.totalDue")}</span>
                  <span className="text-base text-[#0077fe]">
                    {formatPrice(selectedOrder.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-xs uppercase tracking-wider rounded-lg transition"
              >
                {t("admin.common.close")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CANCEL CONFIRMATION DIALOG ================= */}
      {orderToCancel && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOrderToCancel(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4 z-10 border border-gray-200">
            <div className="flex items-center gap-3 text-amber-600">
              <XCircle className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 text-base">{t("admin.orders.cancelDialogTitle", { orderNumber: orderToCancel.orderNumber })}</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {t("admin.orders.cancelDialogDesc")}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOrderToCancel(null)}
                className="px-4 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                {t("admin.orders.keepOrder")}
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                disabled={actionLoading}
                className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition flex items-center gap-1.5"
              >
                {actionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />} {t("admin.orders.confirmCancellation")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= DELETE CONFIRMATION DIALOG ================= */}
      {orderToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOrderToDelete(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4 z-10 border border-gray-200">
            <div className="flex items-center gap-3 text-red-600">
              <Trash2 className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 text-base">{t("admin.orders.deleteDialogTitle", { orderNumber: orderToDelete.orderNumber })}</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {t("admin.orders.deleteDialogDesc")}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOrderToDelete(null)}
                className="px-4 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                {t("admin.common.cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={actionLoading}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition flex items-center gap-1.5"
              >
                {actionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />} {t("admin.orders.deletePermanently")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
