import React from 'react'
import Navbar from "@/components/layout/Navbar/Navbar";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import ApplicationsGrid from "@/components/dashboard/ApplicationsGrid";
import type { Application } from "@/types/application";
import Footer from "@/components/layout/Footer/Footer";



const Page = () => {
    const applications:Application [] = [
        {
            id: 1,
            company: "Google",
            role: "Software Engineer Intern",
            location: "Bangalore, India",
            workMode: "Hybrid",
            salary: "₹80,000/month",
            status: "Interview",
            appliedDate: "2026-07-02",
            deadline: "2026-07-10",
            logo: "/public/google-logo.webp",
            bookmarked: true,
        },
        {
            id: 2,
            company: "Microsoft",
            role: "Frontend Developer Intern",
            location: "Hyderabad, India",
            workMode: "Remote",
            salary: "₹70,000/month",
            status: "Applied",
            appliedDate: "2026-07-01",
            deadline: "2026-07-12",
            logo: "/logos/microsoft.png",
            bookmarked: false,
        },
        {
            id: 3,
            company: "Amazon",
            role: "SDE Intern",
            location: "Bangalore, India",
            workMode: "On-site",
            salary: "₹90,000/month",
            status: "OA",
            appliedDate: "2026-06-30",
            deadline: "2026-07-08",
            logo: "/logos/amazon.png",
            bookmarked: true,
        },
        {
            id: 4,
            company: "Adobe",
            role: "Frontend Engineer Intern",
            location: "Noida, India",
            workMode: "Hybrid",
            salary: "₹75,000/month",
            status: "Rejected",
            appliedDate: "2026-06-28",
            deadline: "2026-07-05",
            logo: "/logos/adobe.png",
            bookmarked: false,
        },
        {
            id: 5,
            company: "Atlassian",
            role: "Software Engineer Intern",
            location: "Remote",
            workMode: "Remote",
            salary: "₹85,000/month",
            status: "Offer",
            appliedDate: "2026-06-25",
            deadline: "2026-07-15",
            logo: "/logos/atlassian.png",
            bookmarked: true,
        },
        {
            id: 6,
            company: "Flipkart",
            role: "Backend Developer Intern",
            location: "Bangalore, India",
            workMode: "Hybrid",
            salary: "₹65,000/month",
            status: "Applied",
            appliedDate: "2026-07-03",
            deadline: "2026-07-14",
            logo: "/logos/flipkart.png",
            bookmarked: false,
        },
    ];
    return (
        <div>

            <Navbar/>
            <div className="flex bg-gray-100 rounded-lg shadow-lg">

                <Sidebar/>
                <ApplicationsGrid applications={applications}/>
            </div>

            <Footer/>
        </div>
    )
}
export default Page

