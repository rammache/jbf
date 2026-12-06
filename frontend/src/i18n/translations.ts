export type SupportedLanguage = "fr" | "ar";

export const categoryTranslations: Record<SupportedLanguage, Record<string, string>> = {
  fr: {
    "Smart Phones": "Smartphones",
    "smart-phones": "Smartphones",
    "smartphones": "Smartphones",
    "Tablets": "Tablettes",
    "tablets": "Tablettes",
    "Audio & Wearables": "Audio & Montres",
    "audio-wearables": "Audio & Montres",
    "Accessories": "Accessoires",
    "accessories": "Accessoires",
    "Laptops & MacBooks": "PC Portables & Mac",
    "laptops-macbooks": "PC Portables & Mac"
  },
  ar: {
    "Smart Phones": "الهواتف الذكية",
    "smart-phones": "الهواتف الذكية",
    "smartphones": "الهواتف الذكية",
    "Tablets": "الأجهزة اللوحية",
    "tablets": "الأجهزة اللوحية",
    "Audio & Wearables": "السماعات والأجهزة الذكية",
    "audio-wearables": "السماعات والأجهزة الذكية",
    "Accessories": "الإكسسوارات",
    "accessories": "الإكسسوارات",
    "Laptops & MacBooks": "الحواسيب المحمولة",
    "laptops-macbooks": "الحواسيب المحمولة"
  }
};

export interface Translations {
  nav: {
    home: string;
    shop: string;
    categories: string;
    track: string;
    contact: string;
    about: string;
    faq: string;
    shipping: string;
    returns: string;
    privacy: string;
    terms: string;
    admin: string;
    login: string;
  };
  header: {
    searchPlaceholder: string;
    searchEsc: string;
    noResults: string;
    cartTitle: string;
    matchingProducts: string;
    typeMinChars: string;
  };
  common: {
    free: string;
    loading: string;
    save: string;
    dirham: string;
    allCategories: string;
    currencySymbol: string;
    added: string;
    back: string;
    close: string;
  };
  announcements: {
    freeShipping: string;
    genuine: string;
    whatsapp: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaShop: string;
    ctaPromo: string;
    featuredArrival: string;
    verifiedAuthentic: string;
    viewDetails: string;
    shopAll: string;
    specialOffer: string;
    verifiedStock: string;
  };
  features: {
    shippingTitle: string;
    shippingDesc: string;
    warrantyTitle: string;
    warrantyDesc: string;
    paymentTitle: string;
    paymentDesc: string;
    genuineTitle: string;
    genuineDesc: string;
  };
  home: {
    featuredCategories: string;
    shopByDepartment: string;
    shopByDepartmentDesc: string;
    highestRated: string;
    highestRatedDesc: string;
    browseAll: string;
    explore: string;
    productsCount: string;
    noProductsInDept: string;
    checkBackSoon: string;
    viewAllProducts: string;
    viewAllIn: string;
    guaranteeBadge: string;
    guaranteeTitle: string;
    guaranteeP1: string;
    guaranteeP2: string;
    guaranteeCta: string;
  };
  shop: {
    title: string;
    subtitle: string;
    filters: string;
    categories: string;
    brands: string;
    allBrands: string;
    priceRange: string;
    clearFilters: string;
    filtersActive: string;
    sortBy: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortRating: string;
    sortAlpha: string;
    inStock: string;
    outOfStock: string;
    lowStock: string;
    sale: string;
    newBadge: string;
    addToCart: string;
    viewDetails: string;
    noProducts: string;
    productsCount: string;
    minPrice: string;
    maxPrice: string;
    allDepartments: string;
    mapBadge: string;
    mapTitle: string;
    mapSubtitle: string;
    openInMaps: string;
  };
  product: {
    specifications: string;
    description: string;
    reviews: string;
    condition: string;
    storage: string;
    ram: string;
    color: string;
    screen: string;
    battery: string;
    camera: string;
    processor: string;
    network: string;
    warranty: string;
    quantity: string;
    orderOnWhatsapp: string;
    addedToCart: string;
    relatedDevices: string;
    genuinePromise: string;
    noReviewsYet: string;
    verifiedReviews: string;
    submitReview: string;
    yourRating: string;
    yourName: string;
    yourComment: string;
    submitBtn: string;
    onlyLeft: string;
    inStockCount: string;
    fastDelivery: string;
    officialWarranty: string;
    freeReturnSupport: string;
    conditionNew: string;
    conditionRefurbished: string;
    conditionUsed: string;
    notFoundTitle: string;
    notFoundDesc: string;
    browseCatalog: string;
    reviewErrorRequired: string;
    reviewSuccess: string;
    reviewNetworkError: string;
  };
  cart: {
    title: string;
    empty: string;
    emptyDesc: string;
    startShopping: string;
    subtotal: string;
    discount: string;
    shipping: string;
    total: string;
    couponCode: string;
    apply: string;
    checkout: string;
    freeShippingProgress: string;
    freeShippingBadge: string;
    continueShopping: string;
    removeCoupon: string;
    couponApplied: string;
    finish: string;
    invalidCoupon: string;
    removeItem: string;
  };
  checkout: {
    title: string;
    contactInfo: string;
    fullName: string;
    phone: string;
    email: string;
    city: string;
    address: string;
    notes: string;
    paymentMethod: string;
    codTitle: string;
    codDesc: string;
    cardTitle: string;
    cardDesc: string;
    errorRequired: string;
    errorPhone: string;
    errorFailed: string;
    confirmOrder: string;
    orderSuccess: string;
    orderPlacedDesc: string;
    whatsappConfirm: string;
    selectCity: string;
    otherCity: string;
  };
  tracking: {
    title: string;
    subtitle: string;
    orderNumber: string;
    contact: string;
    contactPlaceholder: string;
    searchBtn: string;
    status: string;
    statusPending: string;
    statusConfirmed: string;
    statusProcessing: string;
    statusShipped: string;
    statusDelivered: string;
    statusCancelled: string;
    statusReturned: string;
    orderFound: string;
    orderCancelledAlert: string;
    orderCancelledHelp: string;
    lookupError: string;
    requiredFields: string;
  };
  footer: {
    aboutStore: string;
    quickLinks: string;
    customerService: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    newsletterSuccess: string;
    subscribe: string;
    copyright: string;
  };
  notFound: {
    badge: string;
    title: string;
    desc: string;
    backHome: string;
    browseCatalog: string;
    contactUs: string;
  };
  pages: {
    about: {
      promiseBadge: string;
      title: string;
      subtitle: string;
      pillar1Title: string;
      pillar1Desc: string;
      pillar2Title: string;
      pillar2Desc: string;
      pillar3Title: string;
      pillar3Desc: string;
      ctaTitle: string;
      ctaDesc: string;
      ctaButton: string;
    };
    contact: {
      badge: string;
      title: string;
      subtitle: string;
      phoneTitle: string;
      phoneDesc: string;
      whatsappTitle: string;
      whatsappDesc: string;
      emailTitle: string;
      emailDesc: string;
      showroomTitle: string;
      hoursTitle: string;
      hoursWeekdays: string;
      hoursSaturday: string;
      hoursSunday: string;
      formTitle: string;
      formSubtitle: string;
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      subjectLabel: string;
      messageLabel: string;
      sendBtn: string;
      successMsg: string;
    };
    faq: {
      title: string;
      subtitle: string;
      catOrders: string;
      catQuality: string;
      catDelivery: string;
      catWarranty: string;
      needMoreHelp: string;
      whatsappCta: string;
    };
    shipping: {
      badge: string;
      title: string;
      subtitle: string;
      nextDayTitle: string;
      nextDayDesc: string;
      codTitle: string;
      codDesc: string;
      insuredTitle: string;
      insuredDesc: string;
      zonesTitle: string;
      zonesDesc: string;
      processTitle: string;
      processDesc: string;
    };
    returns: {
      badge: string;
      title: string;
      subtitle: string;
      exchangeTitle: string;
      exchangeDesc: string;
      warrantyTitle: string;
      warrantyDesc: string;
      eligibilityTitle: string;
      eligibilityDesc: string;
      processTitle: string;
      processDesc: string;
    };
    privacy: {
      badge: string;
      title: string;
      subtitle: string;
      s1Title: string;
      s1Desc: string;
      s2Title: string;
      s2Desc: string;
      s3Title: string;
      s3Desc: string;
    };
    terms: {
      badge: string;
      title: string;
      subtitle: string;
      s1Title: string;
      s1Desc: string;
      s2Title: string;
      s2Desc: string;
      s3Title: string;
      s3Desc: string;
      s4Title: string;
      s4Desc: string;
    };
  };
  admin: {
    layout: {
      adminPanel: string;
      storeManagement: string;
      administrator: string;
      adminAccess: string;
      adminSettingsTitle: string;
      viewStore: string;
      signOut: string;
      logoutError: string;
      openMenu: string;
      closeMenu: string;
      dismissAlert: string;
      soon: string;
      availableLater: string;
      nav: {
        overview: string;
        categories: string;
        products: string;
        orders: string;
        coupons: string;
        newsletter: string;
        settings: string;
      };
      titles: {
        overview: string;
        categories: string;
        products: string;
        orders: string;
        coupons: string;
        newsletter: string;
        settings: string;
      };
    };
    login: {
      storeManagement: string;
      heroTitle: string;
      heroDesc: string;
      copyright: string;
      adminArea: string;
      signIn: string;
      subtitle: string;
      email: string;
      emailPlaceholder: string;
      password: string;
      passwordPlaceholder: string;
      showPassword: string;
      hidePassword: string;
      signInBtn: string;
      signingIn: string;
      backToStore: string;
      secureAccess: string;
      unableToSignIn: string;
      invalidCredentials: string;
      serverError: string;
    };
    session: {
      verifying: string;
      errorTitle: string;
      errorDesc: string;
      tryAgain: string;
      goToSignIn: string;
      backToStore: string;
    };
    common: {
      refresh: string;
      cancel: string;
      close: string;
      saveChanges: string;
      search: string;
      clear: string;
      actions: string;
      status: string;
      active: string;
      inactive: string;
      previous: string;
      next: string;
      pageOf: string;
      all: string;
      free: string;
    };
    overview: {
      badge: string;
      title: string;
      subtitle: string;
      profitReportBtn: string;
      loadError: string;
      revenueToday: string;
      ordersToday: string;
      allTimeRevenue: string;
      completedOrders: string;
      pendingOrders: string;
      awaitingDispatch: string;
      inventoryAlert: string;
      belowThreshold: string;
      profitBadge: string;
      profitTitle: string;
      profitDesc: string;
      totalSales: string;
      grossProfit: string;
      margin: string;
      orderPipeline: string;
      salesTrendTitle: string;
      salesTrendSubtitle: string;
      sevenDayTotal: string;
      ordersCountTooltip: string;
      topSelling: string;
      allProducts: string;
      sold: string;
      noSalesData: string;
      lowStockAlerts: string;
      restock: string;
      threshold: string;
      outOfStock: string;
      unitsLeft: string;
      inventoryHealthy: string;
      noLowStock: string;
      recentOrders: string;
      recentOrdersDesc: string;
      viewAllOrders: string;
      orderHash: string;
      customer: string;
      total: string;
      method: string;
      date: string;
      noOrdersYet: string;
      profitModalTitle: string;
      profitModalDesc: string;
      grossSales: string;
      totalCogs: string;
      profitMargin: string;
      productCol: string;
      supplierCost: string;
      retailPrice: string;
      unitMargin: string;
      soldCol: string;
      totalProfit: string;
      supplierPrefix: string;
      closeReport: string;
    };
    categories: {
      title: string;
      subtitle: string;
      saveNewOrder: string;
      newCategory: string;
      totalCategories: string;
      activeDepartments: string;
      inactive: string;
      categorizedProducts: string;
      searchPlaceholder: string;
      showingCount: string;
      loading: string;
      noFound: string;
      tryClear: string;
      clickNew: string;
      colOrder: string;
      colImage: string;
      colCategory: string;
      colDescription: string;
      colProducts: string;
      colStatus: string;
      colActions: string;
      moveUp: string;
      moveDown: string;
      noDescription: string;
      clickToDeactivate: string;
      clickToActivate: string;
      editCategoryTitle: string;
      deleteCategoryTitle: string;
      modalEditTitle: string;
      modalCreateTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      slugLabel: string;
      slugPlaceholder: string;
      slugHelp: string;
      regenerateSlugLabel: string;
      regenerateSlugHelp: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      imageLabel: string;
      imagePlaceholder: string;
      categoryCoverFallback: string;
      livePreview: string;
      sortOrderLabel: string;
      isActiveLabel: string;
      createCategoryBtn: string;
      deleteModalTitle: string;
      cannotDeleteWarning: string;
      reassignExplanation: string;
      reassignToLabel: string;
      chooseDestination: string;
      productsCurrently: string;
      confirmDeleteText: string;
      actionUndone: string;
      reassignAndDelete: string;
      deleteCategoryBtn: string;
      nameRequired: string;
      updatedSuccess: string;
      createdSuccess: string;
      saveFailed: string;
      statusUpdated: string;
      statusFailed: string;
      orderSaved: string;
      orderSaveFailed: string;
      deletedSuccess: string;
      deleteFailed: string;
      loadFailed: string;
    };
    products: {
      title: string;
      subtitle: string;
      addProduct: string;
      totalProducts: string;
      activeLive: string;
      lowStockKpi: string;
      outOfStockKpi: string;
      searchPlaceholder: string;
      allCategories: string;
      statusAll: string;
      statusActive: string;
      statusDraft: string;
      statusLowStock: string;
      statusOutOfStock: string;
      statusArchived: string;
      sortNewest: string;
      sortOldest: string;
      sortPriceAsc: string;
      sortPriceDesc: string;
      sortStockAsc: string;
      sortStockDesc: string;
      sortTitleAsc: string;
      selectedCount: string;
      activate: string;
      deactivate: string;
      deleteArchive: string;
      colInfo: string;
      colCategory: string;
      colPriceCompare: string;
      colStockLevel: string;
      colActive: string;
      colFeatured: string;
      colActions: string;
      loading: string;
      noFound: string;
      noFoundHelp: string;
      uncategorized: string;
      outOfStockBadge: string;
      lowStockBadge: string;
      inStockBadge: string;
      clickToDeactivate: string;
      clickToActivate: string;
      removeFeatured: string;
      markFeatured: string;
      editTooltip: string;
      duplicateTooltip: string;
      deleteTooltip: string;
      showingPage: string;
      modalAddTitle: string;
      modalEditTitle: string;
      modalSubtitle: string;
      tabBasic: string;
      tabPricing: string;
      tabMedia: string;
      tabSpecs: string;
      tabDescription: string;
      productTitleLabel: string;
      productTitlePlaceholder: string;
      brandLabel: string;
      brandPlaceholder: string;
      categoryLabel: string;
      selectCategory: string;
      skuLabel: string;
      skuPlaceholder: string;
      conditionLabel: string;
      conditionNew: string;
      conditionRefurbished: string;
      conditionUsed: string;
      handleLabel: string;
      handlePlaceholder: string;
      regenerateHandle: string;
      activeOnStorefront: string;
      featuredOnHome: string;
      sellingPriceLabel: string;
      sellingPricePlaceholder: string;
      comparePriceLabel: string;
      comparePriceOptional: string;
      comparePricePlaceholder: string;
      comparePriceWarning: string;
      costPriceLabel: string;
      costPriceHint: string;
      costPricePlaceholder: string;
      supplierLabel: string;
      supplierPlaceholder: string;
      stockQtyLabel: string;
      stockQtyHint: string;
      lowStockThresholdLabel: string;
      lowStockThresholdPlaceholder: string;
      uploadTitle: string;
      uploadHint: string;
      uploading: string;
      selectFiles: string;
      imageUrlPlaceholder: string;
      addUrl: string;
      noImages: string;
      coverPhoto: string;
      moveLeft: string;
      moveRight: string;
      makeCover: string;
      storageLabel: string;
      storagePlaceholder: string;
      ramLabel: string;
      ramPlaceholder: string;
      screenLabel: string;
      screenPlaceholder: string;
      batteryLabel: string;
      batteryPlaceholder: string;
      cameraLabel: string;
      cameraPlaceholder: string;
      processorLabel: string;
      processorPlaceholder: string;
      networkLabel: string;
      networkPlaceholder: string;
      warrantyLabel: string;
      warrantyPlaceholder: string;
      specSummaryLabel: string;
      specSummaryPlaceholder: string;
      finishesLabel: string;
      finishesPlaceholder: string;
      addFinish: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      livePreviewTitle: string;
      saleBadge: string;
      previewCategoryFallback: string;
      previewTitleFallback: string;
      createProductBtn: string;
      deleteModalTitle: string;
      deleteModalConfirm: string;
      orderProtectionTitle: string;
      orderProtectionDesc: string;
      loadFailed: string;
      toggledStatus: string;
      toggleStatusFailed: string;
      markedFeatured: string;
      removedFeatured: string;
      toggleFeaturedFailed: string;
      duplicatedMsg: string;
      duplicateFailed: string;
      uploadFailed: string;
      titleRequired: string;
      priceInvalid: string;
      compareInvalid: string;
      categoryInvalid: string;
      stockInvalid: string;
      createdMsg: string;
      updatedMsg: string;
      saveFailed: string;
      deleteFailed: string;
      bulkConfirmDelete: string;
      bulkFailed: string;
      frontShowcaseTitle: string;
      frontProductLabel: string;
      noFrontProduct: string;
      frontBadge: string;
      setFrontTooltip: string;
      modeImageVedette: string;
      modeVideo: string;
      frontModeUpdatedVideo: string;
      frontModeUpdatedImage: string;
      frontProductSet: string;
    };
    orders: {
      title: string;
      subtitle: string;
      totalOrders: string;
      allRegistered: string;
      pending: string;
      awaitingConfirm: string;
      inDelivery: string;
      processingTransit: string;
      delivered: string;
      completedPaid: string;
      codVolume: string;
      activeOrderValue: string;
      allOrdersTab: string;
      searchPlaceholder: string;
      colOrderHash: string;
      colCustomer: string;
      colItems: string;
      colTotalCod: string;
      colStatus: string;
      colDate: string;
      colActions: string;
      loading: string;
      noFound: string;
      noFoundFilter: string;
      noFoundEmpty: string;
      moreItems: string;
      cardOnDelivery: string;
      cashOnDelivery: string;
      viewDetails: string;
      cancelOrderTooltip: string;
      deleteOrderTooltip: string;
      showingPage: string;
      modalTitle: string;
      printSlip: string;
      fulfillmentStatus: string;
      cancelRestoresStock: string;
      customerInfo: string;
      whatsappCustomer: string;
      whatsappPrefill: string;
      shippingDestination: string;
      notesLabel: string;
      purchasedItems: string;
      qtyLabel: string;
      finishLabel: string;
      skuLabel: string;
      eachLabel: string;
      subtotal: string;
      deliveryFee: string;
      totalDue: string;
      cancelDialogTitle: string;
      cancelDialogDesc: string;
      keepOrder: string;
      confirmCancellation: string;
      deleteDialogTitle: string;
      deleteDialogDesc: string;
      deletePermanently: string;
      loadFailed: string;
      updateStatusFailed: string;
      cancelFailed: string;
      deleteFailed: string;
      statusLabels: {
        PENDING: string;
        CONFIRMED: string;
        PROCESSING: string;
        SHIPPED: string;
        DELIVERED: string;
        CANCELLED: string;
        RETURNED: string;
      };
    };
    coupons: {
      badge: string;
      title: string;
      subtitle: string;
      addCoupon: string;
      totalCoupons: string;
      totalCouponsDesc: string;
      activeCampaigns: string;
      activeCampaignsDesc: string;
      totalRedemptions: string;
      totalRedemptionsDesc: string;
      tabAll: string;
      tabActive: string;
      tabInactive: string;
      searchPlaceholder: string;
      colCode: string;
      colDiscount: string;
      colMinOrder: string;
      colUsage: string;
      colExpiry: string;
      colStatus: string;
      colActions: string;
      loading: string;
      emptyTitle: string;
      emptyDesc: string;
      offSuffix: string;
      cappedAt: string;
      noMinimum: string;
      exhausted: string;
      expired: string;
      never: string;
      deactivate: string;
      activate: string;
      editTooltip: string;
      deleteTooltip: string;
      modalEditTitle: string;
      modalCreateTitle: string;
      codeLabel: string;
      codePlaceholder: string;
      discountTypeLabel: string;
      percentageOption: string;
      fixedOption: string;
      discountValueLabel: string;
      minOrderLabel: string;
      minOrderPlaceholder: string;
      maxDiscountLabel: string;
      maxDiscountPlaceholder: string;
      na: string;
      usageLimitLabel: string;
      usageLimitPlaceholder: string;
      expiryDateLabel: string;
      activateImmediately: string;
      createCouponBtn: string;
      codeRequired: string;
      valuePositive: string;
      percentMax: string;
      updatedSuccess: string;
      createdSuccess: string;
      saveFailed: string;
      toggleFailed: string;
      confirmDelete: string;
      deletedSuccess: string;
      deleteFailed: string;
      loadFailed: string;
    };
    newsletter: {
      badge: string;
      title: string;
      subtitle: string;
      refreshTooltip: string;
      exportCsv: string;
      exporting: string;
      totalSubscribers: string;
      totalSubscribersDesc: string;
      subscriberStatus: string;
      subscriberStatusDesc: string;
      csvExportReady: string;
      ready: string;
      csvExportDesc: string;
      searchPlaceholder: string;
      searchBtn: string;
      colEmail: string;
      colDate: string;
      colActions: string;
      loading: string;
      emptyTitle: string;
      emptySearch: string;
      emptyDefault: string;
      removeTooltip: string;
      removeBtn: string;
      loadFailed: string;
      exportSuccess: string;
      exportFailed: string;
      confirmDelete: string;
      deleteSuccess: string;
      deleteFailed: string;
    };
    settings: {
      badge: string;
      title: string;
      subtitle: string;
      tabProfile: string;
      tabMedia: string;
      tabCommerce: string;
      tabSocial: string;
      tabAdmins: string;
      tabSecurity: string;
      profileHeading: string;
      storeName: string;
      supportEmail: string;
      phoneNumber: string;
      whatsappNumber: string;
      physicalAddress: string;
      workingHours: string;
      announcementLabel: string;
      aboutLabel: string;
      commerceHeading: string;
      currencyCode: string;
      currencySymbol: string;
      shippingFeeLabel: string;
      shippingFeeHint: string;
      freeShippingThresholdLabel: string;
      freeShippingThresholdHint: string;
      saveShippingRules: string;
      socialHeading: string;
      socialDesc: string;
      facebookUrl: string;
      instagramUrl: string;
      tiktokUrl: string;
      twitterUrl: string;
      saveSocialProfiles: string;
      adminsHeading: string;
      adminsDesc: string;
      addAdminAccount: string;
      loadingAccounts: string;
      youBadge: string;
      deleteAdminTooltip: string;
      addAdminModalTitle: string;
      fullName: string;
      emailAddress: string;
      rolePrivilege: string;
      roleAdmin: string;
      roleSuperAdmin: string;
      roleStaff: string;
      tempPasswordLabel: string;
      tempPasswordPlaceholder: string;
      createAccountBtn: string;
      adminProfileBadge: string;
      roleLabel: string;
      changePasswordHeading: string;
      changePasswordDesc: string;
      currentPassword: string;
      newPasswordLabel: string;
      confirmNewPassword: string;
      updatePasswordBtn: string;
      settingsUpdated: string;
      settingsUpdateFailed: string;
      passwordMin12: string;
      adminCreated: string;
      adminCreateFailed: string;
      confirmDeleteAdmin: string;
      adminRemoved: string;
      adminDeleteFailed: string;
      fillAllPasswords: string;
      newPasswordMin12: string;
      passwordsMismatch: string;
      passwordMustDiffer: string;
      passwordUpdated: string;
      passwordUpdateFailed: string;
      mediaHeading: string;
      mediaDesc: string;
      displayModeLabel: string;
      modeImageTitle: string;
      modeImageDesc: string;
      modeVideoTitle: string;
      modeVideoDesc: string;
      videoSectionTitle: string;
      uploadVideoBtn: string;
      videoUrlLabel: string;
      videoUrlPlaceholder: string;
      useDefaultVideo: string;
      clearMedia: string;
      videoPreviewTitle: string;
      noVideoSelected: string;
      imageSectionTitle: string;
      uploadImageBtn: string;
      imageUrlLabel: string;
      imageUrlPlaceholder: string;
      imagePreviewEmpty: string;
      uploadingMedia: string;
      uploadFailed: string;
      uploadTooLarge: string;
      saveMediaSettings: string;
      liveBadgeVideo: string;
      liveBadgeImage: string;
      vedetteProductLabel: string;
      vedetteProductHint: string;
      selectVedetteProduct: string;
      noVedetteProduct: string;
      activateVideoBtn: string;
      activateImageBtn: string;
      activeState: string;
      inactiveState: string;
      roles: {
        SUPER_ADMIN: string;
        ADMIN: string;
        STAFF: string;
      };
    };
  };
}

