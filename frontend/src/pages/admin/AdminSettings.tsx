import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Store,
  CreditCard,
  Share2,
  Users,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  KeyRound,
  Mail,
  User,
  X,
  Video,
  Image as ImageIcon,
  UploadCloud,
  RotateCcw,
  Star,
  Sparkles
} from "lucide-react";
import { api, ApiError, resolveMediaUrl } from "../../api";
import { useAuth } from "../../context/AuthContext";
import { useSettings } from "../../context/SettingsContext";
import { useLanguage } from "../../context/LanguageContext";
import { AdminUser, Product, StoreSettings } from "../../types";
import { resolveHeroDisplay } from "../../utils/heroDisplay";

type SettingsTab = "profile" | "media" | "commerce" | "social" | "admins" | "security";

export const AdminSettings: React.FC = () => {
  const navigate = useNavigate();
  const { admin } = useAuth();
  const { settings, refreshSettings, applySettings, formatPrice } = useSettings();
  const { t, currencySymbol } = useLanguage();

  const isSuperAdmin = admin?.role === "SUPER_ADMIN";
  const [activeTab, setActiveTab] = useState<SettingsTab>(isSuperAdmin ? "profile" : "security");
  const [savingSettings, setSavingSettings] = useState(false);
  const [togglingMediaMode, setTogglingMediaMode] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState("");
  const [settingsError, setSettingsError] = useState("");
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [uploadingHeroImage, setUploadingHeroImage] = useState(false);
  const [mediaUploadError, setMediaUploadError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  // Store Settings Form State
  const [formData, setFormData] = useState<StoreSettings>(settings);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  // Admin Users List State
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"SUPER_ADMIN" | "ADMIN" | "STAFF">("ADMIN");
  const [userActionError, setUserActionError] = useState("");
  const [userActionSuccess, setUserActionSuccess] = useState("");
  const [creatingUser, setCreatingUser] = useState(false);

  // Password Change Form State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submittingPassword, setSubmittingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const fetchAdminUsers = async () => {
    try {
      setLoadingUsers(true);
      const res = await api.get<{ success: boolean; data: AdminUser[] }>("/api/admin/users");
      if (res?.success) {
        setAdminUsers(res.data);
      }
    } catch (err: any) {
      console.error("Failed to load admin users:", err);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (!isSuperAdmin && activeTab !== "security") {
      setActiveTab("security");
      return;
    }
    if (isSuperAdmin && activeTab === "admins") {
      fetchAdminUsers();
    }
    if (isSuperAdmin && activeTab === "media") {
      api
        .get<{ success?: boolean; data?: Product[] }>("/api/products")
        .then((json) => {
          if (json?.success && Array.isArray(json.data)) {
            setProducts(json.data);
          }
        })
        .catch(() => {});
    }
  }, [activeTab, isSuperAdmin]);

  const handleSaveStoreSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSuccess("");
    setSettingsError("");
    setSavingSettings(true);

    try {
      const payload = {
        storeName: formData.storeName,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        country: formData.country,
        currency: formData.currency,
        currencySymbol: formData.currencySymbol,
        shippingFee: Number(formData.shippingFee),
        freeShippingThreshold: Number(formData.freeShippingThreshold),
        announcement: formData.announcement || "",
        facebook: formData.facebook || null,
        instagram: formData.instagram || null,
        tiktok: formData.tiktok || null,
        twitter: formData.twitter || null,
        workingHours: formData.workingHours || "Lundi - Samedi : 10:00 - 22:00",
        aboutText: formData.aboutText || null,
        heroVideoUrl: formData.heroVideoUrl?.trim() || null,
        heroVideoEnabled: Boolean(formData.heroVideoEnabled),
        heroImageUrl: formData.heroImageUrl?.trim() || null,
        heroProductId: formData.heroProductId ?? null
      };

      const res = await api.put<{ success: boolean; message: string; data: StoreSettings }>(
        "/api/admin/settings",
        payload
      );

      if (res?.success) {
        if (res.data) {
          applySettings(res.data);
        }
        await refreshSettings({ silent: true });
        if (activeTab === "media" || activeTab === "profile") {
          navigate("/");
          return;
        }
        setSettingsSuccess(t("admin.settings.settingsUpdated"));
      }
    } catch (err: any) {
      setSettingsError(err instanceof ApiError ? err.message : t("admin.settings.settingsUpdateFailed"));
    } finally {
      setSavingSettings(false);
    }
  };

  const handleMediaUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "video" | "image"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMediaUploadError("");
    setSettingsSuccess("");
    if (target === "video") {
      setUploadingVideo(true);
    } else {
      setUploadingHeroImage(true);
    }

    try {
      const uploadFormData = new FormData();
      uploadFormData.append("media", file);

      const res = await api.post<{ success: boolean; url: string; mediaType: string }>(
        "/api/admin/upload-media",
        uploadFormData
      );

      if (res?.success && res.url) {
        if (target === "video") {
          setFormData((prev) => ({
            ...prev,
            heroVideoUrl: res.url,
            heroVideoEnabled: true
          }));
        } else {
          setFormData((prev) => ({
            ...prev,
            heroImageUrl: res.url
          }));
        }
      }
    } catch (err: any) {
      if (err instanceof ApiError && err.status === 413) {
        setMediaUploadError(t("admin.settings.uploadTooLarge"));
      } else {
        setMediaUploadError(err instanceof ApiError ? err.message : t("admin.settings.uploadFailed"));
      }
    } finally {
      if (target === "video") {
        setUploadingVideo(false);
      } else {
        setUploadingHeroImage(false);
      }
      e.target.value = "";
    }
  };

  const handleQuickHeroDisplayChange = async (updates: {
    heroVideoEnabled?: boolean;
    heroProductId?: number | null;
  }) => {
    setSettingsSuccess("");
    setSettingsError("");
    setFormData((prev) => ({ ...prev, ...updates }));
    setTogglingMediaMode(true);
    try {
      const res = await api.patch<{ success: boolean; data: StoreSettings }>(
        "/api/admin/settings/hero-display",
        updates
      );
      if (res?.success) {
        if (res.data) {
          applySettings(res.data);
        }
        setSettingsSuccess(t("admin.settings.settingsUpdated"));
        await refreshSettings({ silent: true });
        if (updates.heroProductId) {
          const prodRes = await api
            .get<{ success?: boolean; data?: Product[] }>("/api/products")
            .catch(() => null);
          if (prodRes?.success && Array.isArray(prodRes.data)) {
            setProducts(prodRes.data);
          }
        }
      }
    } catch (err: any) {
      setSettingsError(err instanceof ApiError ? err.message : t("admin.settings.settingsUpdateFailed"));
    } finally {
      setTogglingMediaMode(false);
    }
  };

  const handleCreateAdminUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setUserActionError("");
    setUserActionSuccess("");

    if (newAdminPassword.length < 12) {
      setUserActionError(t("admin.settings.passwordMin12"));
      return;
    }

    setCreatingUser(true);
    try {
      const res = await api.post<{ success: boolean; data: AdminUser; message: string }>(
        "/api/admin/users",
        {
          name: newAdminName.trim(),
          email: newAdminEmail.trim().toLowerCase(),
          password: newAdminPassword,
          role: newAdminRole
        }
      );

      if (res?.success) {
        setUserActionSuccess(t("admin.settings.adminCreated", { name: newAdminName }));
        setUserModalOpen(false);
        setNewAdminName("");
        setNewAdminEmail("");
        setNewAdminPassword("");
        setNewAdminRole("ADMIN");
        fetchAdminUsers();
      }
    } catch (err: any) {
      setUserActionError(err instanceof ApiError ? err.message : t("admin.settings.adminCreateFailed"));
    } finally {
      setCreatingUser(false);
    }
  };

  const handleDeleteAdminUser = async (id: number, name: string) => {
    if (!window.confirm(t("admin.settings.confirmDeleteAdmin", { name }))) {
      return;
    }

    setUserActionError("");
    setUserActionSuccess("");

    try {
      await api.delete(`/api/admin/users/${id}`);
      setUserActionSuccess(t("admin.settings.adminRemoved", { name }));
      fetchAdminUsers();
    } catch (err: any) {
      setUserActionError(err instanceof ApiError ? err.message : t("admin.settings.adminDeleteFailed"));
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingPassword) return;

    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError(t("admin.settings.fillAllPasswords"));
      return;
    }

    if (newPassword.length < 12) {
      setPasswordError(t("admin.settings.newPasswordMin12"));
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError(t("admin.settings.passwordsMismatch"));
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(t("admin.settings.passwordMustDiffer"));
      return;
    }

    setSubmittingPassword(true);

    try {
      const response = await api.post<{
        success?: boolean;
        error?: string;
        data?: { message?: string };
      }>("/api/admin/change-password", {
        currentPassword,
        newPassword,
        confirmPassword
      });

      if (response?.success) {
        setPasswordSuccess(response.data?.message || t("admin.settings.passwordUpdated"));
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setPasswordError(response?.error || t("admin.settings.passwordUpdateFailed"));
      }
    } catch (err: any) {
      setPasswordError(err instanceof ApiError ? err.message : t("admin.settings.passwordUpdateFailed"));
    } finally {
      setSubmittingPassword(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0077fe]">
          {t("admin.settings.badge")}
        </p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-[#15161d]">
          {t("admin.settings.title")}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          {t("admin.settings.subtitle")}
        </p>
      </div>

      {/* Tabs Bar */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-gray-200 pb-px">
        {isSuperAdmin && (
          <>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                activeTab === "profile"
                  ? "border-[#0077fe] text-[#0077fe]"
                  : "border-transparent text-gray-500 hover:text-[#15161d]"
              }`}
            >
              <Store className="w-4 h-4" />
              {t("admin.settings.tabProfile")}
            </button>

            <button
              onClick={() => setActiveTab("media")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                activeTab === "media"
                  ? "border-[#0077fe] text-[#0077fe]"
                  : "border-transparent text-gray-500 hover:text-[#15161d]"
              }`}
            >
              <Video className="w-4 h-4" />
              {t("admin.settings.tabMedia")}
            </button>

            <button
              onClick={() => setActiveTab("commerce")}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                activeTab === "commerce"
                  ? "border-[#0077fe] text-[#0077fe]"
                  : "border-transparent text-gray-500 hover:text-[#15161d]"
              }`}
            >
              <CreditCard className="w-4 h-4" />
              {t("admin.settings.tabCommerce")}
            </button>

            <button
              onClick={() => setActiveTab("social")}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                activeTab === "social"
                  ? "border-[#0077fe] text-[#0077fe]"
                  : "border-transparent text-gray-500 hover:text-[#15161d]"
              }`}
            >
              <Share2 className="w-4 h-4" />
              {t("admin.settings.tabSocial")}
            </button>

            <button
              onClick={() => setActiveTab("admins")}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                activeTab === "admins"
                  ? "border-[#0077fe] text-[#0077fe]"
                  : "border-transparent text-gray-500 hover:text-[#15161d]"
              }`}
            >
              <Users className="w-4 h-4" />
              {t("admin.settings.tabAdmins")}
            </button>
          </>
        )}

        <button
          onClick={() => setActiveTab("security")}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap ${
            activeTab === "security"
              ? "border-[#0077fe] text-[#0077fe]"
              : "border-transparent text-gray-500 hover:text-[#15161d]"
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          {t("admin.settings.tabSecurity")}
        </button>
      </div>

      {/* Tab 1: Store Profile */}
      {isSuperAdmin && activeTab === "profile" && (
        <form onSubmit={handleSaveStoreSettings} className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-black uppercase text-[#15161d]">{t("admin.settings.profileHeading")}</h2>

            {settingsSuccess && (
              <div className="rounded-lg bg-green-50 p-3 text-xs font-semibold text-green-800 border border-green-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {settingsSuccess}
              </div>
            )}
            {settingsError && (
              <div className="rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-800 border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                {settingsError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.storeName")}</label>
                <input
                  type="text"
                  required
                  value={formData.storeName}
                  onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-bold focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.supportEmail")}</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-semibold focus:border-[#0077fe] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.phoneNumber")}</label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-semibold focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.whatsappNumber")}</label>
                <input
                  type="text"
                  required
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  placeholder="+961 70 123 456"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-semibold focus:border-[#0077fe] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.physicalAddress")}</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.workingHours")}</label>
                <input
                  type="text"
                  required
                  value={formData.workingHours}
                  onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-700">
                {t("admin.settings.announcementLabel")}
              </label>
              <input
                type="text"
                value={formData.announcement}
                onChange={(e) => setFormData({ ...formData, announcement: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-700">
                {t("admin.settings.aboutLabel")}
              </label>
              <textarea
                rows={3}
                value={formData.aboutText || ""}
                onChange={(e) => setFormData({ ...formData, aboutText: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0077fe] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b0001e] transition disabled:opacity-50"
              >
                {savingSettings && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {t("admin.common.saveChanges")}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: Hero Media & Video */}
      {isSuperAdmin && activeTab === "media" && (
        <form onSubmit={handleSaveStoreSettings} className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-black uppercase text-[#15161d]">
                  {t("admin.settings.mediaHeading")}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {t("admin.settings.mediaDesc")}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  formData.heroVideoEnabled && formData.heroVideoUrl
                    ? "bg-blue-50 text-[#0077fe] border border-blue-200"
                    : "bg-gray-100 text-gray-700 border border-gray-200"
                }`}
              >
                {formData.heroVideoEnabled && formData.heroVideoUrl ? (
                  <>
                    <Video className="w-3.5 h-3.5" />
                    {t("admin.settings.liveBadgeVideo")}
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-3.5 h-3.5" />
                    {t("admin.settings.liveBadgeImage")}
                  </>
                )}
              </span>
            </div>

            {settingsSuccess && (
              <div className="rounded-lg bg-green-50 p-3 text-xs font-semibold text-green-800 border border-green-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {settingsSuccess}
              </div>
            )}
            {(settingsError || mediaUploadError) && (
              <div className="rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-800 border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                {mediaUploadError || settingsError}
              </div>
            )}

            {/* Display mode selector: Video vs Image Vedette */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold uppercase text-gray-700">
                {t("admin.settings.displayModeLabel")}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={togglingMediaMode}
                  onClick={() => handleQuickHeroDisplayChange({ heroVideoEnabled: false })}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left rtl:text-right transition ${
                    !formData.heroVideoEnabled
                      ? "border-[#0077fe] bg-blue-50/50 ring-1 ring-[#0077fe]"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 rounded-lg p-2 ${!formData.heroVideoEnabled ? "bg-[#0077fe] text-white" : "bg-gray-100 text-gray-500"}`}>
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#15161d]">{t("admin.settings.modeImageTitle")}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">{t("admin.settings.modeImageDesc")}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    !formData.heroVideoEnabled
                      ? "bg-[#0077fe] text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}>
                    {!formData.heroVideoEnabled ? t("admin.settings.activeState") : t("admin.settings.inactiveState")}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={togglingMediaMode}
                  onClick={() => handleQuickHeroDisplayChange({ heroVideoEnabled: true })}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left rtl:text-right transition ${
                    formData.heroVideoEnabled
                      ? "border-[#0077fe] bg-blue-50/50 ring-1 ring-[#0077fe]"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 rounded-lg p-2 ${formData.heroVideoEnabled ? "bg-[#0077fe] text-white" : "bg-gray-100 text-gray-500"}`}>
                      <Video className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#15161d]">{t("admin.settings.modeVideoTitle")}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">{t("admin.settings.modeVideoDesc")}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    formData.heroVideoEnabled
                      ? "bg-[#0077fe] text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}>
                    {formData.heroVideoEnabled ? t("admin.settings.activeState") : t("admin.settings.inactiveState")}
                  </span>
                </button>
              </div>
            </div>

            {/* Active Vedette Product Selector */}
            {(() => {
              const resolved = resolveHeroDisplay(products, formData);
              const heroProd = resolved.heroProduct;
              return (
                <>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                          <Star className="h-5 w-5 fill-amber-400" />
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase text-[#15161d]">
                            {t("admin.settings.vedetteProductLabel")}
                          </p>
                          <p className="text-[11px] text-gray-600">
                            {t("admin.settings.vedetteProductHint")}
                          </p>
                        </div>
                      </div>
                      <select
                        value={formData.heroProductId ?? heroProd?.id ?? ""}
                        disabled={togglingMediaMode || products.length === 0}
                        onChange={(e) => {
                          const val = e.target.value ? Number(e.target.value) : null;
                          handleQuickHeroDisplayChange({ heroProductId: val });
                        }}
                        className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-[#15161d] focus:border-[#0077fe] focus:outline-none sm:max-w-xs"
                      >
                        {products.length === 0 ? (
                          <option value="">{t("admin.settings.noVedetteProduct")}</option>
                        ) : (
                          products.map((p) => (
                            <option key={p.id} value={p.id}>
                              {(p.isFeatured || p.featured ? "★ " : "") + p.title}
                            </option>
                          ))
                        )}
                      </select>
                    </div>
                  </div>

                  {/* Live Front-of-Website Visualizer */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-[11px] font-bold uppercase text-gray-700">
                        {t("admin.settings.videoPreviewTitle")}
                      </label>
                    </div>
                    <div className="rounded-2xl bg-[#15161d] p-5 sm:p-6 text-white border border-gray-800 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                      {resolved.showVideo ? (
                        <div className="space-y-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-950/70 border border-[#0077fe]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0077fe]">
                            <Sparkles className="w-3 h-3" />
                            {t("pages.about.promiseBadge")}
                          </span>
                          <p className="text-lg sm:text-xl font-black tracking-tight leading-snug">
                            {t("pages.about.title")}
                          </p>
                          <p className="text-xs text-gray-400 line-clamp-3">
                            {formData.aboutText || t("pages.about.subtitle")}
                          </p>
                          <div className="flex gap-2 pt-1">
                            <span className="px-3 py-1.5 bg-[#0077fe] rounded text-[10px] font-bold uppercase tracking-wider">
                              {t("hero.shopAll")}
                            </span>
                            <span className="px-3 py-1.5 border border-gray-600 rounded text-[10px] font-bold uppercase tracking-wider text-gray-200">
                              {t("nav.about")}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-950/70 border border-[#0077fe]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0077fe]">
                            <Sparkles className="w-3 h-3" />
                            {heroProd ? t("hero.featuredArrival") : (formData.storeName || "Jabour Phone")}
                          </span>
                          <p className="text-lg sm:text-xl font-black tracking-tight leading-snug">
                            {heroProd?.title || t("hero.title")}
                          </p>
                          <p className="text-xs text-gray-400 line-clamp-2">
                            {heroProd?.spec || heroProd?.description || formData.aboutText || t("hero.subtitle")}
                          </p>
                          <div className="flex gap-2 pt-1">
                            <span className="px-3 py-1.5 bg-[#0077fe] rounded text-[10px] font-bold uppercase tracking-wider">
                              {t("hero.viewDetails")}
                            </span>
                            <span className="px-3 py-1.5 border border-gray-600 rounded text-[10px] font-bold uppercase tracking-wider text-gray-200">
                              {t("hero.shopAll")}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="relative aspect-video sm:aspect-[4/3] rounded-xl overflow-hidden border border-gray-800 bg-[#1e1f29] flex items-center justify-center">
                        {formData.heroVideoEnabled ? (
                          formData.heroVideoUrl ? (
                            <video
                              key={formData.heroVideoUrl}
                              src={resolveMediaUrl(formData.heroVideoUrl)}
                              poster={resolveMediaUrl(heroProd?.images?.[0] || formData.heroImageUrl || "/showroom.jpg")}
                              controls
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-center p-4 text-xs text-gray-400">
                              <Video className="w-8 h-8 mx-auto mb-2 text-gray-500" />
                              {t("admin.settings.noVideoSelected")}
                            </div>
                          )
                        ) : (
                          <>
                            <img
                              src={resolveMediaUrl(resolved.vedetteImageUrl)}
                              alt={heroProd?.title || formData.storeName}
                              className="w-full h-full object-cover"
                            />
                            {heroProd && (
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                                <div>
                                  <span className="text-[10px] font-bold text-[#0077fe] uppercase tracking-wider">
                                    {t("hero.verifiedStock")}
                                  </span>
                                  <p className="text-sm font-bold text-white">
                                    {formatPrice(heroProd.price)}
                                  </p>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}

            {/* Video Upload & URL + Replacement Image */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              {/* Video Controls */}
              <div className="rounded-xl border border-gray-200 p-4 space-y-4 bg-gray-50/50">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase text-[#15161d] flex items-center gap-2">
                    <Video className="w-4 h-4 text-[#0077fe]" />
                    {t("admin.settings.videoSectionTitle")}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, heroVideoUrl: "/hero-video.mp4" })}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0077fe] hover:underline"
                    >
                      <RotateCcw className="w-3 h-3" />
                      {t("admin.settings.useDefaultVideo")}
                    </button>
                    {formData.heroVideoUrl && (
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, heroVideoUrl: "", heroVideoEnabled: false })}
                        className="text-[11px] font-bold text-red-600 hover:underline"
                      >
                        {t("admin.settings.clearMedia")}
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-700 mb-1">
                    {t("admin.settings.videoUrlLabel")}
                  </label>
                  <input
                    type="text"
                    value={formData.heroVideoUrl || ""}
                    onChange={(e) => setFormData({ ...formData, heroVideoUrl: e.target.value })}
                    placeholder={t("admin.settings.videoUrlPlaceholder")}
                    className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-xs font-mono focus:border-[#0077fe] focus:outline-none"
                  />
                </div>

                <label className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-3 text-xs font-bold text-gray-700 hover:border-[#0077fe] hover:text-[#0077fe] cursor-pointer transition">
                  {uploadingVideo ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t("admin.settings.uploadingMedia")}
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4" />
                      {t("admin.settings.uploadVideoBtn")}
                    </>
                  )}
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/ogg,video/x-m4v"
                    disabled={uploadingVideo}
                    onChange={(e) => handleMediaUpload(e, "video")}
                    className="hidden"
                  />
                </label>

                {formData.heroVideoUrl && (
                  <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 bg-black">
                    <video
                      key={`admin-video-${formData.heroVideoUrl}`}
                      src={resolveMediaUrl(formData.heroVideoUrl)}
                      controls
                      muted
                      playsInline
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Hero Image Replacement Controls */}
              <div className="rounded-xl border border-gray-200 p-4 space-y-4 bg-gray-50/50">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase text-[#15161d] flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#0077fe]" />
                    {t("admin.settings.imageSectionTitle")}
                  </h3>
                  {formData.heroImageUrl && (
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, heroImageUrl: "" })}
                      className="text-[11px] font-bold text-red-600 hover:underline"
                    >
                      {t("admin.settings.clearMedia")}
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-700 mb-1">
                    {t("admin.settings.imageUrlLabel")}
                  </label>
                  <input
                    type="text"
                    value={formData.heroImageUrl || ""}
                    onChange={(e) => setFormData({ ...formData, heroImageUrl: e.target.value })}
                    placeholder={t("admin.settings.imageUrlPlaceholder")}
                    className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-xs font-mono focus:border-[#0077fe] focus:outline-none"
                  />
                </div>

                <label className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-3 text-xs font-bold text-gray-700 hover:border-[#0077fe] hover:text-[#0077fe] cursor-pointer transition">
                  {uploadingHeroImage ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t("admin.settings.uploadingMedia")}
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4" />
                      {t("admin.settings.uploadImageBtn")}
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={uploadingHeroImage}
                    onChange={(e) => handleMediaUpload(e, "image")}
                    className="hidden"
                  />
                </label>

                <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 bg-white flex items-center justify-center">
                  {formData.heroImageUrl ? (
                    <img
                      src={resolveMediaUrl(formData.heroImageUrl)}
                      alt={formData.storeName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <p className="text-xs text-gray-400 px-4 text-center">
                      {t("admin.settings.imagePreviewEmpty")}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={savingSettings || uploadingVideo || uploadingHeroImage}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0077fe] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#005fc9] transition disabled:opacity-50"
              >
                {savingSettings && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {t("admin.settings.saveMediaSettings")}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab 3: Commerce & Shipping */}
      {isSuperAdmin && activeTab === "commerce" && (
        <form onSubmit={handleSaveStoreSettings} className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-black uppercase text-[#15161d]">{t("admin.settings.commerceHeading")}</h2>

            {settingsSuccess && (
              <div className="rounded-lg bg-green-50 p-3 text-xs font-semibold text-green-800 border border-green-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {settingsSuccess}
              </div>
            )}
            {settingsError && (
              <div className="rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-800 border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                {settingsError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.currencyCode")}</label>
                <input
                  type="text"
                  required
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  placeholder="USD, LBP, EUR"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-bold focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.currencySymbol")}</label>
                <input
                  type="text"
                  required
                  value={formData.currencySymbol}
                  onChange={(e) => setFormData({ ...formData, currencySymbol: e.target.value })}
                  placeholder="$, L.L, €"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-bold focus:border-[#0077fe] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">
                  {t("admin.settings.shippingFeeLabel", { currency: currencySymbol })}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.shippingFee}
                  onChange={(e) => setFormData({ ...formData, shippingFee: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-bold focus:border-[#0077fe] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-gray-400">
                  {t("admin.settings.shippingFeeHint")}
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">
                  {t("admin.settings.freeShippingThresholdLabel", { currency: currencySymbol })}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.freeShippingThreshold}
                  onChange={(e) =>
                    setFormData({ ...formData, freeShippingThreshold: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-bold focus:border-[#0077fe] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-gray-400">
                  {t("admin.settings.freeShippingThresholdHint")}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0077fe] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b0001e] transition disabled:opacity-50"
              >
                {savingSettings && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {t("admin.settings.saveShippingRules")}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab 3: Social Media */}
      {isSuperAdmin && activeTab === "social" && (
        <form onSubmit={handleSaveStoreSettings} className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-black uppercase text-[#15161d]">{t("admin.settings.socialHeading")}</h2>
            <p className="text-xs text-gray-500">
              {t("admin.settings.socialDesc")}
            </p>

            {settingsSuccess && (
              <div className="rounded-lg bg-green-50 p-3 text-xs font-semibold text-green-800 border border-green-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {settingsSuccess}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.facebookUrl")}</label>
                <input
                  type="url"
                  value={formData.facebook || ""}
                  onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                  placeholder="https://facebook.com/jabourphone"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.instagramUrl")}</label>
                <input
                  type="url"
                  value={formData.instagram || ""}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  placeholder="https://instagram.com/jabourphone"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.tiktokUrl")}</label>
                <input
                  type="url"
                  value={formData.tiktok || ""}
                  onChange={(e) => setFormData({ ...formData, tiktok: e.target.value })}
                  placeholder="https://tiktok.com/@jabourphone"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.twitterUrl")}</label>
                <input
                  type="url"
                  value={formData.twitter || ""}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                  placeholder="https://x.com/jabourphone"
                  className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0077fe] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b0001e] transition disabled:opacity-50"
              >
                {savingSettings && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {t("admin.settings.saveSocialProfiles")}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab 4: Admin Accounts & Roles */}
      {isSuperAdmin && activeTab === "admins" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-sm font-black uppercase text-[#15161d]">
                  {t("admin.settings.adminsHeading")}
                </h2>
                <p className="text-xs text-gray-500">
                  {t("admin.settings.adminsDesc")}
                </p>
              </div>

              <button
                onClick={() => {
                  setUserActionError("");
                  setUserActionSuccess("");
                  setUserModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#15161d] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition shadow-sm"
              >
                <Plus className="w-4 h-4" />
                {t("admin.settings.addAdminAccount")}
              </button>
            </div>

            {userActionSuccess && (
              <div className="mb-4 rounded-lg bg-green-50 p-3 text-xs font-semibold text-green-800 border border-green-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {userActionSuccess}
              </div>
            )}
            {userActionError && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-800 border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                {userActionError}
              </div>
            )}

            <div className="divide-y divide-gray-100 rounded-lg border border-gray-100 overflow-hidden">
              {loadingUsers ? (
                <div className="p-8 text-center text-xs text-gray-400">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto text-[#0077fe] mb-2" />
                  {t("admin.settings.loadingAccounts")}
                </div>
              ) : (
                adminUsers.map((user) => {
                  const isCurrent = user.id === admin?.id;
                  const roleBadgeClass =
                    user.role === "SUPER_ADMIN"
                      ? "bg-purple-100 text-purple-800 border-purple-200"
                      : user.role === "ADMIN"
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : "bg-gray-100 text-gray-800 border-gray-200";

                  return (
                    <div key={user.id} className="p-4 flex items-center justify-between gap-3 hover:bg-gray-50/50">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 flex-shrink-0 rounded-full bg-blue-50 text-[#0077fe] font-black text-xs flex items-center justify-center">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            <span className="font-bold text-xs text-[#15161d] truncate">{user.name}</span>
                            {isCurrent && (
                              <span className="rounded bg-red-100 px-1.5 py-0.2 text-[9px] font-bold text-[#0077fe] uppercase">
                                {t("admin.settings.youBadge")}
                              </span>
                            )}
                            <span
                              className={`rounded-full px-2 py-0.5 text-[9px] font-black border uppercase tracking-wider ${roleBadgeClass}`}
                            >
                              {t(`admin.settings.roles.${user.role}`)}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-400 mt-0.5 truncate">{user.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {!isCurrent && (
                          <button
                            onClick={() => handleDeleteAdminUser(user.id, user.name)}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
                            title={t("admin.settings.deleteAdminTooltip")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Add Admin Modal */}
          {userModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
              <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="text-sm font-black text-[#15161d]">{t("admin.settings.addAdminModalTitle")}</h3>
                  <button
                    onClick={() => setUserModalOpen(false)}
                    className="p-1 text-gray-400 hover:text-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {userActionError && (
                  <div className="mt-3 rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-700 border border-red-200">
                    {userActionError}
                  </div>
                )}

                <form onSubmit={handleCreateAdminUser} className="mt-4 space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.fullName")}</label>
                    <input
                      type="text"
                      required
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      placeholder="e.g. Fadi Jabour"
                      className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-semibold focus:border-[#0077fe] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.emailAddress")}</label>
                    <input
                      type="email"
                      required
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      placeholder="admin@jabourphone.com"
                      className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-semibold focus:border-[#0077fe] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-gray-700">{t("admin.settings.rolePrivilege")}</label>
                    <select
                      value={newAdminRole}
                      onChange={(e) =>
                        setNewAdminRole(e.target.value as "SUPER_ADMIN" | "ADMIN" | "STAFF")
                      }
                      className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs font-semibold focus:border-[#0077fe] focus:outline-none"
                    >
                      <option value="ADMIN">{t("admin.settings.roleAdmin")}</option>
                      <option value="SUPER_ADMIN">{t("admin.settings.roleSuperAdmin")}</option>
                      <option value="STAFF">{t("admin.settings.roleStaff")}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-gray-700">
                      {t("admin.settings.tempPasswordLabel")}
                    </label>
                    <input
                      type="password"
                      required
                      minLength={12}
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      placeholder={t("admin.settings.tempPasswordPlaceholder")}
                      className="mt-1 w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-[#0077fe] focus:outline-none font-mono"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 border-t border-gray-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setUserModalOpen(false)}
                      className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50"
                    >
                      {t("admin.common.cancel")}
                    </button>
                    <button
                      type="submit"
                      disabled={creatingUser}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#15161d] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition disabled:opacity-50"
                    >
                      {creatingUser && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      {t("admin.settings.createAccountBtn")}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Security & Password */}
      {activeTab === "security" && (
        <div className="space-y-6">
          <section className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0077fe]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0077fe]">
                  {t("admin.settings.adminProfileBadge")}
                </p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-[#15161d]">
                  {admin?.name ?? t("admin.layout.administrator")}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-gray-400" />
                    {admin?.email ?? "—"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-gray-400" />
                    {t("admin.settings.roleLabel")} <span className="font-semibold text-gray-700">{admin?.role ?? "ADMIN"}</span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="max-w-xl">
              <div className="flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-[#0077fe]" />
                <h2 className="text-base font-black uppercase tracking-wide text-[#15161d]">
                  {t("admin.settings.changePasswordHeading")}
                </h2>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                {t("admin.settings.changePasswordDesc")}
              </p>

              {passwordSuccess && (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3.5 text-xs font-semibold text-green-800 border border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              {passwordError && (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3.5 text-xs font-semibold text-red-800 border border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-700">
                    {t("admin.settings.currentPassword")}
                  </label>
                  <div className="relative mt-1">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                      className="w-full rounded-lg border border-gray-200 p-2.5 pe-10 text-xs focus:border-[#0077fe] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-700">
                    {t("admin.settings.newPasswordLabel")}
                  </label>
                  <div className="relative mt-1">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={12}
                      className="w-full rounded-lg border border-gray-200 p-2.5 pe-10 text-xs focus:border-[#0077fe] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-700">
                    {t("admin.settings.confirmNewPassword")}
                  </label>
                  <div className="relative mt-1">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full rounded-lg border border-gray-200 p-2.5 pe-10 text-xs focus:border-[#0077fe] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submittingPassword}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0077fe] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b0001e] transition disabled:opacity-50"
                  >
                    {submittingPassword && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {t("admin.settings.updatePasswordBtn")}
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
