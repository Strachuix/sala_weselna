(function () {
  'use strict';

  var scriptUrl = document.currentScript && document.currentScript.src;
  if (scriptUrl && !document.querySelector('link[data-layout-styles]')) {
    var stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('layouts.css', scriptUrl).href;
    stylesheet.dataset.layoutStyles = 'true';
    document.head.appendChild(stylesheet);
  }

  var layout = document.body.dataset.layout;
  var templates = {
    'editorial-story': '<section class="layout-panel story-facts"><p class="layout-kicker">Dwór · w kilku słowach</p><div class="facts-grid"><p><strong>Do 180</strong><span>osób na przyjęciu</span></p><p><strong>Noclegi</strong><span>pokoje dla gości</span></p><p><strong>Parking</strong><span>na miejscu</span></p><p><strong>Wygodny dojazd</strong><span>lokalizacja w sercu regionu</span></p></div></section><section class="layout-panel story-zones"><div><p class="layout-kicker">Poznaj przestrzeń</p><h2>Trzy strefy, jeden wyjątkowy dzień</h2></div><div class="zone-grid"><article><span>01</span><h3>Sala bankietowa</h3><p>Przestrzeń przyjęcia z miejscem na stoły, parkiet i oprawę muzyczną.</p></article><article><span>02</span><h3>Ogród i zaślubiny</h3><p>Sceneria ceremonii oraz spokojny plener dla gości.</p></article><article><span>03</span><h3>Apartamenty</h3><p>Nocleg na miejscu i wygodny poranek po uroczystości.</p></article></div></section><section class="layout-panel story-kitchen"><p class="layout-kicker">Kulinarna wizytówka</p><h2>Menu dopasowane do Waszego dnia</h2><p>Degustacja menu, sezonowe składniki oraz warianty wegetariańskie i wegańskie pomagają ułożyć wspólny stół po swojemu.</p><a class="layout-action" href="#kontakt">Porozmawiajmy o menu</a></section>',
    conversion: '<section class="layout-panel conversion-booking" id="szybka-rezerwacja"><div><p class="layout-kicker">Dostępność · wycena · kontakt</p><h2>Sprawdź termin i oszacuj przyjęcie</h2><p>Wynik jest orientacyjny — szczegóły potwierdzimy bezpośrednio.</p></div><form class="conversion-form" action="#layout-contact"><label>Preferowana data<input type="date" name="date"></label><label>Liczba gości<output data-conversion-guests>100</output><input type="range" min="30" max="280" value="100" data-conversion-range></label><button class="layout-action" type="submit">Przejdź do zapytania</button></form></section><section class="layout-panel conversion-details"><h2>Warianty przyjęcia</h2><div class="table-scroll"><table><thead><tr><th>Element</th><th>Klasyczny</th><th>Weselny</th><th>Pełny</th></tr></thead><tbody><tr><th>Menu i obsługa</th><td>Podstawowe</td><td>Rozszerzone</td><td>Pełna opieka</td></tr><tr><th>Noclegi</th><td>Opcjonalnie</td><td>Opcjonalnie</td><td>W pakiecie</td></tr><tr><th>Alkohol i napoje</th><td>Do ustalenia</td><td>Warianty do wyboru</td><td>Warianty do wyboru</td></tr><tr><th>Dekoracje</th><td>Własne</td><td>Podstawowa oprawa</td><td>Indywidualna aranżacja</td></tr></tbody></table></div><p class="estimate-note">Tabela ma charakter demonstracyjny; zakres i ceny ustala obiekt.</p></section><section class="layout-panel conversion-calculator"><div><p class="layout-kicker">Kalkulator orientacyjny</p><h2>Wybierz elementy przyjęcia</h2></div><div class="calculator-fields"><label><input type="checkbox" data-cost-option="rooms"> Noclegi dla gości</label><label><input type="checkbox" data-cost-option="afterparty"> Poprawiny</label><label><input type="checkbox" data-cost-option="ceremony"> Ceremonia w plenerze</label><p>Szacunkowy rząd wielkości <strong data-cost-output>—</strong></p></div></section><section class="layout-panel layout-faq"><h2>Najczęstsze pytania</h2><details><summary>Jak wygląda rezerwacja terminu?</summary><p>Po wstępnym zapytaniu wspólnie potwierdzimy dostępność, zakres i warunki rezerwacji.</p></details><details><summary>Czy można korzystać z własnych podwykonawców?</summary><p>Możliwości współpracy omawiamy indywidualnie przed podpisaniem umowy.</p></details><details><summary>Do której trwa przyjęcie i obowiązuje cisza nocna?</summary><p>Godziny ustalamy zgodnie z ofertą obiektu i lokalnymi wymaganiami.</p></details></section>',
    'visual-gallery': '<section class="layout-panel visual-quote"><p>„Najpierw zobaczcie światło, przestrzeń i detale. Reszta zaczyna układać się sama.”</p></section><section class="layout-panel visual-showcase"><div><p class="layout-kicker">Przestrzeń w kadrach</p><h2>Najlepiej opowiadają zdjęcia</h2><p>Otwórzcie galerię i wybierzcie porę roku.</p></div><div class="visual-cards"></div><div class="visual-seasons" role="group" aria-label="Wybierz sezon"><button type="button" data-visual-season="all" aria-pressed="true">Wszystkie</button><button type="button" data-visual-season="spring-summer" aria-pressed="false">Wiosna / Lato</button><button type="button" data-visual-season="autumn-winter" aria-pressed="false">Jesień / Zima</button></div></section><section class="layout-panel visual-contact"><div><p class="layout-kicker">Przyjedź i zobacz</p><h2>Umów wizytę w obiekcie</h2><p>Adres, dojazd i parking ustalimy podczas kontaktu.</p></div><a class="layout-action" href="#kontakt">Zarezerwuj wizytę</a></section>',
    'venue-planner': '<section class="layout-panel planner-intro"><div><p class="layout-kicker">Planowanie przestrzeni</p><h2>Ustawcie salę pod swój plan</h2><p>Przełącz widok, by sprawdzić przykładowe ustawienia stołów, parkietu i stref dodatkowych.</p></div><div class="planner-controls" role="group" aria-label="Wybierz ustawienie sali"><button type="button" data-plan-view="round" aria-pressed="true">Okrągłe stoły</button><button type="button" data-plan-view="long">Stoły prostokątne</button><button type="button" data-plan-view="dance">Parkiet i DJ</button><button type="button" data-plan-view="bar">Bar i bufet</button></div><div class="planner-canvas" data-plan-canvas data-plan-view="round"><span data-plan-label>Stoły okrągłe · parkiet centralny</span><div class="planner-tables"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></section><section class="layout-panel planner-day"><p class="layout-kicker">Przebieg uroczystości</p><h2>Od przyjazdu do poprawin</h2><ol class="planner-timeline"><li><strong>Przyjazd</strong><span>Powitanie gości i zakwaterowanie</span></li><li><strong>Ceremonia</strong><span>Plener lub wnętrze obiektu</span></li><li><strong>Przyjęcie</strong><span>Kolacja, toasty i parkiet</span></li><li><strong>Poprawiny</strong><span>Spokojne spotkanie następnego dnia</span></li></ol></section><section class="layout-panel planner-visit"><div><p class="layout-kicker">Oględziny obiektu</p><h2>Umów spotkanie z menedżerem</h2></div><form class="visit-form"><label>Termin<input type="date" required></label><label>Godzina<select><option>12:00</option><option>14:00</option><option>16:00</option></select></label><button class="layout-action" type="submit">Zaproponuj spotkanie</button><output aria-live="polite"></output></form></section>',
    landing: '<section class="layout-panel landing-benefits"><article><strong>01</strong><h2>Jedno miejsce</h2><p>Ceremonia, przyjęcie i odpoczynek blisko siebie.</p></article><article><strong>02</strong><h2>Menu dla gości</h2><p>Wspólnie dobierzemy menu i opcje dietetyczne.</p></article><article><strong>03</strong><h2>Noclegi</h2><p>Wygodny pobyt gości bez pośpiechu.</p></article><article><strong>04</strong><h2>Opieka</h2><p>Kontakt z zespołem obiektu na każdym etapie.</p></article></section><section class="layout-panel landing-carousel"><div class="landing-heading"><div><p class="layout-kicker">Kilka kadrów na początek</p><h2>Zobacz miejsce</h2></div><div><button type="button" data-carousel-prev aria-label="Poprzednie zdjęcie">←</button><button type="button" data-carousel-next aria-label="Następne zdjęcie">→</button></div></div><div class="landing-strip" data-landing-strip></div></section><section class="layout-panel landing-contact" id="layout-contact"><blockquote>„Najpiękniejsze było to, że każdy z naszych gości czuł się zaopiekowany.”</blockquote><form class="short-inquiry"><label>Imię<input name="name" autocomplete="name" required></label><label>E-mail lub telefon<input name="contact" required></label><label>Przybliżona data<input type="date" name="date"></label><label>Liczba gości<input type="number" min="1" max="500" name="guests"></label><label>Wiadomość<textarea name="message" rows="2"></textarea></label><button class="layout-action" type="submit">Zapytaj o termin</button><output aria-live="polite"></output></form></section>',
    outdoor: '<section class="layout-panel scenario-switch"><p class="layout-kicker">Zaplanuj dwa etapy w jednym miejscu</p><div role="group" aria-label="Wybierz scenariusz"><button type="button" data-scenario="both" aria-pressed="true">Ceremonia w plenerze + wesele w sali</button><button type="button" data-scenario="hall">Samo przyjęcie weselne</button></div><p data-scenario-copy aria-live="polite">Ceremonia w ogrodzie, a potem wspólne świętowanie w sali — z planem awaryjnym na wypadek deszczu.</p></section><section class="layout-panel outdoor-zones"><article><p class="layout-kicker">Na zewnątrz</p><h2>Plener na własnych zasadach</h2><p>Altana lub polana, cień dla gości i przygotowany wariant przeniesienia ceremonii do wnętrza.</p><ul><li>Sceneria ceremonii</li><li>Plan awaryjny na deszcz</li><li>Akustyka i komfort gości</li></ul></article><article><p class="layout-kicker">Wewnątrz</p><h2>Sala gotowa na przyjęcie</h2><p>Parkiet, zaplecze gastronomiczne, oświetlenie i klimatyzacja w jednym miejscu.</p><ul><li>Ustawienie stołów</li><li>Zaplecze kuchenne</li><li>Oświetlenie i parkiet</li></ul></article></section><section class="layout-panel outdoor-package"><div><p class="layout-kicker">Pakiet łączony</p><h2>Jeden plan, płynne przejście</h2><p>Jedna lokalizacja upraszcza logistykę, transport gości i koordynację obu części uroczystości.</p></div><form class="scenario-form"><label>Wybierz scenariusz<select name="scenario"><option>Ceremonia w plenerze + wesele w sali</option><option>Samo przyjęcie weselne</option></select></label><label>Kontakt<input type="email" placeholder="Adres e-mail" required></label><button class="layout-action" type="submit">Zapytaj o pakiet</button><output aria-live="polite"></output></form></section>',
    boutique: '<section class="layout-panel boutique-philosophy"><div><p class="layout-kicker">Kameralnie i bez pośpiechu</p><h2>Cała uwaga dla Waszych gości</h2></div><p>Indywidualny plan przyjęcia, spokojna atmosfera i ustalenie zasad wyłączności obiektu — bez gotowego scenariusza dla wszystkich.</p></section><section class="layout-panel boutique-offer"><article><p class="layout-kicker">Menu i napoje</p><h2>Autorska kuchnia</h2><p>Sezonowe dania, degustacja, wina, koktajle oraz menu wegetariańskie i wegańskie.</p></article><article><p class="layout-kicker">Poranek po weselu</p><h2>Apartament i pokoje</h2><p>Nocleg na miejscu, wspólne śniadanie i czas na spokojne pożegnanie z bliskimi.</p></article></section><section class="layout-panel boutique-host"><div><p class="layout-kicker">Bezpośredni kontakt</p><h2>Opiekun przyjęć odpowie na pytania</h2><p>Opowiedz o liczbie gości, terminie i tym, co jest dla Was ważne.</p></div><form class="host-form"><label>Imię<input required></label><label>E-mail<input type="email" required></label><label>Najważniejsze pytanie<textarea rows="2"></textarea></label><button class="layout-action" type="submit">Napisz do opiekuna</button><output aria-live="polite"></output></form></section>',
    'event-hub': '<section class="layout-panel event-selector"><div><p class="layout-kicker">Jedna przestrzeń · wiele okazji</p><h2>Wybierz rodzaj wydarzenia</h2></div><div class="event-tabs" role="tablist"><button type="button" role="tab" data-event="wedding" aria-selected="true">Wesela</button><button type="button" role="tab" data-event="family">Uroczystości rodzinne</button><button type="button" role="tab" data-event="business">Eventy firmowe</button></div><article class="event-result" aria-live="polite"><span data-event-capacity>Do 180 osób</span><h3 data-event-title>Wesele w Dwორze Wiśniowym</h3><p data-event-description>Przyjęcie, ceremonia i noclegi w jednym miejscu.</p><p data-event-menu>Menu: degustacyjne, klasyczne i sezonowe.</p></article></section><section class="layout-panel event-assets"><p class="layout-kicker">Wspólna baza obiektu</p><h2>Przestrzeń, zaplecze i okolica</h2><div class="event-assets-grid"><span>Sala i ustawienia</span><span>Kuchnia i zaplecze</span><span>Noclegi</span><span>Ogród i okolica</span></div></section><section class="layout-panel event-contact"><p>Dobierzemy układ i ofertę do rodzaju wydarzenia.</p><a class="layout-action" href="#kontakt">Zapytaj o organizację</a></section>',
    guide: '<section class="layout-panel guide-steps"><div><p class="layout-kicker">Organizacja bez chaosu</p><h2>Krok po kroku do Waszego dnia</h2></div><ol><li><strong>01 · Termin i wizyta</strong><span>Sprawdzamy dostępność i poznajemy miejsce.</span></li><li><strong>02 · Menu i układ</strong><span>Dobieramy menu, liczbę gości i ustawienie sali.</span></li><li><strong>03 · Degustacja i detale</strong><span>Ustalamy oprawę oraz potrzeby podwykonawców.</span></li><li><strong>04 · Dzień wesela</strong><span>Zespół obiektu koordynuje przygotowaną przestrzeń.</span></li><li><strong>05 · Poprawiny</strong><span>Przedłużamy spotkanie w spokojnym tempie.</span></li></ol></section><section class="layout-panel guide-checklist"><div><p class="layout-kicker">Przed pierwszą rozmową</p><h2>Trzy rzeczy, które warto przygotować</h2></div><label><input type="checkbox"> Przybliżony miesiąc lub data</label><label><input type="checkbox"> Szacowana liczba gości</label><label><input type="checkbox"> Styl i najważniejsze potrzeby</label><p data-checklist-status aria-live="polite">Zaznacz, co już wiecie — resztę ustalimy razem.</p></section><section class="layout-panel guide-services"><h2>Co zapewnia obiekt, a co wybiera para?</h2><div><p><strong>W obiekcie</strong> Sala, kuchnia, obsługa i uzgodnione zaplecze.</p><p><strong>Do wyboru</strong> Muzyka, florystyka, fotograf i indywidualna oprawa.</p></div><a class="layout-action" href="#kontakt">Umów niezobowiązującą rozmowę</a></section>',
    'split-modules': '<section class="layout-panel split-modules"><div class="split-index"><p class="layout-kicker">Odkryj Dwór Wiśniowy</p><h2>Wybierz moduł</h2><div role="group" aria-label="Sekcje obiektu"><button type="button" data-split-module="space" aria-pressed="true">Przestrzeń</button><button type="button" data-split-module="menu">Menu</button><button type="button" data-split-module="rooms">Noclegi</button><button type="button" data-split-module="garden">Ogród</button><button type="button" data-split-module="dates">Terminy</button></div><div class="split-copy" aria-live="polite"><h3 data-split-title>Przestrzeń do świętowania</h3><p data-split-description>Ustawienie sali dopasowane do liczby gości i przebiegu uroczystości.</p></div></div><figure class="split-visual"><img data-split-image src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&auto=format&fit=crop&q=85" alt="Sala przygotowana na przyjęcie"><figcaption data-split-caption>Przestrzeń · sala bankietowa</figcaption></figure></section><section class="layout-panel modular-extras"><p class="layout-kicker">Dodatkowe moduły</p><div><article><h2>Strefa dla dzieci</h2><p>Miejsce odpoczynku dla najmłodszych gości.</p></article><article><h2>Bar i stół regionalny</h2><p>Dodatkowe smaki oraz chwila przy wspólnym stole.</p></article><article><h2>Poprawiny</h2><p>Drugi dzień spotkania w spokojniejszym rytmie.</p></article><article><h2>Nocleg dla obsługi</h2><p>Praktyczne zaplecze organizacyjne do ustalenia.</p></article></div></section>'
  };

  templates['editorial-story'] += '<section class="layout-panel story-gallery"><div><p class="layout-kicker">Inspiracje</p><h2>Galeria miejsca</h2></div><div class="story-filters" role="group" aria-label="Filtruj zdjęcia"><button type="button" data-story-filter="all" aria-pressed="true">Wszystkie</button><button type="button" data-story-filter="wesele">Wesele</button><button type="button" data-story-filter="ceremonia">Ceremonia</button><button type="button" data-story-filter="noclegi">Noclegi</button><button type="button" data-story-filter="detale">Detale</button></div><div class="story-photos"></div></section>';

  var panel = templates[layout];
  if (!panel) return;
  if (layout === 'editorial-story') {
    panel = panel.replace('Dwór · w kilku słowach', 'Miejsce · w kilku słowach').replace('Do 180', 'Dopasowana').replace('osób na przyjęciu', 'liczba gości').replace('na miejscu', 'do uzgodnienia').replace('lokalizacja w sercu regionu', 'sprawdź dane obiektu');
  }
  if (layout === 'conversion') panel = panel.replace('max="280"', 'max="300"');
  if (layout === 'event-hub') {
    panel = panel.replace('Wesele w Dwორze Wiśniowym', 'Wesele w Dworze Wiśniowym').replace('Do 180 osób', 'Do 280 osób');
  }

  var fallbackImages = [
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=80', alt: 'Ceremonia w ogrodzie' },
    { src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&auto=format&fit=crop&q=80', alt: 'Sala przygotowana na przyjęcie' },
    { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&auto=format&fit=crop&q=80', alt: 'Dekoracja stołu weselnego' },
    { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&auto=format&fit=crop&q=80', alt: 'Wieczorna uroczystość' },
    { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=900&auto=format&fit=crop&q=80', alt: 'Ogród i posiadłość' },
    { src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=900&auto=format&fit=crop&q=80', alt: 'Pokój dla gości' }
  ];

  var main = document.querySelector('main') || document.body;
  var hero = main.querySelector('.hero');
  var template = document.createElement('template');
  template.innerHTML = panel;
  var inserted = template.content;

  if (layout === 'visual-gallery') {
    var cards = inserted.querySelector('.visual-cards');
    var sourceImages = document.querySelectorAll('.gallery img');
    var images = sourceImages.length ? Array.from(sourceImages).slice(0, 6) : fallbackImages;
    images.forEach(function (image, index) {
      var card = document.createElement('figure');
      card.className = 'visual-card';
      card.dataset.seasonGroup = index < 3 ? 'spring-summer' : 'autumn-winter';
      var photo = document.createElement('img');
      photo.src = image.src;
      photo.alt = image.alt;
      card.appendChild(photo);
      cards.appendChild(card);
    });
  }

  if (layout === 'editorial-story') {
    var storyPhotos = inserted.querySelector('.story-photos');
    var storySourceImages = document.querySelectorAll('.gallery img');
    var storyImages = storySourceImages.length ? Array.from(storySourceImages).slice(0, 6) : fallbackImages;
    var categories = ['wesele', 'ceremonia', 'noclegi', 'detale'];
    storyImages.forEach(function (image, index) {
      var photo = document.createElement('img');
      photo.src = image.src;
      photo.alt = image.alt;
      photo.dataset.storyCategory = categories[index % categories.length];
      storyPhotos.appendChild(photo);
    });
  }

  if (layout === 'landing') {
    var strip = inserted.querySelector('[data-landing-strip]');
    var galleryImages = document.querySelectorAll('.gallery img');
    var landingImages = galleryImages.length ? Array.from(galleryImages).slice(0, 8) : fallbackImages;
    landingImages.forEach(function (image) {
      var photo = document.createElement('img');
      photo.src = image.src;
      photo.alt = image.alt;
      strip.appendChild(photo);
    });
  }

  if (hero) hero.after(inserted);
  else main.prepend(inserted);

  document.querySelectorAll('[data-story-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-story-filter]').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.querySelectorAll('.story-photos img').forEach(function (image) {
        image.hidden = button.dataset.storyFilter !== 'all' && image.dataset.storyCategory !== button.dataset.storyFilter;
      });
    });
  });

  if (layout === 'visual-gallery') {
    var visualDialog = document.createElement('dialog');
    visualDialog.className = 'visual-dialog';
    visualDialog.setAttribute('aria-label', 'Powiększone zdjęcie przestrzeni');
    visualDialog.innerHTML = '<img src="" alt=""><form method="dialog"><button type="submit">Zamknij podgląd</button></form>';
    document.body.appendChild(visualDialog);
    document.querySelectorAll('.visual-card img').forEach(function (image) {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', 'Powiększ zdjęcie: ' + image.alt);
      image.addEventListener('click', function () {
        visualDialog.querySelector('img').src = image.src;
        visualDialog.querySelector('img').alt = image.alt;
        visualDialog.showModal();
      });
      image.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          image.click();
        }
      });
    });
  }

  var viewLabels = {
    round: 'Stoły okrągłe · parkiet centralny',
    long: 'Stoły prostokątne · układ bankietowy',
    dance: 'Parkiet i DJ · strefa taneczna',
    bar: 'Bar i bufet · strefa serwowania'
  };
  document.querySelectorAll('[data-plan-view]').forEach(function (button) {
    button.addEventListener('click', function () {
      var canvas = document.querySelector('[data-plan-canvas]');
      if (!canvas) return;
      canvas.dataset.planView = button.dataset.planView;
      canvas.querySelector('[data-plan-label]').textContent = viewLabels[button.dataset.planView];
      document.querySelectorAll('[data-plan-view]').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });

  document.querySelectorAll('[data-conversion-range]').forEach(function (range) {
    var guestOutput = document.querySelector('[data-conversion-guests]');
    var costOutput = document.querySelector('[data-cost-output]');
    var options = document.querySelectorAll('[data-cost-option]');
    function updateEstimate() {
      var guests = Number(range.value);
      var extras = 0;
      options.forEach(function (option) {
        if (option.checked) extras += Number(option.dataset.costOption === 'rooms' ? 12000 : option.dataset.costOption === 'afterparty' ? 9000 : 6000);
      });
      if (guestOutput) guestOutput.textContent = String(guests);
      if (costOutput) costOutput.textContent = new Intl.NumberFormat('pl-PL').format(guests * 350 + extras) + ' zł';
    }
    range.addEventListener('input', updateEstimate);
    options.forEach(function (option) { option.addEventListener('change', updateEstimate); });
    updateEstimate();
  });

  document.querySelectorAll('[data-visual-season]').forEach(function (button) {
    button.addEventListener('click', function () {
      var season = button.dataset.visualSeason;
      document.querySelectorAll('[data-visual-season]').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.querySelectorAll('.visual-card').forEach(function (card) {
        card.hidden = season !== 'all' && card.dataset.seasonGroup !== season;
      });
    });
  });

  document.querySelectorAll('[data-carousel-prev], [data-carousel-next]').forEach(function (button) {
    button.addEventListener('click', function () {
      var strip = document.querySelector('[data-landing-strip]');
      if (!strip) return;
      strip.scrollBy({ left: button.hasAttribute('data-carousel-next') ? 320 : -320, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-scenario]').forEach(function (button) {
    button.addEventListener('click', function () {
      var copy = document.querySelector('[data-scenario-copy]');
      var message = button.dataset.scenario === 'both'
        ? 'Ceremonia w ogrodzie, a potem wspólne świętowanie w sali — z planem awaryjnym na wypadek deszczu.'
        : 'Przyjęcie weselne w sali, z możliwością wykorzystania ogrodu jako dodatkowej strefy dla gości.';
      if (copy) copy.textContent = message;
      document.querySelectorAll('[data-scenario]').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });

  var eventInfo = {
    wedding: ['Do 180 osób', 'Wesele w wybranym stylu', 'Przyjęcie, ceremonia i noclegi w jednym miejscu.', 'Menu: degustacyjne, klasyczne i sezonowe.'],
    family: ['Do 120 osób', 'Uroczystość rodzinna', 'Przestrzeń na chrzciny, komunie i jubileusze.', 'Menu: rodzinne zestawy oraz propozycje dla dzieci.'],
    business: ['Do 200 osób', 'Spotkanie firmowe', 'Elastyczny układ sali na bankiet lub wydarzenie zespołowe.', 'Menu: przerwy kawowe, bufet i kolacja.']
  };
  var eventTitle = document.querySelector('[data-event-title]');
  if (eventTitle) eventTitle.textContent = eventInfo.wedding[1];
  document.querySelectorAll('[data-event]').forEach(function (button) {
    button.addEventListener('click', function () {
      var content = eventInfo[button.dataset.event];
      document.querySelector('[data-event-capacity]').textContent = content[0];
      document.querySelector('[data-event-title]').textContent = content[1];
      document.querySelector('[data-event-description]').textContent = content[2];
      document.querySelector('[data-event-menu]').textContent = content[3];
      document.querySelectorAll('[data-event]').forEach(function (item) {
        item.setAttribute('aria-selected', String(item === button));
      });
    });
  });

  document.querySelectorAll('[data-checklist-status]').forEach(function (status) {
    var checklist = status.closest('.guide-checklist');
    checklist.querySelectorAll('input[type="checkbox"]').forEach(function (input) {
      input.addEventListener('change', function () {
        var count = checklist.querySelectorAll('input[type="checkbox"]:checked').length;
        status.textContent = count === 3 ? 'Świetnie — macie komplet informacji na pierwszą rozmowę.' : 'Zaznaczone punkty: ' + count + ' z 3. Resztę ustalimy razem.';
      });
    });
  });

  var splitContent = {
    space: ['Przestrzeń do świętowania', 'Ustawienie sali dopasowane do liczby gości i przebiegu uroczystości.', 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&auto=format&fit=crop&q=85', 'Przestrzeń · sala bankietowa'],
    menu: ['Menu na Wasz dzień', 'Sezonowe propozycje, degustacja i opcje dietetyczne do uzgodnienia.', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&auto=format&fit=crop&q=85', 'Menu · stół i detale'],
    rooms: ['Noclegi dla gości', 'Pokoje na miejscu ułatwiają wspólne świętowanie bez pośpiechu.', 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200&auto=format&fit=crop&q=85', 'Noclegi · odpoczynek po uroczystości'],
    garden: ['Ogród i ceremonia', 'Plenerowa sceneria oraz alternatywa w sali na wypadek pogody.', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&auto=format&fit=crop&q=85', 'Ogród · ceremonia'],
    dates: ['Terminy i rezerwacje', 'Podaj orientacyjną datę, a zespół obiektu potwierdzi dostępność.', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&auto=format&fit=crop&q=85', 'Terminy · zapytanie']
  };
  document.querySelectorAll('[data-split-module]').forEach(function (button) {
    button.addEventListener('click', function () {
      var content = splitContent[button.dataset.splitModule];
      document.querySelector('[data-split-title]').textContent = content[0];
      document.querySelector('[data-split-description]').textContent = content[1];
      document.querySelector('[data-split-image]').src = content[2];
      document.querySelector('[data-split-caption]').textContent = content[3];
      document.querySelectorAll('[data-split-module]').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });

  document.querySelectorAll('.layout-panel form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var output = form.querySelector('output');
      if (output) output.textContent = 'Dziękujemy — to demonstracyjny formularz. Skontaktuj się bezpośrednio z obiektem.';
      else if (form.classList.contains('conversion-form')) {
        var contact = document.querySelector('#kontakt');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  if (layout === 'landing') {
    var navigation = document.querySelector('.nav');
    if (navigation) {
      var cta = document.createElement('a');
      cta.className = 'landing-header-cta';
      cta.href = '#layout-contact';
      cta.textContent = 'Zapytaj o wolny termin';
      navigation.appendChild(cta);
    }
    document.querySelectorAll('a[href="#kontakt"]').forEach(function (link) {
      link.href = '#layout-contact';
    });
  }
}());
