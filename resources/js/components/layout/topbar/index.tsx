import ArabianFlag from '@/../assets/images/flags/arebian.svg';
import FrenchFlag from '@/../assets/images/flags/french.jpg';
import GermanyFlag from '@/../assets/images/flags/germany.jpg';
import ItalyFlag from '@/../assets/images/flags/italy.jpg';
import JapaneseFlag from '@/../assets/images/flags/japanese.svg';
import RussiaFlag from '@/../assets/images/flags/russia.jpg';
import SpainFlag from '@/../assets/images/flags/spain.jpg';
import UsFlag from '@/../assets/images/flags/us.jpg';
import avatar1 from '@/../assets/images/user/avatar-1.png';
import avatar3 from '@/../assets/images/user/avatar-3.png';
import avatar5 from '@/../assets/images/user/avatar-5.png';
import avatar7 from '@/../assets/images/user/avatar-7.png';
import { Link } from '@inertiajs/react';
import { TbSearch } from 'react-icons/tb';
import SimpleBar from 'simplebar-react';
import SidenavToggle from './SidenavToggle';
import ThemeModeToggle from './ThemeModeToggle';
import {
    LuBellRing,
    LuClock,
    LuGem,
    LuHeart,
    LuLogOut,
    LuMail,
    LuMessagesSquare,
    LuMoveRight,
    LuSettings,
    LuShoppingBag,
} from 'react-icons/lu';
import type { ReactNode } from 'react';

type Language = {
    src: string;
    label: string;
};

type Tab = {
    id: string;
    title: string;
    active?: boolean;
};

type Notification = {
    type: 'follow' | 'comment' | 'purchase' | 'like';
    avatar?: string;
    icon?: ReactNode;
    text: ReactNode;
    time: string;
    ago: string;
    comment?: string;
};

type ProfileMenuItem = {
    icon?: ReactNode;
    label?: string;
    href?: string;
    badge?: string;
    divider?: boolean;
};

const languages: Language[] = [
    { src: UsFlag, label: 'English' },
    { src: SpainFlag, label: 'Spanish' },
    { src: GermanyFlag, label: 'German' },
    { src: FrenchFlag, label: 'French' },
    { src: JapaneseFlag, label: 'Japanese' },
    { src: ItalyFlag, label: 'Italian' },
    { src: RussiaFlag, label: 'Russian' },
    { src: ArabianFlag, label: 'Arabic' },
];

const tabs: Tab[] = [
    { id: 'tabsViewall', title: 'View all', active: true },
    { id: 'tabsMentions', title: 'Mentions' },
    { id: 'tabsFollowers', title: 'Followers' },
    { id: 'tabsInvites', title: 'Invites' },
];

const notifications: Record<string, Notification[]> = {
    tabsViewall: [
        {
            type: 'follow',
            avatar: avatar3,
            text: (
                <>
                    <b>@willie_passem</b> followed you
                </>
            ),
            time: 'Wednesday 03:42 PM',
            ago: '4 sec',
        },
        {
            type: 'comment',
            avatar: avatar5,
            text: (
                <>
                    <b>@caroline_jessica</b> commented <br />
                    on your post
                </>
            ),
            time: 'Wednesday 03:42 PM',
            ago: '15 min',
            comment:
                'Amazing! Fast, to the point, professional and really amazing to work with them!!!',
        },
        {
            type: 'purchase',
            icon: <LuShoppingBag className="text-danger size-5" />,
            text: (
                <>
                    Successfully purchased a business plan for{' '}
                    <span className="text-danger">$199.99</span>
                </>
            ),
            time: 'Monday 11:26 AM',
            ago: 'yesterday',
        },
        {
            type: 'like',
            avatar: avatar7,
            icon: <LuHeart className="size-3.5 fill-orange-500" />,
            text: (
                <>
                    <b>@scott</b> liked your post
                </>
            ),
            time: 'Thursday 06:59 AM',
            ago: '1 Week',
        },
    ],
    tabsMentions: [
        {
            type: 'comment',
            avatar: avatar5,
            text: (
                <>
                    <b>@caroline_jessica</b> commented <br />
                    on your post
                </>
            ),
            time: 'Wednesday 03:42 PM',
            ago: '15 min',
            comment:
                'Amazing! Fast, to the point, professional and really amazing to work with them!!!',
        },
        {
            type: 'like',
            avatar: avatar7,
            icon: <LuHeart className="size-3.5 fill-orange-500" />,
            text: (
                <>
                    <b>@scott</b> liked your post
                </>
            ),
            time: 'Thursday 06:59 AM',
            ago: '1 Week',
        },
    ],
    tabsFollowers: [
        {
            type: 'follow',
            avatar: avatar3,
            text: (
                <>
                    <b>@willie_passem</b> followed you
                </>
            ),
            time: 'Wednesday 03:42 PM',
            ago: '4 sec',
        },
    ],
    tabsInvites: [
        {
            type: 'purchase',
            icon: <LuShoppingBag className="text-danger size-5" />,
            text: (
                <>
                    Successfully purchased a business plan for{' '}
                    <span className="text-danger">$199.99</span>
                </>
            ),
            time: 'Monday 11:26 AM',
            ago: 'yesterday',
        },
    ],
};

