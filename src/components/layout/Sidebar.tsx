import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  History, 
  Store,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Package, label: 'Kelola Produk', path: '/products' },
  { icon: ShoppingCart, label: 'Kasir / PoS', path: '/pos' },
  { icon: History, label: 'Riwayat Transaksi', path: '/transactions' },
];

export function Sidebar({ className, onClose }: { className?: string; onClose?: () => void }) {
  return (
    <div className={cn("flex flex-col h-full bg-card border-r", className)}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
          <Store size={24} />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">UMKM Maju</h1>
          <p className="text-xs text-muted-foreground">Solusi Bisnis Anda</p>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" className="ml-auto lg:hidden" onClick={onClose}>
            <X size={20} />
          </Button>
        )}
      </div>
      
      <Separator />
      
      <ScrollArea className="flex-1 px-4 py-6">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "hover:bg-accent text-muted-foreground hover:text-accent-foreground"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-transform duration-200 group-hover:scale-110"
              )} />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </ScrollArea>
      
      <div className="p-4 mt-auto">
        <div className="bg-accent/50 rounded-xl p-4 border border-border/50">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Status Toko</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">Toko Buka</span>
          </div>
        </div>
      </div>
    </div>
  );
}
