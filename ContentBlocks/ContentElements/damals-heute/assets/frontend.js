/*
 * Zur Linde – Content Block „Damals & Heute“
 * Verschiebt die Trennlinie zwischen dem alten und dem neuen Bild.
 * Der Regler (input type="range") liegt unsichtbar über dem ganzen Bild,
 * dadurch reicht Ziehen an beliebiger Stelle; Pfeiltasten funktionieren auch.
 */
document.querySelectorAll('[data-damals-heute]').forEach(function (vergleich) {
    var regler = vergleich.querySelector('.damals-heute-regler');
    if (!regler) {
        return;
    }
    var aktualisieren = function () {
        vergleich.style.setProperty('--pos', regler.value + '%');
    };
    regler.addEventListener('input', aktualisieren);
    // Fokus sichtbar machen, wenn per Tastatur bedient wird
    regler.addEventListener('focus', function () {
        if (regler.matches(':focus-visible')) {
            vergleich.classList.add('is-focused');
        }
    });
    regler.addEventListener('blur', function () { vergleich.classList.remove('is-focused'); });
    aktualisieren();
});
