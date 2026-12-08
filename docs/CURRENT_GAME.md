# Időőrök – A szétszakadt krónika

## Rövid áttekintés

Az Időőrök egy böngészőben futó, történetvezérelt történelemjáték. A játékos öt korszak közül választ, egy küldetésbe lép be, és négy állomáson keresztül keresi meg az idővonalat eltorzító nyomokat.

## Küldetés felépítése

1. **Korszak kiválasztása:** Anjou Károly, második ipari forradalom, Rákosi-korszak, középkori város vagy 18. századi újranépesülés.
2. **Szerepválasztás:**
   - **Krónikás:** egyszer ingyen kizárhat egy hamis nyomot.
   - **Futár:** az első hibás válasz nem sebez.
   - **Őrszem:** négy életerővel indul a szokásos három helyett.
3. **Négy állomás:** A repedés; Nyomok a múltban; A döntés; A rift őre.
4. **Jutalom:** teljesítéskor XP jár; legalább három helyes nyom esetén emléktöredék is szerezhető.

A küldetések során a játékos feleletválasztós történelmi kérdéseket old meg. A harmadik állomás a korszak történetéhez kapcsolódó döntési helyzetet mutat be. A hibás válasz életerőt vesz el; a súgó egy hibás lehetőséget zár ki. A válasz után magyarázat jelenik meg.

## Mentés

Az XP, a megszerzett emléktöredékek és a teljesített korszakok a böngésző `localStorage` tárhelyére kerülnek (`idoorok_save_v1`). A játék fiók nélkül fut.

## Témakörök

- **Anjou Károly (1312–1335):** királyi hatalom, Rozgonyi csata, aranyforint és visegrádi királytalálkozó.
- **Második ipari forradalom:** találmányok, kutatás, vegyipar és tömegtermelés.
- **Rákosi-korszak (1948–1953):** pártállam, terror, egyházüldözés és erőltetett iparosítás.
- **Középkori város:** városi jogok, önkormányzat és céhek.
- **Magyarország 18. századi újranépesülése:** belső vándorlás és betelepítések.

## Képek a dokumentációban

A `docs/images/app_home.png`, `app_modes.png` és `app_quiz.png` a korábbi TöriMester-verzió képei. Az előadás 4. diáján az Időőrök szerepválasztójáról és egy történeti döntéséről készült képernyőképek láthatók. A történelmi fotók forrásait a bemutató és a kutatási dokumentum sorolja fel.

## Elérés és fejlesztés

A GitHub Pages címe változatlan: https://hcr1s.github.io/tortenelem_tanulo_app/

A forrás HTML, CSS és JavaScript fájlokból áll. A projekt külön telepítés nélkül futtatható statikus weboldalként.
