import React from 'react'
import { BriefcaseBusiness } from "lucide-react";
import { Search } from 'lucide-react';
import { LayoutDashboard } from "lucide-react";
import { Bell } from "lucide-react";
import Link from "next/link";
import { Settings } from 'lucide-react';
import { CircleUserRound } from 'lucide-react';

const Navbar = () => {
    return (

        <div className="w-full  bg-black text-white h-20 px-8 flex justify-between items-center shadow-lg">

            <div className="flex gap-3 items-center cursor-pointer">

                <BriefcaseBusiness className="w-8 h-8 text-blue-500" />
                <div className="text-3xl font-bold tracking-wide">
                    Intern Track
                </div>

            </div>

            <div className="flex gap-8 items-center text-gray-300">

                <button className="hover:text-white transition duration-200">
                    Opportunities
                </button>

                <button className="hover:text-white transition duration-200">
                    Messages
                </button>

                <button className="hover:text-white transition duration-200">
                    About Us
                </button>

            </div>

            <div className="flex items-center">

                <input
                    type="text"
                    placeholder="Search applications..."
                    className="bg-gray-100 text-black placeholder-gray-500 w-96 h-10 px-4 rounded-l-full outline-none focus:ring-2 focus:ring-blue-500"
                />

                <Search className="bg-blue-500 hover:bg-blue-600 transition p-2 h-10 w-10 rounded-r-full cursor-pointer" />

            </div>

            <div className="flex gap-4 items-center">

                <div className="bg-gray-800 hover:bg-gray-700 rounded-full p-2 cursor-pointer transition">
                    <Bell />
                </div>

                <button className="font-medium hover:text-blue-400 transition">
                    Ariv
                </button>

                <div className="bg-gray-800 hover:bg-gray-700 rounded-full p-2 cursor-pointer transition">
                    <CircleUserRound />
                </div>

                <div className="bg-gray-800 hover:bg-gray-700 rounded-full p-2 cursor-pointer transition">
                    <Settings />
                </div>

            </div>

        </div>

    )
}

export default Navbar
