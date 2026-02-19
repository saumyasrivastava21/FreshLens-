import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, User, LogOut } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export const Navbar = () => {
  const { isDark, toggleTheme } = useThemeStore();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const isAuthPage = location.pathname === '/auth' || location.pathname === '/';

  if (isAuthPage) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
            FreshLens
          </div>
        </Link>

        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-accent"
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowDropdown(!showDropdown)}
              className="hover:bg-accent"
            >
              <User className="h-5 w-5" />
            </Button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border bg-card shadow-lg">
                <div className="p-2">
                  <div className="px-3 py-2 text-sm font-medium">John Doe</div>
                  <div className="px-3 py-1 text-xs text-muted-foreground">john@example.com</div>
                  <div className="mt-2 border-t border-border">
                    <button className="flex w-full items-center space-x-2 px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors">
                      <LogOut className="h-4 w-4" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

