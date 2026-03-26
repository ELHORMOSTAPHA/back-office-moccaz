import PageBreadcrumb from '@/components/layout/PageBreadcrumb';
import PageMeta from '@/components/PageMeta';
import Layout from '@/layouts/Layout';
import ProductList from './components/ProductList';

export default function Index() {
    return (
        <Layout>
            <main>
                <PageBreadcrumb title="Clients" subtitle="Menu" />
                <ProductList />
            </main>
        </Layout>
    );
}
