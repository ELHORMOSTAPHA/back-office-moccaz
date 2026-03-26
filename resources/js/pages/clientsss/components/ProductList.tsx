import img01 from '@/../assets/images/product/img-01.png';
import img03 from '@/../assets/images/product/img-03.png';
import img06 from '@/../assets/images/product/img-06.png';
import img07 from '@/../assets/images/product/img-07.png';
import img08 from '@/../assets/images/product/img-08.png';
import img09 from '@/../assets/images/product/img-09.png';
import { Link } from '@inertiajs/react';
import Flatpickr from 'react-flatpickr';
import {
    LuChevronLeft,
    LuChevronRight,
    LuEllipsis,
    LuEye,
    LuPlus,
    LuSearch,
    LuSquarePen,
    LuTrash2,
} from 'react-icons/lu';

type Product = {
    id: string;
    code: string;
    name: string;
    image: string;
    category: string;
    price: number;
    stock: number;
    revenue: string;
    status: 'Publish' | 'Scheduled';
};

const ProductList = () => {
    const products: Product[] = [
        {
            id: '1',
            code: '#TAD-232100071',
            name: 'Smartest Printed T-shirt',
            image: img01,
            category: 'Fashion',
            price: 79.99,
            stock: 500,
            revenue: '$24,365',
            status: 'Scheduled',
        },
        {
            id: '2',
            code: '#TAD-232100074',
            name: 'Techel Black Bluetooth Soundbar',
            image: img06,
            category: 'Electronics',
            price: 452.99,
            stock: 300,
            revenue: '$49,234',
            status: 'Publish',
        },
        {
            id: '3',
            code: '#TAD-232100075',
            name: 'Bovet Fleurier AIFSQ029',
            image: img07,
            category: 'Home Decor',
            price: 119.99,
            stock: 240,
            revenue: '$20,784',
            status: 'Publish',
        },
        {
            id: '4',
            code: '#TAD-232100077',
            name: 'Roar Twill Blue Baseball Cap',
            image: img09,
            category: 'Fashion',
            price: 49.99,
            stock: 470,
            revenue: '$19,321',
            status: 'Publish',
        },
        {
            id: '5',
            code: '#TAD-232100080',
            name: 'Aahwan Solid Women Beige Baggy Shorts',
            image: img08,
            category: 'Fashion',
            price: 64.7,
            stock: 150,
            revenue: '$13,987',
            status: 'Publish',
        },
        {
            id: '6',
            code: '#TAD-232100072',
            name: 'Mesh Ergonomic Black Chair',
            image: img03,
            category: 'Furniture',
            price: 214.47,
            stock: 400,
            revenue: '$1,24,365',
            status: 'Publish',
        },
        {
            id: '7',
            code: '#TAD-232100071',
            name: 'Smartest Printed T-shirt',
            image: img01,
            category: 'Fashion',
            price: 79.99,
            stock: 500,
            revenue: '$24,365',
            status: 'Scheduled',
        },
    ];
    return (
        <div className="mb-5 grid grid-cols-1 gap-5">
            <div className="card">
                <div className="card-header">
                    <div className="items-center gap-3 space-y-3.5 md:flex md:space-y-0">
                        <div className="relative">
                            <input
                                type="email"
                                className="form-input form-input-sm w-full ps-11"
                                placeholder="Search for...."
                            />
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3">
                                <LuSearch className="text-default-500 flex size-3.5 items-center" />
                            </div>
                        </div>

                        <Flatpickr
                            options={{
                                mode: 'range',
                                dateFormat: 'd M, Y',
                            }}
                            className="form-input form-input-sm w-full"
                            placeholder="Select Date"
                        />
                    </div>

                    <button className="btn btn-sm bg-primary text-white">
                        <LuPlus className="me-1 size-4" />
                        Add Product
                    </button>
                </div>

                <div className="flex flex-col">
                    <div className="overflow-x-auto">
                        <div className="inline-block min-w-full align-middle">
                            <div className="overflow-hidden">
                                <table className="divide-default-200 min-w-full divide-y">
                                    <thead className="bg-default-150">
                                        <tr className="text-default-700 text-sm font-normal">
                                            <th className="px-3.5 py-3 text-start">
                                                Product Code
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Product Name
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Category
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Price
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Stock
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Revenue
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Status
                                            </th>
                                            <th className="px-3.5 py-3 text-start">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-default-200 divide-y">
                                        {products.map((product: Product) => (
                                            <tr
                                                key={product.id}
                                                className="text-default-800 font-normal"
                                            >
                                                <td className="px-3.5 py-2.5 text-sm whitespace-nowrap text-primary">
                                                    {product.code}
                                                </td>

                                                <td className="px-3.5 py-2.5 text-sm whitespace-nowrap">
                                                    <div className="flex items-center gap-2">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            width={24}
                                                            height={24}
                                                            className="h-6 w-6 object-cover"
                                                        />
                                                        <h6 className="text-default-800">
                                                            {product.name}
                                                        </h6>
                                                    </div>
                                                </td>

                                                <td className="px-3.5 py-2.5 text-sm whitespace-nowrap">
                                                    <div className="bg-default-100 border-default-200 text-default-500 inline-flex rounded border px-2.5 py-0.5 text-xs font-normal">
                                                        {product.category}
                                                    </div>
                                                </td>

                                                <td className="px-3.5 py-2.5 text-sm whitespace-nowrap">
                                                    ${product.price.toFixed(2)}
                                                </td>

                                                <td className="px-3.5 py-2.5 text-sm whitespace-nowrap">
                                                    {product.stock}
                                                </td>

                                                <td className="px-3.5 py-2.5 text-sm whitespace-nowrap">
                                                    {product.revenue}
                                                </td>

                                                <td className="px-3.5 py-2.5 whitespace-nowrap">
                                                    {product.status ===
                                                    'Publish' ? (
                                                        <span className="bg-success/15 text-success inline-flex items-center gap-x-1.5 rounded px-2.5 py-0.5 text-xs font-medium">
                                                            {product.status}
                                                        </span>
                                                    ) : (
                                                        <span className="bg-danger/15 text-danger inline-flex items-center gap-x-1.5 rounded px-2.5 py-0.5 text-xs font-medium">
                                                            {product.status}
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-3.5 py-2.5">
                                                    <div className="hs-dropdown relative inline-flex">
                                                        <button
                                                            type="button"
                                                            className="hs-dropdown-toggle btn bg-default-200 hover:bg-default-600 text-default-500 size-7.5 hover:text-white"
                                                            aria-haspopup="menu"
                                                            aria-expanded="false"
                                                            aria-label="Dropdown"
                                                            hs-dropdown-placement="bottom-end"
                                                        >
                                                            <LuEllipsis className="size-4" />
                                                        </button>
                                                        <div
                                                            className="hs-dropdown-menu"
                                                            role="menu"
                                                        >
                                                            <Link
                                                                className="text-default-500 hover:bg-default-150 flex items-center gap-1.5 rounded px-3 py-1.5 font-medium"
                                                                href="#"
                                                            >
                                                                <LuEye className="size-3" />
                                                                Overview
                                                            </Link>
                                                            <Link
                                                                className="text-default-500 hover:bg-default-150 flex items-center gap-1.5 rounded px-3 py-1.5 font-medium"
                                                                href="#"
                                                            >
                                                                <LuSquarePen className="size-3" />
                                                                Edit
                                                            </Link>
                                                            <Link
                                                                className="text-default-500 hover:bg-default-150 flex items-center gap-1.5 rounded px-3 py-1.5 font-medium"
                                                                href="#"
                                                            >
                                                                <LuTrash2 className="size-3" />
                                                                Delete
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="card-footer">
                        <p className="text-default-500 text-sm">
                            Showing <b>07</b> of <b>19</b> Results
                        </p>
                        <nav
                            className="flex items-center gap-2"
                            aria-label="Pagination"
                        >
                            <button
                                type="button"
                                className="btn btn-sm border-default-200 text-default-600 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary"
                            >
                                <LuChevronLeft className="me-1 size-4" /> Prev
                            </button>

                            <button
                                type="button"
                                className="btn border-default-200 text-default-600 size-7.5 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary"
                            >
                                1
                            </button>

                            <button
                                type="button"
                                className="btn size-7.5 bg-primary text-white"
                            >
                                2
                            </button>

                            <button
                                type="button"
                                className="btn border-default-200 text-default-600 size-7.5 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary"
                            >
                                3
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm border-default-200 text-default-600 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary"
                            >
                                Next
                                <LuChevronRight className="ms-1 size-4" />
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
