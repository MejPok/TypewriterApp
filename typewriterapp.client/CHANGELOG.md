Tento soubor vysvětluje, jak Visual Studio vytvořilo projekt.

K vytvoření tohoto projektu byly použity následující nástroje:
- create-vite

Při vytváření tohoto projektu byly použity následující kroky:
- Vytvořte projekt React pomocí create-vite: `npm init --yes vite@latest "typewriterapp.client" -- --template=react-ts  --no-rolldown --no-immediate --eslint`.
- Pokud chcete nastavit proxy a certifikáty, aktualizujte `vite.config.ts`.
- Přidejte `@type/node` pro psaní `vite.config.js`.
- Pro načtení a zobrazení informací o počasí aktualizujte komponentu `App`.
- Vytvořte soubor projektu (`typewriterapp.client.esproj`).
- Pokud chcete povolit ladění, vytvořte `launch.json`.
- Přidejte projekt do řešení.
- Aktualizujte koncový bod proxy serveru tak, aby byl koncovým bodem back-endového serveru.
- Přidejte projekt do seznamu projektů po spuštění.
- Zapište tento soubor.
