/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '../input';

describe('Input', () => {
  describe('renderização básica', () => {
    it('deve renderizar input corretamente', () => {
      render(<Input />);

      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('deve renderizar input como elemento input', () => {
      render(<Input />);

      expect(screen.getByRole('textbox').tagName).toBe('INPUT');
    });

    it('deve aceitar placeholder', () => {
      render(<Input placeholder="Digite aqui..." />);

      expect(screen.getByPlaceholderText('Digite aqui...')).toBeInTheDocument();
    });

    it('deve aceitar valor inicial', () => {
      render(<Input value="Test value" onChange={() => {}} />);

      expect(screen.getByDisplayValue('Test value')).toBeInTheDocument();
    });
  });

  describe('types', () => {
    it('deve aceitar type text', () => {
      render(<Input type="text" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
    });

    it('deve aceitar type email', () => {
      render(<Input type="email" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    });

    it('deve aceitar type tel', () => {
      render(<Input type="tel" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'tel');
    });
  });

  describe('disabled state', () => {
    it('deve aplicar disabled', () => {
      render(<Input disabled />);

      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
    });

    it('deve aplicar estilos disabled', () => {
      render(<Input disabled />);

      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('disabled:cursor-not-allowed');
      expect(input).toHaveClass('disabled:opacity-50');
    });
  });

  describe('readOnly state', () => {
    it('deve aplicar readOnly', () => {
      render(<Input readOnly />);

      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('readOnly');
    });

    it('deve permitir digitação quando readOnly é false', () => {
      const handleChange = jest.fn();
      render(<Input readOnly={false} onChange={handleChange} />);

      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });

      expect(handleChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('event handlers', () => {
    it('deve chamar onChange ao digitar', () => {
      const handleChange = jest.fn();
      render(<Input onChange={handleChange} />);

      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });

      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: 'test' }),
      }));
    });

    it('deve chamar onFocus ao focar', () => {
      const handleFocus = jest.fn();
      render(<Input onFocus={handleFocus} />);

      fireEvent.focus(screen.getByRole('textbox'));

      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('deve chamar onBlur ao perder foco', () => {
      const handleBlur = jest.fn();
      render(<Input onBlur={handleBlur} />);

      fireEvent.blur(screen.getByRole('textbox'));

      expect(handleBlur).toHaveBeenCalledTimes(1);
    });

    it('deve chamar onKeyDown ao pressionar tecla', () => {
      const handleKeyDown = jest.fn();
      render(<Input onKeyDown={handleKeyDown} />);

      fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });

      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });

    it('deve chamar onKeyUp ao soltar tecla', () => {
      const handleKeyUp = jest.fn();
      render(<Input onKeyUp={handleKeyUp} />);

      fireEvent.keyUp(screen.getByRole('textbox'), { key: 'Enter' });

      expect(handleKeyUp).toHaveBeenCalledTimes(1);
    });
  });

  describe('HTML attributes', () => {
    it('deve aceitar nome', () => {
      render(<Input name="test-input" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('name', 'test-input');
    });

    it('deve aceitar required', () => {
      render(<Input required />);

      expect(screen.getByRole('textbox')).toHaveAttribute('required');
    });

    it('deve aceitar maxLength', () => {
      render(<Input maxLength={50} />);

      expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '50');
    });

    it('deve aceitar minLength', () => {
      render(<Input minLength={5} />);

      expect(screen.getByRole('textbox')).toHaveAttribute('minlength', '5');
    });

    it('deve aceitar pattern', () => {
      render(<Input pattern="[A-Za-z]+" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('pattern', '[A-Za-z]+');
    });

    it('deve aceitar step para números', () => {
      render(<Input type="number" step={0.01} />);

      expect(screen.getByRole('spinbutton')).toHaveAttribute('step', '0.01');
    });

    it('deve aceitar min e max para números', () => {
      render(<Input type="number" min={0} max={100} />);

      const input = screen.getByRole('spinbutton');
      expect(input).toHaveAttribute('min', '0');
      expect(input).toHaveAttribute('max', '100');
    });

    it('deve aceitar autoComplete', () => {
      render(<Input autoComplete="email" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'email');
    });
  });

  describe('className customizada', () => {
    it('deve aplicar className customizada', () => {
      render(<Input className="custom-class" />);

      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-class');
    });

    it('deve combinar className customizada com classes padrão', () => {
      render(<Input className="custom-class" />);

      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-class');
      expect(input).toHaveClass('flex');
      expect(input).toHaveClass('h-10');
      expect(input).toHaveClass('w-full');
    });
  });

  describe('accessibility', () => {
    it('deve aceitar aria-label', () => {
      render(<Input aria-label="Test input" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-label', 'Test input');
    });

    it('deve aceitar aria-labelledby', () => {
      render(<Input aria-labelledby="label-id" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-labelledby', 'label-id');
    });

    it('deve aceitar aria-describedby', () => {
      render(<Input aria-describedby="description" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-describedby', 'description');
    });

    it('deve aceitar aria-invalid', () => {
      render(<Input aria-invalid="true" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });
  });

  describe('value handling', () => {
    it('deve ser um componente controlado', () => {
      const handleChange = jest.fn();
      render(<Input value="initial" onChange={handleChange} />);

      expect(screen.getByDisplayValue('initial')).toBeInTheDocument();

      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'changed' } });

      expect(handleChange).toHaveBeenCalled();
      // O valor não muda porque é controlado
      expect(screen.getByDisplayValue('initial')).toBeInTheDocument();
    });

    it('deve aceitar valor vazio', () => {
      render(<Input value="" onChange={() => {}} />);

      expect(screen.getByDisplayValue('')).toBeInTheDocument();
    });
  });

  describe('focus styles', () => {
    it('deve ter focus ring quando focado', () => {
      render(<Input />);

      const input = screen.getByRole('textbox');
      fireEvent.focus(input);

      expect(input).toHaveClass('focus-visible:outline-none');
      expect(input).toHaveClass('focus-visible:ring-2');
      expect(input).toHaveClass('focus-visible:ring-ring');
      expect(input).toHaveClass('focus-visible:ring-offset-2');
    });
  });
});
