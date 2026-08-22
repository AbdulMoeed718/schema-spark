import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Home from '../app/page';

// Mock ReactFlow because jsdom lacks canvas/layout measurement APIs
vi.mock('reactflow', () => ({
  __esModule: true,
  default: () => <div data-testid="rf-mock">ReactFlow Canvas</div>,
  Background: () => <div />,
  Controls: () => <div />,
  Handle: () => <div />,
  Position: { Top: 'top', Bottom: 'bottom' },
}));

// This automatically unmounts the component after each test so they don't overlap!
afterEach(cleanup);

describe('SchemaSpark Home Page', () => {
  it('renders the header title correctly', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { name: /SchemaSpark/i });
    expect(heading).toBeDefined();
  });

  it('renders the prompt input field and generate button', () => {
    render(<Home />);
    const input = screen.getByRole('textbox', { name: /Describe your database architecture/i });
    const button = screen.getByRole('button', { name: /Generate Schema/i });

    expect(input).toBeDefined();
    expect(button).toBeDefined();
  });
});