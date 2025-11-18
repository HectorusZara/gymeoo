import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Onboarding } from './pages/Onboarding';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { ForgotPassword } from './pages/ForgotPassword';
import { Verification } from './pages/Verification';
import { ERPLayout } from './layouts/ERPLayout';
import { Dashboard } from './pages/erp/dashboard/Dashboard';
import { Members } from './pages/erp/members/Members';
import { AddMember } from './pages/erp/members/AddMember';
import { MemberDetails } from './pages/erp/members/MemberDetails';
import { Equipments } from './pages/erp/equipments/Equipments';
import { EquipmentDetails } from './pages/erp/equipments/EquipmentDetails';
import { AddMaintenance } from './pages/erp/equipments/AddMaintenance';
import { Classes } from './pages/erp/planning/Classes';
import { AddClass } from './pages/erp/planning/AddClass';
import { Schedule } from './pages/erp/planning/Schedule';
import { Articles } from './pages/erp/sales/Articles';
import { QuickSale } from './pages/erp/sales/QuickSale';
import { SalesHistory } from './pages/erp/sales/SalesHistory';
import { DailyFinances } from './pages/erp/sales/DailyFinances';
import { Expenses } from './pages/erp/sales/Expenses';
import { Revenues } from './pages/erp/sales/Revenues';
import { OperatingAccounts } from './pages/erp/sales/OperatingAccounts';
import { DebtsAndCredits } from './pages/erp/sales/DebtsAndCredits';
import { Settings } from './pages/erp/settings/Settings';
import { UserManagement } from './pages/erp/settings/UserManagement';
import { MultiGym } from './pages/erp/settings/MultiGym';
import { Subscriptions } from './pages/erp/subscriptions/Subscriptions';
import { AddSubscription } from './pages/erp/subscriptions/AddSubscription';
import { SubscriptionDetails } from './pages/erp/subscriptions/SubscriptionDetails';
import { StaffDashboard } from './pages/erp/staff/StaffDashboard';
import { AccessControl } from './pages/erp/staff/AccessControl';
import { StaffMobile } from './pages/erp/staff/StaffMobile';

function App() {
  return (
    <Router>
      <div className="bg-background-dark font-display">
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify" element={<Verification />} />

          <Route path="/erp" element={<ERPLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="members" element={<Members />} />
            <Route path="members/add" element={<AddMember />} />
            <Route path="members/:id" element={<MemberDetails />} />
            <Route path="equipments" element={<Equipments />} />
            <Route path="equipments/:id" element={<EquipmentDetails />} />
            <Route path="equipments/:id/add-maintenance" element={<AddMaintenance />} />
            <Route path="planning" element={<Classes />} />
            <Route path="planning/add" element={<AddClass />} />
            <Route path="planning/schedule" element={<Schedule />} />
            <Route path="sales/articles" element={<Articles />} />
            <Route path="sales/quick-sale" element={<QuickSale />} />
            <Route path="sales/history" element={<SalesHistory />} />
            <Route path="sales/daily-finances" element={<DailyFinances />} />
            <Route path="sales/expenses" element={<Expenses />} />
            <Route path="sales/revenues" element={<Revenues />} />
            <Route path="sales/operating-accounts" element={<OperatingAccounts />} />
            <Route path="sales/debts-credits" element={<DebtsAndCredits />} />
            <Route path="settings" element={<Settings />} />
            <Route path="settings/user-management" element={<UserManagement />} />
            <Route path="settings/multi-gym" element={<MultiGym />} />
            <Route path="subscriptions" element={<Subscriptions />} />
            <Route path="subscriptions/add" element={<AddSubscription />} />
            <Route path="subscriptions/:id" element={<SubscriptionDetails />} />
            <Route path="staff/dashboard" element={<StaffDashboard />} />
            <Route path="staff/access-control" element={<AccessControl />} />
            <Route path="staff/mobile" element={<StaffMobile />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
