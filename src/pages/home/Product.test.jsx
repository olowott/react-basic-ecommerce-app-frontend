import {} from 'react';
import { expect, it, describe, vi } from 'vitest';
import { Product } from './Product';
import { render, screen } from '@testing-library/react';

describe('Product component', () => {
  it('displays the product details correctly', () => {
    const product = {
      id: '6b07d4e7-f540-454e-8a1e-363f25dbae7d',
      image: 'images/products/facial-tissue-2-ply-8-boxes.jpg',
      name: 'Ultra Soft Tissue 2-Ply - 8 Boxes',
      rating: {
        stars: 4,
        count: 99,
      },
      priceCents: 2374,
      keywords: ['kleenex', 'tissues', 'kitchen', 'napkins'],
    };

    const loadCart = vi.fn();

    render(<Product product={product} loadCart={loadCart} />);

    expect(
      screen.getByText('Ultra Soft Tissue 2-Ply - 8 Boxes'),
    ).toBeInTheDocument();

    expect(screen.getByText('$10.90')).toBeInTheDocument();

    expect(screen.getByTestId('product-image')).toHaveAttribute(
      'src',
      'images/products/facial-tissue-2-ply-8-boxes.jpg',
    );
    expect(screen.getByTestId('product-rating-stars-image')).toHaveAttribute(
      'src',
      'images/ratings/rating-45.png',
    );
  });
});
