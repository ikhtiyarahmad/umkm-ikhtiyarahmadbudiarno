import React from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Sidebar } from './Sidebar';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <header className="h-16 border-b bg-background/80 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu size={20} />
              </Button>
            }
          />
          <SheetContent side="left" className="p-0 w-72">
            <Sidebar onClose={() => setIsMobileMenuOpen(false)} />
          </SheetContent>
        </Sheet>
        
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Cari fitur atau produk..." 
            className="pl-10 bg-accent/30 border-none focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
        </Button>
        
        <div className="h-8 w-[1px] bg-border mx-2 hidden sm:block" />
        
        <Button variant="ghost" className="gap-2 px-2 lg:px-4">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
            IA
          </div>
          <div className="text-left hidden lg:block">
            <p className="text-sm font-semibold leading-none">Ikhtiyar Ahmad</p>
            <p className="text-[10px] text-muted-foreground mt-1">Owner Toko</p>
          </div>
        </Button>
      </div>
    </header>
  );
}
