import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className="bg-gray-800 p-4 text-white">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold">
                    BTP Portal
                </Link>
                <div className="space-x-4">
                    <Link href="/dashboard" className="hover:text-gray-300">
                        Dashboard
                    </Link>
                    <Link href="/reports/new" className="hover:text-gray-300">
                        Submit Report
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
