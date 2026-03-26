import { Link } from '@inertiajs/react';
import { LuChevronRight } from 'react-icons/lu';

type PageBreadcrumbProps = {
    title: string;
    subtitle?: string;
};

const PageBreadcrumb = ({ title, subtitle }: PageBreadcrumbProps) => {
    return (
        <div className="mb-4 flex flex-wrap items-center gap-2 md:justify-between print:hidden">
            <h4 className="text-default-900 text-lg font-semibold">{title}</h4>

            <div className="hidden items-center gap-2 text-sm font-semibold md:flex">
                <Link href="#" className="text-default-700 text-sm font-medium">
                    Moccaz
                </Link>

                <LuChevronRight
                    className="text-default-500 flex-shrink-0 text-sm rtl:rotate-180"
                    size={14}
                />

                {subtitle && (
                    <>
                        <Link
                            href="#"
                            className="text-default-700 text-sm font-medium"
                        >
                            {subtitle}
                        </Link>

                        <LuChevronRight
                            className="text-default-500 flex-shrink-0 text-sm rtl:rotate-180"
                            size={14}
                        />
                    </>
                )}

                <Link
                    href="#"
                    className="text-default-700 text-sm font-medium"
                    aria-current="page"
                >
                    {title}
                </Link>
            </div>
        </div>
    );
};

export default PageBreadcrumb;