export const translations: Record<SupportedLanguage, Translations> = {
  fr: {
    nav: {
      home: "Accueil",
      shop: "Boutique",
      categories: "Catégories",
      track: "Suivi de commande",
      contact: "Contact",
      about: "À Propos",
      faq: "FAQ",
      shipping: "Livraison",
      returns: "Retours & Garantie",
      privacy: "Confidentialité",
      terms: "Conditions Générales",
      admin: "Administration",
      login: "Connexion"
    },
    header: {
      searchPlaceholder: "Rechercher un smartphone, accessoire, marque...",
      searchEsc: "Échap",
      noResults: "Aucun produit trouvé pour",
      cartTitle: "Mon Panier",
      matchingProducts: "Produits correspondants",
      typeMinChars: "Tapez au moins 2 caractères pour lancer la recherche instantanée."
    },
    common: {
      free: "GRATUIT",
      loading: "Chargement...",
      save: "Économisez",
      dirham: "DH",
      allCategories: "Toutes les catégories",
      currencySymbol: "DH",
      added: "Ajouté !",
      back: "Retour",
      close: "Fermer"
    },
    announcements: {
      freeShipping: "Livraison express gratuite partout au Maroc dès 300 DH",
      genuine: "Smartphones 100% authentiques avec garantie officielle Jabour Phone",
      whatsapp: "Besoin d'aide ? Contactez notre support WhatsApp au"
    },
    hero: {
      badge: "Nouveautés & Offres Exclusives",
      title: "Smartphones & Accessoires au Maroc",
      subtitle:
        "Découvrez notre sélection de smartphones certifiés, accessoires haut de gamme et produits technologiques au meilleur prix avec livraison express.",
      ctaShop: "Explorer le catalogue",
      ctaPromo: "Offres du moment",
      featuredArrival: "Arrivage Vedette",
      verifiedAuthentic: "100% Authentique & Garanti",
      viewDetails: "Voir fiche produit",
      shopAll: "Toute la boutique",
      specialOffer: "Offre Spéciale",
      verifiedStock: "Stock Vérifié"
    },
    features: {
      shippingTitle: "Livraison Rapide",
      shippingDesc: "Partout au Maroc en 24h à 48h",
      warrantyTitle: "Garantie Officielle",
      warrantyDesc: "Garantie constructeur et SAV dédié",
      paymentTitle: "Paiement à la Livraison",
      paymentDesc: "Payez en espèces à la réception de votre colis",
      genuineTitle: "100% Authentique",
      genuineDesc: "Appareils certifiés neufs et reconditionnés"
    },
    home: {
      featuredCategories: "Catégories en Vedette",
      shopByDepartment: "Nos Rayons",
      shopByDepartmentDesc: "Sélection certifiée avec spécifications authentiques sur chaque modèle.",
      highestRated: "Les Mieux Notés",
      highestRatedDesc: "Les appareils les plus plébiscités par nos clients à travers le Maroc.",
      browseAll: "Tout Afficher",
      explore: "Découvrir",
      productsCount: "produits",
      noProductsInDept: "Aucun produit disponible dans ce rayon pour le moment.",
      checkBackSoon: "Revenez bientôt ou parcourez notre catalogue complet.",
      viewAllProducts: "Voir tous les produits",
      viewAllIn: "Voir tout dans {category}",
      guaranteeBadge: "Garantie Qualité & Authenticité",
      guaranteeTitle: "Appareils 100% Authentiques.",
      guaranteeP1: "Chaque appareil est vérifié pour son authenticité, la santé de sa batterie et sa compatibilité avec les réseaux marocains. Nous nous approvisionnons exclusivement auprès de distributeurs officiels certifiés avec numéros de série IMEI vérifiés.",
      guaranteeP2: "Avant toute livraison, nos techniciens contrôlent minutieusement la réactivité tactile, les caméras, la charge rapide et l'intégrité de l'emballage. C'est l'engagement fondamental de Jabour Phone.",
      guaranteeCta: "En savoir plus sur nos engagements"
    },
    shop: {
      title: "Notre Catalogue",
      subtitle: "Parcourez notre gamme complète de smartphones, tablettes et accessoires certifiés.",
      filters: "Filtres",
      categories: "Rayons",
      brands: "Marques",
      allBrands: "Toutes les marques",
      priceRange: "Fourchette de prix",
      clearFilters: "Réinitialiser les filtres",
      filtersActive: "Filtres actifs",
      sortBy: "Trier par",
      sortFeatured: "En vedette",
      sortPriceAsc: "Prix : croissant",
      sortPriceDesc: "Prix : décroissant",
      sortRating: "Mieux notés",
      sortAlpha: "Alphabétique",
      inStock: "En stock",
      outOfStock: "Rupture de stock",
      lowStock: "Stock limité",
      sale: "Promo",
      newBadge: "Nouveau",
      addToCart: "Ajouter au panier",
      viewDetails: "Voir fiche",
      noProducts: "Aucun produit ne correspond à vos filtres actifs.",
      productsCount: "produits disponibles dans la boutique.",
      minPrice: "Min",
      maxPrice: "Max",
      allDepartments: "Tous les rayons",
      mapBadge: "Notre Boutique Physique",
      mapTitle: "Visitez Jabour Phone à Casablanca",
      mapSubtitle: "Retrouvez notre showroom sur la carte pour tester nos appareils ou récupérer votre commande sur place.",
      openInMaps: "Ouvrir dans Google Maps"
    },
    product: {
      specifications: "Fiche technique",
      description: "Description",
      reviews: "Avis vérifiés",
      condition: "État",
      storage: "Capacité",
      ram: "Mémoire RAM",
      color: "Couleur / Finition",
      screen: "Écran",
      battery: "Batterie",
      camera: "Appareil photo",
      processor: "Processeur",
      network: "Réseau",
      warranty: "Garantie",
      quantity: "Quantité",
      orderOnWhatsapp: "Commander directement via WhatsApp",
      addedToCart: "Ajouté au panier avec succès",
      relatedDevices: "Appareils similaires recommandés",
      genuinePromise: "Appareil 100% Authentique · Aucun avis client pour le moment",
      noReviewsYet: "Soyez le premier à donner votre avis !",
      verifiedReviews: "avis vérifiés",
      submitReview: "Laisser un avis vérifié",
      yourRating: "Votre note",
      yourName: "Votre nom complet",
      yourComment: "Votre commentaire ou retour d'expérience",
      submitBtn: "Publier mon avis",
      onlyLeft: "Plus que {count} exemplaires en stock !",
      inStockCount: "En stock ({count} disponibles)",
      fastDelivery: "Livraison express 24-48h",
      officialWarranty: "Garantie officielle 1 an",
      freeReturnSupport: "Échange & SAV dédié",
      conditionNew: "Neuf scellé",
      conditionRefurbished: "Reconditionné certifié",
      conditionUsed: "Occasion vérifiée",
      notFoundTitle: "Produit introuvable",
      notFoundDesc: "Nous n'avons pas pu trouver cet appareil dans notre catalogue.",
      browseCatalog: "Parcourir la boutique",
      reviewErrorRequired: "Veuillez renseigner votre nom et votre commentaire.",
      reviewSuccess: "Merci ! Votre avis vérifié a été publié avec succès.",
      reviewNetworkError: "Erreur réseau lors de l'envoi de votre avis."
    },
    cart: {
      title: "Mon Panier",
      empty: "Votre panier est vide",
      emptyDesc: "Découvrez notre catalogue de smartphones et d'accessoires certifiés !",
      startShopping: "Découvrir la boutique",
      subtotal: "Sous-total",
      discount: "Remise appliquée",
      shipping: "Frais de livraison",
      total: "Total à payer (Paiement à la livraison)",
      couponCode: "Code promo",
      apply: "Appliquer",
      checkout: "Passer la commande",
      freeShippingProgress: "Ajoutez {amount} supplémentaires pour obtenir la",
      freeShippingBadge: "Livraison Gratuite !",
      continueShopping: "Continuer mes achats",
      removeCoupon: "Retirer",
      couponApplied: "Code appliqué avec succès !",
      finish: "Finition",
      invalidCoupon: "Code promo non valide.",
      removeItem: "Retirer l'article"
    },
    checkout: {
      title: "Finaliser votre commande",
      contactInfo: "Vos Coordonnées de Livraison",
      fullName: "Nom et prénom *",
      phone: "Numéro de téléphone portable (Maroc) *",
      email: "Adresse e-mail (optionnelle)",
      city: "Ville de destination *",
      address: "Adresse complète de livraison *",
      notes: "Instructions ou repères pour le livreur (ex: étage, quartier)",
      paymentMethod: "Mode de règlement",
      codTitle: "Paiement à la livraison (Cash on Delivery)",
      codDesc: "Vous ne payez en espèces qu'après réception et vérification physique de votre colis.",
      cardTitle: "Paiement par carte à la livraison",
      cardDesc: "Réglez par carte bancaire auprès du livreur (TPE sans contact)",
      errorRequired: "Veuillez remplir tous les champs obligatoires marqués d'un astérisque (*).",
      errorPhone: "Veuillez entrer un numéro de téléphone valide d'au moins 6 chiffres.",
      errorFailed: "Échec de l'enregistrement de la commande. Veuillez vérifier vos informations.",
      confirmOrder: "Confirmer ma commande",
      orderSuccess: "Merci pour votre commande !",
      orderPlacedDesc:
        "Votre commande #{orderNumber} a été enregistrée avec succès. Notre service de livraison vous contactera avant le passage du coursier.",
      whatsappConfirm: "Accélérer la confirmation sur WhatsApp",
      selectCity: "Sélectionnez votre ville",
      otherCity: "Autre ville / Région"
    },
    tracking: {
      title: "Suivre votre commande",
      subtitle: "Suivez l'acheminement de votre colis en temps réel avec votre numéro de commande.",
      orderNumber: "Numéro de commande (ex: JP-2611-1234)",
      contact: "Téléphone ou e-mail associé",
      contactPlaceholder: "Le numéro ou e-mail saisi lors de votre commande",
      searchBtn: "Rechercher la commande",
      status: "Statut actuel",
      statusPending: "En attente de confirmation",
      statusConfirmed: "Commande confirmée",
      statusProcessing: "En cours de préparation",
      statusShipped: "En cours de livraison",
      statusDelivered: "Colis livré",
      statusCancelled: "Commande annulée",
      statusReturned: "Colis retourné",
      orderFound: "Commande trouvée",
      orderCancelledAlert: "Cette commande a été annulée.",
      orderCancelledHelp: "Les articles ont été réintégrés au stock. Si vous avez des questions, notre support WhatsApp reste à votre disposition.",
      lookupError: "Erreur de recherche",
      requiredFields: "Veuillez renseigner le numéro de commande et vos coordonnées."
    },
    footer: {
      aboutStore:
        "Jabour Phone est votre boutique spécialisée au Maroc pour les smartphones authentiques, tablettes et accessoires d'origine avec garantie.",
      quickLinks: "Accès Rapide",
      customerService: "Service Client",
      newsletterTitle: "Restez Connecté",
      newsletterDesc: "Inscrivez-vous pour recevoir nos offres promotionnelles et nouveaux arrivages.",
      newsletterPlaceholder: "Votre adresse e-mail...",
      newsletterSuccess: "Merci pour votre inscription aux nouveautés Jabour Phone.",
      subscribe: "S'inscrire",
      copyright: "Tous droits réservés. Spécialiste smartphone au Maroc."
    },
    notFound: {
      badge: "Erreur 404",
      title: "Page Introuvable",
      desc: "La page ou le produit que vous recherchez n'existe pas dans notre catalogue, a été déplacé ou l'adresse est incorrecte.",
      backHome: "Retour à l'accueil",
      browseCatalog: "Explorer la boutique",
      contactUs: "Contactez-nous"
    },
    pages: {
      about: {
        promiseBadge: "L'Engagement Jabour Phone",
        title: "La Technologie en Toute Confiance.",
        subtitle:
          "Jabour Phone a été créé avec une mission claire : proposer des smartphones et des équipements électroniques 100% authentiques avec des prix transparents, des garanties officielles et un service client local irréprochable.",
        pillar1Title: "100% Authentique Garanti",
        pillar1Desc:
          "Chaque appareil provient de circuits de distribution officiels certifiés, avec numéro IMEI vérifié et compatibilité totale avec les réseaux marocains.",
        pillar2Title: "Contrôle Qualité Multipoints",
        pillar2Desc:
          "Avant d'être mis en vente, nos techniciens inspectent minutieusement l'état de la batterie, l'écran, les caméras, la connectivité et les composants internes.",
        pillar3Title: "Garantie & Service Local",
        pillar3Desc:
          "Nous assurons un suivi direct et réactif via notre service après-vente et notre support WhatsApp, sans intermédiaire ni formalités compliquées.",
        ctaTitle: "Prêt à trouver votre nouveau smartphone ?",
        ctaDesc: "Explorez notre catalogue complet d'appareils garantis avec paiement à la livraison.",
        ctaButton: "Découvrir la boutique"
      },
      contact: {
        badge: "Service Client Direct",
        title: "Contactez Notre Équipe",
        subtitle:
          "Une question sur la fiche d'un smartphone, la disponibilité d'une couleur, la garantie ou le suivi de votre commande ? Notre équipe vous répond immédiatement.",
        phoneTitle: "Téléphone",
        phoneDesc: "Disponible du lundi au samedi de 10h à 22h",
        whatsappTitle: "WhatsApp Direct",
        whatsappDesc: "Réponse rapide pour vos commandes et conseils",
        emailTitle: "E-mail officiel",
        emailDesc: "Pour vos demandes de partenariat et devis",
        showroomTitle: "Showroom & Boutique",
        hoursTitle: "Horaires d'Ouverture",
        hoursWeekdays: "Lundi - Samedi : 10:00 - 22:00",
        hoursSaturday: "Lundi - Samedi : 10:00 - 22:00",
        hoursSunday: "Dimanche : Fermé",
        formTitle: "Envoyez-nous un message",
        formSubtitle: "Remplissez ce formulaire et nous vous recontacterons rapidement.",
        nameLabel: "Nom complet *",
        emailLabel: "Adresse e-mail *",
        phoneLabel: "Numéro de téléphone",
        subjectLabel: "Objet de votre demande",
        messageLabel: "Votre message *",
        sendBtn: "Envoyer le message",
        successMsg: "Votre message a été transmis avec succès ! Notre équipe vous répondra dans les plus brefs délais."
      },
      faq: {
        title: "Questions Fréquentes (FAQ)",
        subtitle: "Retrouvez les réponses à toutes vos questions sur les commandes, les paiements, la livraison et les garanties.",
        catOrders: "Commandes & Paiement",
        catQuality: "Authenticité & Qualité",
        catDelivery: "Livraison & Suivi",
        catWarranty: "Garantie & SAV",
        needMoreHelp: "Vous avez une autre question spécifique ?",
        whatsappCta: "Poser ma question sur WhatsApp"
      },
      shipping: {
        badge: "Logistique & Livraison Sécurisée",
        title: "Livraison & Expédition",
        subtitle: "Livraison rapide et assurée dans toutes les villes du Maroc avec vérification physique de votre colis.",
        nextDayTitle: "Expédition Sous 24h",
        nextDayDesc: "Toute commande confirmée avant 16h est préparée, emballée soigneusement et expédiée le jour même.",
        codTitle: "Paiement à la Livraison",
        codDesc: "Zéro risque. Vous réglez en espèces auprès du livreur uniquement après avoir reçu votre colis.",
        insuredTitle: "Colis Assuré & Sécurisé",
        insuredDesc: "Tous nos téléphones sont scellés dans un emballage anti-choc et assurés durant tout le trajet.",
        zonesTitle: "Délais par Zone",
        zonesDesc: "Casablanca et Rabat : 24h. Autres grandes villes (Marrakech, Fès, Tanger, Agadir) : 24h à 48h. Autres régions : 48h à 72h.",
        processTitle: "Comment se déroule la livraison ?",
        processDesc: "1) Vous passez commande. 2) Notre équipe vous appelle pour valider l'adresse. 3) Le livreur vous contacte avant le passage."
      },
      returns: {
        badge: "Protection & Sérénité Client",
        title: "Retours & Garantie Officielle",
        subtitle: "Tous nos appareils sont couverts par notre garantie officielle et un droit d'échange sous 14 jours en cas de défaut.",
        exchangeTitle: "Échange Sous 14 Jours",
        exchangeDesc: "Si votre appareil présente un problème technique à la réception, nous procédons à son échange immédiat.",
        warrantyTitle: "Garantie Officielle 1 An",
        warrantyDesc: "Prise en charge intégrale des pièces et main d'œuvre pour toute panne matérielle durant 12 mois.",
        eligibilityTitle: "Conditions d'éligibilité",
        eligibilityDesc: "L'appareil doit être retourné avec ses accessoires complets, sans choc physique ni trace d'oxydation.",
        processTitle: "Comment faire une demande de SAV ?",
        processDesc: "Contactez-nous directement sur WhatsApp avec votre numéro de commande et une courte vidéo du problème constaté."
      },
      privacy: {
        badge: "Protection des Données & Confidentialité",
        title: "Politique de Confidentialité",
        subtitle: "Nous protégeons scrupuleusement la confidentialité de vos informations personnelles et coordonnées de livraison.",
        s1Title: "1. Données collectées",
        s1Desc: "Nous collectons uniquement votre nom, adresse de livraison, téléphone et e-mail nécessaires à la livraison de vos commandes.",
        s2Title: "2. Utilisation des données",
        s2Desc: "Vos données ne sont jamais vendues ni cédées à des tiers. Elles servent exclusivement à l'acheminement de vos colis et au SAV.",
        s3Title: "3. Sécurité de stockage",
        s3Desc: "Nos bases de données sont sécurisées selon les standards les plus stricts avec chiffrement des données sensibles."
      },
      terms: {
        badge: "Cadre Légal & Conditions",
        title: "Conditions Générales de Vente",
        subtitle: "Veuillez lire attentivement les conditions régissant vos achats et commandes sur la boutique Jabour Phone.",
        s1Title: "1. Objet et Acceptation",
        s1Desc: "Toute commande passée sur notre site ou via notre WhatsApp officiel implique l'adhésion complète aux présentes conditions.",
        s2Title: "2. Prix et Disponibilité",
        s2Desc: "Nos prix sont affichés en Dirhams marocains (DH) et correspondent à des stocks réels vérifiés.",
        s3Title: "3. Modalités de Commande",
        s3Desc: "Le contrat de vente est validé après confirmation téléphonique ou via WhatsApp par nos conseillers.",
        s4Title: "4. Droit Applicable",
        s4Desc: "Les présentes conditions sont soumises à la législation marocaine en vigueur régissant le commerce électronique."
      }
    },
    admin: {
      layout: {
        adminPanel: "Panneau d'administration",
        storeManagement: "Gestion de la boutique",
        administrator: "Administrateur",
        adminAccess: "Accès administrateur",
        adminSettingsTitle: "Paramètres et sécurité",
        viewStore: "Voir la boutique",
        signOut: "Déconnexion",
        logoutError: "Impossible de se déconnecter. Veuillez réessayer.",
        openMenu: "Ouvrir le menu d'administration",
        closeMenu: "Fermer le menu d'administration",
        dismissAlert: "Fermer l'alerte",
        soon: "Bientôt",
        availableLater: "Disponible dans une phase ultérieure",
        nav: {
          overview: "Vue d'ensemble",
          categories: "Catégories",
          products: "Produits",
          orders: "Commandes",
          coupons: "Codes promo",
          newsletter: "Newsletter",
          settings: "Paramètres"
        },
        titles: {
          overview: "Vue d'ensemble",
          categories: "Catégories",
          products: "Produits",
          orders: "Commandes",
          coupons: "Codes promo & Réductions",
          newsletter: "Abonnés à la newsletter",
          settings: "Paramètres"
        }
      },
      login: {
        storeManagement: "Gestion de la boutique",
        heroTitle: "Connectez-vous pour gérer votre boutique.",
        heroDesc: "Gérez vos produits, photos, stocks, commandes et contenus depuis un seul espace.",
        copyright: "© 2026 Jabour Phone. Tous droits réservés.",
        adminArea: "Espace administrateur",
        signIn: "Connexion",
        subtitle: "Utilisez le compte administrateur créé pour Jabour Phone.",
        email: "E-mail",
        emailPlaceholder: "vous@exemple.com",
        password: "Mot de passe",
        passwordPlaceholder: "Entrez votre mot de passe",
        showPassword: "Afficher le mot de passe",
        hidePassword: "Masquer le mot de passe",
        signInBtn: "Se connecter",
        signingIn: "Connexion en cours...",
        backToStore: "Retour à la boutique",
        secureAccess: "Accès administrateur sécurisé",
        unableToSignIn: "Impossible de se connecter. Veuillez réessayer.",
        invalidCredentials: "E-mail ou mot de passe invalide.",
        serverError: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."
      },
      session: {
        verifying: "Vérification de votre session...",
        errorTitle: "Impossible de vérifier votre session.",
        errorDesc: "Vérifiez votre connexion et réessayez. Si le problème persiste, reconnectez-vous.",
        tryAgain: "Réessayer",
        goToSignIn: "Aller à la connexion",
        backToStore: "Retour à la boutique"
      },
      common: {
        refresh: "Actualiser",
        cancel: "Annuler",
        close: "Fermer",
        saveChanges: "Enregistrer",
        search: "Rechercher",
        clear: "Effacer",
        actions: "Actions",
        status: "Statut",
        active: "Actif",
        inactive: "Inactif",
        previous: "Précédent",
        next: "Suivant",
        pageOf: "Page {page} sur {total}",
        all: "Tous",
        free: "GRATUIT"
      },
      overview: {
        badge: "Aperçu Exécutif",
        title: "Bienvenue sur le tableau de bord Jabour Phone",
        subtitle: "Performances en temps réel, volume des ventes, alertes de stock et commandes clients.",
        profitReportBtn: "Rapport de profit",
        loadError: "Échec du chargement des statistiques du tableau de bord",
        revenueToday: "Revenu du jour",
        ordersToday: "{count} commande(s) passée(s) aujourd'hui",
        allTimeRevenue: "Revenu total",
        completedOrders: "Sur {count} commandes finalisées",
        pendingOrders: "Commandes en attente",
        awaitingDispatch: "En attente de confirmation & expédition",
        inventoryAlert: "Alerte stock",
        belowThreshold: "Produits au seuil ou en dessous",
        profitBadge: "Profit financier & COGS",
        profitTitle: "Aperçu de la rentabilité",
        profitDesc: "Calculé en soustrayant le coût d'achat fournisseur (COGS) du chiffre d'affaires vérifié.",
        totalSales: "Ventes totales",
        grossProfit: "Marge brute",
        margin: "Taux de marge",
        orderPipeline: "Pipeline des commandes par étape",
        salesTrendTitle: "Tendance des ventes sur 7 jours",
        salesTrendSubtitle: "Chiffre d'affaires brut quotidien des commandes confirmées",
        sevenDayTotal: "Total 7 jours",
        ordersCountTooltip: "{date} : {revenue} ({orders} commandes)",
        topSelling: "Téléphones les plus vendus",
        allProducts: "Tous les produits",
        sold: "{count} vendu(s)",
        noSalesData: "Aucune donnée de vente enregistrée pour le moment.",
        lowStockAlerts: "Alertes stock faible",
        restock: "Réapprovisionner",
        threshold: "Seuil : {count} unités",
        outOfStock: "Rupture de stock",
        unitsLeft: "{count} unité(s) restante(s)",
        inventoryHealthy: "Stock en bonne santé",
        noLowStock: "Aucun produit sous le seuil d'alerte.",
        recentOrders: "Commandes récentes",
        recentOrdersDesc: "Dernières transactions passées sur la boutique",
        viewAllOrders: "Voir toutes les commandes",
        orderHash: "N° Commande",
        customer: "Client",
        total: "Total",
        method: "Paiement",
        date: "Date",
        noOrdersYet: "Aucune commande passée pour le moment.",
        profitModalTitle: "Rapport détaillé des profits & marges",
        profitModalDesc: "Chiffre d'affaires, coût des marchandises vendues (COGS) et marge unitaire par produit.",
        grossSales: "Ventes brutes",
        totalCogs: "Coût total (COGS)",
        profitMargin: "Marge bénéficiaire",
        productCol: "Produit",
        supplierCost: "Coût fournisseur",
        retailPrice: "Prix de vente",
        unitMargin: "Marge unitaire",
        soldCol: "Vendus",
        totalProfit: "Profit total",
        supplierPrefix: "Fournisseur : {supplier}",
        closeReport: "Fermer le rapport"
      },
      categories: {
        title: "Catégories",
        subtitle: "Créez, organisez et priorisez les rayons et la hiérarchie du catalogue.",
        saveNewOrder: "Enregistrer l'ordre",
        newCategory: "Nouvelle catégorie",
        totalCategories: "Total catégories",
        activeDepartments: "Rayons actifs",
        inactive: "Inactives",
        categorizedProducts: "Produits classés",
        searchPlaceholder: "Rechercher par nom ou slug...",
        showingCount: "{shown} sur {total} affichées",
        loading: "Chargement des catégories...",
        noFound: "Aucune catégorie trouvée",
        tryClear: "Essayez d'effacer votre recherche.",
        clickNew: "Cliquez sur « Nouvelle catégorie » pour créer la première.",
        colOrder: "Ordre",
        colImage: "Image",
        colCategory: "Catégorie",
        colDescription: "Description",
        colProducts: "Produits",
        colStatus: "Statut",
        colActions: "Actions",
        moveUp: "Monter",
        moveDown: "Descendre",
        noDescription: "Aucune description",
        clickToDeactivate: "Cliquer pour désactiver",
        clickToActivate: "Cliquer pour activer",
        editCategoryTitle: "Modifier la catégorie",
        deleteCategoryTitle: "Supprimer la catégorie",
        modalEditTitle: "Modifier la catégorie : {name}",
        modalCreateTitle: "Créer une nouvelle catégorie",
        nameLabel: "Nom de la catégorie *",
        namePlaceholder: "ex. Smartphones, Audio, PC Portables...",
        slugLabel: "Slug personnalisé (optionnel)",
        slugPlaceholder: "Laisser vide pour générer automatiquement",
        slugHelp: "Format du slug : lettres minuscules, chiffres et tirets simples.",
        regenerateSlugLabel: "Régénérer le slug URL à partir du nom",
        regenerateSlugHelp: "Par défaut, les slugs existants restent stables lors du renommage pour protéger le référencement. Cochez uniquement si vous souhaitez modifier l'URL publique.",
        descriptionLabel: "Description",
        descriptionPlaceholder: "Courte description affichée sur les bannières de rayon...",
        imageLabel: "URL de l'image / Couverture",
        imagePlaceholder: "https://images.unsplash.com/... ou /uploads/...",
        categoryCoverFallback: "Couverture de catégorie",
        livePreview: "Aperçu en direct",
        sortOrderLabel: "Ordre d'affichage",
        isActiveLabel: "Catégorie active",
        createCategoryBtn: "Créer la catégorie",
        deleteModalTitle: "Supprimer la catégorie : {name}",
        cannotDeleteWarning: "Suppression directe impossible : {count} produit(s) appartiennent à cette catégorie !",
        reassignExplanation: "Pour éviter des produits orphelins dans votre boutique, choisissez une catégorie de destination ci-dessous. Tous les produits seront réassignés en toute sécurité avant la suppression.",
        reassignToLabel: "Réassigner les produits vers : *",
        chooseDestination: "-- Choisir une catégorie de destination --",
        productsCurrently: "{count} produit(s) actuellement",
        confirmDeleteText: "Voulez-vous vraiment supprimer définitivement la catégorie {name} ?",
        actionUndone: "Cette action est irréversible.",
        reassignAndDelete: "Réassigner et supprimer",
        deleteCategoryBtn: "Supprimer la catégorie",
        nameRequired: "Le nom de la catégorie est obligatoire.",
        updatedSuccess: "Catégorie « {name} » mise à jour avec succès.",
        createdSuccess: "Catégorie « {name} » créée avec succès.",
        saveFailed: "Échec de l'enregistrement de la catégorie.",
        statusUpdated: "La catégorie « {name} » est maintenant {state}.",
        statusFailed: "Échec de la mise à jour du statut.",
        orderSaved: "Ordre d'affichage des catégories enregistré avec succès.",
        orderSaveFailed: "Échec de l'enregistrement de l'ordre des catégories.",
        deletedSuccess: "Catégorie « {name} » supprimée avec succès.",
        deleteFailed: "Échec de la suppression de la catégorie.",
        loadFailed: "Échec du chargement des catégories."
      },
      products: {
        title: "Catalogue Produits",
        subtitle: "Gérez votre inventaire, fiches techniques, alertes de stock et tarifs.",
        addProduct: "Ajouter un produit",
        totalProducts: "Total produits",
        activeLive: "Actifs / En ligne",
        lowStockKpi: "Stock faible (≤5)",
        outOfStockKpi: "Rupture de stock (0)",
        searchPlaceholder: "Rechercher par titre, marque, SKU ou slug...",
        allCategories: "Toutes les catégories",
        statusAll: "Statut : Tous (Actifs & Brouillons)",
        statusActive: "Actifs uniquement",
        statusDraft: "Brouillons uniquement",
        statusLowStock: "Stock faible (≤5)",
        statusOutOfStock: "Rupture de stock (0)",
        statusArchived: "Produits archivés",
        sortNewest: "Plus récents",
        sortOldest: "Plus anciens",
        sortPriceAsc: "Prix : croissant",
        sortPriceDesc: "Prix : décroissant",
        sortStockAsc: "Stock : croissant",
        sortStockDesc: "Stock : décroissant",
        sortTitleAsc: "Titre : A-Z",
        selectedCount: "{count} produit(s) sélectionné(s)",
        activate: "Activer",
        deactivate: "Désactiver",
        deleteArchive: "Supprimer / Archiver",
        colInfo: "Produit",
        colCategory: "Catégorie",
        colPriceCompare: "Prix / Barré",
        colStockLevel: "Niveau de stock",
        colActive: "Actif",
        colFeatured: "Vedette",
        colActions: "Actions",
        loading: "Chargement des produits...",
        noFound: "Aucun produit trouvé",
        noFoundHelp: "Essayez d'effacer votre recherche ou ajoutez un nouveau produit.",
        uncategorized: "Non classé",
        outOfStockBadge: "Rupture (0)",
        lowStockBadge: "Stock faible ({count})",
        inStockBadge: "En stock ({count})",
        clickToDeactivate: "Cliquer pour désactiver",
        clickToActivate: "Cliquer pour activer",
        removeFeatured: "Retirer des vedettes",
        markFeatured: "Mettre en vedette",
        editTooltip: "Modifier le produit",
        duplicateTooltip: "Dupliquer le produit",
        deleteTooltip: "Supprimer / Archiver le produit",
        showingPage: "Page {page} sur {total} ({count} au total)",
        modalAddTitle: "Ajouter un produit",
        modalEditTitle: "Modifier : {title}",
        modalSubtitle: "Renseignez les détails, tarifs, spécifications techniques et photos.",
        tabBasic: "Infos de base",
        tabPricing: "Prix & Stock",
        tabMedia: "Médias ({count})",
        tabSpecs: "Fiche technique",
        tabDescription: "Description",
        productTitleLabel: "Titre du produit",
        productTitlePlaceholder: "ex. Apple iPhone 15 Pro Max 256 Go",
        brandLabel: "Marque",
        brandPlaceholder: "ex. Apple, Samsung, Xiaomi",
        categoryLabel: "Catégorie",
        selectCategory: "Sélectionner une catégorie",
        skuLabel: "SKU (Référence)",
        skuPlaceholder: "ex. JBF-IP15PM-256",
        conditionLabel: "État de l'appareil",
        conditionNew: "Neuf / Scellé",
        conditionRefurbished: "Reconditionné / Certifié",
        conditionUsed: "Occasion / Excellent état",
        handleLabel: "Identifiant URL (Slug)",
        handlePlaceholder: "Laisser vide pour générer depuis le titre",
        regenerateHandle: "Régénérer le slug à partir du nouveau titre (peut modifier l'URL)",
        activeOnStorefront: "Actif sur la boutique",
        featuredOnHome: "Mis en avant sur l'accueil",
        sellingPriceLabel: "Prix de vente ({currency})",
        sellingPricePlaceholder: "ex. 9990",
        comparePriceLabel: "Prix barré ({currency})",
        comparePriceOptional: "(Ancien prix optionnel)",
        comparePricePlaceholder: "Doit être supérieur au prix de vente",
        comparePriceWarning: "Attention : le prix barré doit être supérieur au prix de vente.",
        costPriceLabel: "Coût fournisseur ({currency})",
        costPriceHint: "(Pour les rapports de marge)",
        costPricePlaceholder: "Coût d'achat fournisseur",
        supplierLabel: "Nom / Source du fournisseur",
        supplierPlaceholder: "ex. Distributeur officiel",
        stockQtyLabel: "Quantité en stock",
        stockQtyHint: "Les commandes seront bloquées lorsque le stock atteint 0.",
        lowStockThresholdLabel: "Seuil d'alerte stock faible",
        lowStockThresholdPlaceholder: "Par défaut : 5",
        uploadTitle: "Téléverser des photos depuis l'ordinateur",
        uploadHint: "JPG, PNG, WEBP ou GIF jusqu'à 10 Mo par image",
        uploading: "Téléversement...",
        selectFiles: "Choisir des fichiers",
        imageUrlPlaceholder: "Ou collez une URL d'image (https://...)",
        addUrl: "Ajouter URL",
        noImages: "Aucune image ajoutée. La première image servira de photo principale.",
        coverPhoto: "Couverture",
        moveLeft: "Déplacer à gauche",
        moveRight: "Déplacer à droite",
        makeCover: "Définir en couverture",
        storageLabel: "Capacité de stockage",
        storagePlaceholder: "ex. 128 Go, 256 Go, 512 Go, 1 To",
        ramLabel: "Mémoire RAM",
        ramPlaceholder: "ex. 8 Go, 12 Go, 16 Go",
        screenLabel: "Écran / Affichage",
        screenPlaceholder: "ex. 6,7\" Super Retina XDR OLED 120Hz",
        batteryLabel: "Batterie & Charge",
        batteryPlaceholder: "ex. 4422 mAh, Charge rapide 29W",
        cameraLabel: "Appareil photo",
        cameraPlaceholder: "ex. 48 MP Principal + 12 MP Ultra grand-angle",
        processorLabel: "Processeur / Puce",
        processorPlaceholder: "ex. Apple A17 Pro (3nm)",
        networkLabel: "Réseau / Connectivité",
        networkPlaceholder: "ex. 5G, Double SIM, Wi-Fi 6E",
        warrantyLabel: "Conditions de garantie",
        warrantyPlaceholder: "ex. Garantie officielle Jabour 1 an",
        specSummaryLabel: "Résumé en une ligne (affiché sur la carte)",
        specSummaryPlaceholder: "ex. OLED 6,7\" · A17 Pro · 256 Go · 5G",
        finishesLabel: "Couleurs / Finitions (sélectionnables par le client)",
        finishesPlaceholder: "ex. Titane Naturel, Noir, Bleu",
        addFinish: "Ajouter",
        descriptionLabel: "Description détaillée",
        descriptionPlaceholder: "Rédigez une description complète, points forts, contenu de la boîte et garantie...",
        livePreviewTitle: "Aperçu en direct de la carte produit",
        saleBadge: "Promo",
        previewCategoryFallback: "Catégorie",
        previewTitleFallback: "Aperçu du titre produit",
        createProductBtn: "Créer le produit",
        deleteModalTitle: "Confirmer la suppression",
        deleteModalConfirm: "Voulez-vous vraiment supprimer",
        orderProtectionTitle: "Règle de protection des commandes :",
        orderProtectionDesc: "Si ce produit a déjà été commandé par des clients, il sera archivé au lieu d'être supprimé définitivement afin de préserver l'historique des commandes et factures.",
        loadFailed: "Échec du chargement des produits",
        toggledStatus: "Le produit « {title} » est maintenant {state}.",
        toggleStatusFailed: "Échec du changement de statut",
        markedFeatured: "Produit « {title} » mis en vedette.",
        removedFeatured: "Produit « {title} » retiré des vedettes.",
        toggleFeaturedFailed: "Échec de la mise à jour vedette",
        duplicatedMsg: "Produit dupliqué : « {title} » enregistré en brouillon.",
        duplicateFailed: "Échec de la duplication du produit",
        uploadFailed: "Échec du téléversement des images",
        titleRequired: "Le titre du produit est obligatoire.",
        priceInvalid: "Le prix de vente doit être supérieur à 0.",
        compareInvalid: "Le prix barré doit être strictement supérieur au prix de vente.",
        categoryInvalid: "Veuillez sélectionner une catégorie valide.",
        stockInvalid: "La quantité en stock ne peut pas être négative.",
        createdMsg: "Produit « {title} » créé avec succès !",
        updatedMsg: "Produit « {title} » mis à jour avec succès !",
        saveFailed: "Échec de l'enregistrement du produit",
        deleteFailed: "Échec de la suppression du produit",
        bulkConfirmDelete: "Voulez-vous vraiment supprimer {count} produit(s) sélectionné(s) ? Les produits liés à des commandes existantes seront archivés.",
        bulkFailed: "Échec de l'action groupée",
        frontShowcaseTitle: "Vitrine en front du site",
        frontProductLabel: "Produit vedette actif :",
        noFrontProduct: "Aucun produit vedette — cliquez sur l'étoile d'un produit",
        frontBadge: "En front",
        setFrontTooltip: "Afficher en front du site",
        modeImageVedette: "Image vedette",
        modeVideo: "Vidéo",
        frontModeUpdatedVideo: "Vidéo activée en front du site.",
        frontModeUpdatedImage: "Image vedette activée en front du site.",
        frontProductSet: "« {title} » est maintenant affiché en front du site."
      },
      orders: {
        title: "Gestion des commandes",
        subtitle: "Gérez les achats clients, étapes de préparation, paiements à la livraison et expéditions.",
        totalOrders: "Total commandes",
        allRegistered: "Toutes les commandes enregistrées",
        pending: "En attente",
        awaitingConfirm: "En attente de confirmation",
        inDelivery: "En livraison",
        processingTransit: "Préparation & transit",
        delivered: "Livrées",
        completedPaid: "Finalisées & payées",
        codVolume: "Volume COD",
        activeOrderValue: "Valeur des commandes actives",
        allOrdersTab: "Toutes ({count})",
        searchPlaceholder: "Rechercher par n° de commande (ex. JP-2611-1001), nom, e-mail ou téléphone...",
        colOrderHash: "N° Commande",
        colCustomer: "Client",
        colItems: "Articles",
        colTotalCod: "Total (COD)",
        colStatus: "Statut",
        colDate: "Date",
        colActions: "Actions",
        loading: "Chargement des commandes...",
        noFound: "Aucune commande trouvée",
        noFoundFilter: "Essayez d'ajuster votre recherche ou le filtre de statut.",
        noFoundEmpty: "Les commandes passées sur la boutique apparaîtront ici.",
        moreItems: "+{count} autre(s) article(s)",
        cardOnDelivery: "Carte à la livraison",
        cashOnDelivery: "Paiement à la livraison",
        viewDetails: "Voir les détails",
        cancelOrderTooltip: "Annuler la commande & restaurer le stock",
        deleteOrderTooltip: "Supprimer l'enregistrement",
        showingPage: "Page {page} sur {total} ({count} commandes)",
        modalTitle: "Détails de la commande",
        printSlip: "Imprimer le bon",
        fulfillmentStatus: "Statut de traitement",
        cancelRestoresStock: "Passer le statut à Annulée restaure automatiquement le stock des articles.",
        customerInfo: "Informations client",
        whatsappCustomer: "Contacter sur WhatsApp",
        whatsappPrefill: "Bonjour {name}, ici Jabour Phone concernant votre commande #{orderNumber}.",
        shippingDestination: "Adresse de livraison",
        notesLabel: "Notes :",
        purchasedItems: "Articles commandés ({count})",
        qtyLabel: "Qté :",
        finishLabel: "Finition :",
        skuLabel: "SKU :",
        eachLabel: "{price} / unité",
        subtotal: "Sous-total",
        deliveryFee: "Frais de livraison :",
        totalDue: "Total à payer (Paiement à la livraison) :",
        cancelDialogTitle: "Annuler la commande #{orderNumber} ?",
        cancelDialogDesc: "Cette action marque la commande comme ANNULÉE et remet automatiquement tous les articles en stock.",
        keepOrder: "Garder la commande",
        confirmCancellation: "Confirmer l'annulation",
        deleteDialogTitle: "Supprimer la commande #{orderNumber} ?",
        deleteDialogDesc: "Voulez-vous vraiment supprimer définitivement cet enregistrement de commande ? Cette action est irréversible.",
        deletePermanently: "Supprimer définitivement",
        loadFailed: "Échec du chargement des commandes",
        updateStatusFailed: "Échec de la mise à jour du statut",
        cancelFailed: "Échec de l'annulation de la commande",
        deleteFailed: "Échec de la suppression de la commande",
        statusLabels: {
          PENDING: "En attente",
          CONFIRMED: "Confirmée",
          PROCESSING: "En préparation",
          SHIPPED: "En livraison",
          DELIVERED: "Livrée",
          CANCELLED: "Annulée",
          RETURNED: "Retournée"
        }
      },
      coupons: {
        badge: "Promotions & Réductions",
        title: "Codes promo",
        subtitle: "Créez des codes promotionnels en pourcentage ou montant fixe pour le passage en caisse.",
        addCoupon: "Ajouter un code",
        totalCoupons: "Total codes promo",
        totalCouponsDesc: "Nombre total de codes promotionnels configurés",
        activeCampaigns: "Campagnes actives",
        activeCampaignsDesc: "Codes actifs utilisables lors du paiement",
        totalRedemptions: "Utilisations totales",
        totalRedemptionsDesc: "Commandes clients ayant bénéficié d'une remise",
        tabAll: "Tous",
        tabActive: "Actifs",
        tabInactive: "Inactifs",
        searchPlaceholder: "Rechercher un code promo...",
        colCode: "Code promo",
        colDiscount: "Réduction",
        colMinOrder: "Commande min.",
        colUsage: "Utilisation",
        colExpiry: "Expiration",
        colStatus: "Statut",
        colActions: "Actions",
        loading: "Chargement des codes promo...",
        emptyTitle: "Aucun code promo créé",
        emptyDesc: "Cliquez sur « Ajouter un code » pour lancer une nouvelle promotion.",
        offSuffix: "DE RÉDUCTION",
        cappedAt: "(Plafond à {amount})",
        noMinimum: "Aucun minimum",
        exhausted: "Épuisé",
        expired: "Expiré",
        never: "Jamais",
        deactivate: "Désactiver",
        activate: "Activer",
        editTooltip: "Modifier le code promo",
        deleteTooltip: "Supprimer le code promo",
        modalEditTitle: "Modifier le code « {code} »",
        modalCreateTitle: "Créer un nouveau code promo",
        codeLabel: "Code promo *",
        codePlaceholder: "ex. JABOUR10, SUMMER50, WELCOME",
        discountTypeLabel: "Type de réduction *",
        percentageOption: "Pourcentage (%)",
        fixedOption: "Montant fixe ({currency})",
        discountValueLabel: "Valeur de la réduction *",
        minOrderLabel: "Sous-total minimum ({currency})",
        minOrderPlaceholder: "Optionnel (ex. 300)",
        maxDiscountLabel: "Plafond de réduction ({currency})",
        maxDiscountPlaceholder: "Optionnel (ex. 100)",
        na: "N/A",
        usageLimitLabel: "Limite d'utilisation",
        usageLimitPlaceholder: "Illimité si vide",
        expiryDateLabel: "Date d'expiration",
        activateImmediately: "Activer le code immédiatement après enregistrement",
        createCouponBtn: "Créer le code",
        codeRequired: "Le code promo est obligatoire",
        valuePositive: "La valeur de réduction doit être un nombre positif",
        percentMax: "La réduction en pourcentage ne peut pas dépasser 100%",
        updatedSuccess: "Code promo « {code} » mis à jour avec succès.",
        createdSuccess: "Code promo « {code} » créé avec succès.",
        saveFailed: "Échec de l'enregistrement du code promo.",
        toggleFailed: "Échec du changement de statut.",
        confirmDelete: "Voulez-vous vraiment supprimer le code promo « {code} » ?",
        deletedSuccess: "Code promo « {code} » supprimé avec succès.",
        deleteFailed: "Échec de la suppression du code promo.",
        loadFailed: "Échec du chargement des codes promo"
      },
      newsletter: {
        badge: "Audience & Marketing",
        title: "Abonnés à la newsletter",
        subtitle: "Gérez la liste des e-mails clients, la croissance des abonnés et vos campagnes.",
        refreshTooltip: "Actualiser la liste",
        exportCsv: "Exporter CSV",
        exporting: "Exportation...",
        totalSubscribers: "Total abonnés",
        totalSubscribersDesc: "Adresses e-mail inscrites aux offres de la boutique",
        subscriberStatus: "Statut d'inscription",
        subscriberStatusDesc: "Inscription directe via le formulaire du pied de page",
        csvExportReady: "Export CSV prêt",
        ready: "Prêt",
        csvExportDesc: "Compatible avec Mailchimp, Brevo et Excel",
        searchPlaceholder: "Rechercher des abonnés par adresse e-mail...",
        searchBtn: "Rechercher",
        colEmail: "E-mail de l'abonné",
        colDate: "Date d'inscription",
        colActions: "Actions",
        loading: "Chargement de la liste des abonnés...",
        emptyTitle: "Aucun abonné trouvé",
        emptySearch: "Aucun abonné ne correspond à votre recherche « {query} »",
        emptyDefault: "Les abonnés apparaîtront ici lorsque les visiteurs s'inscriront.",
        removeTooltip: "Retirer l'abonné",
        removeBtn: "Retirer",
        loadFailed: "Échec du chargement des abonnés à la newsletter",
        exportSuccess: "Abonnés exportés avec succès au format CSV.",
        exportFailed: "Échec du téléchargement de l'export CSV. Veuillez réessayer.",
        confirmDelete: "Voulez-vous vraiment retirer « {email} » de la liste des abonnés ?",
        deleteSuccess: "Abonné {email} retiré avec succès.",
        deleteFailed: "Échec de la suppression de l'abonné."
      },
      settings: {
        badge: "Préférences & Configuration",
        title: "Paramètres & Sécurité",
        subtitle: "Configurez l'identité de la boutique, les frais de livraison, les contacts et les rôles administrateurs.",
        tabProfile: "Profil boutique",
        tabMedia: "Vidéo & Image",
        tabCommerce: "Commerce & Livraison",
        tabSocial: "Réseaux sociaux",
        tabAdmins: "Comptes admin",
        tabSecurity: "Mot de passe & Sécurité",
        profileHeading: "Identité & Image de la boutique",
        storeName: "Nom de la boutique *",
        supportEmail: "E-mail de support *",
        phoneNumber: "Numéro de téléphone *",
        whatsappNumber: "Numéro WhatsApp *",
        physicalAddress: "Adresse physique *",
        workingHours: "Horaires d'ouverture *",
        announcementLabel: "Texte de la barre d'annonce supérieure",
        aboutLabel: "À propos de la boutique (Pied de page / Page À propos)",
        commerceHeading: "Devise & Frais de livraison",
        currencyCode: "Code devise",
        currencySymbol: "Symbole devise",
        shippingFeeLabel: "Frais de livraison standard ({currency})",
        shippingFeeHint: "Facturé sur les commandes inférieures au seuil de livraison gratuite.",
        freeShippingThresholdLabel: "Seuil de livraison gratuite ({currency})",
        freeShippingThresholdHint: "Les commandes égales ou supérieures à ce sous-total bénéficient de la livraison gratuite.",
        saveShippingRules: "Enregistrer les règles",
        socialHeading: "Liens des réseaux sociaux",
        socialDesc: "Affichés dans le pied de page et la page contact. Laissez vide pour masquer une plateforme.",
        facebookUrl: "URL Facebook",
        instagramUrl: "URL Instagram",
        tiktokUrl: "URL TikTok",
        twitterUrl: "URL Twitter / X",
        saveSocialProfiles: "Enregistrer les profils",
        adminsHeading: "Comptes administrateurs & Rôles",
        adminsDesc: "Gérez les responsables de boutique, administrateurs secondaires et permissions du personnel.",
        addAdminAccount: "Ajouter un admin",
        loadingAccounts: "Chargement des comptes...",
        youBadge: "Vous",
        deleteAdminTooltip: "Supprimer l'administrateur",
        addAdminModalTitle: "Ajouter un nouvel administrateur",
        fullName: "Nom complet *",
        emailAddress: "Adresse e-mail *",
        rolePrivilege: "Rôle & Privilèges *",
        roleAdmin: "Administrateur (Accès complet catalogue & commandes)",
        roleSuperAdmin: "Super Administrateur (Boutique + paramètres + utilisateurs)",
        roleStaff: "Personnel (Consultation commandes & stock uniquement)",
        tempPasswordLabel: "Mot de passe temporaire (min 12 car.) *",
        tempPasswordPlaceholder: "Au moins 12 caractères",
        createAccountBtn: "Créer le compte",
        adminProfileBadge: "Profil administrateur",
        roleLabel: "Rôle :",
        changePasswordHeading: "Changer le mot de passe",
        changePasswordDesc: "Mettez à jour vos identifiants administrateur. 12 caractères minimum requis.",
        currentPassword: "Mot de passe actuel",
        newPasswordLabel: "Nouveau mot de passe (min 12 car.)",
        confirmNewPassword: "Confirmer le nouveau mot de passe",
        updatePasswordBtn: "Mettre à jour",
        settingsUpdated: "Paramètres de la boutique mis à jour avec succès.",
        settingsUpdateFailed: "Échec de la mise à jour des paramètres.",
        passwordMin12: "Le mot de passe doit contenir au moins 12 caractères.",
        adminCreated: "Compte administrateur « {name} » créé avec succès.",
        adminCreateFailed: "Échec de la création du compte administrateur.",
        confirmDeleteAdmin: "Voulez-vous vraiment supprimer l'administrateur « {name} » ?",
        adminRemoved: "Administrateur « {name} » supprimé avec succès.",
        adminDeleteFailed: "Échec de la suppression de l'administrateur.",
        fillAllPasswords: "Veuillez remplir tous les champs de mot de passe.",
        newPasswordMin12: "Le nouveau mot de passe doit contenir au moins 12 caractères.",
        passwordsMismatch: "Le nouveau mot de passe et sa confirmation ne correspondent pas.",
        passwordMustDiffer: "Le nouveau mot de passe doit être différent de l'actuel.",
        passwordUpdated: "Mot de passe mis à jour avec succès.",
        passwordUpdateFailed: "Échec de la mise à jour du mot de passe.",
        mediaHeading: "Vitrine d'accueil (Vidéo & Image Vedette)",
        mediaDesc: "Activez ou désactivez ce qui s'affiche en front du site : la vidéo ou l'image du produit vedette.",
        displayModeLabel: "Affichage actif en front du site",
        modeImageTitle: "Image Vedette",
        modeImageDesc: "Affiche le produit vedette (étoile) et son image en front du site",
        modeVideoTitle: "Vidéo",
        modeVideoDesc: "Affiche la vidéo en boucle en front du site",
        videoSectionTitle: "Vidéo vitrine (Page d'accueil)",
        uploadVideoBtn: "Importer une vidéo (MP4, WEBM, MOV)",
        videoUrlLabel: "URL de la vidéo",
        videoUrlPlaceholder: "/hero-video.mp4 ou https://...",
        useDefaultVideo: "Vidéo par défaut",
        clearMedia: "Effacer",
        videoPreviewTitle: "Visualisation en direct (Front du site)",
        noVideoSelected: "Aucune vidéo sélectionnée",
        imageSectionTitle: "Image de secours (si aucun produit vedette)",
        uploadImageBtn: "Importer une image (JPG, PNG, WEBP)",
        imageUrlLabel: "URL de l'image de secours",
        imageUrlPlaceholder: "Optionnel : utilisée si le produit vedette n'a pas d'image",
        imagePreviewEmpty: "Utilise automatiquement l'image du produit vedette sélectionné.",
        uploadingMedia: "Téléversement en cours...",
        uploadFailed: "Échec du téléversement du média.",
        uploadTooLarge: "Le fichier est trop volumineux pour le serveur (max 4,5 Mo sans Cloudinary). Utilisez une vidéo plus légère ou une URL externe.",
        saveMediaSettings: "Enregistrer la vitrine",
        liveBadgeVideo: "Vidéo active en front",
        liveBadgeImage: "Image vedette active en front",
        vedetteProductLabel: "Produit vedette en front du site",
        vedetteProductHint: "Lorsqu'un produit est marqué en vedette (étoile), il apparaît en front du site.",
        selectVedetteProduct: "Choisir le produit vedette",
        noVedetteProduct: "Aucun produit vedette sélectionné",
        activateVideoBtn: "Activer la vidéo",
        activateImageBtn: "Activer l'image vedette",
        activeState: "Activé",
        inactiveState: "Désactivé",
        roles: {
          SUPER_ADMIN: "Super Admin",
          ADMIN: "Administrateur",
          STAFF: "Personnel"
        }
      }
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      shop: "المتجر",
      categories: "الأقسام",
      track: "تتبع طلبي",
      contact: "اتصل بنا",
      about: "من نحن",
      faq: "الأسئلة الشائعة",
      shipping: "الشحن والتوصيل",
      returns: "الضمان والإرجاع",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      admin: "لوحة الإدارة",
      login: "تسجيل الدخول"
    },
    header: {
      searchPlaceholder: "ابحث عن هاتف ذكي، إكسسوار، ماركة...",
      searchEsc: "خروج",
      noResults: "لم يتم العثور على أي منتج لـ",
      cartTitle: "سلة التسوق",
      matchingProducts: "المنتجات المطابقة",
      typeMinChars: "اكتب حرفين على الأقل للبحث الفوري التلقائي."
    },
    common: {
      free: "مجاناً",
      loading: "جاري التحميل...",
      save: "وفّر",
      dirham: "د.م.",
      allCategories: "جميع الفئات",
      currencySymbol: "د.م.",
      added: "تمت الإضافة !",
      back: "رجوع",
      close: "إغلاق"
    },
    announcements: {
      freeShipping: "🚚 توصيل سريع ومجاني في جميع أنحاء المغرب للطلبات ابتداءً من 300 د.م.",
      genuine: "هواتف ذكية أصلية 100% مع ضمان رسمي من جبور فون",
      whatsapp: "هل تحتاج مساعدة؟ تحدث مباشرة مع خدمة العملاء عبر واتساب"
    },
    hero: {
      badge: "أحدث العروض الحصرية",
      title: "أفضل الهواتف الذكية والإكسسوارات في المغرب",
      subtitle:
        "اكتشف تشكيلتنا المختارة من الهواتف الذكية المعتمدة، الإكسسوارات الأصلية والأجهزة الإلكترونية بأفضل الأسعار مع توصيل سريع.",
      ctaShop: "تصفح المنتجات",
      ctaPromo: "عروض اليوم",
      featuredArrival: "وصل حديثاً ومميز",
      verifiedAuthentic: "أصلي ومضمون 100%",
      viewDetails: "عرض تفاصيل المنتج",
      shopAll: "تصفح جميع المنتجات",
      specialOffer: "عرض خاص",
      verifiedStock: "مخزون موثق ومضمون"
    },
    features: {
      shippingTitle: "توصيل سريع",
      shippingDesc: "توصيل لجميع مدن المغرب خلال 24 إلى 48 ساعة",
      warrantyTitle: "ضمان رسمي معتمد",
      warrantyDesc: "ضمان حقيقي وخدمة ما بعد البيع متميزة",
      paymentTitle: "الدفع عند الاستلام",
      paymentDesc: "ادفع نقداً بعد معاينة واستلام طلبك",
      genuineTitle: "منتجات أصلية 100%",
      genuineDesc: "أجهزة أصلية مضمونة جديدة ومجددة بعناية"
    },
    home: {
      featuredCategories: "الفئات المميزة",
      shopByDepartment: "تسوق حسب الأقسام",
      shopByDepartmentDesc: "أجهزة أصلية معتمدة بمواصفات المصنع الدقيقة على كل منتج.",
      highestRated: "الأعلى تقييماً",
      highestRatedDesc: "الأجهزة الإلكترونية الأكثر طلباً وإشادة من زبائننا في المغرب.",
      browseAll: "عرض الكل",
      explore: "استكشف",
      productsCount: "منتج",
      noProductsInDept: "لا توجد أجهزة متوفرة في هذا القسم حالياً.",
      checkBackSoon: "تفضل بزيارتنا قريباً أو استكشف تشكيلتنا الكاملة في المتجر.",
      viewAllProducts: "عرض جميع المنتجات",
      viewAllIn: "عرض كل منتجات {category}",
      guaranteeBadge: "ضمان الجودة والأصالة المعتمد",
      guaranteeTitle: "أجهزة أصلية 100% مضمونة.",
      guaranteeP1: "كل جهاز معتمد ويتم فحصه بعناية للتأكد من أصالته، صحة البطارية وتوافقه التام مع شبكات الاتصال المغربية. نستورد حصرياً من الموزعين الرسميين بأرقام IMEI قانونية وضمانات معتمدة.",
      guaranteeP2: "قبل تسليم أي طلب لشركة الشحن، يقوم خبراؤنا بفحص استجابة الشاشة، دقة الكاميرات، الشحن وسلامة العلبة. هذا هو عهد جبور فون لجميع زبائننا في المغرب.",
      guaranteeCta: "تعرف على معايير الجودة لدينا"
    },
    shop: {
      title: "متجر جبور فون",
      subtitle: "تصفح تشكيلتنا الشاملة من الهواتف الذكية والأجهزة اللوحية والإكسسوارات المعتمدة.",
      filters: "تصفية المنتجات",
      categories: "الأقسام",
      brands: "العلامات التجارية",
      allBrands: "جميع العلامات التجارية",
      priceRange: "نطاق السعر",
      clearFilters: "إلغاء جميع الفلاتر",
      filtersActive: "فلاتر مفعلة",
      sortBy: "ترتيب حسب",
      sortFeatured: "المختارة والمميزة",
      sortPriceAsc: "السعر: من الأقل للأعلى",
      sortPriceDesc: "السعر: من الأعلى للأقل",
      sortRating: "الأعلى تقييماً",
      sortAlpha: "أبجدياً",
      inStock: "متوفر",
      outOfStock: "نفد المخزون",
      lowStock: "كمية محدودة",
      sale: "تخفيض",
      newBadge: "جديد",
      addToCart: "أضف إلى السلة",
      viewDetails: "التفاصيل",
      noProducts: "لا توجد منتجات تطابق الفلاتر المحددة حالياً.",
      productsCount: "منتجات متوفرة في المتجر.",
      minPrice: "الأدنى",
      maxPrice: "الأقصى",
      allDepartments: "جميع الأقسام",
      mapBadge: "متجرنا الفعلي",
      mapTitle: "زوروا متجر جبور فون في الدار البيضاء",
      mapSubtitle: "تفضلوا بزيارة معرضنا على الخريطة لمعاينة الأجهزة عن قرب أو استلام طلباتكم مباشرة.",
      openInMaps: "فتح في خرائط جوجل"
    },
    product: {
      specifications: "المواصفات التقنية",
      description: "وصف المنتج",
      reviews: "تقييمات المشترين",
      condition: "الحالة",
      storage: "سعة التخزين",
      ram: "الذاكرة العشوائية (RAM)",
      color: "اللون / اللمسة",
      screen: "الشاشة",
      battery: "البطارية",
      camera: "الكاميرا",
      processor: "المعالج",
      network: "الشبكة",
      warranty: "الضمان",
      quantity: "الكمية",
      orderOnWhatsapp: "طلب مباشر عبر واتساب",
      addedToCart: "تمت إضافة المنتج إلى السلة بنجاح",
      relatedDevices: "أجهزة مشابهة قد تعجبك",
      genuinePromise: "جهاز أصلي 100% مضمون · لا توجد مراجعات حتى الآن",
      noReviewsYet: "كن أول من يكتب تقييماً لهذا الجهاز !",
      verifiedReviews: "تقييمات موثقة",
      submitReview: "أضف تقييمك للمنتج",
      yourRating: "تقييمك بالنجوم",
      yourName: "الاسم الكامل",
      yourComment: "رأيك في الجهاز وتجربتك معه",
      submitBtn: "إرسال التقييم",
      onlyLeft: "تبقى {count} قطع فقط في المخزون !",
      inStockCount: "متوفر بالمخزون ({count} متوفرة)",
      fastDelivery: "توصيل سريع 24-48 ساعة",
      officialWarranty: "ضمان رسمي لمدة عام كامل",
      freeReturnSupport: "إمكانية الاستبدال والدعم",
      conditionNew: "جديد أصلي بالعلبة",
      conditionRefurbished: "مجدد معتمد بحالة ممتازة",
      conditionUsed: "مستعمل أصلي تم فحصه",
      notFoundTitle: "المنتج غير موجود",
      notFoundDesc: "لم نتمكن من العثور على هذا الجهاز في متجرنا.",
      browseCatalog: "تصفح المتجر",
      reviewErrorRequired: "يرجى كتابة اسمك الكامل وملاحظاتك حول الجهاز.",
      reviewSuccess: "شكراً لك ! تم نشر تقييمك الموثق بنجاح.",
      reviewNetworkError: "حدث خطأ في الاتصال أثناء إرسال التقييم."
    },
    cart: {
      title: "سلة المشتريات",
      empty: "سلة المشتريات فارغة",
      emptyDesc: "استكشف تشكيلتنا الواسعة وابدأ التسوق الآن!",
      startShopping: "ابدأ التسوق الآن",
      subtotal: "المجموع الفرعي",
      discount: "الخصم المطبق",
      shipping: "مصاريف التوصيل",
      total: "المجموع الإجمالي (الدفع عند الاستلام)",
      couponCode: "كود الخصم",
      apply: "تطبيق",
      checkout: "متابعة الطلب",
      freeShippingProgress: "أضف منتجات بقيمة {amount} إضافية للحصول على",
      freeShippingBadge: "التوصيل المجاني!",
      continueShopping: "مواصلة التسوق",
      removeCoupon: "حذف",
      couponApplied: "تم تفعيل كود الخصم بنجاح !",
      finish: "اللون",
      invalidCoupon: "كود الخصم غير صالح.",
      removeItem: "حذف المنتج"
    },
    checkout: {
      title: "إتمام عملية الشراء",
      contactInfo: "معلومات التوصيل والاستلام",
      fullName: "الاسم الكامل *",
      phone: "رقم الهاتف المحمول (المغرب) *",
      email: "البريد الإلكتروني (اختياري)",
      city: "المدينة *",
      address: "عنوان التوصيل بالتفصيل *",
      notes: "ملاحظات أو علامات إرشادية لمندوب التوصيل",
      paymentMethod: "طريقة الدفع",
      codTitle: "الدفع نقداً عند الاستلام (Cash on Delivery)",
      codDesc: "لا تدفع أي مبلغ حتى تستلم طلبك وتتحقق منه بنفسك عند باب بيتك.",
      cardTitle: "الدفع بالبطاقة البنكية عند الاستلام",
      cardDesc: "ادفع ببطاقتك البنكية لمندوب التوصيل عبر جهاز الدفع TPE",
      errorRequired: "يرجى ملء جميع الحقول الإلزامية التي تحتوي على علامة (*).",
      errorPhone: "يرجى إدخال رقم هاتف محمول صحيح مكون من 6 أرقام على الأقل.",
      errorFailed: "تعذر تسجيل الطلب، يرجى مراجعة بياناتك والمحاولة مجدداً.",
      confirmOrder: "تأكيد الطلب الآن",
      orderSuccess: "شكراً لطلبك من جبور فون!",
      orderPlacedDesc:
        "تم تسجيل طلبك رقم #{orderNumber} بنجاح. سيتصل بك فريقنا لتأكيد العنوان وموعد التوصيل.",
      whatsappConfirm: "تأكيد فوري عبر واتساب",
      selectCity: "اختر مدينتك",
      otherCity: "مدينة أخرى / منطقة أخرى"
    },
    tracking: {
      title: "تتبع شحنتك",
      subtitle: "أدخل رقم الطلب ورقم هاتفك للتحقق من حالة وصول الشحنة لحظة بلحظة.",
      orderNumber: "رقم الطلب (مثال: JP-2611-1234)",
      contact: "رقم الهاتف أو البريد الإلكتروني",
      contactPlaceholder: "الهاتف أو البريد المسجل أثناء تقديم الطلب",
      searchBtn: "تتبع حالة الشحنة",
      status: "حالة الطلب",
      statusPending: "قيد الانتظار والمراجعة",
      statusConfirmed: "تم تأكيد الطلب",
      statusProcessing: "قيد التجهيز والتغليف",
      statusShipped: "تم تسليم الشحنة لشركة التوصيل",
      statusDelivered: "تم التوصيل بنجاح",
      statusCancelled: "تم إلغاء الطلب",
      statusReturned: "تم إرجاع الشحنة",
      orderFound: "تم العثور على الطلب",
      orderCancelledAlert: "تم إلغاء هذا الطلب.",
      orderCancelledHelp: "تمت إعادة المنتجات إلى المخزون. إذا كان لديك استفسار، تواصل معنا فوراً عبر واتساب.",
      lookupError: "خطأ في البحث",
      requiredFields: "يرجى إدخال رقم الطلب ومعلومات الاتصال كاملة."
    },
    footer: {
      aboutStore:
        "جبور فون هي وجهتك الموثوقة في المغرب للحصول على الهواتف الذكية الأصلية، الأجهزة اللوحية والإكسسوارات مع ضمان معتمد.",
      quickLinks: "روابط سريعة",
      customerService: "خدمة العملاء",
      newsletterTitle: "النشرة البريدية",
      newsletterDesc: "اشترك لتصلك أحدث العروض الحصرية وتخفيضات الهواتف.",
      newsletterPlaceholder: "أدخل بريدك الإلكتروني...",
      newsletterSuccess: "شكراً لاشتراكك في نشرة جبور فون البريدية.",
      subscribe: "اشتراك",
      copyright: "جميع الحقوق محفوظة. جبور فون المغرب."
    },
    notFound: {
      badge: "خطأ 404",
      title: "الصفحة غير موجودة",
      desc: "الصفحة أو المنتج الذي تبحث عنه غير متوفر حالياً في متجرنا أو تم نقله إلى رابط آخر.",
      backHome: "العودة للرئيسية",
      browseCatalog: "تصفح المتجر",
      contactUs: "تواصل معنا"
    },
    pages: {
      about: {
        promiseBadge: "عهد جبور فون للزبائن",
        title: "التكنولوجيا بكل مصداقية وشفافية.",
        subtitle:
          "تأسست جبور فون بهدف واحد واضح: تقديم أحدث الهواتف الذكية والأجهزة الإلكترونية الأصلية 100% بأسعار عادلة، مع ضمانات معتمدة وخدمة عملاء محلية متميزة.",
        pillar1Title: "منتجات أصلية 100% مضمونة",
        pillar1Desc:
          "جميع أجهزتنا معتمدة من المصنع ومستوردة عبر قنوات رسمية، مع مطابقة كاملة لأرقام IMEI والتوافق مع شبكات الاتصال المغربية.",
        pillar2Title: "فحص فني شامل ودقيق",
        pillar2Desc:
          "يقوم فريقنا التقني بفحص صحة البطارية، استجابة الشاشة، دقة الكاميرات، الشحن والاتصال قبل إرسال أي جهاز إلى الزبون.",
        pillar3Title: "ضمان حقيقي ودعم محلي",
        pillar3Desc:
          "نوفر خدمة ما بعد البيع والدعم المباشر عبر واتساب دون تعقيدات أو وسائط، لراحتكم التامة.",
        ctaTitle: "هل أنت جاهز لاختيار هاتفك القادم ؟",
        ctaDesc: "تصفح تشكيلتنا الكاملة من الهواتف الأصلية مع ميزة الدفع عند الاستلام والتوصيل السريع.",
        ctaButton: "تصفح المتجر الآن"
      },
      contact: {
        badge: "خدمة الزبائن المباشرة",
        title: "تواصل مع فريقنا المتخصص",
        subtitle:
          "لديك أي استفسار حول مواصفات هاتف، توفر لون معين، الضمان أو رغبة في استشارة فنية؟ فريقنا جاهز لمساعدتك في أي وقت.",
        phoneTitle: "الاتصال الهاتفي",
        phoneDesc: "متاح من الإثنين إلى السبت من 10:00 صباحاً إلى 10:00 مساءً",
        whatsappTitle: "واتساب المباشر",
        whatsappDesc: "استجابة سريعة للطلبات والاستفسارات والمتابعة",
        emailTitle: "البريد الإلكتروني الرسمي",
        emailDesc: "لطلبات الجملة والشراكات والاستفسارات العامة",
        showroomTitle: "معرضنا في الدار البيضاء",
        hoursTitle: "مواعيد العمل",
        hoursWeekdays: "الإثنين - السبت : 10:00 - 22:00",
        hoursSaturday: "الإثنين - السبت : 10:00 - 22:00",
        hoursSunday: "الأحد : عطلة أسبوعية",
        formTitle: "أرسل لنا استفسارك مباشرة",
        formSubtitle: "املأ البيانات أدناه وسيتواصل معك مستشارنا بأقرب وقت.",
        nameLabel: "الاسم الكامل *",
        emailLabel: "البريد الإلكتروني *",
        phoneLabel: "رقم الهاتف المحمول",
        subjectLabel: "موضوع الرسالة",
        messageLabel: "رسالتك بالتفصيل *",
        sendBtn: "إرسال الرسالة الآن",
        successMsg: "تم إرسال رسالتك بنجاح ! سيتواصل معك فريق خدمة العملاء قريباً."
      },
      faq: {
        title: "الأسئلة الشائعة (FAQ)",
        subtitle: "إليك إجابات واضحة ومفصلة عن أكثر الأسئلة طرحاً بخصوص الطلب، الشحن، الدفع والضمان.",
        catOrders: "الطلب وطرق الدفع",
        catQuality: "الجودة والأصالة",
        catDelivery: "الشحن والتوصيل",
        catWarranty: "الضمان وما بعد البيع",
        needMoreHelp: "هل لديك سؤال آخر لم تجد إجابته هنا ؟",
        whatsappCta: "تحدث معنا عبر واتساب الآن"
      },
      shipping: {
        badge: "لوجستيات التوصيل الآمن",
        title: "الشحن والتوصيل بالمغرب",
        subtitle: "توصيل سريع ومؤمن لجميع المدن والجهات المغربية مع حق معاينة الطرد قبل الدفع.",
        nextDayTitle: "شحن سريع خلال 24 ساعة",
        nextDayDesc: "يتم فحص وتغليف وتجهيز كافة الطلبات المؤكدة قبل الساعة الرابعة عصراً للشحن في نفس اليوم.",
        codTitle: "الدفع عند الاستلام (COD)",
        codDesc: "تسوق بكل راحة واطمئنان، لا تدفع أي درهم حتى يصلك الموزع لباب بيتك وتستلم طردك.",
        insuredTitle: "طرد مؤمن ومحمي بالكامل",
        insuredDesc: "جميع أجهزتنا مغلفة بعناية بأغلفة مقاومة للصدمات مع ضمان الاستبدال الفوري في حال أي ضرر أثناء النقل.",
        zonesTitle: "مدة التوصيل حسب المناطق",
        zonesDesc: "الدار البيضاء والرباط: 24 ساعة. المدن الكبرى (فاس، مراكش، طنجة، أكادير): 24 إلى 48 ساعة. باقي المدن: 48 إلى 72 ساعة.",
        processTitle: "كيف تتم عملية التوصيل ؟",
        processDesc: "1) تقدم طلبك. 2) يتصل بك فريقنا لتأكيد العنوان. 3) يتواصل معك الموزع لتحديد وقت الوصول."
      },
      returns: {
        badge: "حماية الزبون والضمان المعتمد",
        title: "سياسة الإرجاع والضمان",
        subtitle: "جميع أجهزتنا مشمولة بضمان رسمي حقيقي مع إمكانية استبدال الجهاز خلال 14 يوماً في حالة وجود أي عيب مصنعي.",
        exchangeTitle: "حق الاستبدال خلال 14 يوماً",
        exchangeDesc: "إذا لاحظت أي خلل فني في الجهاز عند الاستلام، نقوم باستبداله فوراً بجهاز جديد دون مماطلة.",
        warrantyTitle: "ضمان رسمي معتمد لمدة سنة",
        warrantyDesc: "تغطية كاملة لقطع الغيار والصيانة لجميع الأعطال الفنية واللوحة الأم والشاشة لمدة 12 شهراً.",
        eligibilityTitle: "شروط قبول الإرجاع",
        eligibilityDesc: "يشترط إعادة الجهاز بحالته الأصلية بجميع ملحقاته وعلبته، ودون وجود أي كسر أو دخول سوائل.",
        processTitle: "كيف أطلب خدمة الضمان أو الاستبدال ؟",
        processDesc: "راسلنا على واتساب مع ذكر رقم طلبك ومقطع فيديو يوضح المشكلة، وسيتولى فريقنا التقني الترتيب معك."
      },
      privacy: {
        badge: "حماية البيانات والسرية التامة",
        title: "سياسة الخصوصية",
        subtitle: "نحن نحترم خصوصية زبائننا ونلتزم بحماية كافة البيانات الشخصية ومعلومات التوصيل.",
        s1Title: "1. البيانات التي نجمعها",
        s1Desc: "نجمع فقط الاسم، رقم الهاتف، العنوان والبريد الإلكتروني اللازمة لتسليم طلبك وتقديم خدمات الضمان.",
        s2Title: "2. كيفية استخدام بياناتك",
        s2Desc: "لا نقوم بمشاركة أو بيع بياناتك لأي طرف ثالث، وتستخدم فقط لإرسال الشحنات وتأكيد مواعيد التوصيل.",
        s3Title: "3. أمان وحماية البيانات",
        s3Desc: "نطبق أفضل تدابير الأمان التقنية والتشفير لحماية بيانات الزبائن من أي وصول غير مصرح به."
      },
      terms: {
        badge: "الإطار القانوني والشروط",
        title: "الشروط والأحكام العامة",
        subtitle: "يرجى قراءة هذه الشروط بعناية قبل إتمام أي طلب عبر متجر جبور فون الإلكتروني.",
        s1Title: "1. الموافقة على الشروط",
        s1Desc: "إتمامك للطلب عبر المتجر أو الواتساب الرسمي يعتبر موافقة صريحة على بنود البيع والضمان المذكورة.",
        s2Title: "2. الأسعار وتوفر المنتجات",
        s2Desc: "الأسعار معروضة بالدرهم المغربي (د.م.) وتعكس المخزون الفعلي المتوفر في مستودعاتنا.",
        s3Title: "3. تأكيد وتنفيذ الطلبات",
        s3Desc: "يتم اعتماد الطلب نهائياً بعد مراجعة فريق خدمة العملاء وتأكيد العنوان عبر الهاتف أو الواتساب.",
        s4Title: "4. القانون المطبق",
        s4Desc: "تخضع هذه الشروط والأحكام للقوانين والأنظمة المعمول بها في المملكة المغربية في مجال التجارة الإلكترونية."
      }
    },
    admin: {
      layout: {
        adminPanel: "لوحة الإدارة",
        storeManagement: "إدارة المتجر",
        administrator: "المشرف",
        adminAccess: "صلاحية المشرف",
        adminSettingsTitle: "إعدادات الإدارة والأمان",
        viewStore: "عرض المتجر",
        signOut: "تسجيل الخروج",
        logoutError: "تعذر تسجيل الخروج. يرجى المحاولة مرة أخرى.",
        openMenu: "فتح قائمة الإدارة",
        closeMenu: "إغلاق قائمة الإدارة",
        dismissAlert: "إغلاق التنبيه",
        soon: "قريباً",
        availableLater: "متاح في مرحلة لاحقة",
        nav: {
          overview: "نظرة عامة",
          categories: "الأقسام",
          products: "المنتجات",
          orders: "الطلبات",
          coupons: "كوبونات الخصم",
          newsletter: "النشرة البريدية",
          settings: "الإعدادات"
        },
        titles: {
          overview: "نظرة عامة",
          categories: "الأقسام",
          products: "المنتجات",
          orders: "الطلبات",
          coupons: "الكوبونات والخصومات",
          newsletter: "مشتركو النشرة البريدية",
          settings: "الإعدادات"
        }
      },
      login: {
        storeManagement: "إدارة المتجر",
        heroTitle: "سجّل الدخول لإدارة متجرك.",
        heroDesc: "أدر المنتجات والصور والمخزون والطلبات ومحتوى المتجر من مكان واحد.",
        copyright: "© 2026 جبور فون. جميع الحقوق محفوظة.",
        adminArea: "منطقة الإدارة",
        signIn: "تسجيل الدخول",
        subtitle: "استخدم حساب المشرف المخصص لمتجر جبور فون.",
        email: "البريد الإلكتروني",
        emailPlaceholder: "you@example.com",
        password: "كلمة المرور",
        passwordPlaceholder: "أدخل كلمة المرور",
        showPassword: "إظهار كلمة المرور",
        hidePassword: "إخفاء كلمة المرور",
        signInBtn: "تسجيل الدخول",
        signingIn: "جارٍ تسجيل الدخول...",
        backToStore: "العودة إلى المتجر",
        secureAccess: "وصول إداري آمن",
        unableToSignIn: "تعذر تسجيل الدخول. يرجى المحاولة مرة أخرى.",
        invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        serverError: "تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مرة أخرى."
      },
      session: {
        verifying: "جارٍ التحقق من جلستك...",
        errorTitle: "تعذر التحقق من جلستك.",
        errorDesc: "تحقق من اتصالك وحاول مرة أخرى. إذا استمرت المشكلة، أعد تسجيل الدخول.",
        tryAgain: "حاول مرة أخرى",
        goToSignIn: "الذهاب لتسجيل الدخول",
        backToStore: "العودة إلى المتجر"
      },
      common: {
        refresh: "تحديث",
        cancel: "إلغاء",
        close: "إغلاق",
        saveChanges: "حفظ التغييرات",
        search: "بحث",
        clear: "مسح",
        actions: "إجراءات",
        status: "الحالة",
        active: "نشط",
        inactive: "غير نشط",
        previous: "السابق",
        next: "التالي",
        pageOf: "صفحة {page} من {total}",
        all: "الكل",
        free: "مجاني"
      },
      overview: {
        badge: "نظرة تنفيذية شاملة",
        title: "مرحباً بك في لوحة تحكم جبور فون",
        subtitle: "أداء المتجر المباشر، حجم المبيعات، تنبيهات المخزون، وطلبات العملاء.",
        profitReportBtn: "تقرير الأرباح",
        loadError: "تعذر تحميل إحصائيات لوحة التحكم",
        revenueToday: "إيرادات اليوم",
        ordersToday: "{count} طلب(ات) اليوم",
        allTimeRevenue: "إجمالي الإيرادات",
        completedOrders: "عبر {count} طلباً مكتملاً",
        pendingOrders: "طلبات قيد الانتظار",
        awaitingDispatch: "بانتظار التأكيد الهاتفي والشحن",
        inventoryAlert: "تنبيهات المخزون",
        belowThreshold: "منتجات عند حد التنبيه أو دونه",
        profitBadge: "الأرباح المالية وتكلفة المبيعات",
        profitTitle: "ملخص ربحية المتجر",
        profitDesc: "يُحسب بطرح تكلفة الشراء من المورد (COGS) من إجمالي المبيعات المؤكدة.",
        totalSales: "إجمالي المبيعات",
        grossProfit: "الربح الإجمالي",
        margin: "هامش الربح",
        orderPipeline: "مسار الطلبات حسب المرحلة",
        salesTrendTitle: "تطور المبيعات خلال آخر 7 أيام",
        salesTrendSubtitle: "الإيرادات اليومية الإجمالية للطلبات المؤكدة",
        sevenDayTotal: "مجموع 7 أيام",
        ordersCountTooltip: "{date}: {revenue} ({orders} طلبات)",
        topSelling: "الهواتف الأكثر مبيعاً",
        allProducts: "كل المنتجات",
        sold: "بيع {count}",
        noSalesData: "لا توجد بيانات مبيعات مسجلة حتى الآن.",
        lowStockAlerts: "تنبيهات نقص المخزون",
        restock: "إعادة التزويد",
        threshold: "حد التنبيه: {count} وحدة",
        outOfStock: "نفد المخزون",
        unitsLeft: "متبقي {count} وحدة",
        inventoryHealthy: "المخزون في حالة ممتازة",
        noLowStock: "لا توجد منتجات دون حد التنبيه.",
        recentOrders: "أحدث الطلبات",
        recentOrdersDesc: "آخر عمليات الشراء المسجلة عبر المتجر",
        viewAllOrders: "عرض كل الطلبات",
        orderHash: "رقم الطلب",
        customer: "العميل",
        total: "الإجمالي",
        method: "طريقة الدفع",
        date: "التاريخ",
        noOrdersYet: "لا توجد طلبات مسجلة حتى الآن.",
        profitModalTitle: "تقرير الأرباح والهوامش التفصيلي",
        profitModalDesc: "الإيرادات وتكلفة البضائع المباعة (COGS) وهامش الربح لكل منتج.",
        grossSales: "إجمالي المبيعات",
        totalCogs: "إجمالي التكلفة (COGS)",
        profitMargin: "هامش الربح",
        productCol: "المنتج",
        supplierCost: "تكلفة المورد",
        retailPrice: "سعر البيع",
        unitMargin: "ربح الوحدة",
        soldCol: "المباع",
        totalProfit: "إجمالي الربح",
        supplierPrefix: "المورد: {supplier}",
        closeReport: "إغلاق التقرير"
      },
      categories: {
        title: "الأقسام",
        subtitle: "إنشاء وتنظيم وترتيب أقسام المتجر وهيكل الكتالوج.",
        saveNewOrder: "حفظ الترتيب الجديد",
        newCategory: "قسم جديد",
        totalCategories: "إجمالي الأقسام",
        activeDepartments: "الأقسام النشطة",
        inactive: "غير نشطة",
        categorizedProducts: "المنتجات المصنفة",
        searchPlaceholder: "ابحث بالاسم أو المعرّف (slug)...",
        showingCount: "عرض {shown} من {total}",
        loading: "جارٍ تحميل الأقسام...",
        noFound: "لم يتم العثور على أقسام",
        tryClear: "جرّب مسح نص البحث.",
        clickNew: "انقر على «قسم جديد» لإنشاء أول قسم.",
        colOrder: "الترتيب",
        colImage: "الصورة",
        colCategory: "القسم",
        colDescription: "الوصف",
        colProducts: "المنتجات",
        colStatus: "الحالة",
        colActions: "إجراءات",
        moveUp: "تحريك للأعلى",
        moveDown: "تحريك للأسفل",
        noDescription: "بدون وصف",
        clickToDeactivate: "انقر للتعطيل",
        clickToActivate: "انقر للتفعيل",
        editCategoryTitle: "تعديل القسم",
        deleteCategoryTitle: "حذف القسم",
        modalEditTitle: "تعديل القسم: {name}",
        modalCreateTitle: "إنشاء قسم جديد",
        nameLabel: "اسم القسم *",
        namePlaceholder: "مثال: الهواتف الذكية، الصوتيات، الحواسيب...",
        slugLabel: "معرّف الرابط (اختياري)",
        slugPlaceholder: "اتركه فارغاً للتوليد التلقائي من الاسم",
        slugHelp: "صيغة الرابط: أحرف إنجليزية صغيرة وأرقام وشرطات فقط.",
        regenerateSlugLabel: "إعادة توليد معرّف الرابط من اسم القسم",
        regenerateSlugHelp: "افتراضياً، تبقى الروابط الحالية ثابتة عند تغيير الاسم لحماية أرشفة محركات البحث. حدد هذا الخيار فقط إذا أردت تحديث الرابط العام.",
        descriptionLabel: "الوصف",
        descriptionPlaceholder: "ملخص قصير يظهر على لافتات القسم...",
        imageLabel: "رابط الصورة / الغلاف",
        imagePlaceholder: "https://images.unsplash.com/... أو /uploads/...",
        categoryCoverFallback: "غلاف القسم",
        livePreview: "معاينة مباشرة",
        sortOrderLabel: "ترتيب العرض",
        isActiveLabel: "القسم نشط",
        createCategoryBtn: "إنشاء القسم",
        deleteModalTitle: "حذف القسم: {name}",
        cannotDeleteWarning: "لا يمكن الحذف مباشرة: يوجد {count} منتج(ات) تابعة لهذا القسم!",
        reassignExplanation: "لتجنب بقاء منتجات بدون قسم، اختر قسماً بديلاً أدناه ليتم نقل جميع المنتجات إليه بأمان قبل حذف القسم.",
        reassignToLabel: "نقل المنتجات إلى: *",
        chooseDestination: "-- اختر القسم البديل --",
        productsCurrently: "({count} منتج حالياً)",
        confirmDeleteText: "هل أنت متأكد من رغبتك في حذف القسم {name} نهائياً؟",
        actionUndone: "لا يمكن التراجع عن هذا الإجراء.",
        reassignAndDelete: "نقل وحذف",
        deleteCategoryBtn: "حذف القسم",
        nameRequired: "اسم القسم مطلوب.",
        updatedSuccess: "تم تحديث القسم «{name}» بنجاح.",
        createdSuccess: "تم إنشاء القسم «{name}» بنجاح.",
        saveFailed: "فشل حفظ القسم.",
        statusUpdated: "القسم «{name}» أصبح الآن {state}.",
        statusFailed: "فشل تحديث الحالة.",
        orderSaved: "تم حفظ ترتيب عرض الأقسام بنجاح.",
        orderSaveFailed: "فشل حفظ ترتيب الأقسام.",
        deletedSuccess: "تم حذف القسم «{name}» بنجاح.",
        deleteFailed: "فشل حذف القسم.",
        loadFailed: "فشل تحميل الأقسام."
      },
      products: {
        title: "كتالوج المنتجات",
        subtitle: "أدر مخزون المتجر ومواصفات الهواتف وتنبيهات المخزون والأسعار.",
        addProduct: "إضافة منتج",
        totalProducts: "إجمالي المنتجات",
        activeLive: "نشط / معروض",
        lowStockKpi: "مخزون منخفض (≤5)",
        outOfStockKpi: "نفد المخزون (0)",
        searchPlaceholder: "ابحث بالاسم أو العلامة التجارية أو SKU أو الرابط...",
        allCategories: "كل الأقسام",
        statusAll: "الحالة: الكل (النشط والمسودة)",
        statusActive: "النشط فقط",
        statusDraft: "المسودات فقط",
        statusLowStock: "مخزون منخفض (≤5)",
        statusOutOfStock: "نفد المخزون (0)",
        statusArchived: "المنتجات المؤرشفة",
        sortNewest: "الأحدث أولاً",
        sortOldest: "الأقدم أولاً",
        sortPriceAsc: "السعر: من الأقل للأعلى",
        sortPriceDesc: "السعر: من الأعلى للأقل",
        sortStockAsc: "المخزون: من الأقل للأعلى",
        sortStockDesc: "المخزون: من الأعلى للأقل",
        sortTitleAsc: "الاسم: أ-ي",
        selectedCount: "تم تحديد {count} منتج(ات)",
        activate: "تفعيل",
        deactivate: "تعطيل",
        deleteArchive: "حذف / أرشفة",
        colInfo: "معلومات المنتج",
        colCategory: "القسم",
        colPriceCompare: "السعر / قبل الخصم",
        colStockLevel: "حالة المخزون",
        colActive: "نشط",
        colFeatured: "مميز",
        colActions: "إجراءات",
        loading: "جارٍ تحميل المنتجات...",
        noFound: "لم يتم العثور على منتجات",
        noFoundHelp: "جرّب مسح نص البحث أو أضف منتجاً جديداً.",
        uncategorized: "غير مصنف",
        outOfStockBadge: "نفد المخزون (0)",
        lowStockBadge: "مخزون منخفض ({count})",
        inStockBadge: "متوفر ({count})",
        clickToDeactivate: "انقر للتعطيل",
        clickToActivate: "انقر للتفعيل",
        removeFeatured: "إزالة من المميزة",
        markFeatured: "تعيين كمنتج مميز",
        editTooltip: "تعديل المنتج",
        duplicateTooltip: "نسخ المنتج",
        deleteTooltip: "حذف / أرشفة المنتج",
        showingPage: "صفحة {page} من {total} (إجمالي {count})",
        modalAddTitle: "إضافة منتج جديد",
        modalEditTitle: "تعديل المنتج: {title}",
        modalSubtitle: "أدخل تفاصيل المنتج والأسعار ومواصفات الهاتف والصور.",
        tabBasic: "المعلومات الأساسية",
        tabPricing: "السعر والمخزون",
        tabMedia: "الصور ({count})",
        tabSpecs: "مواصفات الهاتف",
        tabDescription: "الوصف",
        productTitleLabel: "اسم المنتج",
        productTitlePlaceholder: "مثال: Apple iPhone 15 Pro Max 256GB",
        brandLabel: "العلامة التجارية",
        brandPlaceholder: "مثال: Apple، Samsung، Xiaomi",
        categoryLabel: "القسم",
        selectCategory: "اختر القسم",
        skuLabel: "رمز المنتج (SKU)",
        skuPlaceholder: "مثال: JBF-IP15PM-256",
        conditionLabel: "حالة الجهاز",
        conditionNew: "جديد / مختوم",
        conditionRefurbished: "مجدد معتمد",
        conditionUsed: "مستعمل / حالة ممتازة",
        handleLabel: "معرّف الرابط (Slug)",
        handlePlaceholder: "اتركه فارغاً للتوليد التلقائي من الاسم",
        regenerateHandle: "إعادة توليد الرابط من الاسم الجديد (قد يغير رابط المنتج)",
        activeOnStorefront: "نشط في المتجر",
        featuredOnHome: "مميز في الصفحة الرئيسية",
        sellingPriceLabel: "سعر البيع ({currency})",
        sellingPricePlaceholder: "مثال: 9990",
        comparePriceLabel: "السعر قبل الخصم ({currency})",
        comparePriceOptional: "(اختياري للعروض)",
        comparePricePlaceholder: "يجب أن يكون أكبر من سعر البيع",
        comparePriceWarning: "تنبيه: يجب أن يكون السعر قبل الخصم أكبر من سعر البيع.",
        costPriceLabel: "سعر التكلفة من المورد ({currency})",
        costPriceHint: "(لتقارير الأرباح)",
        costPricePlaceholder: "تكلفة الشراء من المورد",
        supplierLabel: "اسم / مصدر المورد",
        supplierPlaceholder: "مثال: الموزع الرسمي",
        stockQtyLabel: "الكمية في المخزون",
        stockQtyHint: "تتوقف الطلبات تلقائياً عند وصول المخزون إلى 0.",
        lowStockThresholdLabel: "حد تنبيه انخفاض المخزون",
        lowStockThresholdPlaceholder: "الافتراضي: 5",
        uploadTitle: "رفع الصور من جهازك",
        uploadHint: "JPG أو PNG أو WEBP أو GIF بحد أقصى 10 ميغابايت لكل صورة",
        uploading: "جارٍ الرفع...",
        selectFiles: "اختيار ملفات",
        imageUrlPlaceholder: "أو الصق رابط صورة (https://...)",
        addUrl: "إضافة رابط",
        noImages: "لم تُضف صور بعد. ستُستخدم الصورة الأولى كصورة رئيسية.",
        coverPhoto: "صورة الغلاف",
        moveLeft: "تحريك لليسار",
        moveRight: "تحريك لليمين",
        makeCover: "تعيين كغلاف",
        storageLabel: "سعة التخزين",
        storagePlaceholder: "مثال: 128GB، 256GB، 512GB، 1TB",
        ramLabel: "الذاكرة العشوائية (RAM)",
        ramPlaceholder: "مثال: 8GB، 12GB، 16GB",
        screenLabel: "الشاشة",
        screenPlaceholder: "مثال: 6.7 بوصة Super Retina XDR OLED 120Hz",
        batteryLabel: "البطارية والشحن",
        batteryPlaceholder: "مثال: 4422 mAh، شحن سريع 29W",
        cameraLabel: "الكاميرا",
        cameraPlaceholder: "مثال: 48MP رئيسية + 12MP واسعة جداً",
        processorLabel: "المعالج",
        processorPlaceholder: "مثال: Apple A17 Pro (3nm)",
        networkLabel: "الشبكة والاتصال",
        networkPlaceholder: "مثال: 5G، شريحتان، Wi-Fi 6E",
        warrantyLabel: "شروط الضمان",
        warrantyPlaceholder: "مثال: ضمان جبور الرسمي لمدة سنة",
        specSummaryLabel: "ملخص المواصفات في سطر واحد (يظهر في البطاقة)",
        specSummaryPlaceholder: "مثال: OLED 6.7 · A17 Pro · 256GB · 5G",
        finishesLabel: "الألوان المتاحة (يختارها العميل في المتجر)",
        finishesPlaceholder: "مثال: تيتانيوم طبيعي، أسود، أزرق",
        addFinish: "إضافة لون",
        descriptionLabel: "الوصف التفصيلي",
        descriptionPlaceholder: "اكتب وصفاً شاملاً للمنتج ومميزاته ومحتويات العلبة والضمان...",
        livePreviewTitle: "معاينة مباشرة لبطاقة المنتج",
        saleBadge: "تخفيض",
        previewCategoryFallback: "القسم",
        previewTitleFallback: "معاينة عنوان المنتج",
        createProductBtn: "إنشاء المنتج",
        deleteModalTitle: "تأكيد الحذف",
        deleteModalConfirm: "هل أنت متأكد من حذف",
        orderProtectionTitle: "قاعدة حماية الطلبات:",
        orderProtectionDesc: "إذا سبق للعملاء طلب هذا المنتج، فسيتم أرشفته بدلاً من حذفه نهائياً لضمان سلامة سجل الطلبات والفواتير.",
        loadFailed: "فشل تحميل المنتجات",
        toggledStatus: "المنتج «{title}» أصبح الآن {state}.",
        toggleStatusFailed: "فشل تغيير حالة التفعيل",
        markedFeatured: "تم تمييز المنتج «{title}».",
        removedFeatured: "تمت إزالة المنتج «{title}» من المميزة.",
        toggleFeaturedFailed: "فشل تغيير حالة التمييز",
        duplicatedMsg: "تم نسخ المنتج: «{title}» وحفظه كمسودة.",
        duplicateFailed: "فشل نسخ المنتج",
        uploadFailed: "فشل رفع الصور",
        titleRequired: "اسم المنتج مطلوب.",
        priceInvalid: "يجب أن يكون سعر البيع أكبر من 0.",
        compareInvalid: "يجب أن يكون السعر قبل الخصم أكبر تماماً من سعر البيع.",
        categoryInvalid: "يرجى اختيار قسم صحيح.",
        stockInvalid: "لا يمكن أن تكون كمية المخزون سالبة.",
        createdMsg: "تم إنشاء المنتج «{title}» بنجاح!",
        updatedMsg: "تم تحديث المنتج «{title}» بنجاح!",
        saveFailed: "فشل حفظ المنتج",
        deleteFailed: "فشل حذف المنتج",
        bulkConfirmDelete: "هل أنت متأكد من حذف {count} منتج(ات) محدد(ة)؟ المنتجات المرتبطة بطلبات سابقة سيتم أرشفتها بأمان.",
        bulkFailed: "فشل تنفيذ الإجراء الجماعي",
        frontShowcaseTitle: "العرض في واجهة الموقع",
        frontProductLabel: "المنتج المميز المعروض:",
        noFrontProduct: "لا يوجد منتج مميز — انقر على النجمة لتحديده",
        frontBadge: "في الواجهة",
        setFrontTooltip: "عرض في واجهة الموقع",
        modeImageVedette: "صورة المميز",
        modeVideo: "فيديو",
        frontModeUpdatedVideo: "تم تفعيل الفيديو في واجهة الموقع.",
        frontModeUpdatedImage: "تم تفعيل صورة المنتج المميز في واجهة الموقع.",
        frontProductSet: "يظهر الآن «{title}» في واجهة الموقع."
      },
      orders: {
        title: "إدارة الطلبات",
        subtitle: "أدر مشتريات العملاء ومراحل التجهيز والدفع عند الاستلام والشحن.",
        totalOrders: "إجمالي الطلبات",
        allRegistered: "كل الطلبات المسجلة",
        pending: "قيد الانتظار",
        awaitingConfirm: "بانتظار التأكيد",
        inDelivery: "قيد التوصيل",
        processingTransit: "قيد التجهيز والشحن",
        delivered: "تم التوصيل",
        completedPaid: "مكتملة ومدفوعة",
        codVolume: "قيمة الدفع عند الاستلام",
        activeOrderValue: "قيمة الطلبات النشطة",
        allOrdersTab: "الكل ({count})",
        searchPlaceholder: "ابحث برقم الطلب (مثل JP-2611-1001) أو اسم العميل أو البريد أو الهاتف...",
        colOrderHash: "رقم الطلب",
        colCustomer: "العميل",
        colItems: "المنتجات",
        colTotalCod: "الإجمالي (COD)",
        colStatus: "الحالة",
        colDate: "التاريخ",
        colActions: "إجراءات",
        loading: "جارٍ تحميل الطلبات...",
        noFound: "لا توجد طلبات",
        noFoundFilter: "جرّب تعديل نص البحث أو تصفية الحالة.",
        noFoundEmpty: "ستظهر هنا الطلبات التي ينشئها العملاء عبر المتجر.",
        moreItems: "+{count} منتج(ات) إضافية",
        cardOnDelivery: "بالبطاقة عند الاستلام",
        cashOnDelivery: "نقداً عند الاستلام",
        viewDetails: "عرض تفاصيل الطلب",
        cancelOrderTooltip: "إلغاء الطلب واستعادة المخزون",
        deleteOrderTooltip: "حذف سجل الطلب",
        showingPage: "صفحة {page} من {total} ({count} طلب)",
        modalTitle: "تفاصيل الطلب",
        printSlip: "طباعة الوصل",
        fulfillmentStatus: "حالة التجهيز والتوصيل",
        cancelRestoresStock: "تغيير الحالة إلى «ملغى» يعيد كمية المنتجات إلى المخزون تلقائياً.",
        customerInfo: "بيانات العميل",
        whatsappCustomer: "مراسلة عبر واتساب",
        whatsappPrefill: "مرحباً {name}، معك فريق جبور فون بخصوص طلبك رقم #{orderNumber}.",
        shippingDestination: "عنوان الشحن والتوصيل",
        notesLabel: "ملاحظات:",
        purchasedItems: "المنتجات المطلوبة ({count})",
        qtyLabel: "الكمية:",
        finishLabel: "اللون:",
        skuLabel: "SKU:",
        eachLabel: "{price} للقطعة",
        subtotal: "المجموع الفرعي",
        deliveryFee: "رسوم التوصيل:",
        totalDue: "المبلغ المستحق (عند الاستلام):",
        cancelDialogTitle: "إلغاء الطلب #{orderNumber}؟",
        cancelDialogDesc: "سيؤدي هذا إلى وضع علامة «ملغى» على الطلب وإعادة جميع المنتجات إلى المخزون تلقائياً.",
        keepOrder: "الإبقاء على الطلب",
        confirmCancellation: "تأكيد الإلغاء",
        deleteDialogTitle: "حذف الطلب #{orderNumber}؟",
        deleteDialogDesc: "هل أنت متأكد من حذف سجل هذا الطلب نهائياً؟ لا يمكن التراجع عن هذا الإجراء.",
        deletePermanently: "حذف نهائي",
        loadFailed: "فشل تحميل الطلبات",
        updateStatusFailed: "فشل تحديث حالة الطلب",
        cancelFailed: "فشل إلغاء الطلب",
        deleteFailed: "فشل حذف الطلب",
        statusLabels: {
          PENDING: "قيد الانتظار",
          CONFIRMED: "مؤكد",
          PROCESSING: "قيد التجهيز",
          SHIPPED: "قيد التوصيل",
          DELIVERED: "تم التوصيل",
          CANCELLED: "ملغى",
          RETURNED: "مُرجع"
        }
      },
      coupons: {
        badge: "العروض والخصومات",
        title: "كوبونات الخصم",
        subtitle: "أنشئ رموز خصم بنسبة مئوية أو بمبلغ ثابت للاستخدام عند إتمام الطلب.",
        addCoupon: "إضافة كوبون",
        totalCoupons: "إجمالي الكوبونات",
        totalCouponsDesc: "إجمالي رموز القسائم الترويجية المضافة",
        activeCampaigns: "الحملات النشطة",
        activeCampaignsDesc: "كوبونات فعالة وجاهزة للاستخدام",
        totalRedemptions: "مرات الاستخدام",
        totalRedemptionsDesc: "عدد الطلبات التي استخدمت كوبون خصم",
        tabAll: "الكل",
        tabActive: "نشط",
        tabInactive: "غير نشط",
        searchPlaceholder: "ابحث عن رمز الكوبون...",
        colCode: "رمز الكوبون",
        colDiscount: "الخصم",
        colMinOrder: "الحد الأدنى",
        colUsage: "الاستخدام",
        colExpiry: "الانتهاء",
        colStatus: "الحالة",
        colActions: "إجراءات",
        loading: "جارٍ تحميل الكوبونات...",
        emptyTitle: "لا توجد كوبونات بعد",
        emptyDesc: "انقر على «إضافة كوبون» أعلاه لإطلاق عرض جديد.",
        offSuffix: "خصم",
        cappedAt: "(بحد أقصى {amount})",
        noMinimum: "بدون حد أدنى",
        exhausted: "مستنفد",
        expired: "منتهي الصلاحية",
        never: "أبداً",
        deactivate: "تعطيل",
        activate: "تفعيل",
        editTooltip: "تعديل الكوبون",
        deleteTooltip: "حذف الكوبون",
        modalEditTitle: "تعديل الكوبون «{code}»",
        modalCreateTitle: "إنشاء كوبون جديد",
        codeLabel: "رمز الكوبون *",
        codePlaceholder: "مثال: JABOUR10، SUMMER50، WELCOME",
        discountTypeLabel: "نوع الخصم *",
        percentageOption: "نسبة مئوية (%)",
        fixedOption: "مبلغ ثابت ({currency})",
        discountValueLabel: "قيمة الخصم *",
        minOrderLabel: "الحد الأدنى للطلب ({currency})",
        minOrderPlaceholder: "اختياري (مثال: 300)",
        maxDiscountLabel: "الحد الأقصى للخصم ({currency})",
        maxDiscountPlaceholder: "اختياري (مثال: 100)",
        na: "غير متاح",
        usageLimitLabel: "الحد الأقصى للاستخدام",
        usageLimitPlaceholder: "غير محدود إذا تُرك فارغاً",
        expiryDateLabel: "تاريخ الانتهاء",
        activateImmediately: "تفعيل الكوبون فور الحفظ",
        createCouponBtn: "إنشاء الكوبون",
        codeRequired: "رمز الكوبون مطلوب",
        valuePositive: "يجب أن تكون قيمة الخصم رقماً موجباً",
        percentMax: "لا يمكن أن تتجاوز نسبة الخصم 100%",
        updatedSuccess: "تم تحديث الكوبون «{code}» بنجاح.",
        createdSuccess: "تم إنشاء الكوبون «{code}» بنجاح.",
        saveFailed: "فشل حفظ الكوبون.",
        toggleFailed: "فشل تغيير الحالة.",
        confirmDelete: "هل أنت متأكد من حذف الكوبون «{code}»؟",
        deletedSuccess: "تم حذف الكوبون «{code}» بنجاح.",
        deleteFailed: "فشل حذف الكوبون.",
        loadFailed: "فشل تحميل الكوبونات"
      },
      newsletter: {
        badge: "الجمهور والتسويق",
        title: "مشتركو النشرة البريدية",
        subtitle: "أدر قائمة البريد الإلكتروني للعملاء ونمو المشتركين والحملات.",
        refreshTooltip: "تحديث القائمة",
        exportCsv: "تصدير CSV",
        exporting: "جارٍ التصدير...",
        totalSubscribers: "إجمالي المشتركين",
        totalSubscribersDesc: "عناوين البريد المسجلة لتلقي عروض المتجر",
        subscriberStatus: "حالة الاشتراك",
        subscriberStatusDesc: "اشتراك مباشر عبر نموذج التذييل",
        csvExportReady: "تصدير CSV جاهز",
        ready: "جاهز",
        csvExportDesc: "متوافق مع Mailchimp وBrevo وExcel",
        searchPlaceholder: "ابحث عن المشتركين بالبريد الإلكتروني...",
        searchBtn: "بحث",
        colEmail: "البريد الإلكتروني للمشترك",
        colDate: "تاريخ الاشتراك",
        colActions: "إجراءات",
        loading: "جارٍ تحميل قائمة المشتركين...",
        emptyTitle: "لا يوجد مشتركون",
        emptySearch: "لا يوجد مشتركون مطابقون للبحث «{query}»",
        emptyDefault: "سيظهر المشتركون هنا عند تسجيل الزوار في النشرة البريدية.",
        removeTooltip: "إزالة المشترك",
        removeBtn: "إزالة",
        loadFailed: "فشل تحميل مشتركي النشرة البريدية",
        exportSuccess: "تم تصدير المشتركين بنجاح كملف CSV.",
        exportFailed: "فشل تنزيل ملف CSV. يرجى المحاولة مرة أخرى.",
        confirmDelete: "هل أنت متأكد من إزالة «{email}» من قائمة المشتركين؟",
        deleteSuccess: "تمت إزالة المشترك {email} بنجاح.",
        deleteFailed: "فشل حذف المشترك."
      },
      settings: {
        badge: "التفضيلات والإعدادات",
        title: "إعدادات المتجر والأمان",
        subtitle: "إعداد هوية المتجر ورسوم التوصيل ومعلومات الاتصال وصلاحيات المشرفين.",
        tabProfile: "ملف المتجر",
        tabMedia: "الفيديو والصورة",
        tabCommerce: "التجارة والشحن",
        tabSocial: "التواصل الاجتماعي",
        tabAdmins: "حسابات الإدارة",
        tabSecurity: "كلمة المرور والأمان",
        profileHeading: "هوية المتجر والعلامة التجارية",
        storeName: "اسم المتجر *",
        supportEmail: "بريد الدعم *",
        phoneNumber: "رقم الهاتف *",
        whatsappNumber: "رقم واتساب *",
        physicalAddress: "العنوان الفعلي *",
        workingHours: "ساعات العمل *",
        announcementLabel: "نص شريط الإعلانات العلوي",
        aboutLabel: "نبذة عن المتجر (التذييل / صفحة من نحن)",
        commerceHeading: "العملة ورسوم التوصيل",
        currencyCode: "رمز العملة",
        currencySymbol: "علامة العملة",
        shippingFeeLabel: "رسوم التوصيل القياسية ({currency})",
        shippingFeeHint: "تُطبق على الطلبات التي تقل عن حد التوصيل المجاني.",
        freeShippingThresholdLabel: "حد التوصيل المجاني ({currency})",
        freeShippingThresholdHint: "الطلبات التي تساوي أو تتجاوز هذا المبلغ تحصل تلقائياً على توصيل مجاني.",
        saveShippingRules: "حفظ قواعد الشحن",
        socialHeading: "روابط التواصل الاجتماعي",
        socialDesc: "تظهر في تذييل المتجر وصفحة الاتصال. اتركه فارغاً لإخفاء المنصة.",
        facebookUrl: "رابط فيسبوك",
        instagramUrl: "رابط إنستغرام",
        tiktokUrl: "رابط تيك توك",
        twitterUrl: "رابط تويتر / X",
        saveSocialProfiles: "حفظ الروابط",
        adminsHeading: "حسابات المشرفين والأدوار",
        adminsDesc: "إدارة مديري المتجر والمشرفين المساعدين وصلاحيات الفريق.",
        addAdminAccount: "إضافة حساب مشرف",
        loadingAccounts: "جارٍ تحميل الحسابات...",
        youBadge: "أنت",
        deleteAdminTooltip: "حذف المشرف",
        addAdminModalTitle: "إضافة مشرف جديد",
        fullName: "الاسم الكامل *",
        emailAddress: "البريد الإلكتروني *",
        rolePrivilege: "الدور والصلاحية *",
        roleAdmin: "مشرف (وصول كامل للكتالوج والطلبات)",
        roleSuperAdmin: "مشرف عام (المتجر + الإعدادات + المستخدمون)",
        roleStaff: "موظف (عرض الطلبات والمخزون فقط)",
        tempPasswordLabel: "كلمة مرور مؤقتة (12 حرفاً على الأقل) *",
        tempPasswordPlaceholder: "12 حرفاً على الأقل",
        createAccountBtn: "إنشاء الحساب",
        adminProfileBadge: "ملف المشرف",
        roleLabel: "الدور:",
        changePasswordHeading: "تغيير كلمة المرور",
        changePasswordDesc: "حدّث بيانات الدخول الخاصة بك. يُشترط 12 حرفاً على الأقل.",
        currentPassword: "كلمة المرور الحالية",
        newPasswordLabel: "كلمة المرور الجديدة (12 حرفاً على الأقل)",
        confirmNewPassword: "تأكيد كلمة المرور الجديدة",
        updatePasswordBtn: "تحديث كلمة المرور",
        settingsUpdated: "تم تحديث إعدادات المتجر بنجاح.",
        settingsUpdateFailed: "فشل تحديث إعدادات المتجر.",
        passwordMin12: "يجب أن تتكون كلمة المرور من 12 حرفاً على الأقل.",
        adminCreated: "تم إنشاء حساب المشرف «{name}» بنجاح.",
        adminCreateFailed: "فشل إنشاء حساب المشرف.",
        confirmDeleteAdmin: "هل أنت متأكد من إزالة المشرف «{name}»؟",
        adminRemoved: "تمت إزالة المشرف «{name}» بنجاح.",
        adminDeleteFailed: "فشل حذف حساب المشرف.",
        fillAllPasswords: "يرجى ملء جميع حقول كلمة المرور.",
        newPasswordMin12: "يجب أن تتكون كلمة المرور الجديدة من 12 حرفاً على الأقل.",
        passwordsMismatch: "كلمة المرور الجديدة وتأكيدها غير متطابقين.",
        passwordMustDiffer: "يجب أن تختلف كلمة المرور الجديدة عن الحالية.",
        passwordUpdated: "تم تحديث كلمة المرور بنجاح.",
        passwordUpdateFailed: "فشل تحديث كلمة المرور.",
        mediaHeading: "واجهة الموقع الرئيسية (الفيديو وصورة المنتج المميز)",
        mediaDesc: "تفعيل أو تعطيل ما يظهر في واجهة الموقع الأمامية: الفيديو أو صورة المنتج المميز (النجمة).",
        displayModeLabel: "العرض المفعّل في واجهة الموقع",
        modeImageTitle: "صورة المنتج المميز",
        modeImageDesc: "يعرض المنتج المميز (النجمة) وصورته في واجهة الموقع",
        modeVideoTitle: "الفيديو",
        modeVideoDesc: "يعرض الفيديو بشكل متكرر في واجهة الموقع",
        videoSectionTitle: "فيديو الواجهة الرئيسية",
        uploadVideoBtn: "رفع فيديو (MP4, WEBM, MOV)",
        videoUrlLabel: "رابط الفيديو",
        videoUrlPlaceholder: "/hero-video.mp4 أو https://...",
        useDefaultVideo: "الفيديو الافتراضي",
        clearMedia: "مسح",
        videoPreviewTitle: "معاينة مباشرة (واجهة الموقع)",
        noVideoSelected: "لم يتم اختيار أي فيديو",
        imageSectionTitle: "صورة احتياطية (في حال عدم وجود صورة للمنتج المميز)",
        uploadImageBtn: "رفع صورة (JPG, PNG, WEBP)",
        imageUrlLabel: "رابط الصورة الاحتياطية",
        imageUrlPlaceholder: "اختياري: يُستخدم إذا لم تكن للمنتج المميز صورة",
        imagePreviewEmpty: "يستخدم تلقائياً صورة المنتج المميز المحدد.",
        uploadingMedia: "جارٍ الرفع...",
        uploadFailed: "فشل رفع الملف.",
        uploadTooLarge: "حجم الملف كبير جداً على الخادم (الحد الأقصى 4.5 ميغابايت بدون Cloudinary). استخدم فيديو أصغر أو رابطاً خارجياً.",
        saveMediaSettings: "حفظ إعدادات الواجهة",
        liveBadgeVideo: "الفيديو مفعّل في الواجهة",
        liveBadgeImage: "صورة المنتج المميز مفعّلة",
        vedetteProductLabel: "المنتج المميز في واجهة الموقع",
        vedetteProductHint: "عند تمييز منتج بالنجمة، يظهر تلقائياً في واجهة الموقع الأمامية.",
        selectVedetteProduct: "اختيار المنتج المميز",
        noVedetteProduct: "لم يتم اختيار منتج مميز",
        activateVideoBtn: "تفعيل الفيديو",
        activateImageBtn: "تفعيل صورة المميز",
        activeState: "مفعّل",
        inactiveState: "معطّل",
        roles: {
          SUPER_ADMIN: "مشرف عام",
          ADMIN: "مشرف",
          STAFF: "موظف"
        }
      }
    }
  }
};
