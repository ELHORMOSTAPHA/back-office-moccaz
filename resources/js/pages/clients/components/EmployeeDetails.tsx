import User1 from '@/../assets/images/user/user-1.jpg';
import User2 from '@/../assets/images/user/user-2.jpg';
import User3 from '@/../assets/images/user/user-3.jpg';
import User4 from '@/../assets/images/user/user-4.jpg';
import { Link } from '@inertiajs/react';

import {
    LuChevronLeft,
    LuChevronRight,
    LuEye,
    LuPlus,
    LuSquarePen,
    LuTrash2,
} from 'react-icons/lu';

type Employee = {
    id: string;
    name: string;
    image: string;
    designation: string;
    email: string;
    phone: string;
    location: string;
    experience: string;
    joiningDate: string;
};

const employees: Employee[] = [
    {
        id: '#TWE1001528',
        name: 'Willie Torres',
        image: User1,
        designation: 'Nuxt JS Developer',
        email: 'willie@tailwick.com',
        phone: '070 3715 3689',
        location: 'United States',
        experience: '3 Year',
        joiningDate: '05 Feb, 2020',
    },
    {
        id: '#TWE1001524',
        name: 'Patricia Garcia',
        image: User2,
        designation: 'ASP.Net Developer',
        email: 'PatriciaJGarcia@tailwick.com',
        phone: '077 7317 7572',
        location: 'Brazil',
        experience: '0.5 Year',
        joiningDate: '12 Aug, 2023',
    },
    {
        id: '#TWE1001506',
        name: 'Tonya Johnson',
        image: User3,
        designation: 'Project Manager',
        email: 'TonyaEJohnson@tailwick.com',
        phone: '079 2383 2340',
        location: 'Denmark',
        experience: '0 Year',
        joiningDate: '11 Nov, 2023',
    },
    {
        id: '#TWE1001502',
        name: 'Jose White',
        image: User4,
        designation: 'React Developer',
        email: 'ameida@tailwick.com',
        phone: '03476 56 14 12',
        location: 'Philippines',
        experience: '1.5 Year',
        joiningDate: '09 Jun, 2022',
    },
    {
        id: '#TWE1001503',
        name: 'Juliette Fecteau',
        image: User1,
        designation: 'Sr. Angular Developer',
        email: 'JulietteFecteau@tailwick.com',
        phone: '07231 96 25 88',
        location: 'Belgium',
        experience: '1.9 Year',
        joiningDate: '11 May, 2021',
    },
    {
        id: '#TWE1001504',
        name: 'Jonas Frederiksen',
        image: User2,
        designation: 'Team Leader',
        email: 'jonas@tailwick.com',
        phone: '61 53 62 05',
        location: 'France',
        experience: '2.9 Year',
        joiningDate: '18 Jan, 2019',
    },
    {
        id: '#TWE1001505',
        name: 'Kim Broberg',
        image: User4,
        designation: 'UI / UX Designer',
        email: 'KimBroberg@tailwick.com',
        phone: '040 382 2096',
        location: 'Finland',
        experience: '1.2 Year',
        joiningDate: '23 April, 2021',
    },
];

const EmployeeDetails = () => {
    return (
        <div className="card">
            <div className="card-header flex items-center justify-between">
                <h6 className="card-title">Employee ({employees.length})</h6>
                <button className="btn btn-sm flex items-center gap-1 bg-primary text-white">
                    <LuPlus className="size-4" /> Add Employee
                </button>
            </div>

            <div className="flex flex-col">
                <div className="overflow-x-auto">
                    <div className="inline-block min-w-full align-middle">
                        <div className="overflow-hidden">
                            <table className="divide-default-200 min-w-full divide-y">
                                <thead className="bg-default-100 font-normal whitespace-nowrap">
                                    <tr className="text-default-800 text-sm">
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Employee ID
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Name
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Designation
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Email Id
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Phone Number
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Location
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Experience
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Joining Date
                                        </th>
                                        <th className="px-3.5 py-3 text-start font-medium">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-default-200 divide-y">
                                    {employees.map((emp) => (
                                        <tr
                                            key={emp.id}
                                            className="text-default-800 font-normal whitespace-nowrap"
                                        >
                                            <td className="px-3.5 py-3 text-sm text-primary">
                                                {emp.id}
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                <Link
                                                    href="#"
                                                    className="flex items-center gap-3"
                                                >
                                                    <img
                                                        src={emp.image}
                                                        alt={emp.name}
                                                        className="h-6 rounded-full"
                                                        width={24}
                                                    />
                                                    <h6 className="text-heading font-medium">
                                                        {emp.name}
                                                    </h6>
                                                </Link>
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                {emp.designation}
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                {emp.email}
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                {emp.phone}
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                {emp.location}
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                {emp.experience}
                                            </td>
                                            <td className="px-3.5 py-3 text-sm">
                                                {emp.joiningDate}
                                            </td>
                                            <td className="px-3.5 py-3">
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        className="bg-default-200 text-default-600 flex size-8 items-center justify-center rounded-md transition-all hover:bg-primary/10 hover:text-primary"
                                                        href="#"
                                                    >
                                                        <LuEye className="size-3" />
                                                    </Link>
                                                    <Link
                                                        className="bg-default-200 text-default-600 flex size-8 items-center justify-center rounded-md transition-all hover:bg-primary/10 hover:text-primary"
                                                        href="#"
                                                        aria-haspopup="dialog"
                                                        aria-expanded="false"
                                                        aria-controls="employeeEdit"
                                                        data-hs-overlay="#employeeEdit"
                                                    >
                                                        <LuSquarePen className="size-4" />
                                                    </Link>
                                                    <Link
                                                        className="bg-default-200 text-default-600 flex size-8 items-center justify-center rounded-md transition-all hover:bg-primary/10 hover:text-primary"
                                                        href="#"
                                                        aria-haspopup="dialog"
                                                        aria-expanded="false"
                                                        aria-controls="employeeDelete"
                                                        data-hs-overlay="#employeeDelete"
                                                    >
                                                        <LuTrash2 className="size-4" />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="card-footer flex items-center justify-between">
                    <p className="text-default-500 text-sm">
                        Showing <b>{employees.length}</b> of <b>38</b> Results
                    </p>
                    <nav
                        className="flex items-center gap-2"
                        aria-label="Pagination"
                    >
                        <button className="btn btn-sm border-default-200 text-default-600 flex items-center gap-1 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary">
                            <LuChevronLeft className="size-4" /> Prev
                        </button>
                        <button className="btn border-default-200 text-default-600 size-7.5 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary">
                            1
                        </button>
                        <button className="btn size-7.5 bg-primary text-white">
                            2
                        </button>
                        <button className="btn border-default-200 text-default-600 size-7.5 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary">
                            3
                        </button>
                        <button className="btn btn-sm border-default-200 text-default-600 flex items-center gap-1 border bg-transparent hover:border-primary/10 hover:bg-primary/10 hover:text-primary">
                            Next <LuChevronRight className="size-4" />
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetails;
