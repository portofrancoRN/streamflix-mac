# StreamFlix per macOS (universal)

Build non ufficiale di [MyLuxy/streamflix-desktop](https://github.com/MyLuxy/streamflix-desktop) (licenza Apache-2.0, vedi LICENSE).
Le modifiche al sorgente originale sono in `mac/apply.mjs`.

Il workflow controlla le nuove release ogni 6 ore. Avvio manuale: Actions > Build macOS universal > Run workflow.

Installazione: copia l'app in Applicazioni, poi `xattr -cr /Applications/StreamFlix.app`.

Include ffmpeg (GPL), distribuito tramite il pacchetto ffmpeg-static.
