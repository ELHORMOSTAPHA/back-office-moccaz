import img from '@/../assets/images/user/user-dummy-img.jpg';
import { LuImagePlus, LuX } from 'react-icons/lu';

const EditEmployeeData = () => {
    return (
        <div
            id="employeeEdit"
            className="hs-overlay pointer-events-none fixed start-0 top-0 z-80 hidden size-full overflow-x-hidden overflow-y-auto"
            role="dialog"
            tabIndex={-1}
            aria-labelledby="employeeEditlabel"
        >
            <div className="hs-overlay-animation-target hs-overlay-open:scale-100 hs-overlay-open:opacity-100 m-3 mx-auto flex min-h-[calc(100%-56px)] max-w-md scale-95 items-center opacity-0 transition-all duration-200 ease-in-out lg:w-full">
                <div className="card border-default-200 pointer-events-auto flex w-full flex-col rounded-xl border shadow-2xs">
                    <div className="card-header">
                        <h3
                            id="employeeEditlabel"
                            className="text-default-800 text-base font-semibold"
                        >
                            Edit Employee Data
                        </h3>

                        <button
                            type="button"
                            aria-label="Close"
                            data-hs-overlay="#employeeEdit"
                        >
                            <span className="sr-only">Close</span>
                            <LuX className="size-5" />
                        </button>
                    </div>

                    <div className="card-body h-160 overflow-y-auto lg:h-full">
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                            <div className="flex justify-center lg:col-span-12">
                                <div className="bg-default-200 relative mx-auto mb-4 size-24 rounded-full shadow-md">
                                    <img
                                        src={img}
                                        alt="Profile"
                                        className="user-profile-image h-full w-full rounded-full object-cover"
                                    />

                                    <div className="bg-default-50 absolute right-0 bottom-0 flex size-8 cursor-pointer items-center justify-center rounded-full shadow-lg">
                                        <input
                                            id="profile-img-file-input"
                                            name="profile-img-file-input"
                                            type="file"
                                            className="hidden"
                                        />
                                        <label
                                            htmlFor="profile-img-file-input"
                                            className="flex h-full w-full cursor-pointer items-center justify-center rounded-full"
                                        >
                                            <LuImagePlus className="text-default-400 size-4" />
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-12">
                                <label
                                    htmlFor="employeeId"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Employee ID
                                </label>
                                <input
                                    type="text"
                                    id="employeeId"
                                    defaultValue="#TWE1001528"
                                    className="form-input"
                                    disabled
                                />
                            </div>

                            <div className="lg:col-span-12">
                                <label
                                    htmlFor="employeeInput"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="employeeInput"
                                    placeholder="Employee name"
                                    defaultValue="Willie Torres"
                                    className="form-input"
                                />
                            </div>

                            <div className="lg:col-span-12">
                                <label
                                    htmlFor="emailInput"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="emailInput"
                                    placeholder="example@tailwick.com"
                                    defaultValue="willie@tailwick.com"
                                    className="form-input"
                                />
                            </div>

                            <div className="lg:col-span-6">
                                <label
                                    htmlFor="phoneNumberInput"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    id="phoneNumberInput"
                                    placeholder="Enter phone number"
                                    defaultValue="070 3715 3689"
                                    className="form-input"
                                />
                            </div>

                            <div className="lg:col-span-6">
                                <label
                                    htmlFor="locationInput"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Location
                                </label>
                                <input
                                    type="text"
                                    id="locationInput"
                                    placeholder="Enter location"
                                    className="form-input"
                                />
                            </div>

                            <div className="lg:col-span-6">
                                <label
                                    htmlFor="joiningDateInput"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Joining Date
                                </label>
                                <input
                                    type="date"
                                    id="joiningDateInput"
                                    defaultValue="05 Feb, 2020"
                                    className="form-input"
                                />
                            </div>

                            <div className="lg:col-span-6">
                                <label
                                    htmlFor="experienceInput"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Experience
                                </label>
                                <input
                                    type="text"
                                    id="experienceInput"
                                    placeholder="0.0"
                                    className="form-input"
                                />
                            </div>

                            <div className="lg:col-span-12">
                                <label
                                    htmlFor="designationSelect"
                                    className="text-default-700 mb-2 block text-sm font-medium"
                                >
                                    Designation
                                </label>
                                <select
                                    id="designationSelect"
                                    className="form-input"
                                >
                                    <option defaultValue="">
                                        Angular Developer
                                    </option>
                                    <option>ASP.Net Developer</option>
                                    <option>NodeJS Developer</option>
                                    <option>Project Manager</option>
                                    <option>React Developer</option>
                                    <option>Team Leader</option>
                                    <option>UI / UX Designer</option>
                                    <option>VueJs Developer</option>
                                    <option>Web Designer</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="card-footer flex justify-end gap-2">
                        <button
                            type="button"
                            className="btn text-danger hover:bg-danger/10 border-0 bg-transparent"
                            data-hs-overlay="#employeeEdit"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            className="btn bg-primary text-white"
                        >
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditEmployeeData;