const profileMenu: ProfileMenuItem[] = [
    {
        icon: <LuMail className="size-4" />,
        label: 'Inbox',
        href: '/mailbox',
        badge: '15',
    },
    {
        icon: <LuMessagesSquare className="size-4" />,
        label: 'Chat',
        href: '/chat',
    },
    {
        icon: <LuGem className="size-4" />,
        label: 'Upgrade Pro',
        href: '/pricing',
    },
    { divider: true },
    {
        icon: <LuLogOut className="size-4" />,
        label: 'Sign Out',
        href: '/basic-logout',
    },
];

const Topbar = () => {
    return (
        <div className="app-header min-h-topbar-height border-default-200 sticky top-0 z-30 flex items-center border-b bg-(--topbar-background)">
            <div className="flex w-full items-center justify-between px-6">
                <div className="flex items-center gap-5">
                    <SidenavToggle />

                    <div className="relative hidden items-center lg:flex">
                        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                            <TbSearch className="text-base" />
                        </div>
                        <input
                            type="search"
                            id="topbar-search"
                            className="form-input w-60 rounded border-transparent px-12 text-sm focus:border-transparent"
                            placeholder="Search something..."
                        />
                        <button
                            type="button"
                            className="absolute inset-y-0 end-0 flex items-center pe-4"
                        >
                            <span className="ms-auto font-medium">⌘ K</span>
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="topbar-item hs-dropdown relative inline-flex [--placement:bottom-right]">
                        <button
                            className="hs-dropdown-toggle btn btn-icon hover:bg-default-150 relative size-8 rounded-full"
                            type="button"
                        >
                            <img
                                src={UsFlag}
                                alt="us-flag"
                                className="size-4.5 rounded"
                            />
                        </button>
                        <div className="hs-dropdown-menu" role="menu">
                            {languages.map((lang, i) => (
                                <Link
                                    key={i}
                                    href="#"
                                    className="text-default-600 hover:bg-default-150 flex items-center gap-x-3.5 rounded px-3 py-1.5 font-medium"
                                >
                                    <img
                                        src={lang.src}
                                        alt={lang.label}
                                        className="size-4 rounded-full"
                                    />
                                    {lang.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <ThemeModeToggle />

                    <div className="topbar-item hs-dropdown relative inline-flex [--auto-close:inside]">
                        <button
                            type="button"
                            className="hs-dropdown-toggle btn btn-icon hover:bg-default-150 relative size-8 rounded-full"
                        >
                            <LuBellRing className="size-4.5" />
                            <span className="absolute end-0 top-0 size-1.5 rounded-full bg-primary/90"></span>
                        </button>
                        <div className="hs-dropdown-menu max-w-100 p-0">
                            <div className="border-default-200 flex items-center gap-2 border-b p-4">
                                <h3 className="text-default-800 text-base">
                                    Notifications
                                </h3>
                                <span className="flex size-5 items-center justify-center rounded bg-orange-500 text-xs font-semibold text-white">
                                    15
                                </span>
                            </div>

                            <nav
                                className="bg-default-150 border-default-200 flex gap-x-1 border-b p-2"
                                role="tablist"
                            >
                                {tabs.map((tab, i) => (
                                    <button
                                        key={i}
                                        data-hs-tab={`#${tab.id}`}
                                        type="button"
                                        className={`hs-tab-active:bg-card hs-tab-active:text-primary text-default-500 inline-flex items-center gap-x-2 rounded border-b-2 border-transparent px-4 py-0.5 text-xs font-semibold whitespace-nowrap hover:text-blue-600 ${
                                            tab.active ? 'active' : ''
                                        }`}
                                    >
                                        {tab.title}
                                    </button>
                                ))}
                            </nav>

                            <SimpleBar className="h-80">
                                {tabs.map((tab, i) => (
                                    <div
                                        key={i}
                                        id={tab.id}
                                        className={tab.active ? '' : 'hidden'}
                                    >
                                        {notifications[tab.id]?.map((n, j) => (
                                            <Link
                                                key={j}
                                                href="#"
                                                className="hover:bg-default-150 flex items-start gap-3 p-4"
                                            >
                                                {n.avatar ? (
                                                    <div className="relative">
                                                        <div className="bg-default-100 flex size-10 items-center justify-center rounded-md">
                                                            <img
                                                                src={n.avatar}
                                                                alt="avatar"
                                                                className="rounded-md"
                                                            />
                                                        </div>
                                                        {n.icon && (
                                                            <div className="absolute -end-0.5 bottom-0 text-orange-500">
                                                                {n.icon}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="flex size-10 items-center justify-center rounded-md bg-red-100">
                                                        {n.icon}
                                                    </div>
                                                )}
                                                <div className="flex w-full justify-between text-sm">
                                                    <div>
                                                        <h6 className="text-default-800 mb-2 font-medium">
                                                            {n.text}
                                                        </h6>
                                                        <p className="text-default-500 flex items-center gap-1 text-xs">
                                                            <LuClock className="size-3.5" />{' '}
                                                            <span>
                                                                {n.time}
                                                            </span>
                                                        </p>
                                                        {n.comment && (
                                                            <p className="bg-default-50 text-default-500 mt-2 rounded p-2">
                                                                {n.comment}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="text-default-500 flex items-center gap-2 text-xs">
                                                        <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                                                        {n.ago}
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ))}
                            </SimpleBar>

                            <div className="border-default-200 flex items-center justify-between border-t p-4">
                                <Link
                                    href="#!"
                                    className="text-default-900 text-sm font-medium"
                                >
                                    Manage Notification
                                </Link>
                                <button
                                    type="button"
                                    className="btn btn-sm bg-primary text-white"
                                >
                                    View All <LuMoveRight className="size-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="topbar-item">
                        <button
                            className="btn btn-icon hover:bg-default-150 size-8 rounded-full"
                            type="button"
                            aria-haspopup="dialog"
                            aria-expanded="false"
                            aria-controls="theme-customization"
                            data-hs-overlay="#theme-customization"
                        >
                            <LuSettings className="size-4.5" />
                        </button>
                    </div>

                    <div className="topbar-item hs-dropdown relative inline-flex">
                        <button className="cursor-pointer rounded-full bg-pink-100">
                            <img
                                src={avatar1}
                                alt="user"
                                className="hs-dropdown-toggle size-9.5 rounded-full"
                            />
                        </button>
                        <div className="hs-dropdown-menu min-w-48">
                            <div className="p-2">
                                <h6 className="text-default-500 mb-2">
                                    Welcome to Tailwick
                                </h6>
                                <Link href="#!" className="flex gap-3">
                                    <div className="relative inline-block">
                                        <img
                                            src={avatar1}
                                            alt="user"
                                            className="size-12 rounded"
                                        />
                                        <span className="absolute -end-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-400"></span>
                                    </div>
                                    <div>
                                        <h6 className="text-default-800 mb-1 text-sm font-semibold">
                                            Paula Keenan
                                        </h6>
                                        <p className="text-default-500">
                                            CEO & Founder
                                        </p>
                                    </div>
                                </Link>
                            </div>

                            <div className="border-default-200 -mx-2 my-2 border-t"></div>

                            <div className="flex flex-col gap-y-1">
                                {profileMenu.map((item, i) =>
                                    item.divider ? (
                                        <div
                                            key={i}
                                            className="border-default-200 -mx-2 my-1 border-t"
                                        ></div>
                                    ) : (
                                        <Link
                                            key={i}
                                            href={item.href || '#!'}
                                            className="text-default-600 hover:bg-default-150 flex items-center gap-x-3.5 rounded px-3 py-1.5 font-medium"
                                        >
                                            {item.icon}
                                            {item.label}
                                            {item.badge && (
                                                <span className="bg-danger flex size-4.5 items-center justify-center rounded text-xs font-semibold text-white">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </Link>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;
