// src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';
import { ROUTES } from '../utils/constants';

// ── Auth
import SplashScreen         from '../screens/common/SplashScreen';
import OnboardingScreen     from '../screens/onboarding/OnboardingScreen';
import LoginScreen          from '../screens/auth/LoginScreen';
import RegisterScreen       from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// ── Navigation shells
import MainTabs  from './MainTabs';
import RoleRouter from './RoleRouter';

// ── Common
import HomeScreen        from '../screens/common/HomeScreen';
import ProfileScreen     from '../screens/common/ProfileScreen';
import SettingsScreen    from '../screens/common/SettingsScreen';
import HelpSupportScreen from '../screens/common/HelpSupportScreen';

// ── Farmer
import FarmerDashboard    from '../screens/farmer/FarmerDashboard';
import AddCrop            from '../screens/farmer/AddCrop';
import CropList           from '../screens/farmer/CropList';
import UploadCertificates from '../screens/farmer/UploadCertificates';
import FarmerNotifications from '../screens/farmer/FarmerNotifications';

// ── Consumer
import ConsumerDashboard from '../screens/consumer/ConsumerDashboard';
import ConsumerFeedback  from '../screens/consumer/ConsumerFeedback';
import ProductDetails    from '../screens/consumer/ProductDetails';
import ViewFeedback      from '../screens/consumer/ViewFeedback';

// ── Admin
import AdminDashboard        from '../screens/admin/AdminDashboard';
import StakeholderManagement from '../screens/admin/StakeholderManagement';
import AnalyticsReports      from '../screens/admin/AnalyticsReports';

// ── Lab
import LabDashboardScreen    from '../screens/lab/LabDashboardScreen';
import UploadLabReportScreen from '../screens/lab/UploadLabReportScreen';

// ── Distributor
import DistributorDashboardScreen from '../screens/distributor/DistributorDashboardScreen';
import AddTransportScreen         from '../screens/distributor/AddTransportScreen';
import InventoryScreen            from '../screens/distributor/InventoryScreen';

// ── Features (cross-role)
import AIAlertsScreen    from '../screens/features/AIAlertsScreen';
import FraudAlerts       from '../screens/features/FraudAlerts';
import LedgerViewer      from '../screens/features/LedgerViewer';
import QRScanner         from '../screens/features/QRScanner';
import PriceInsights     from '../screens/features/PriceInsights';
import PricingUpdateScreen from '../screens/features/PricingUpdateScreen';

const Stack = createNativeStackNavigator();

const SCREEN_OPTIONS = {
  headerShown: false,
  contentStyle: { backgroundColor: colors.background },
  animation: 'slide_from_right',
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={ROUTES.SPLASH} screenOptions={SCREEN_OPTIONS}>

        {/* ── Auth ──────────────────────────────── */}
        <Stack.Screen name={ROUTES.SPLASH}          component={SplashScreen} />
        <Stack.Screen name={ROUTES.ONBOARDING}      component={OnboardingScreen} />
        <Stack.Screen name={ROUTES.LOGIN}           component={LoginScreen} />
        <Stack.Screen name={ROUTES.REGISTER}        component={RegisterScreen} />
        <Stack.Screen name={ROUTES.FORGOT_PASSWORD} component={ForgotPasswordScreen} />

        {/* ── Role gate + Tab shell ─────────────── */}
        <Stack.Screen name={ROUTES.ROLE_ROUTER} component={RoleRouter} />
        <Stack.Screen name="MainTabs"            component={MainTabs} />

        {/* ── Common ───────────────────────────── */}
        <Stack.Screen name={ROUTES.HOME}         component={HomeScreen} />
        <Stack.Screen name={ROUTES.PROFILE}      component={ProfileScreen} />
        <Stack.Screen name={ROUTES.SETTINGS}     component={SettingsScreen} />
        <Stack.Screen name={ROUTES.HELP_SUPPORT} component={HelpSupportScreen} />

        {/* ── Farmer ───────────────────────────── */}
        <Stack.Screen name={ROUTES.FARMER_DASHBOARD}     component={FarmerDashboard} />
        <Stack.Screen name={ROUTES.ADD_CROP}             component={AddCrop} />
        <Stack.Screen name={ROUTES.CROP_LIST}            component={CropList} />
        <Stack.Screen name={ROUTES.UPLOAD_CERTIFICATES}  component={UploadCertificates} />
        <Stack.Screen name={ROUTES.FARMER_NOTIFICATIONS} component={FarmerNotifications} />
        <Stack.Screen name={ROUTES.VIEW_FEEDBACK}        component={ViewFeedback} />

        {/* ── Consumer ──────────────────────────── */}
        <Stack.Screen name={ROUTES.CONSUMER_DASHBOARD} component={ConsumerDashboard} />
        <Stack.Screen name={ROUTES.CONSUMER_FEEDBACK}  component={ConsumerFeedback} />
        <Stack.Screen name={ROUTES.PRODUCT_DETAILS}    component={ProductDetails} />

        {/* ── Admin ─────────────────────────────── */}
        <Stack.Screen name={ROUTES.ADMIN_DASHBOARD}        component={AdminDashboard} />
        <Stack.Screen name={ROUTES.STAKEHOLDER_MANAGEMENT} component={StakeholderManagement} />
        <Stack.Screen name={ROUTES.ANALYTICS_REPORTS}      component={AnalyticsReports} />

        {/* ── Lab ───────────────────────────────── */}
        <Stack.Screen name={ROUTES.LAB_DASHBOARD}    component={LabDashboardScreen} />
        <Stack.Screen name={ROUTES.UPLOAD_LAB_REPORT} component={UploadLabReportScreen} />

        {/* ── Distributor ───────────────────────── */}
        <Stack.Screen name={ROUTES.DISTRIBUTOR_DASHBOARD} component={DistributorDashboardScreen} />
        <Stack.Screen name={ROUTES.ADD_TRANSPORT}          component={AddTransportScreen} />
        <Stack.Screen name={ROUTES.INVENTORY}              component={InventoryScreen} />
        <Stack.Screen name={ROUTES.PRICING_UPDATE}         component={PricingUpdateScreen} />

        {/* ── Cross-role features ───────────────── */}
        <Stack.Screen name={ROUTES.AI_ALERTS}      component={AIAlertsScreen} />
        <Stack.Screen name={ROUTES.FRAUD_ALERTS}   component={FraudAlerts} />
        <Stack.Screen name={ROUTES.LEDGER_VIEWER}  component={LedgerViewer} />
        <Stack.Screen name={ROUTES.QR_SCANNER}     component={QRScanner} />
        <Stack.Screen name={ROUTES.PRICE_INSIGHTS} component={PriceInsights} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
