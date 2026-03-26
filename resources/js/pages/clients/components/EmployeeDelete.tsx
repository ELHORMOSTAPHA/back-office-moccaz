import deleleImg from '@/../assets/images/delete.png';
import { LuX } from 'react-icons/lu';

const EmployeeDelete = () => {
    return (
        <div
            id="employeeDelete"
            className="hs-overlay pointer-events-none fixed start-0 top-0 z-80 hidden size-full overflow-x-hidden overflow-y-auto"
            role="dialog"
            tabIndex={-1}
            aria-labelledby="employeeDelete-label"
        >
            <div className="hs-overlay-animation-target hs-overlay-open:scale-100 hs-overlay-open:opacity-100 m-3 mx-auto flex min-h-[calc(100%-56px)] scale-95 items-center opacity-0 transition-all duration-200 ease-in-out md:w-sm">
                <div className="card border-default-200 pointer-events-auto relative flex w-full flex-col rounded-xl border px-6 py-8 shadow-2xs">
                    <div className="absolute end-3 top-3">
                        <button
                            type="button"
                            className="text-default-800 size-5"
                            aria-label="Close"
                            data-hs-overlay="#employeeDelete"
                        >
                            <span className="sr-only">Close</span>
                            <LuX className="size-5" />
                        </button>
                    </div>
                    <h3 className="text-default-800 text-center text-base font-semibold">
                        <img
                            src={deleleImg}
                            alt=""
                            className="mx-auto size-12"
                        />
                        <div className="mt-5 text-center">
                            <h5 className="text-default-800 mb-1 text-lg font-semibold">
                                Are you sure?
                            </h5>
                            <p className="text-default-500 text-sm font-normal">
                                Are you certain you want to delete this record?
                            </p>
                            <div className="mt-5 flex justify-center gap-2">
                                <button
                                    className="btn text-danger hover:bg-danger/10 bg-transparent"
                                    aria-label="Close"
                                >
                                    Cancel
                                </button>
                                <button className="btn bg-danger text-white">
                                    Yes,Delete It!
                                </button>
                            </div>
                        </div>
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDelete;
