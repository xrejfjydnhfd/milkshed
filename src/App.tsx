import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { FirebaseAuthProvider } from "@/hooks/useFirebaseAuth";
import { AuthProvider } from "@/hooks/useAuth";

// Layouts
import CustomerLayout from "@/components/layouts/CustomerLayout";
import AdminLayout from "@/components/layouts/AdminLayout";
import SellerLayout from "@/components/layouts/SellerLayout";
import DeliveryLayout from "@/components/layouts/DeliveryLayout";

// Landing
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth Pages
import CustomerAuthPage from "@/pages/customer/CustomerAuthPage";
import SellerAuthPage from "@/pages/seller/SellerAuthPage";
import DeliveryAuthPage from "@/pages/delivery/DeliveryAuthPage";
import DeliveryRegisterPage from "@/pages/delivery/DeliveryRegisterPage";

// Customer Pages
import HomePage from "@/pages/customer/HomePage";
import SearchPage from "@/pages/customer/SearchPage";
import SellerDetailPage from "@/pages/customer/SellerDetailPage";
import CartPage from "@/pages/customer/CartPage";
import OrdersPage from "@/pages/customer/OrdersPage";
import AddressesPage from "@/pages/customer/AddressesPage";
import WalletPage from "@/pages/customer/WalletPage";
import SubscriptionsPage from "@/pages/customer/SubscriptionsPage";
import ProfilePage from "@/pages/customer/ProfilePage";
import OrderTrackingPage from "@/pages/customer/OrderTrackingPage";
import MyOrdersPage from "@/pages/customer/MyOrdersPage";
import MySubscriptionsPage from "@/pages/customer/MySubscriptionsPage";
import SavedAddressesPage from "@/pages/customer/SavedAddressesPage";
import PaymentMethodsPage from "@/pages/customer/PaymentMethodsPage";
import SettingsPage from "@/pages/customer/SettingsPage";
import HelpSupportPage from "@/pages/customer/HelpSupportPage";
import ProfileEditPage from "@/pages/customer/ProfileEditPage";
import CheckoutPage from "@/pages/customer/CheckoutPage";
import SubscribeNowPage from "@/pages/customer/SubscribeNowPage";
import BrowseDairiesPage from "@/pages/customer/BrowseDairiesPage";
import DailyDeliveryPage from "@/pages/customer/DailyDeliveryPage";
import HappyCustomersPage from "@/pages/customer/HappyCustomersPage";
import PopularProductsPage from "@/pages/customer/PopularProductsPage";
import CategoryPage from "@/pages/customer/CategoryPage";
import ActiveSubscriptionPage from "@/pages/customer/ActiveSubscriptionPage";
import TotalOrdersPage from "@/pages/customer/TotalOrdersPage";
import AllProductsPage from "@/pages/customer/AllProductsPage";
import BrowsePage from "@/pages/customer/BrowsePage";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminUsersPage from "@/pages/admin/AdminUsersPage";
import AdminSellersPage from "@/pages/admin/AdminSellersPage";
import AdminDeliveryBoysPage from "@/pages/admin/AdminDeliveryBoysPage";
import AdminOrdersPage from "@/pages/admin/AdminOrdersPage";
import AdminSubscriptionsPage from "@/pages/admin/AdminSubscriptionsPage";
import AdminAddDeliveryBoyPage from "@/pages/admin/AdminAddDeliveryBoyPage";
import AdminAddSellerPage from "@/pages/admin/AdminAddSellerPage";
import AdminReportsPage from "@/pages/admin/AdminReportsPage";
import AdminSettingsPage from "@/pages/admin/AdminSettingsPage";
import AdminPricingPage from "@/pages/admin/AdminPricingPage";
import RequireAdmin from "@/components/auth/RequireAdmin";

