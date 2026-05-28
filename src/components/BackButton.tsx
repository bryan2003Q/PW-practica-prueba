import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  to?: string;
  label?: string;
}

export function BackButton({ to = "/dashboard", label = "Volver al Dashboard" }: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <button 
      type="button"
      onClick={() => navigate(to)}
      className="text-indigo-600 hover:text-indigo-800 font-medium mb-6 flex items-center transition-colors bg-transparent border-none cursor-pointer p-0"
    >
      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      {label}
    </button>
  );
}
