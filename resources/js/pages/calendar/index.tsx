import PageBreadcrumb from '@/components/layout/PageBreadcrumb';
import PageMeta from '@/components/layout/PageMeta';
import Calender from './components/Calender';
import Layout from '@/layouts/Layout';

const Index = () => {
    return (
        <Layout>
            <PageMeta title="Calendar" />
            <main>
                {/* <PageBreadcrumb title="Calendar" subtitle="Menu" /> */}
                <div className="grid gap-5 lg:grid-cols-4">
                    <Calender />
                </div>
            </main>
        </Layout>
    );
};

export default Index;
