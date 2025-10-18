"use client";

import React, { useState, useEffect, useRef } from "react";
import { Icons } from "@/components/ui/Icon";

const Navigation: React.FC = () => {
  const [appsDropdownOpen, setAppsDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Check if click is outside Apps dropdown
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        !(target as Element).closest("[data-apps-button]")
      ) {
        setAppsDropdownOpen(false);
      }

      // Check if click is outside User dropdown
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(target) &&
        !(target as Element).closest("[data-user-button]")
      ) {
        setUserDropdownOpen(false);
      }

      // Check if click is outside Mobile menu
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(target) &&
        !(target as Element).closest("[data-mobile-menu-button]")
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const menuItems = [
    { label: "Home", icon: Icons.Home, active: false },
    { label: "Analytics", icon: Icons.Analytics, active: false },
    { label: "Revenue", icon: Icons.Revenue, active: true },
    { label: "CRM", icon: Icons.CRM, active: false },
    { label: "Apps", icon: Icons.Apps, active: false, hasDropdown: true },
  ];

  return (
    <nav className="sticky top-0 sm:top-6 z-20 bg-white rounded-full mx-4 sm:mx-6 px-4 sm:px-6 py-3 sm:py-4 border-[2px] border-[#FFFFFF] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <button
            data-mobile-menu-button="true"
            onClick={(e) => {
              e.stopPropagation();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden cursor-pointer"
          >
            <Icons.MainstackLogo size={32} className="text-black" />
          </button>
          <div className="hidden lg:block">
            <Icons.MainstackLogo size={32} className="text-black" />
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.label}
                className="relative"
                ref={item.hasDropdown ? dropdownRef : null}
              >
                <button
                  data-apps-button={item.hasDropdown ? "true" : undefined}
                  className={`flex items-center font-[600] space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 rounded-full transition-colors ${
                    item.hasDropdown ? "cursor-pointer" : ""
                  } ${
                    item.active
                      ? "bg-black text-white"
                      : item.hasDropdown && appsDropdownOpen
                      ? "bg-black text-white"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                    item.hasDropdown && setAppsDropdownOpen(!appsDropdownOpen);
                  }}
                >
                  <IconComponent
                    size={14}
                    className={`lg:w-4 lg:h-4 ${
                      item.hasDropdown && appsDropdownOpen
                        ? "brightness-0 invert"
                        : ""
                    }`}
                  />
                  <span className="text-xs lg:text-sm font-[500]">
                    {item.label}
                  </span>
                  {item.hasDropdown && appsDropdownOpen && (
                    <div className="w-px min-h-[10px] bg-gray-700 mx-2 self-stretch"></div>
                  )}
                  {item.hasDropdown && appsDropdownOpen && (
                    <span className="text-xs lg:text-sm font-medium">
                      Link In Bio
                    </span>
                  )}
                  {item.hasDropdown && appsDropdownOpen && (
                    <Icons.ChevronDown
                      size={14}
                      className={`lg:w-4 lg:h-4 ${
                        appsDropdownOpen ? "brightness-0 invert" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Apps Dropdown */}
                {item.hasDropdown && appsDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4">
                      <div className="rounded-lg group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                            <Icons.LinkInMyBio
                              size={18}
                              className="text-white"
                            />
                          </div>
                          <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                            <p className="text-sm font-bold text-gray-900">
                              Link in Bio
                            </p>
                            <p className="text-xs text-gray-500">
                              Manage your Link in Bio
                            </p>
                          </div>
                        </div>
                        <Icons.ChevronDown
                          size={16}
                          className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                      <div className="rounded-lg group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                            <Icons.Store size={18} className="text-white" />
                          </div>
                          <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                            <p className="text-sm font-bold text-gray-900">
                              Store
                            </p>
                            <p className="text-xs text-gray-500">
                              Manage your Store activities
                            </p>
                          </div>
                        </div>
                        <Icons.ChevronDown
                          size={16}
                          className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                      <div className="rounded-lg group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                            <Icons.MediaKit size={18} className="text-white" />
                          </div>
                          <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                            <p className="text-sm font-bold text-gray-900">
                              Media Kit
                            </p>
                            <p className="text-xs text-gray-500">
                              Manage your Media Kit
                            </p>
                          </div>
                        </div>
                        <Icons.ChevronDown
                          size={16}
                          className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                      <div className="rounded-lg group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                            <Icons.Invoice size={18} className="text-white" />
                          </div>
                          <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                            <p className="text-sm font-bold text-gray-900">
                              Invoicing
                            </p>
                            <p className="text-xs text-gray-500">
                              Manage your Invoices
                            </p>
                          </div>
                        </div>
                        <Icons.ChevronDown
                          size={16}
                          className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                      <div className="rounded-lg group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                            <Icons.MediaKit size={18} className="text-white" />
                          </div>
                          <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                            <p className="text-sm font-bold text-gray-900">
                              Bookings
                            </p>
                            <p className="text-xs text-gray-500">
                              Manage your Bookings
                            </p>
                          </div>
                        </div>
                        <Icons.ChevronDown
                          size={16}
                          className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center space-x-2 lg:space-x-4">
          <button className="p-1 lg:p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Icons.Bell size={18} className="lg:w-5 lg:h-5" />
          </button>
          <button className="p-1 lg:p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Icons.Message size={18} className="lg:w-5 lg:h-5" />
          </button>

          {/* User Profile */}
          <div className="relative" ref={userDropdownRef}>
            <button
              className="flex items-center space-x-2 lg:space-x-3 bg-gray-100 rounded-full px-2 lg:pl-2 lg:pr-3 py-1 lg:py-2 hover:bg-gray-200 transition-colors cursor-pointer"
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            >
              <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gray-700 rounded-full flex items-center justify-center">
                <span className="text-xs lg:text-sm font-[600] text-white">
                  OJ
                </span>
              </div>
              <Icons.Menu size={18} className="text-gray-600 lg:w-5 lg:h-5" />
            </button>

            {/* User Dropdown */}
            {userDropdownOpen && (
              <div className="absolute top-full right-0 mt-6 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-4">
                  {/* User Info */}
                  <div className="flex items-center space-x-3 mb-3 pb-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                      <span className="text-sm font-[600] text-white">OJ</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        Olivier Jones
                      </p>
                      <p className="text-xs text-gray-500">
                        olivierjones@gmail.com
                      </p>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="space-y-1">
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.Settings size={16} className="text-black" />
                      <span className="text-sm text-black">Settings</span>
                    </div>
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.History size={16} className="text-black" />
                      <span className="text-sm text-black">
                        Purchase History
                      </span>
                    </div>
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.Gift size={16} className="text-black" />
                      <span className="text-sm text-black">Refer and Earn</span>
                    </div>
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.Zap size={16} className="text-black" />
                      <span className="text-sm text-black">Integrations</span>
                    </div>
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.Bug size={16} className="text-black" />
                      <span className="text-sm text-black">Report Bug</span>
                    </div>
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.ArrowRightLeft size={16} className="text-black" />
                      <span className="text-sm text-black">Switch Account</span>
                    </div>
                    <div className="group flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <Icons.LogOut size={16} className="text-black" />
                      <span className="text-sm text-black">Sign Out</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Side Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Side Menu */}
          <div
            ref={mobileMenuRef}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <Icons.MainstackLogo size={32} className="text-black" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full cursor-pointer"
                >
                  <Icons.Close size={24} className="text-gray-600" />
                </button>
              </div>

              {/* Menu Items */}
              <div className="space-y-2">
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.label}>
                      <button
                        data-apps-button={item.hasDropdown ? "true" : undefined}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                          item.active
                            ? "bg-black text-white"
                            : item.hasDropdown && appsDropdownOpen
                            ? "bg-black text-white"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item.hasDropdown) {
                            setAppsDropdownOpen(!appsDropdownOpen);
                          } else {
                            setMobileMenuOpen(false);
                          }
                        }}
                      >
                        <div className="flex items-center space-x-3">
                          <IconComponent
                            size={20}
                            className={`${
                              item.hasDropdown && appsDropdownOpen
                                ? "brightness-0 invert"
                                : ""
                            }`}
                          />
                          <span className="font-medium">{item.label}</span>
                        </div>
                        {item.hasDropdown && (
                          <Icons.ChevronDown
                            size={16}
                            className={`transition-transform ${
                              appsDropdownOpen
                                ? "rotate-180 brightness-0 invert"
                                : ""
                            }`}
                          />
                        )}
                      </button>

                      {/* Apps Dropdown in Mobile Menu */}
                      {item.hasDropdown && appsDropdownOpen && (
                        <div className="ml-4 mt-2 max-h-64 overflow-y-auto space-y-2">
                          <div className="group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                                <Icons.LinkInMyBio
                                  size={18}
                                  className="text-white"
                                />
                              </div>
                              <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                                <p className="text-sm font-bold text-gray-900">
                                  Link in Bio
                                </p>
                                <p className="text-xs text-gray-500">
                                  Manage your Link in Bio
                                </p>
                              </div>
                            </div>
                            <Icons.ChevronDown
                              size={16}
                              className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            />
                          </div>

                          <div className="group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                                <Icons.Store size={18} className="text-white" />
                              </div>
                              <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                                <p className="text-sm font-bold text-gray-900">
                                  Store
                                </p>
                                <p className="text-xs text-gray-500">
                                  Sell your products
                                </p>
                              </div>
                            </div>
                            <Icons.ChevronDown
                              size={16}
                              className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            />
                          </div>

                          <div className="group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                                <Icons.MediaKit
                                  size={18}
                                  className="text-white"
                                />
                              </div>
                              <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                                <p className="text-sm font-bold text-gray-900">
                                  Media Kit
                                </p>
                                <p className="text-xs text-gray-500">
                                  Share your media kit
                                </p>
                              </div>
                            </div>
                            <Icons.ChevronDown
                              size={16}
                              className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            />
                          </div>

                          <div className="group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                                <Icons.Invoice
                                  size={18}
                                  className="text-white"
                                />
                              </div>
                              <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                                <p className="text-sm font-bold text-gray-900">
                                  Invoicing
                                </p>
                                <p className="text-xs text-gray-500">
                                  Send invoices
                                </p>
                              </div>
                            </div>
                            <Icons.ChevronDown
                              size={16}
                              className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            />
                          </div>

                          <div className="group flex items-center justify-between p-3 hover:border-[1px] border-gray-200 cursor-pointer transition-colors duration-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 border-[1px] border-gray-200 flex items-center justify-center p-1 rounded-lg">
                                <Icons.MediaKit
                                  size={18}
                                  className="text-white"
                                />
                              </div>
                              <div className="group-hover:translate-x-[-4px] transition-transform duration-200">
                                <p className="text-sm font-bold text-gray-900">
                                  Bookings
                                </p>
                                <p className="text-xs text-gray-500">
                                  Manage your bookings
                                </p>
                              </div>
                            </div>
                            <Icons.ChevronDown
                              size={16}
                              className="text-gray-400 rotate-[-90deg] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
