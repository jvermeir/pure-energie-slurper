import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('draws a red circle', () => {
  const { container } = render(<App />);
  expect(container.querySelector('svg circle')).toHaveAttribute('fill', 'red');
});
