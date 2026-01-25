import { useAuth } from '@/context/AuthContext';
import { AdminDashboard } from './dashboards/AdminDashboard';
import { ManagerDashboard } from './dashboards/ManagerDashboard';
import { EngineerDashboard } from './dashboards/EngineerDashboard';
import { EmployeeDashboard } from './dashboards/EmployeeDashboard';

export function Dashboard() {
    const { user } = useAuth();

    switch (user?.role) {
        case 'admin':
            return <AdminDashboard />;
        case 'manager':
            return <ManagerDashboard />;
        case 'engineer':
            return <EngineerDashboard />;
        case 'employee':
        default:
            return <EmployeeDashboard />;
    }
}
