import { Router } from "express";
import { requireAdmin, requireRole } from "../middleware/requireAdmin.js";
import { validateBody } from "../middleware/validate.js";
import { uploadMiddleware, mediaUploadMiddleware } from "../middleware/upload.js";
import { changePasswordSchema } from "../schemas/auth.js";
import { changePassword } from "../controllers/authController.js";
import {
  adminGetCategories,
  adminGetCategoryById,
  adminCreateCategory,
  adminUpdateCategory,
  adminDeleteCategory,
  adminReorderCategories
} from "../controllers/categoryController.js";
import {
  createCategorySchema,
  updateCategorySchema,
  reorderCategoriesSchema
} from "../schemas/category.js";
import {
  adminGetProducts,
  adminGetProductById,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminDuplicateProduct,
  adminBulkProductActions,
  adminUploadImages
} from "../controllers/adminProductController.js";
import {
  adminGetReviews,
  adminToggleApproveReview,
  adminDeleteReview
} from "../controllers/reviewController.js";
import {
  adminGetOrders,
  adminGetOrderById,
  adminUpdateOrderStatus,
  adminCancelOrder,
  adminDeleteOrder
} from "../controllers/adminOrderController.js";
import { updateOrderStatusSchema } from "../schemas/order.js";
import {
  adminGetDashboardMetrics,
  adminGetProfitReport
} from "../controllers/adminDashboardController.js";
import {
  adminGetStoreSettings,
  adminUpdateStoreSettings,
  adminUpdateHeroDisplay,
  adminUploadHeroMedia
} from "../controllers/settingsController.js";
import {
  adminGetNewsletterSubscribers,
  adminExportNewsletterCsv,
  adminDeleteNewsletterSubscriber
} from "../controllers/newsletterController.js";
import {
  adminGetCoupons,
  adminCreateCoupon,
  adminUpdateCoupon,
  adminDeleteCoupon
} from "../controllers/couponController.js";
import {
  adminGetUsers,
  adminCreateUser,
  adminUpdateUser,
  adminDeleteUser
} from "../controllers/adminUserController.js";
import { updateStoreSettingsSchema, updateHeroDisplaySchema } from "../schemas/settings.js";
import { createCouponSchema, updateCouponSchema } from "../schemas/coupon.js";
import { createAdminUserSchema, updateAdminUserSchema } from "../schemas/adminUser.js";

const router = Router();

router.use(requireAdmin);

const superAdminOnly = requireRole("SUPER_ADMIN");
const adminOrSuperAdmin = requireRole("SUPER_ADMIN", "ADMIN");
const anyStaffOrAdmin = requireRole("SUPER_ADMIN", "ADMIN", "STAFF");

// Admin Dashboard & Analytics
router.get("/dashboard", adminOrSuperAdmin, adminGetDashboardMetrics);
router.get("/reports/profit", adminOrSuperAdmin, adminGetProfitReport);

// Admin security & store settings
router.post("/change-password", anyStaffOrAdmin, validateBody(changePasswordSchema), changePassword);
router.get("/settings", superAdminOnly, adminGetStoreSettings);
router.put("/settings", superAdminOnly, validateBody(updateStoreSettingsSchema), adminUpdateStoreSettings);
router.patch("/settings/hero-display", superAdminOnly, validateBody(updateHeroDisplaySchema), adminUpdateHeroDisplay);

// Newsletter Subscribers
router.get("/newsletter", adminOrSuperAdmin, adminGetNewsletterSubscribers);
router.get("/newsletter/export", adminOrSuperAdmin, adminExportNewsletterCsv);
router.delete("/newsletter/:id", adminOrSuperAdmin, adminDeleteNewsletterSubscriber);

// Coupons & Promotions
router.get("/coupons", adminOrSuperAdmin, adminGetCoupons);
router.post("/coupons", adminOrSuperAdmin, validateBody(createCouponSchema), adminCreateCoupon);
router.put("/coupons/:id", adminOrSuperAdmin, validateBody(updateCouponSchema), adminUpdateCoupon);
router.delete("/coupons/:id", adminOrSuperAdmin, adminDeleteCoupon);

// Admin Accounts & Role Management
router.get("/users", superAdminOnly, adminGetUsers);
router.post("/users", superAdminOnly, validateBody(createAdminUserSchema), adminCreateUser);
router.put("/users/:id", superAdminOnly, validateBody(updateAdminUserSchema), adminUpdateUser);
router.delete("/users/:id", superAdminOnly, adminDeleteUser);

// Image Uploads (up to 10 images at once)
router.post("/upload", adminOrSuperAdmin, uploadMiddleware.array("images", 10) as any, adminUploadImages);
// Hero Media Upload (single image or video up to 50MB)
router.post("/upload-media", superAdminOnly, mediaUploadMiddleware.single("media") as any, adminUploadHeroMedia);

// Category management
router.get("/categories", adminOrSuperAdmin, adminGetCategories);
router.post("/categories", adminOrSuperAdmin, validateBody(createCategorySchema), adminCreateCategory);
router.put("/categories/reorder", adminOrSuperAdmin, validateBody(reorderCategoriesSchema), adminReorderCategories);
router.get("/categories/:id", adminOrSuperAdmin, adminGetCategoryById);
router.put("/categories/:id", adminOrSuperAdmin, validateBody(updateCategorySchema), adminUpdateCategory);
router.delete("/categories/:id", adminOrSuperAdmin, adminDeleteCategory);

// Product management (STAFF: read-only stock & catalog consultation)
router.get("/products", anyStaffOrAdmin, adminGetProducts);
router.post("/products", adminOrSuperAdmin, adminCreateProduct);
router.post("/products/bulk", adminOrSuperAdmin, adminBulkProductActions);
router.get("/products/:id", anyStaffOrAdmin, adminGetProductById);
router.put("/products/:id", adminOrSuperAdmin, adminUpdateProduct);
router.delete("/products/:id", adminOrSuperAdmin, adminDeleteProduct);
router.post("/products/:id/duplicate", adminOrSuperAdmin, adminDuplicateProduct);

// Customer Review Moderation
router.get("/reviews", adminOrSuperAdmin, adminGetReviews);
router.put("/reviews/:id/approve", adminOrSuperAdmin, adminToggleApproveReview);
router.delete("/reviews/:id", adminOrSuperAdmin, adminDeleteReview);

// Order Management (STAFF: read-only order consultation)
router.get("/orders", anyStaffOrAdmin, adminGetOrders);
router.get("/orders/:id", anyStaffOrAdmin, adminGetOrderById);
router.put("/orders/:id/status", adminOrSuperAdmin, validateBody(updateOrderStatusSchema), adminUpdateOrderStatus);
router.post("/orders/:id/cancel", adminOrSuperAdmin, adminCancelOrder);
router.delete("/orders/:id", adminOrSuperAdmin, adminDeleteOrder);

export default router;
