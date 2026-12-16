import React from 'react';
import { BriefcaseMedical, Home, ListChecks, User } from 'lucide-react';
import { motion } from 'motion/react';
import { MainTab } from '../types/clinic';

interface BottomNavProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

const NAV_ITEMS: {
  id: MainTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'services', label: 'Servicios', icon: BriefcaseMedical },
  { id: 'routine', label: 'Rutina', icon: ListChecks },
  { id: 'profile', label: 'Perfil', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <div className="md:hidden fixed bottom-3 inset-x-4 z-30 pointer-events-none flex justify-center">
      <nav
        aria-label="Navegación móvil"
        className="pointer-events-auto w-full max-w-md glass-card-strong rounded-[26px] px-2 py-1.5 grid grid-cols-4 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[50px] rounded-[20px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#2956A4] dark:text-[#4174CB]'
                  : 'text-[#5F6B80] hover:text-[#111B2C] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floatingNavActivePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-1 inset-y-0.5 rounded-[18px] bg-[#2956A4]/12 dark:bg-[#4174CB]/16"
                />
              )}
              <span className="relative z-10">
                <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.3 : 1.9} />
              </span>
              <span className="relative z-10 text-[10px] font-semibold tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
