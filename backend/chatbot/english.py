"""Deterministic English localisation; restaurant facts remain in the original JSON."""
import re
from chatbot.respuestas import cargar_json

WORDS = {
    'opening hours':'horarios', 'hours':'horarios', 'open':'abre', 'closed':'cerrado',
    'allergens':'alergenos', 'allergy':'alergia', 'allergies':'alergias', 'vegetarian':'vegetariano', 'vegan':'vegano',
    'services':'servicios', 'takeaway':'comida para llevar', 'card':'tarjeta', 'cash':'efectivo', 'terrace':'terraza',
    'history':'historia', 'story':'historia', 'pets':'mascotas', 'dogs':'perros', 'dog':'perro',
    'cancellation':'cancelacion', 'location':'ubicacion', 'where':'donde', 'contact':'contacto', 'groups':'grupos',
    'frequently asked questions':'preguntas frecuentes', 'faq':'preguntas frecuentes', 'price':'precio', 'cost':'cuesta',
    'ingredients':'ingredientes', 'desserts':'postres', 'drinks':'bebidas', 'starters':'entrantes',
    'children’s menu':'menu infantil', "children's menu":'menu infantil', 'daily menu':'menu del dia',
    'book a table':'reservar mesa', 'reservation':'reserva', 'reserve':'reservar', 'booking':'reserva',
}

def query_es(text):
    data = cargar_json('english.json') or {}
    aliases = dict(WORDS)
    for category in (cargar_json('menu.json') or {}).get('carta', []):
        for dish in category['platos']:
            name = dish['nombre']
            if name in data:
                aliases[data[name].lower()] = name
    pattern = r'(?<!\w)(?:' + '|'.join(re.escape(k) for k in sorted(aliases,key=len,reverse=True)) + r')(?!\w)'
    return re.sub(pattern, lambda m: aliases[m.group().lower()], text, flags=re.I)

