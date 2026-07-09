import React from "react";
import {
    Bookmark,
    MapPin,
    BriefcaseBusiness,
    IndianRupee,
} from "lucide-react";
import type { Application } from "@/types/application";

type Props = {
    application: Application;
};

function ApplicationCard({ application }: Props) {
    const statusColor = {
        Applied: "bg-blue-100 text-blue-700",
        OA: "bg-yellow-100 text-yellow-700",
        Interview: "bg-green-100 text-green-700",
        Offer: "bg-emerald-100 text-emerald-700",
        Rejected: "bg-red-100 text-red-700",
    };

    return (
        <div className="bg-white rounded-2xl border shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 h-[360px] flex flex-col">

            {/* ================= Header ================= */}

            <div className="flex justify-between items-start">

                <div className="flex gap-4">

                    <img
                        src={application.logo}
                        alt={application.company}
                        className="w-16 h-16 rounded-xl border object-contain bg-gray-50 p-2"
                    />

                    <div className="h-16 flex flex-col justify-center">

                        <h2 className="text-xl font-bold leading-tight">
                            {application.company}
                        </h2>

                        <p className="text-gray-600 text-sm">
                            {application.role}
                        </p>

                    </div>

                </div>

                <button className="rounded-full p-2 hover:bg-gray-100 transition">
                    <Bookmark
                        size={20}
                        className="text-gray-700"
                        fill={application.bookmarked ? "currentColor" : "none"}
                    />
                </button>

            </div>

            {/* ================= Details ================= */}

            <div className="mt-6 space-y-3">

                <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={17} />
                    <span>{application.location}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                    <BriefcaseBusiness size={17} />
                    <span>{application.workMode}</span>
                </div>

                <div className="flex items-center gap-2 font-semibold text-lg">
                    <IndianRupee size={17} />
                    <span>{application.salary}</span>
                </div>

            </div>

            {/* Push everything below to bottom */}

            <div className="mt-auto">

                <div className="flex justify-between items-center mb-4">

          <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                  statusColor[
                      application.status as keyof typeof statusColor
                      ] ?? "bg-gray-100 text-gray-700"
              }`}
          >
            {application.status}
          </span>

                    <p className="text-xs text-gray-500">
                        Deadline: {application.deadline}
                    </p>

                </div>

                <button className="w-full rounded-lg bg-black text-white py-2.5 font-medium hover:bg-gray-800 transition">
                    View Details
                </button>

            </div>

        </div>
    );
}

export default ApplicationCard;