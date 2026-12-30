from chatbot.english import query_es, translate
from chatbot.intenciones import detectar_intencion
from chatbot.respuestas import responder_alergenos, responder_menu
from chatbot.reservas import gestionar_reserva

def test_english_intentions():
    for query, expected in [('Opening hours','horarios'),('Services','servicios'),('Allergens','alergenos'),('Book a table','reserva'),('Price of Diavola','menu')]:
        assert detectar_intencion(query_es(query)) == expected

def test_english_content():
    assert 'Tomato sauce' in translate(responder_menu(query_es('Price of Diavola')))
    assert 'Absence of cross-contamination cannot be guaranteed' in translate(responder_alergenos('Diavola'))
    assert 'What is your name?' in translate(gestionar_reserva('book', None)[0])
