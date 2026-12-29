/*
 * Zur Linde – Countdown „Noch X Tage bis zur Feier“ (Kundenbereich, Box „Ihre Ansprechpartnerin“)
 *
 * Erwartetes Markup (im HTML-Element im Backend):
 *   <div class="countdown" data-datum="2027-08-21" data-einzahl="Tag" data-mehrzahl="Tage">
 *       <strong class="countdown-zahl">– Tage</strong> …
 *   </div>
 * Die Wörter für 1 bzw. mehrere Tage kommen aus data-einzahl / data-mehrzahl,
 * damit dasselbe Script auf der deutschen und der englischen Seite funktioniert.
 */
document.querySelectorAll('.countdown[data-datum]').forEach(function (countdown) {
    var zahl = countdown.querySelector('.countdown-zahl');
    if (!zahl) {
        return;
    }
    var ziel = new Date(countdown.dataset.datum + 'T00:00:00');
    var heute = new Date();
    heute.setHours(0, 0, 0, 0);

    // Differenz in ganzen Tagen, nie negativ
    var tage = Math.max(0, Math.round((ziel - heute) / 86400000));
    var einheit = tage === 1
        ? (countdown.dataset.einzahl || 'Tag')
        : (countdown.dataset.mehrzahl || 'Tage');

    zahl.textContent = tage + ' ' + einheit;
});
