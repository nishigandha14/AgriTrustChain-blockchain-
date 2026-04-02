// src/utils/constants.js
export const ROLES = {
  FARMER:      'Farmer',
  CONSUMER:    'Consumer',
  ADMIN:       'Admin',
  LAB:         'Lab',
  RETAILER:    'Retailer',
};

export const ROUTES = {
  SPLASH:          'Splash',
  ONBOARDING:      'Onboarding',
  LOGIN:           'Login',
  REGISTER:        'Register',
  FORGOT_PASSWORD: 'ForgotPassword',
  ROLE_ROUTER:     'RoleRouter',
  HOME:            'Home',
  PROFILE:         'Profile',
  SETTINGS:        'Settings',
  HELP_SUPPORT:    'HelpSupport',
  // Farmer
  FARMER_DASHBOARD:     'FarmerDashboard',
  ADD_CROP:             'AddCrop',
  CROP_LIST:            'CropList',
  UPLOAD_CERTIFICATES:  'UploadCertificates',
  FARMER_NOTIFICATIONS: 'FarmerNotifications',
  VIEW_FEEDBACK:        'ViewFeedback',
  // Consumer
  CONSUMER_DASHBOARD:  'ConsumerDashboard',
  CONSUMER_FEEDBACK:   'ConsumerFeedback',
  PRODUCT_DETAILS:     'ProductDetails',
  // Admin
  ADMIN_DASHBOARD:        'AdminDashboard',
  STAKEHOLDER_MANAGEMENT: 'StakeholderManagement',
  ANALYTICS_REPORTS:      'AnalyticsReports',
  // Lab
  LAB_DASHBOARD:    'LabDashboard',
  UPLOAD_LAB_REPORT:'UploadLabReport',
  // Distributor
  DISTRIBUTOR_DASHBOARD: 'DistributorDashboard',
  ADD_TRANSPORT:         'AddTransport',
  INVENTORY:             'Inventory',
  // Features
  AI_ALERTS:      'AIAlerts',
  FRAUD_ALERTS:   'FraudAlerts',
  LEDGER_VIEWER:  'LedgerViewer',
  QR_SCANNER:     'QRScanner',
  PRICE_INSIGHTS: 'PriceInsights',
  PRICING_UPDATE: 'PricingUpdate',
};

export const ROLE_ROUTES = {
  [ROLES.FARMER]:   ROUTES.FARMER_DASHBOARD,
  [ROLES.CONSUMER]: ROUTES.CONSUMER_DASHBOARD,
  [ROLES.ADMIN]:    ROUTES.ADMIN_DASHBOARD,
  [ROLES.LAB]:      ROUTES.LAB_DASHBOARD,
  [ROLES.RETAILER]: ROUTES.DISTRIBUTOR_DASHBOARD,
};
