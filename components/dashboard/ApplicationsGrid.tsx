import React from "react";
import type { Application } from "@/types/application";
import ApplicationCard from "@/components/dashboard/ApplicationCard";

type Props = {
    applications: Application[];
};

const ApplicationsGrid = ({ applications }: Props) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
            {applications.map((application) => (
                <ApplicationCard
                    key={application.id}
                    application={application}
                />
            ))}
        </div>
    );
};

export default ApplicationsGrid;