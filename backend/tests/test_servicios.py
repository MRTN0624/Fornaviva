from chatbot.respuestas import responder_servicios, cargar_json
from chatbot.intenciones import detectar_intencion
from chatbot.llm_client import construir_contexto
import json

def test_servicios_aprobados():
    assert cargar_json('servicios.json')['servicios']['servicio_a_domicilio'] is False
    assert 'Servicio a domicilio: No' in responder_servicios()
    assert detectar_intencion('¿Tenéis comida para llevar?') == 'servicios'
    assert detectar_intencion('¿Hay servicio a domicilio?') == 'servicios'
    assert json.loads(construir_contexto())['servicios.json'] == cargar_json('servicios.json')


def test_carta_y_ayuda_actualizadas():
    from chatbot.respuestas import responder_menu, responder_desconocido
    carta = responder_menu()
    assert '### Bebidas' in carta and '### Bevande' not in carta
    assert 'Menù Bambini' in carta and 'Menú del día' in carta
    assert 'Servicios e instalaciones' in responder_desconocido()
    assert detectar_intencion('preguntas frecuentes') == 'faq'
    assert json.loads(construir_contexto())['historia.json'] == cargar_json('historia.json')
