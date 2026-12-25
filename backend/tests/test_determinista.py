import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

@pytest.mark.parametrize("pregunta, esperado", [
    ("¿Cuál es la historia de Fornaviva?", "pasión por la cocina italiana"),
    ("¿Qué pizzas vegetarianas tenéis?", "Margherita"),
    ("¿Qué pizzas veganas tenéis?", "Vegana del Orto"),
    ("¿Qué lleva la Margherita?", "San Marzano"),
    ("¿Aceptáis perros?", "terraza exterior"),
    ("¿Puedo cancelar mi reserva?", "2 horas"),
    ("¿Qué platos hay sin gluten?", "¿Qué plato quieres consultar?"),
])
def test_respuestas(pregunta, esperado):
    respuesta = client.post("/api/chat", json={"mensaje": pregunta}).json()
    assert esperado in respuesta["respuesta"]
    assert respuesta["estado_reserva"] is None


def test_vegetarianas_no_confunde_nombre_generico():
    texto = client.post("/api/chat", json={"mensaje": "¿Qué pizzas vegetarianas tenéis?"}).json()["respuesta"]
    assert "Vegana del Orto" in texto
    assert "Alérgenos: Pizza del Mes" not in texto
    assert "Bruschetta" not in texto
    assert "Condición vegetariana no confirmada" in texto
