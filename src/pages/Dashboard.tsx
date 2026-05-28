import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export default function Dashboard() {
    const email = useAuthStore(state => state.email);
    const logout = useAuthStore(state => state.logout);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); // Limpia el estado de Zustand
        navigate("/"); // Regresa al Login
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                {/* Cabecera del Dashboard */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Panel de Control</h1>
                        <p className="text-gray-500 mt-1">¡Bienvenido de vuelta, <span className="font-semibold text-indigo-600">{email}</span>!</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors"
                    >
                        Cerrar Sesión
                    </button>
                </div>






                {/* Grid de Botones de Navegación */}
                <div className=" grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link to="/calculator">

                        <div className="relative flex flex-col my-6 bg-white shadow-sm border border-slate-200 rounded-lg w-96 p-6">
                            <div className="flex items-center mb-4">
                                <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                                </svg>
                                <h5 className="ml-3 text-slate-800 text-xl font-semibold">
                                    Calculator
                                </h5>
                            </div>
                            <p className="block text-slate-600 leading-normal font-light mb-4">
                                Page of calculator
                            </p>
                            <div>
                            </div>
                        </div>
                    </Link>
                </div>


                <div className=" grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link to="/table">

                        <div className="relative flex flex-col my-6 bg-white shadow-sm border border-slate-200 rounded-lg w-96 p-6">
                            <div className="flex items-center mb-4">
                                <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                                </svg>
                                <h5 className="ml-3 text-slate-800 text-xl font-semibold">
                                    Table
                                </h5>
                            </div>
                            <p className="block text-slate-600 leading-normal font-light mb-4">
                                Page of table
                            </p>
                            <div>
                            </div>
                        </div>
                    </Link>
                </div>



                <div className=" grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link to="/api-search">

                        <div className="relative flex flex-col my-6 bg-white shadow-sm border border-slate-200 rounded-lg w-96 p-6">
                            <div className="flex items-center mb-4">
                                <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                                </svg>
                                <h5 className="ml-3 text-slate-800 text-xl font-semibold">
                                    API PAGE
                                </h5>
                            </div>
                            <p className="block text-slate-600 leading-normal font-light mb-4">
                                Page of API
                            </p>
                            <div>
                            </div>
                        </div>
                    </Link>
                </div>

            </div>
        </div >

    );
}
