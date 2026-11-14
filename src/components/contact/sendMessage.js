export const CONTACT_EMAIL = 'hacc012000@gmail.com';

export async function sendMessage(form) {
    const fields = new FormData(form);
    const name = fields.get('name').trim();
    const email = fields.get('email').trim();
    const subjectName = name.replace(/[\r\n]+/g, ' ').slice(0, 80);
    const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
            'Origen del mensaje': 'Formulario de contacto · Portafolio de Henry Chiquín',
            'Nombre del remitente': name,
            'Correo para responder': email,
            'Mensaje o propuesta de proyecto': fields.get('project').trim(),
            'Fecha de envío (Guatemala)': new Intl.DateTimeFormat('es-GT', {
                dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Guatemala',
            }).format(new Date()),
            _replyto: email,
            _subject: `[Portafolio Henry Chiquín] Nuevo mensaje de ${subjectName}`,
            _template: 'box',
            _honey: fields.get('_honey') || '',
            _url: window.location.href,
        }),
    });
    const result = await response.json();
    if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error(result.message || 'El servicio no pudo aceptar el mensaje. Intenta de nuevo.');
    }
    return result;
}
