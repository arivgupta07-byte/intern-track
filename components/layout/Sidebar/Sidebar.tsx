import React from 'react'

function Sidebar() {
    return (
        <aside className="w-72 border border-gray-300 rounded-lg shadow-md p-6 bg-white">

            <h2 className="text-xl font-semibold mb-4">Filters</h2>

            <hr className="mb-6" />

            <div className="flex flex-col gap-8">

                {/* Status */}
                <div>
                    <h2 className="font-semibold text-lg mb-3">Status</h2>

                    <div className="flex flex-col gap-3">

                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            OA
                        </label>

                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            Interview
                        </label>

                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            Rejected
                        </label>

                    </div>
                </div>

                {/* Location */}
                <div>
                    <h2 className="font-semibold text-lg mb-3">Location</h2>

                    <div className="flex flex-col gap-3">

                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            Remote
                        </label>

                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            Hybrid
                        </label>

                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            On-site
                        </label>

                    </div>
                </div>

                {/* Salary */}
                <div>
                    <h2 className="font-semibold text-lg mb-3">Salary</h2>

                    <div className="flex flex-col gap-3">

                        <label className="flex items-center gap-2">
                            <input type="radio" name="salary" />
                            ₹1k - ₹2k
                        </label>

                        <label className="flex items-center gap-2">
                            <input type="radio" name="salary" />
                            ₹3k - ₹4k
                        </label>

                        <label className="flex items-center gap-2">
                            <input type="radio" name="salary" />
                            ₹5k - ₹6k
                        </label>

                    </div>
                </div>

                {/* Date */}
                <div>
                    <h2 className="font-semibold text-lg mb-3">Date</h2>

                    <select className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500">

                        <option>Today</option>
                        <option>This Week</option>
                        <option>This Month</option>

                    </select>
                </div>

            </div>

        </aside>
    )
}

export default Sidebar