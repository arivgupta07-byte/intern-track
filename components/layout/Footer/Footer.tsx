import React from 'react'


function Footer() {
    return (
        <footer className="bg-black text-white py-8 mt-10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold">Intern Track</h2>
                    <p className="text-gray-400 text-sm">
                        Track your internship applications efficiently.
                    </p>
                </div>

                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#">Dashboard</a>
                    <a href="#">Applications</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                </div>

                <p className="text-sm text-gray-400 mt-4 md:mt-0">
                    © 2026 Intern Track
                </p>
            </div>
        </footer>
    );
}

export default Footer;