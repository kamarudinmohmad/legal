import React from 'react';
import { Bell, Search, User, ChevronDown, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 lg:py-4 lg:ml-64">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={onMenuClick}
          >
            <Menu size={20} />
          </Button>

          {/* Search - hide on small mobile */}
          <div className="relative w-64 lg:w-96 hidden sm:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <Input
              type="text"
              placeholder="Search cases, clients, or documents..."
              className="pl-10 bg-slate-50 border-slate-200"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Search button for mobile */}
          <Button variant="ghost" size="sm" className="sm:hidden text-slate-600 hover:bg-slate-100">
            <Search size={20} />
          </Button>

          <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100 relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 text-slate-700 px-2 lg:px-3">
                <div className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center">
                  <User size={16} />
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-sm font-medium">Kamarudin Mohmad Chinki</p>
                  <p className="text-xs text-slate-500">Senior Attorney</p>
                </div>
                <ChevronDown size={16} className="hidden lg:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;