// Seller Pages
import SellerDashboard from "@/pages/seller/SellerDashboard";
import SellerProductsPage from "@/pages/seller/SellerProductsPage";
import SellerAddProductPage from "@/pages/seller/SellerAddProductPage";
import SellerSubscriptionsPage from "@/pages/seller/SellerSubscriptionsPage";
import SellerOrdersPage from "@/pages/seller/SellerOrdersPage";
import SellerDeliveriesPage from "@/pages/seller/SellerDeliveriesPage";
import SellerPaymentsPage from "@/pages/seller/SellerPaymentsPage";
import SellerReportsPage from "@/pages/seller/SellerReportsPage";
import SellerSettingsPage from "@/pages/seller/SellerSettingsPage";
import SellerInventoryPage from "@/pages/seller/SellerInventoryPage";
import SellerUpdateStockPage from "@/pages/seller/SellerUpdateStockPage";
import SellerEditProductPage from "@/pages/seller/SellerEditProductPage";
import SellerTotalProductsPage from "@/pages/seller/SellerTotalProductsPage";
import SellerInStockPage from "@/pages/seller/SellerInStockPage";
import SellerLowStockPage from "@/pages/seller/SellerLowStockPage";
import SellerOutOfStockPage from "@/pages/seller/SellerOutOfStockPage";
import SellerTodayOrdersPage from "@/pages/seller/SellerTodayOrdersPage";
import SellerPendingOrdersPage from "@/pages/seller/SellerPendingOrdersPage";
import SellerCompletedOrdersPage from "@/pages/seller/SellerCompletedOrdersPage";
import SellerCancelledOrdersPage from "@/pages/seller/SellerCancelledOrdersPage";
import SellerTotalRevenuePage from "@/pages/seller/SellerTotalRevenuePage";
import SellerAssignDeliveryPage from "@/pages/seller/SellerAssignDeliveryPage";
import SellerViewSchedulePage from "@/pages/seller/SellerViewSchedulePage";
import SellerOptimizeRoutePage from "@/pages/seller/SellerOptimizeRoutePage";
import SellerCallDeliveryPage from "@/pages/seller/SellerCallDeliveryPage";
import SellerWithdrawPage from "@/pages/seller/SellerWithdrawPage";
import SellerExportPage from "@/pages/seller/SellerExportPage";
import SellerEarningsPage from "@/pages/seller/SellerEarningsPage";
import SellerAddStockPage from "@/pages/seller/SellerAddStockPage";
import SellerCustomersPage from "@/pages/seller/SellerCustomersPage";
import SellerActiveSubscriptionsPage from "@/pages/seller/SellerActiveSubscriptionsPage";
import SellerPendingSubscriptionsPage from "@/pages/seller/SellerPendingSubscriptionsPage";
import SellerAllSubscriptionsPage from "@/pages/seller/SellerAllSubscriptionsPage";
import SellerTotalSubscriptionsPage from "@/pages/seller/SellerTotalSubscriptionsPage";
import SellerPendingDeliveriesPage from "@/pages/seller/SellerPendingDeliveriesPage";
import SellerInventoryOverviewPage from "@/pages/seller/SellerInventoryOverviewPage";
import SellerSubscriptionOverviewPage from "@/pages/seller/SellerSubscriptionOverviewPage";
import SellerTotalOrdersPage from "@/pages/seller/SellerTotalOrdersPage";
import SellerOrderSearchPage from "@/pages/seller/SellerOrderSearchPage";
import SellerDeliveryDashboardPage from "@/pages/seller/SellerDeliveryDashboardPage";
import SellerDeliverySearchPage from "@/pages/seller/SellerDeliverySearchPage";
import SellerDeliveryNotificationsPage from "@/pages/seller/SellerDeliveryNotificationsPage";
import SellerPendingPayoutPage from "@/pages/seller/SellerPendingPayoutPage";
import SellerViewReportPage from "@/pages/seller/SellerViewReportPage";
import SellerSearchProductPage from "@/pages/seller/SellerSearchProductPage";
import SellerTodayDeliveriesPage from "@/pages/seller/SellerTodayDeliveriesPage";
import SellerMonthlySubscriptionsPage from "@/pages/seller/SellerMonthlySubscriptionsPage";
import SellerNewCustomersPage from "@/pages/seller/SellerNewCustomersPage";
import SellerExpiringSoonPage from "@/pages/seller/SellerExpiringSoonPage";
import SellerInventoryValuePage from "@/pages/seller/SellerInventoryValuePage";
import SellerViewDetailsPage from "@/pages/seller/SellerViewDetailsPage";
import SellerTodayEarningsPage from "@/pages/seller/SellerTodayEarningsPage";
import SellerCompleteOrdersPage from "@/pages/seller/SellerCompleteOrdersPage";

// Delivery Pages
import DeliveryDashboard from "@/pages/delivery/DeliveryDashboard";
import DeliveryTasksPage from "@/pages/delivery/DeliveryTasksPage";
import DeliveryTaskDetailPage from "@/pages/delivery/DeliveryTaskDetailPage";
import DeliveryNavigatePage from "@/pages/delivery/DeliveryNavigatePage";
import DeliveryEarningsPage from "@/pages/delivery/DeliveryEarningsPage";
import DeliveryProfilePage from "@/pages/delivery/DeliveryProfilePage";
import DeliverySettingsPage from "@/pages/delivery/DeliverySettingsPage";
import DeliveryHelpPage from "@/pages/delivery/DeliveryHelpPage";
import DeliveryWalletPage from "@/pages/delivery/DeliveryWalletPage";
import DeliveryNotificationsPage from "@/pages/delivery/DeliveryNotificationsPage";
import DeliveryDocumentsPage from "@/pages/delivery/DeliveryDocumentsPage";
import DeliveryHistoryPage from "@/pages/delivery/DeliveryHistoryPage";
import DeliveryAreaPage from "@/pages/delivery/DeliveryAreaPage";
import DeliveryPerformancePage from "@/pages/delivery/DeliveryPerformancePage";
import DeliveryProductEarningsPage from "@/pages/delivery/DeliveryProductEarningsPage";
import DeliverySubscriptionsPage from "@/pages/delivery/DeliverySubscriptionsPage";
import DeliveryVehiclePage from "@/pages/delivery/DeliveryVehiclePage";
import DeliveryBankDetailsPage from "@/pages/delivery/DeliveryBankDetailsPage";
import DeliveryCustomerListPage from "@/pages/delivery/DeliveryCustomerListPage";
import DeliveryWalletWithdrawPage from "@/pages/delivery/DeliveryWalletWithdrawPage";

