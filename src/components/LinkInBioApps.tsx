'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Icons } from '@/components/ui/Icon';

const LinkInBioApps: React.FC = () => {
  const apps = [
    {
      name: 'Link in Bio',
      description: 'Manage your Link in Bio',
      icon: Icons.LinkInMyBio,
      color: 'bg-purple-500'
    },
    {
      name: 'Store',
      description: 'Manage your Store activities',
      icon: Icons.ShoppingBag,
      color: 'bg-orange-500'
    },
    {
      name: 'Media Kit',
      description: 'Manage your Media Kit',
      icon: Icons.Camera,
      color: 'bg-green-500'
    },
    {
      name: 'Invoicing',
      description: 'Manage your Invoices',
      icon: Icons.FileText,
      color: 'bg-yellow-500'
    },
    {
      name: 'Bookings',
      description: 'Manage your Bookings',
      icon: Icons.Calendar,
      color: 'bg-blue-500'
    }
  ];

  return (
    <Card className="h-fit">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Link in Bio</h3>
        <div className="space-y-4">
          {apps.map((app, index) => {
            const IconComponent = app.icon;
            return (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 ${app.color} rounded-full flex items-center justify-center`}>
                    <IconComponent size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{app.name}</p>
                    <p className="text-xs text-gray-500">{app.description}</p>
                  </div>
                </div>
                <Icons.Info size={16} className="text-gray-400" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default LinkInBioApps;
