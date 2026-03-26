import IconifyIcon from '@/components/layout/client-wrapper/IconifyIcon';
// import { useLayoutContext } from '@/context/useLayoutContext';

const HoverToggle = () => {
    // const { sidenav, updateSettings } = useLayoutContext();
    // const { size } = sidenav;

    // const toggleHoverSize = () => {
    //   updateSettings({ sidenav: { ...sidenav, size: size === 'hover' ? 'hover-active' : 'hover' } });
    // };

    return (
        <div className="h-topbar justify absolute end-5 top-0 flex items-center">
            <button id="button-hover-toggle">
                <IconifyIcon icon="tabler:circle" className="size-5" />
            </button>
        </div>
    );
};

export default HoverToggle;
