import PageBreadcrumb from '@/components/layout/PageBreadcrumb';
import PageMeta from '@/components/PageMeta';
import EditEmployeeData from './components/EditEmployeeData';
import EmployeeDelete from './components/EmployeeDelete';
import EmployeeDetails from './components/EmployeeDetails';
import Layout from '@/layouts/Layout';

const Index = () => {
    return (
        <>
            <Layout>
                <PageMeta title="Employee List" />
                <main>
                    <PageBreadcrumb title="Employee List" subtitle="Menu" />
                    <EmployeeDetails />
                </main>
                <EditEmployeeData />
                <EmployeeDelete />
            </Layout>
        </>
    );
};

export default Index;
