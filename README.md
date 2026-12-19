# Lake by Ear · Lago a oído

A lake reaches its highest observed level on day six. Did it also rise fastest on day six? A learner can answer both questions without seeing a line chart.

[Open the lesson](https://d4nniel.github.io/lake-by-ear/) · [Abrir en español](https://d4nniel.github.io/lake-by-ear/#es)

## Try it in one minute

1. Choose **Hide graph** and **Play series**. A higher note represents a higher water level. Two short taps mark a missing reading.
2. Move through the days with the slider. Use the arrow keys, Home or End. Check day 6. It has the highest measurement, 88 cm.
3. Advance to the next question. Pin day 3, then move to day 4. Play the pair. The rise from 20 to 58 cm was 38 cm. The rise into day 6 was only 16 cm.
4. Day 7 is missing. The measurement on day 8 cannot establish a one-day drop from day 6. Inspect the table to see which changes can actually be computed.
5. Try your own values. For example, enter `0 25 - 50 50 100`. Zero is a measured value and has a tone. The dash creates a gap. The questions update to accept tied answers.

## Check for understanding

After the last question, choose **Try a second lake**. Find the peak and the biggest rise without relying on the first set of dates. For a paper lesson, print the page in either language. It prints the current table and only the questions supported by those readings. The page keeps the last correct answer visible while you listen again. Keyboard users can press Tab from the slider to jump to the question and Tab from a question heading to return to the slider.

## Uso sin Internet

Abre la demo y pulsa **Guardar sin conexión**. También puedes guardar el archivo original `index.html` y abrirlo en un navegador con JavaScript. Elige **ES** para usarlo en español. Para escuchar sin mirar la curva, selecciona **Ocultar gráfico**. La tabla conserva los valores y los cambios diarios. No hace falta instalar paquetes.

Al completar el último ejercicio, elige **Probar con otro lago**. Para trabajar en papel, imprime la página desde el navegador. Se incluyen los datos actuales y las preguntas correspondientes. Si ingresaste una serie propia, revisa sus datos antes de imprimir.

## Method and limits

The data are fictional daily gauge readings in centimeters, with a fixed 0 to 100 cm domain. The pitch is 220 × 2^(level/50) Hz. A pair of short pulses replaces an unknown sample. Exact values are also available through text, a native slider and an HTML table. Direct comparisons use the selected endpoints. Daily changes require two adjacent observed days. The exercise uses the second day of each pair. It accepts every tied answer and skips questions that the data cannot support.

The editor accepts 4–14 days, at least two readings and whole centimeters only. It is a practice tool, not a hydrology dataset. No scientific measurements, personal records, external libraries or audio files are needed. Audio needs Web Audio support and starts on user action. The table and answer checking also work with sound off. Edits remain in memory until the tab is reloaded or closed. The hosted page has no analytics or background data requests. The host handles normal page and download requests.

## Reproducibility

Open `index.html` directly. The program, bilingual text, drawing functions, practice data and audio synthesis are in that file. To run the optional local tests, use `node check.cjs` with Node.js 18 or newer. The test uses no extra packages. It checks the example and enumerates 1,008 usable five-day series drawn from zero, 50, 100 and a missing observation. These mathematical checks do not establish accessibility compliance or classroom outcomes.

## Credits

Created for GenHacks in December 2026. D4nniel directed the submission and chose the publishing channels. OpenAI Codex contributed the concept, implementation, English and Spanish copy, procedural artwork, audio design and tests. The data were invented for the exercise. No previous project code or third-party art was used.
