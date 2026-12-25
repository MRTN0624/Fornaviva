"""Presupuesto local por proceso, sin dependencias externas."""
from collections import deque
from enum import Enum
from threading import Lock
from time import monotonic

MAX_REQUESTS_MINUTE = 10
MAX_REQUESTS_DAY = 100

class Decision(Enum):
    ADMITIDO = "admitido"
    MINUTO = "minuto"
    DIA = "dia"
    BLOQUEADO = "bloqueado"
    NO_DISPONIBLE = "no_disponible"

class Presupuesto:
    def __init__(self):
        self._intentos = deque()
        self._bloqueado_hasta = 0.0
        self._lock = Lock()

    async def admitir(self):
        with self._lock:
            ahora = monotonic()
            while self._intentos and self._intentos[0] <= ahora - 86400:
                self._intentos.popleft()
            if ahora < self._bloqueado_hasta:
                return Decision.BLOQUEADO
            if len(self._intentos) >= MAX_REQUESTS_DAY:
                return Decision.DIA
            if sum(t > ahora - 60 for t in self._intentos) >= MAX_REQUESTS_MINUTE:
                return Decision.MINUTO
            self._intentos.append(ahora)
            return Decision.ADMITIDO

    async def enfriar(self):
        with self._lock:
            self._bloqueado_hasta = max(self._bloqueado_hasta, monotonic() + 60)
