// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders GolangciGujiya title', () => {
    render(<App />);
    const titleElement = screen.getByText(/GolangciGujiya/i);
    expect(titleElement).toBeInTheDocument();
});