// Customer Additional Pages
import ProductDetailPage from "@/pages/customer/ProductDetailPage";
import InvoicePage from "@/pages/customer/InvoicePage";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <FirebaseAuthProvider>
        <TooltipProvider>
          <CartProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
            <Routes>
              {/* Root redirects to Customer App */}
              <Route path="/" element={<CustomerLayout />}>
                <Route index element={<HomePage />} />
              </Route>

              {/* Auth Routes */}
              <Route path="/auth" element={<CustomerAuthPage />} />
              <Route path="/customer/auth" element={<CustomerAuthPage />} />
              <Route path="/seller/auth" element={<SellerAuthPage />} />
              <Route path="/delivery/auth" element={<DeliveryAuthPage />} />
              <Route path="/delivery/register" element={<DeliveryRegisterPage />} />

              {/* Customer App Routes */}
              <Route path="/app" element={<CustomerLayout />}>
                <Route index element={<HomePage />} />
                <Route path="search" element={<BrowsePage />} />
                <Route path="browse" element={<BrowsePage />} />
                <Route path="all-products" element={<AllProductsPage />} />
                <Route path="seller/:sellerId" element={<SellerDetailPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="orders/:orderId/track" element={<OrderTrackingPage />} />
                <Route path="my-orders" element={<MyOrdersPage />} />
                <Route path="addresses" element={<AddressesPage />} />
                <Route path="saved-addresses" element={<SavedAddressesPage />} />
                <Route path="wallet" element={<WalletPage />} />
                <Route path="subscriptions" element={<SubscriptionsPage />} />
                <Route path="my-subscriptions" element={<MySubscriptionsPage />} />
                <Route path="subscribe/:sellerId" element={<SubscribeNowPage />} />
                <Route path="active-subscription" element={<ActiveSubscriptionPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="profile/edit" element={<ProfileEditPage />} />
                <Route path="payments" element={<PaymentMethodsPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="help" element={<HelpSupportPage />} />
                <Route path="daily-delivery" element={<DailyDeliveryPage />} />
                <Route path="reviews" element={<HappyCustomersPage />} />
                <Route path="popular" element={<PopularProductsPage />} />
                <Route path="category/:categoryId" element={<CategoryPage />} />
                <Route path="total-orders" element={<TotalOrdersPage />} />
                <Route path="product/:productId" element={<ProductDetailPage />} />
                <Route path="invoice/:orderId" element={<InvoicePage />} />
              </Route>

              {/* Admin Panel Routes */}
              <Route
                path="/admin"
                element={
                  <RequireAdmin>
                    <AdminLayout />
                  </RequireAdmin>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="sellers" element={<AdminSellersPage />} />
                <Route path="sellers/add" element={<AdminAddSellerPage />} />
                <Route path="delivery-boys" element={<AdminDeliveryBoysPage />} />
                <Route path="delivery-boys/add" element={<AdminAddDeliveryBoyPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
                <Route path="pricing" element={<AdminPricingPage />} />
                <Route path="reports" element={<AdminReportsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>

              {/* Seller Portal Routes */}
              <Route path="/seller" element={<SellerLayout />}>
                <Route index element={<SellerDashboard />} />
                <Route path="products" element={<SellerProductsPage />} />
                <Route path="products/add" element={<SellerAddProductPage />} />
                <Route path="products/edit/:productId" element={<SellerEditProductPage />} />
                <Route path="products/update-stock" element={<SellerUpdateStockPage />} />
                <Route path="products/total" element={<SellerTotalProductsPage />} />
                <Route path="products/in-stock" element={<SellerInStockPage />} />
                <Route path="products/low-stock" element={<SellerLowStockPage />} />
                <Route path="products/out-of-stock" element={<SellerOutOfStockPage />} />
                <Route path="products/search" element={<SellerSearchProductPage />} />
                <Route path="products/view/:productId" element={<SellerViewDetailsPage />} />
                <Route path="orders" element={<SellerOrdersPage />} />
                <Route path="orders/today" element={<SellerTodayOrdersPage />} />
                <Route path="orders/pending" element={<SellerPendingOrdersPage />} />
                <Route path="orders/completed" element={<SellerCompletedOrdersPage />} />
                <Route path="orders/complete" element={<SellerCompleteOrdersPage />} />
                <Route path="orders/assign-delivery" element={<SellerAssignDeliveryPage />} />
                <Route path="orders/total" element={<SellerTotalOrdersPage />} />
                <Route path="orders/search" element={<SellerOrderSearchPage />} />
                <Route path="orders/cancelled" element={<SellerCancelledOrdersPage />} />
                <Route path="subscriptions" element={<SellerSubscriptionsPage />} />
                <Route path="subscriptions/schedule" element={<SellerViewSchedulePage />} />
                <Route path="subscriptions/active" element={<SellerActiveSubscriptionsPage />} />
                <Route path="subscriptions/pending" element={<SellerPendingSubscriptionsPage />} />
                <Route path="subscriptions/all" element={<SellerAllSubscriptionsPage />} />
                <Route path="subscriptions/total" element={<SellerTotalSubscriptionsPage />} />
                <Route path="subscriptions/overview" element={<SellerSubscriptionOverviewPage />} />
                <Route path="subscriptions/monthly" element={<SellerMonthlySubscriptionsPage />} />
                <Route path="deliveries" element={<SellerDeliveriesPage />} />
                <Route path="deliveries/dashboard" element={<SellerDeliveryDashboardPage />} />
                <Route path="deliveries/today" element={<SellerTodayDeliveriesPage />} />
                <Route path="deliveries/optimize" element={<SellerOptimizeRoutePage />} />
                <Route path="deliveries/call" element={<SellerCallDeliveryPage />} />
                <Route path="deliveries/pending" element={<SellerPendingDeliveriesPage />} />
                <Route path="deliveries/search" element={<SellerDeliverySearchPage />} />
                <Route path="deliveries/notifications" element={<SellerDeliveryNotificationsPage />} />
                <Route path="payments" element={<SellerPaymentsPage />} />
                <Route path="payments/revenue" element={<SellerTotalRevenuePage />} />
                <Route path="payments/withdraw" element={<SellerWithdrawPage />} />
                <Route path="payments/pending" element={<SellerPendingPayoutPage />} />
                <Route path="payments/today" element={<SellerTodayEarningsPage />} />
                <Route path="inventory" element={<SellerInventoryPage />} />
                <Route path="inventory/overview" element={<SellerInventoryOverviewPage />} />
                <Route path="inventory/add-stock" element={<SellerAddStockPage />} />
                <Route path="inventory/expiring" element={<SellerExpiringSoonPage />} />
                <Route path="inventory/value" element={<SellerInventoryValuePage />} />
                <Route path="earnings" element={<SellerEarningsPage />} />
                <Route path="customers" element={<SellerCustomersPage />} />
                <Route path="customers/new" element={<SellerNewCustomersPage />} />
                <Route path="reports" element={<SellerReportsPage />} />
                <Route path="reports/view" element={<SellerViewReportPage />} />
                <Route path="export" element={<SellerExportPage />} />
                <Route path="settings" element={<SellerSettingsPage />} />
              </Route>

              {/* Delivery Boy App Routes */}
              <Route path="/delivery" element={<DeliveryLayout />}>
                <Route index element={<DeliveryDashboard />} />
                <Route path="tasks" element={<DeliveryTasksPage />} />
                <Route path="task/:id" element={<DeliveryTaskDetailPage />} />
                <Route path="navigate" element={<DeliveryNavigatePage />} />
                <Route path="earnings" element={<DeliveryEarningsPage />} />
                <Route path="profile" element={<DeliveryProfilePage />} />
                <Route path="settings" element={<DeliverySettingsPage />} />
                <Route path="help" element={<DeliveryHelpPage />} />
                <Route path="wallet" element={<DeliveryWalletPage />} />
                <Route path="wallet/withdraw" element={<DeliveryWalletWithdrawPage />} />
                <Route path="notifications" element={<DeliveryNotificationsPage />} />
                <Route path="documents" element={<DeliveryDocumentsPage />} />
                <Route path="history" element={<DeliveryHistoryPage />} />
                <Route path="area" element={<DeliveryAreaPage />} />
                <Route path="performance" element={<DeliveryPerformancePage />} />
                <Route path="product-earnings" element={<DeliveryProductEarningsPage />} />
                <Route path="subscriptions" element={<DeliverySubscriptionsPage />} />
                <Route path="vehicle" element={<DeliveryVehiclePage />} />
                <Route path="bank" element={<DeliveryBankDetailsPage />} />
                <Route path="customers" element={<DeliveryCustomerListPage />} />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </BrowserRouter>
          </CartProvider>
        </TooltipProvider>
      </FirebaseAuthProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
