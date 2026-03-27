/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../button';

describe('Button', () => {
  describe('renderização básica', () => {
    it('deve renderizar botão com texto', () => {
      render(<Button>Click me</Button>);

      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('deve renderizar botão como elemento button por padrão', () => {
      render(<Button>Test</Button>);

      expect(screen.getByRole('button').tagName).toBe('BUTTON');
    });

    it('deve renderizar children corretamente', () => {
      render(<Button>Test Button</Button>);

      expect(screen.getByText('Test Button')).toBeInTheDocument();
    });
  });

  describe('variants', () => {
    it('deve aplicar variante default', () => {
      render(<Button variant="default">Default</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-primary');
      expect(button).toHaveClass('text-primary-foreground');
    });

    it('deve aplicar variante destructive', () => {
      render(<Button variant="destructive">Destructive</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-destructive');
      expect(button).toHaveClass('text-destructive-foreground');
    });

    it('deve aplicar variante outline', () => {
      render(<Button variant="outline">Outline</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('border');
      expect(button).toHaveClass('border-input');
      expect(button).toHaveClass('bg-background');
    });

    it('deve aplicar variante secondary', () => {
      render(<Button variant="secondary">Secondary</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-secondary');
      expect(button).toHaveClass('text-secondary-foreground');
    });

    it('deve aplicar variante ghost', () => {
      render(<Button variant="ghost">Ghost</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('hover:bg-accent');
      expect(button).toHaveClass('hover:text-accent-foreground');
    });

    it('deve aplicar variante link', () => {
      render(<Button variant="link">Link</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-primary');
      expect(button).toHaveClass('underline-offset-4');
      expect(button).toHaveClass('hover:underline');
    });
  });

  describe('sizes', () => {
    it('deve aplicar tamanho default', () => {
      render(<Button size="default">Default</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-10');
      expect(button).toHaveClass('px-4');
      expect(button).toHaveClass('py-2');
    });

    it('deve aplicar tamanho sm', () => {
      render(<Button size="sm">Small</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-9');
      expect(button).toHaveClass('px-3');
    });

    it('deve aplicar tamanho lg', () => {
      render(<Button size="lg">Large</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-11');
      expect(button).toHaveClass('px-8');
    });

    it('deve aplicar tamanho icon', () => {
      render(<Button size="icon">📷</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-10');
      expect(button).toHaveClass('w-10');
    });
  });

  describe('disabled state', () => {
    it('deve aplicar estilos disabled', () => {
      render(<Button disabled>Disabled</Button>);

      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveClass('disabled:pointer-events-none');
      expect(button).toHaveClass('disabled:opacity-50');
    });

    it('não deve disparar onClick quando disabled', () => {
      const handleClick = jest.fn();
      render(<Button disabled onClick={handleClick}>Disabled</Button>);

      fireEvent.click(screen.getByRole('button'));

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('event handlers', () => {
    it('deve chamar onClick ao clicar', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);

      fireEvent.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('asChild prop', () => {
    it('deve renderizar como child element quando asChild é true', () => {
      render(
        <Button asChild>
          <a href="#link">Link</a>
        </Button>
      );

      expect(screen.getByRole('link')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('deve passar props para o child element', () => {
      const handleClick = jest.fn();
      render(
        <Button asChild onClick={handleClick}>
          <a href="#link">Link</a>
        </Button>
      );

      fireEvent.click(screen.getByRole('link'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('className customizada', () => {
    it('deve aplicar className customizada', () => {
      render(<Button className="custom-class">Test</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });

    it('deve combinar className customizada com classes padrão', () => {
      render(<Button className="custom-class">Test</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
      expect(button).toHaveClass('inline-flex');
      expect(button).toHaveClass('items-center');
    });
  });

  describe('accessibility', () => {
    it('deve aceitar aria-label', () => {
      render(<Button aria-label="Custom label">Test</Button>);

      expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Custom label');
    });

    it('deve aceitar aria-describedby', () => {
      render(<Button aria-describedby="description">Test</Button>);

      expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', 'description');
    });
  });

  describe('focus styles', () => {
    it('deve ter focus ring quando focado', () => {
      render(<Button>Test</Button>);

      const button = screen.getByRole('button');
      fireEvent.focus(button);

      expect(button).toHaveClass('focus-visible:outline-none');
      expect(button).toHaveClass('focus-visible:ring-2');
      expect(button).toHaveClass('focus-visible:ring-ring');
      expect(button).toHaveClass('focus-visible:ring-offset-2');
    });
  });
});
