import { Button } from "flowbite-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="mb-4 text-5xl font-extrabold tracking-tight leading-none text-blue-600 md:text-6xl lg:text-7xl dark:text-blue-500">
        CarbonSight
      </h1>
      <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">
        Aplikasi pemantau intensitas emisi karbon dan bauran energi (Generation Mix) di seluruh wilayah Britania Raya secara real-time. 
        Dibuat untuk memenuhi Projek Penilaian Sumatif Tengah Semester Genap.
      </p>
      
      <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
        {/* Tombol ini menggunakan as={Link} dan to="/dashboard" untuk mendemonstrasikan fungsi Router */}
        <Button as={Link} to="/dashboard" color="info" size="xl">
          Mulai Pantau Dashboard
          <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
          </svg>
        </Button>
      </div>
    </div>
  );
}