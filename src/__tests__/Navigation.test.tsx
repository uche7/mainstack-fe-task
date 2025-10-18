import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navigation from '@/components/Navigation';

describe('Navigation Component', () => {
  it('renders the logo', () => {
    render(<Navigation />);
    // Check if the Mainstack logo is present (there should be multiple - mobile and desktop)
    const logos = screen.getAllByAltText('Mainstack Logo');
    expect(logos.length).toBeGreaterThan(0);
  });

  it('renders navigation menu items', () => {
    render(<Navigation />);
    const menuItems = ['Home', 'Analytics', 'Revenue', 'CRM', 'Apps'];
    menuItems.forEach(item => {
      expect(screen.getAllByText(item)[0]).toBeInTheDocument();
    });
  });

  it('highlights the active menu item', () => {
    render(<Navigation />);
    const revenueButtons = screen.getAllByText('Revenue');
    const activeRevenueButton = revenueButtons.find(button => 
      button.closest('button')?.classList.contains('bg-black')
    );
    expect(activeRevenueButton).toBeInTheDocument();
  });

  it('renders user profile and action icons', () => {
    render(<Navigation />);
    // Check for user profile initials
    expect(screen.getByText('OJ')).toBeInTheDocument();
  });
});
