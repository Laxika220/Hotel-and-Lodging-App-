import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { LoginScreen } from "./components/screens/LoginScreen";
import { MainDashboard } from "./components/screens/MainDashboard";
import { RoomBooking } from "./components/screens/RoomBooking";
import { RoomManagement } from "./components/screens/RoomManagement";
import { RestaurantOrdering } from "./components/screens/RestaurantOrdering";
import { KitchenDashboard } from "./components/screens/KitchenDashboard";
import { InventoryManagement } from "./components/screens/InventoryManagement";
import { StaffManagement } from "./components/screens/StaffManagement";
import { ComplaintsFeedback } from "./components/screens/ComplaintsFeedback";
import { Analytics } from "./components/screens/Analytics";
import { LoyaltyRewards } from "./components/screens/LoyaltyRewards";
import { SmartFeatures } from "./components/screens/SmartFeatures";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: MainDashboard },
      { path: "bookings", Component: RoomBooking },
      { path: "rooms", Component: RoomManagement },
      { path: "restaurant", Component: RestaurantOrdering },
      { path: "kitchen", Component: KitchenDashboard },
      { path: "inventory", Component: InventoryManagement },
      { path: "staff", Component: StaffManagement },
      { path: "feedback", Component: ComplaintsFeedback },
      { path: "analytics", Component: Analytics },
      { path: "loyalty", Component: LoyaltyRewards },
      { path: "smart-features", Component: SmartFeatures },
    ],
  },
]);
