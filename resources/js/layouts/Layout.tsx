import Sidebar from '@/components/layout/SideNav';
import Topbar from '@/components/layout/topbar';
import ProvidersWrapper from './ProvidersWrapper';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <ProvidersWrapper>
                <div className="wrapper">
                    <Sidebar />
                    <div className="page-content">
                        <Topbar />
                        {children}
                        {/* <Footer /> */}
                    </div>
                </div>

                {/* <Customizer /> */}
            </ProvidersWrapper>
        </>
    );
}
