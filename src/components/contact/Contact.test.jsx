import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { sendMessage } from './sendMessage';
import Contact from './Contact';

jest.mock('./sendMessage', () => ({ CONTACT_EMAIL: 'hacc012000@gmail.com', sendMessage: jest.fn() }));

const fillForm = () => {
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Prueba' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Mensaje / Proyecto'), { target: { value: 'Mensaje de prueba' } });
    return screen.getByRole('button', { name: 'Enviar' }).closest('form');
};

beforeEach(() => jest.clearAllMocks());

test('espera la respuesta, bloquea envíos duplicados y limpia al tener éxito', async () => {
    let resolve;
    sendMessage.mockReturnValue(new Promise(done => { resolve = done; }));
    render(<Contact />);
    const form = fillForm();
    fireEvent.submit(form);
    expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled();
    expect(screen.getByLabelText('Nombre')).toHaveValue('Prueba');
    fireEvent.submit(form);
    expect(sendMessage).toHaveBeenCalledTimes(1);
    resolve({ status: 200 });
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Mensaje enviado al servicio de correo'));
    expect(screen.getByLabelText('Nombre')).toHaveValue('');
});

test('conserva los datos al fallar y permite reintentar', async () => {
    sendMessage.mockRejectedValue(new Error('Network error'));
    render(<Contact />);
    fireEvent.submit(fillForm());
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('No se pudo enviar'));
    expect(screen.getByLabelText('Nombre')).toHaveValue('Prueba');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled();
});

test('rechaza campos vacíos o con solo espacios', () => {
    render(<Contact />);
    const form = fillForm();
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: '   ' } });
    fireEvent.submit(form);
    expect(sendMessage).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent('Completa todos los campos');
});

