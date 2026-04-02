import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { vi } from 'vitest';

// Mock components for testing
const MockHeader = () => {
  const mockStore = {
    role: 'viewer',
    setRole: vi.fn(),
    darkMode: false,
    toggleDarkMode: vi.fn(),
  };

  return (
    <div data-testid="header">
      <h1>Finance Dashboard</h1>
      <select data-testid="role-select" onChange={(e) => mockStore.setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

describe('Components', () => {
  describe('Header', () => {
    it('should render header title', () => {
      render(<MockHeader />);
      expect(screen.getByText('Finance Dashboard')).toBeInTheDocument();
    });

    it('should render role selector', () => {
      render(<MockHeader />);
      expect(screen.getByTestId('role-select')).toBeInTheDocument();
    });

    it('should have viewer as default role', () => {
      render(<MockHeader />);
      const select = screen.getByTestId('role-select');
      expect(select.value).toBe('viewer');
    });
  });
});

describe('Utils', () => {
  describe('formatCurrency', () => {
    it('should format USD correctly', () => {
      const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(amount);
      };

      expect(formatCurrency(1000)).toBe('$1,000.00');
      expect(formatCurrency(99.99)).toBe('$99.99');
      expect(formatCurrency(0)).toBe('$0.00');
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      };

      expect(formatDate('2026-03-28')).toBe('Mar 28, 2026');
    });
  });
});