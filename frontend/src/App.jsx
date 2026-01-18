
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import ResetPassword from "./Pages/ResetPassword.jsx";
import Index from "./Pages/Index.jsx";
import UserDashboard from "./Dashboards/UserDashboard.jsx";
import OwnerDashboard from "./Dashboards/OwnerDashboard.jsx";
import DeliveryDashboard from "./Dashboards/DeliveryDashboard.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";
import Unauthorized from "./Pages/Unauthorized.jsx";
import CreateShop from "./components/CreateShop.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* public routes */}
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ResetPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Role-based dashboards */}
        <Route element={<RoleRoute allowedRoles={["user"]} />}>
          <Route path="/user-dashboard" element={<UserDashboard />} />
        </Route>

        <Route element={<RoleRoute allowedRoles={["owner"]} />}>
          <Route path="/owner-dashboard" element={<OwnerDashboard />} />
          <Route path="/create-shop" element={<CreateShop />} />
        </Route>

        <Route element={<RoleRoute allowedRoles={["delivery"]} />}>
          <Route path="/delivery-dashboard" element={<DeliveryDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
