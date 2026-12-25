"""Pruebas del presupuesto local sin red."""
import asyncio
import pytest
from chatbot import llm_budget
from chatbot.llm_budget import Decision, Presupuesto

@pytest.fixture
def reloj(monkeypatch):
    tiempo = [100.0]
    monkeypatch.setattr(llm_budget, 'monotonic', lambda: tiempo[0])
    return tiempo

@pytest.mark.asyncio
async def test_minuto(reloj):
    p = Presupuesto()
    resultados = await asyncio.gather(*(p.admitir() for _ in range(15)))
    assert resultados.count(Decision.ADMITIDO) == 10
    assert resultados.count(Decision.MINUTO) == 5
    reloj[0] += 60
    assert await p.admitir() == Decision.ADMITIDO

@pytest.mark.asyncio
async def test_dia(reloj):
    p = Presupuesto()
    for _ in range(10):
        for _ in range(10):
            assert await p.admitir() == Decision.ADMITIDO
        reloj[0] += 60
    assert await p.admitir() == Decision.DIA
    reloj[0] = 86500
    assert await p.admitir() == Decision.ADMITIDO

@pytest.mark.asyncio
async def test_bloqueo(reloj):
    p = Presupuesto()
    await p.enfriar()
    reloj[0] += 30
    await p.enfriar()
    reloj[0] += 30
    assert await p.admitir() == Decision.BLOQUEADO
    reloj[0] += 30
    assert await p.admitir() == Decision.ADMITIDO

@pytest.mark.asyncio
async def test_instancias_independientes(reloj):
    p = Presupuesto()
    await p.enfriar()
    assert await Presupuesto().admitir() == Decision.ADMITIDO
