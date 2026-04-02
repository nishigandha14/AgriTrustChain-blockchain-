# AgriTrustChain 🌾

> Blockchain-powered agricultural supply-chain transparency app — React Native + Expo

---

## 📁 Project Structure

```
AgriTrustChain/
├── App.js                          ← Root: Providers + Navigator
├── app.json / package.json
│
└── src/
    ├── components/
    │   ├── common/
    │   │   ├── CustomButton.js     ← variants: primary | outline | ghost | danger
    │   │   ├── InputField.js       ← label + error + hint + password toggle
    │   │   └── Loader.js           ← inline or overlay spinner
    │   └── layout/
    │       ├── Header.js           ← back button + title + right slot
    │       └── ScreenWrapper.js    ← SafeArea + Header + ScrollView
    │
    ├── navigation/
    │   ├── AppNavigator.js         ← Full stack (all 35+ screens)
    │   ├── AuthNavigator.js        ← Auth-only sub-stack
    │   ├── MainTabs.js             ← Bottom tab bar
    │   └── RoleRouter.js           ← Redirects by role after login
    │
    ├── screens/
    │   ├── auth/                   ← Login · Register · ForgotPassword
    │   ├── onboarding/             ← OnboardingScreen (multi-slide)
    │   ├── common/                 ← SplashScreen · HomeScreen · ProfileScreen
    │   │                             SettingsScreen · HelpSupportScreen
    │   ├── farmer/                 ← FarmerDashboard · AddCrop · CropList
    │   │                             UploadCertificates · FarmerNotifications
    │   ├── consumer/               ← ConsumerDashboard · ConsumerFeedback
    │   │                             ProductDetails · ViewFeedback
    │   ├── admin/                  ← AdminDashboard · StakeholderManagement
    │   │                             AnalyticsReports
    │   ├── lab/                    ← LabDashboardScreen · UploadLabReportScreen
    │   ├── distributor/            ← DistributorDashboardScreen · AddTransportScreen
    │   │                             InventoryScreen
    │   └── features/               ← Cross-role: AIAlertsScreen · FraudAlerts
    │                                 LedgerViewer · QRScanner
    │                                 PriceInsights · PricingUpdateScreen
    │
    ├── services/
    │   ├── apiClient.js            ← Base GET / POST helpers
    │   ├── authService.js          ← login · register · resetPassword
    │   ├── cropService.js          ← fetchCrops · addCrop
    │   ├── blockchainService.js    ← fetchLedger · verifyHash
    │   └── notificationService.js  ← fetchNotifications
    │
    ├── context/
    │   ├── AuthContext.js          ← user · login() · logout()
    │   └── AppContext.js           ← notifications · loading state
    │
    ├── hooks/
    │   ├── useAuth.js              ← shortcut to AuthContext
    │   └── useFetch.js             ← data · loading · error from any async fn
    │
    ├── utils/
    │   ├── constants.js            ← ROUTES · ROLES · ROLE_ROUTES
    │   ├── validators.js           ← email · password · form validators
    │   └── helpers.js              ← formatDate · truncateHash · getRoleColor
    │
    ├── theme/
    │   ├── colors.js               ← full palette + semantic + role tints
    │   ├── typography.js           ← sizes · weights · textStyles presets
    │   └── spacing.js              ← spacing scale · radii · shadows
    │
    └── config/
        └── env.js                  ← dev / prod API URLs
```

---

## 🎨 Design System

### Colors
```js
import { colors } from '../theme/colors';

colors.primary          // #16A34A brand green
colors.farmer           // #15803D farmer tint
colors.consumer         // #2563EB consumer tint
colors.admin            // #7C3AED admin tint
colors.lab              // #0D9488 lab tint
colors.distributor      // #D97706 distributor tint
```

### Components
```js
import CustomButton  from '../components/common/CustomButton';
import InputField    from '../components/common/InputField';
import Loader        from '../components/common/Loader';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import Header        from '../components/layout/Header';

// Button variants
<CustomButton title="Save"   variant="primary" />
<CustomButton title="Cancel" variant="outline" />
<CustomButton title="Delete" variant="danger" />
<CustomButton title="Save"   loading={true} />

// Input with label + error
<InputField label="Email" error={errors.email} value={email} onChangeText={setEmail} />

// Consistent screen wrapper
<ScreenWrapper title="My Screen" showBack navigation={navigation}>
  {/* content */}
</ScreenWrapper>
```

### No Magic Strings
```js
import { ROUTES } from '../utils/constants';
navigation.navigate(ROUTES.FARMER_DASHBOARD); // ✅
navigation.navigate('FarmerDashboard');        // ❌
```

---

## 🚀 Getting Started

```bash
cd AgriTrustChain
npm install
npx expo start
```

---

## 📐 Conventions

| Rule | Do | Don't |
|------|----|-------|
| Route names | `ROUTES.LOGIN` | `'Login'` |
| Colors | `colors.primary` | `'#16A34A'` |
| Spacing | `spacing[4]` (= 16) | `16` |
| Screen wrapping | `<ScreenWrapper>` | Raw `<SafeAreaView>` |
| API calls | `services/` folder | Inline `fetch()` in screen |
| State | `context/` or local | No global mutable vars |
