import SimplebarClient from '@/components/layout/client-wrapper/SimplebarClient';
import AppMenu from './AppMenu';
import HoverToggle from './HoverToggle';

import logoDark from '@/../assets/images/logo-dark.png';
import logoLight from '@/../assets/images/logo-light.png';
import logoSm from '@/../assets/images/logo-sm.png';
import logomcz from '@/../assets/images/logo-moccaz/logo2.svg';
import { Link } from '@inertiajs/react';

const Sidebar = () => {
    return (
        <aside id="app-menu" className="app-menu">
            <Link
                href="/index"
                className="logo-box min-h-topbar-height sticky top-0 flex items-center justify-start px-6 backdrop-blur-xs"
            >
                <div className="logo-light">
                    <img
                        src={logomcz}
                        className="logo-lg h-6"
                        alt="Light logo"
                        width={111}
                    />
                    <img
                        src={logomcz}
                        className="logo-sm h-6"
                        alt="Small logo"
                    />
                </div>

                <div className="logo-dark">
                    <img
                        src={logomcz}
                        className="logo-lg h-6"
                        alt="Dark logo"
                        width={111}
                    />
                    <img
                        src={logomcz}
                        className="logo-sm h-6"
                        alt="Small logo"
                    />
                </div>
            </Link>

            <HoverToggle />

            <div className="relative min-h-0 flex-grow">
                <SimplebarClient className="size-full">
                    <AppMenu />
                </SimplebarClient>
            </div>
        </aside>
    );
};

export default Sidebar;
