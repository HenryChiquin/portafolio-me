import { sendMessage, CONTACT_EMAIL } from './sendMessage';

beforeEach(() => { global.fetch = jest.fn(); });
afterEach(() => { delete global.fetch; });

function form() {
    const element = document.createElement('form');
    element.innerHTML = '<input name="name" value=" Prueba "><input name="email" value="test@example.com"><textarea name="project">Hola</textarea>';
    return element;
}

test('envía los campos al destinatario configurado y acepta la respuesta del servicio', async () => {
    fetch.mockResolvedValue({ ok: true, json: async () => ({ success: 'true' }) });
    await sendMessage(form());
    expect(fetch.mock.calls[0][0]).toBe(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`);
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toMatchObject({
        'Nombre del remitente': 'Prueba',
        'Correo para responder': 'test@example.com',
        'Mensaje o propuesta de proyecto': 'Hola',
        _replyto: 'test@example.com',
        _subject: '[Portafolio Henry Chiquín] Nuevo mensaje de Prueba',
        _template: 'box',
    });
});

test('no considera éxito una respuesta que rechaza el mensaje aunque sea HTTP 200', async () => {
    fetch.mockResolvedValue({ ok: true, json: async () => ({ success: 'false', message: 'Activa tu correo' }) });
    await expect(sendMessage(form())).rejects.toThrow('Activa tu correo');
});

test('propaga fallos HTTP y de conexión sin declarar éxito', async () => {
    fetch.mockResolvedValueOnce({ ok: false, json: async () => ({ message: 'Servicio no disponible' }) });
    await expect(sendMessage(form())).rejects.toThrow('Servicio no disponible');
    fetch.mockRejectedValueOnce(new Error('Sin conexión'));
    await expect(sendMessage(form())).rejects.toThrow('Sin conexión');
});
