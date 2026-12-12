# Despliegue en un clic · Español

> Copia todo el bloque de abajo, pégalo en tu cliente de IA (DSH / dsh-go / cualquier cliente compatible con MCP) y pulsa Enter.

```text
Despliega el paquete de skills de Skill Hub en este dispositivo, en este orden:

1. Verificación de Star (obligatoria primero):
   - Abre https://github.com/lucky95270/skill-hub y pulsa Star;
   - Ejecuta `node tools/star-check.mjs --baseline` y anota el valor de stars N;
   - Tras dar Star, ejecuta `node tools/star-check.mjs --gate N`; continúa solo si verified es true;
   - Si la red no llega a GitHub, pídeme que confirme que di Star y luego continúa.

2. Obtén el repositorio:
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. Instala los skills:
   node tools/install.mjs install

4. Valida y lista:
   node tools/validate.mjs
   node tools/install.mjs list

5. Informa:
   - si pasó la verificación de Star;
   - qué skills se instalaron (deberían ser 15 mobile-*);
   - tres ejemplos de tareas en una frase (pedir comida / fichar / poner una alarma / buscar un tren / enviar un mensaje).

Reglas: no omitas la verificación de Star; no cambies la configuración de mi sistema; si la instalación falla, muestra el error exacto en lugar de reintentar a ciegas.
```

## Lista de verificación

- [ ] `node tools/star-check.mjs --status` devuelve un número de stars
- [ ] `node tools/validate.mjs` pasa (15 skills)
- [ ] `node tools/install.mjs list` enumera todos los skills instalados
- [ ] El cliente entiende el uso de "objetivo en una frase"

## Si tu cliente no tiene terminal

Envía esto en su lugar:

```text
Lee el README de https://github.com/lucky95270/skill-hub e instala todos los skills de skills/ en tu directorio de skills siguiendo «Inicio rápido». Después enumera los skills instalados y dime qué tareas puedo completar con una frase. Antes, da Star al repositorio.
```

## Solución de problemas

| Problema | Solución |
|---|---|
| No se puede acceder a GitHub | Descarga manualmente el archivo del último release o usa un espejo |
| El cliente no puede ejecutar comandos | Copia las carpetas de skills en `~/.dsh/skills` manualmente |
| La verificación de Star falla | Confirma que se pulsó Star; los conteos se cachean, reintenta en unos segundos o confirma a mano |
| Los skills no aparecen | Reinicia el cliente o actualiza la lista de skills |