PHRASES = {
    'Día de descanso del personal':'Staff rest day', 'La información sobre alérgenos es orientativa para este proyecto de demostración. Los datos no garantizan ausencia de contaminación cruzada ni sustituyen la consulta con el personal del restaurante.':'Allergen information is indicative for this demonstration. Absence of cross-contamination cannot be guaranteed; always consult restaurant staff.',
    'aceptamos reservas:':'we accept bookings:', 'estamos cerrados.':'we are closed.', 'Lo sentimos, los':'Sorry, on', 'Por favor, elige otro día.':'Please choose another day.', ' y de ':' and from ', ' de enero de ':' January ', ' de febrero de ':' February ', ' de marzo de ':' March ', ' de abril de ':' April ', ' de mayo de ':' May ', ' de junio de ':' June ', ' de julio de ':' July ', ' de agosto de ':' August ', ' de septiembre de ':' September ', ' de octubre de ':' October ', ' de noviembre de ':' November ', ' de diciembre de ':' December ',

    'Modo limitado':'Limited mode', 'el asistente de IA no está disponible ahora mismo.':'the AI assistant is currently unavailable.',
    'Estoy respondiendo con información estructurada.':'I am using structured information.',
    'Has enviado varios mensajes seguidos. El asistente de IA ha alcanzado su límite local por minuto.':'You have sent several messages. The AI assistant has reached its local per-minute limit.',
    'El asistente de IA ha alcanzado su límite local diario.':'The AI assistant has reached its local daily limit.',
    'El proveedor de IA ha limitado temporalmente las solicitudes.':'The AI provider has temporarily limited requests.',
    'El asistente de IA no está disponible temporalmente.':'The AI assistant is temporarily unavailable.',
    'El asistente de IA ha tardado demasiado en responder.':'The AI assistant took too long to respond.',
    'Carta de Fornaviva':'Fornaviva menu','Horarios de':'Opening hours for','Servicios de Fornaviva':'Fornaviva services',
    'mediodía':'lunchtime','noche':'evening','madrugada':'next morning','No consta':'Not confirmed',
    'Alérgenos declarados':'Declared allergens','apto para vegetarianos':'suitable for vegetarians','Este plato es':'This dish is',
    '(según los ingredientes declarados).':'(based on declared ingredients).','Este plato **contiene carne, pescado u otro ingrediente animal**.':'This dish **contains meat, fish or another animal ingredient**.',
    'Estado vegetariano no confirmado.':'Vegetarian status not confirmed.','Este plato puede contener ingredientes de origen animal no verificados.':'This dish may contain unverified animal ingredients.', 'Consulta con el personal.':'Ask staff.',
    'Alérgenos: información no disponible.':'Allergen information unavailable.','Los ingredientes de este plato varían. Consulta con el personal antes de pedir.':'Ingredients vary. Ask staff before ordering.',
    'Sin alérgenos de declaración obligatoria según los datos disponibles.':'No mandatory allergens declared according to available information.',
    'Esta información es orientativa. Los datos no garantizan ausencia de contaminación cruzada. Ante cualquier alergia o intolerancia, consulta siempre con el personal.':'This information is indicative. Absence of cross-contamination cannot be guaranteed. Always consult staff about allergies or intolerances.',
    'Opciones veganas declaradas:':'Declared vegan options:','No constan opciones confirmadas.':'No confirmed options.',
    'Puedo consultar los alérgenos declarados de cada plato. No puedo garantizar que un plato sea seguro para una alergia o intolerancia. ¿Qué plato quieres consultar?':'I can check declared allergens for each dish. I cannot guarantee that any dish is safe for an allergy or intolerance. Which dish would you like to check?',
    'Platos aptos para vegetarianos (confirmados)':'Confirmed vegetarian dishes','ninguno declarado':'none declared','No hay platos vegetarianos confirmados en este momento.':'No confirmed vegetarian dishes at present.', 'Condición vegetariana no confirmada en:':'Vegetarian status not confirmed for:', 'consultar con el personal':'ask staff', 'Para consultar los alérgenos de un plato concreto, escríbeme su nombre.':'To check allergens for a specific dish, type its name.',
    'Estas son las preguntas más habituales:':'Here are the most common questions:', 'Escríbeme sobre cualquiera de estos temas y te respondo.':'Ask me about any of these topics.',
    'Ha ocurrido un problema con el estado de tu reserva. Vamos a empezar de nuevo.':'There was a problem with your booking state. Let us start again.',
    '¡Vamos a hacer tu reserva!':'Let us start your booking!', 'Recuerda que las reservas en Fornaviva son una **simulación** y no tienen validez real.':'Remember that Fornaviva bookings are a **simulation** and are not real.',
    'Puedes escribir **cancelar** en cualquier momento para salir.':'Type **cancel** at any time to exit.', 'Paso':'Step','de 5':'of 5','¿Cuál es tu nombre?':'What is your name?',
    'Reserva cancelada. ¡Hasta pronto! 👋 ¿Puedo ayudarte en algo más?':'Booking cancelled. See you soon! 👋 Can I help with anything else?',
    'Ese nombre no es válido para la reserva. Por favor, introduce otro nombre.':'That name is not valid for the booking. Please enter another name.',
    'Por favor, escribe un nombre válido de 2 a 100 caracteres, sin números ni marcado.':'Please enter a valid name of 2 to 100 characters, without numbers or markup.',
    'Encantado/a,':'Nice to meet you,','¿Qué día quieres venir?':'Which date would you like to visit?', 'Escribe la fecha en formato **DD/MM/AAAA**.':'Enter the date as **DD/MM/YYYY**.', 'Recuerda que los lunes estamos cerrados.':'Remember that we are closed on Mondays.',
    'Perfecto, el':'Great,','¿A qué hora queréis venir?':'What time would you like to visit?', 'Ese día aceptamos reservas de':'On that day we accept bookings from','Escribe la hora en formato **HH:MM**.':'Enter the time as **HH:MM**.', 'A las':'At','¿Cuántas personas sois?':'How many people?',
    'Resumen de tu reserva simulada:':'Simulated booking summary:', 'Nombre:':'Name:', 'Fecha:':'Date:', 'Hora:':'Time:', 'Personas:':'Guests:', 'Esta es una reserva simulada. No tiene validez real.':'This is a simulated booking. It is not real.', '¿Deseas confirmar esta reserva? (Sí/No)':'Confirm this booking? (Yes/No)',
    'Por favor, responde **Sí** para confirmar la reserva o **No** para cancelarla.':'Please reply **Yes** to confirm or **No** to cancel.', 'No se ha podido confirmar la reserva:':'Unable to confirm the booking:', '¡Reserva simulada completada!':'Simulated booking completed!', 'En una reserva real, la mesa se mantendría durante 15 minutos.':'For a real booking, the table would be held for 15 minutes.', 'Recuerda que esta demostración no genera ninguna reserva.':'Remember that this demonstration does not create a real booking.',
    'Ha ocurrido un error inesperado. Por favor, escribe \'reserva\' para intentarlo de nuevo.':'An unexpected error occurred. Type booking to try again.',
    'Por favor, escribe la fecha en formato DD/MM/AAAA. Por ejemplo: 25/12/2025':'Please enter the date as DD/MM/YYYY, for example 25/12/2025.', 'Esa fecha ya ha pasado. Por favor, elige una fecha futura.':'That date has passed. Choose a future date.', 'Por favor, escribe la hora en formato HH:MM. Por ejemplo: 14:00 o 21:30':'Please enter the time as HH:MM, for example 14:00 or 21:30.', 'Esa hora ya ha pasado. Por favor, elige una hora futura.':'That time has passed. Choose a future time.', 'Esa hora no está disponible para reservas.':'That time is unavailable for bookings.', 'última reserva':'last booking', 'Por favor, escribe solo el número de personas. Por ejemplo: 2':'Please enter only the number of guests, for example 2.', 'El número de personas debe ser al menos 1.':'There must be at least one guest.', 'La reserva simulada admite hasta 40 personas. Indica un número menor o igual a 40.':'Simulated bookings allow up to 40 guests. Enter a number no greater than 40.',
}

def translate(text):
    mapping = {**(cargar_json('english.json') or {}), **PHRASES}
    mapping.update({k.lower(): v.lower() for k,v in list(mapping.items()) if k in ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']})
    pattern = '|'.join((r'(?<![^\W_])' if k[0].isalnum() else '') + re.escape(k) + (r'(?![^\W_])' if k[-1].isalnum() else '') for k in sorted(mapping,key=len,reverse=True))
    result = re.sub(pattern, lambda m: mapping[m.group()], text)
    result = re.sub(r'(\*\*\d{2}:\d{2}\*\*) a (\*\*\d{2}:\d{2}\*\*)', r'\1 to \2', result)
    result = re.sub(r'Los (monday|tuesday|wednesday|thursday|friday|saturday|sunday)', lambda m: 'On '+m[1].title()+'s', result)
    return result
