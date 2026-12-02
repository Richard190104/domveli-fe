/* DOMVELI | Vianoce na mieru (výzdoba podľa sumy a miesta) | v0.3 (prototyp)
   Popup podľa návrhu z Figmy: formulár vľavo, tmavý panel so zostavou vpravo.
   Vloženie: <div id="dv-rozpocet"></div> kdekoľvek v obsahu stránky.
   Zoznam produktov je v DATA (zachytený z domveli.sk 2026-12-02; c kód, n názov, u cesta, p cena, s sklad (null = u dodávateľa),
   a miesta, r rola main/extra/set, g skupina, i obrázok). Cenu a dostupnosť pri pridaní do košíka overí Shoptet. */
(() => {
  'use strict';
  if (window.__domveliRozpocet) return;
  window.__domveliRozpocet = true;

  const DATA = [{"c":"CL0324","n":"Vianočné LED svetielka 300 LED – 24 m, teplá biela, IP44","u":"/vianocne-led-svetielka-300-led-24-m-tepla-biela/","p":19.9,"s":1,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"528_vianocne-led-svetla-s-parametrami.png"},{"c":"CL4034","n":"Vonkajšia LED svetelná reťaz na batérie 100 LED – 10 m, teplá biela, 8 režimov, ovládač, IP44","u":"/vianocna-led-svetelna-retaz-10-m-100-led-tepla-biela/","p":12.9,"s":3,"a":["balkon","stromcek","interier"],"r":"main","g":"retaz10","i":"516_zimna-reklama-na-teple-led-osvetlenie.png"},{"c":"CL0528","n":"Vianočné LED svetielka FLASH 500 LED – 40 m, teplá biela + studený FLASH, IP44","u":"/vianocne-led-svetielka-flash-500-led-40-m-tepla-biela/","p":29.9,"s":4,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"525-1_vianocne-led-osvetlenie-s-efektom-flash.png"},{"c":"CL0526","n":"Vianočné LED svetielka 500 LED – 40 m, viacfarebné, IP44","u":"/vianocne-led-svetielka-500-led-40m-viacfarebne/","p":29.9,"s":4,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"381-1_500-led-svetelna-retaz-na-vianoce.png"},{"c":"CL0326","n":"Vianočné LED svetielka 300 LED – 24 m, viacfarebné, IP44","u":"/vianocne-led-svetielka-300-led-24m-viacfarebne/","p":19.9,"s":4,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"375_vianocne-led-svetla-300-led--24-m.png"},{"c":"CL4031","n":"Vonkajšia LED svetelná reťaz na batérie 100 LED – 10 m, studená biela, 8 režimov, IP44","u":"/vonkajsia-led-retaz-na-baterie-100-led-10-m-studena-biela/","p":12.9,"s":5,"a":["balkon","stromcek","interier"],"r":"main","g":"retaz10","i":"267_zasnezeny-ker-so-studenymi-led-svetlami.png"},{"c":"CL1006","n":"Vianočná LED svetelná reťaz 1000 LED – 80 m, teplá biela + FLASH, prepojiteľná, IP44","u":"/vianocna-led-svetelna-retaz-1000-led-80-m-tepla-biela-flash/","p":49.9,"s":1,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"608_vianocne-led-svetla-1000-led.png"},{"c":"CL0529","n":"Vianočné LED svetielka FLASH 500 LED – 40 m, studená biela s modrým blikaním, IP44","u":"/vianocne-led-svetielka-flash-500-led-40m-bielo-modre/","p":29.9,"s":3,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"384-1_vianocne-led-svetla-s-efektom-flash.png"},{"c":"CL0525","n":"Vianočné LED svetielka 500 LED – 40 m, studená biela, IP44","u":"/vianocne-led-svetielka-500-led-40m-studena-biela/","p":29.9,"s":4,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"378_vianocne-led-svetla-s-panelom-500-led.png"},{"c":"CL4036","n":"Vonkajšia LED svetelná reťaz na batérie 100 LED – 10 m, viacfarebná, 8 režimov, ovládač, IP44","u":"/vonkajsia-led-retaz-na-baterie-100-led-10-m-viacfarebna/","p":12.9,"s":5,"a":["balkon","stromcek","interier"],"r":"main","g":"retaz10","i":"264_vonkajsia-led-svetelna-retaz-na-baterie-100-led---10-m--viacfarebna--8-rezimov--ovladac--ip44.png"},{"c":"CL0524","n":"Vianočná LED svetelná reťaz 500 LED – 40 m, teplá biela, prepojiteľná, IP44","u":"/vianocna-led-svetelna-retaz-500-led-40-m-tepla-biela/","p":29.9,"s":5,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"602-28_vianocna-led-svetelna-retaz-500-led-40-m-tepla-biela-springos-cl0524.png"},{"c":"CL0547","n":"Vianočné LED svetielka 500 LED – 25 m, studená biela, 8 režimov, IP44","u":"/vianocne-led-svetielka-500-led-25m-studena-biela/","p":29.9,"s":5,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"396-1_zimne-led-osvetlenie-s-informacnym-panelom.png"},{"c":"CL1003","n":"Vianočná LED svetelná reťaz 1000 LED – 80 m, teplá biela, prepojiteľná, IP44","u":"/vianocna-led-svetelna-retaz-1000-led-80-m-tepla-biela/","p":49.9,"s":2,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"611_vianocna-led-svetelna-retaz-1000-led-80-m-tepla-biela-springos-cl1003.png"},{"c":"CL1005","n":"Vianočná LED svetelná reťaz 1000 LED – 80 m, viacfarebná, prepojiteľná, IP44","u":"/vianocna-led-svetelna-retaz-1000-led-80-m-viacfarebna/","p":49.9,"s":2,"a":["dom","balkon","stromcek"],"r":"main","g":"retaz","i":"605_vianocna-led-svetelna-retaz-1000-led-80-m-viacfarebna-springos-cl1005.png"},{"c":"CL0530","n":"Vianočné LED cencúle 500 LED – 20 m, studená biela + FLASH, časovač, IP44","u":"/vianocne-led-cencule-500-led-20-m-studena-biela-casovac/","p":51.9,"s":null,"a":["dom","balkon"],"r":"main","g":"cencule","i":"48-2_vianocne-led-cencule-500-led--20-m--studena-biela-s-flash-efektom---vonkajsie-osvetlenie-domu.jpg"},{"c":"CL0531","n":"Vianočné LED cencúle 500 LED – 21,5 m, teplá biela + FLASH, časovač, IP44","u":"/vianocne-led-cencule-500-led-21-5-m-tepla-biela-flash/","p":51.9,"s":2,"a":["dom","balkon"],"r":"main","g":"cencule","i":"45-7_led-cencule.jpg"},{"c":"CL0532","n":"Vianočné LED cencúle 500 LED – 20 m, teplá + studená biela, diaľkové ovládanie, IP44","u":"/vianocne-led-cencule-500-led-20-m-tepla-studena-biela/","p":51.9,"s":null,"a":["dom","balkon"],"r":"main","g":"cencule","i":"57_vianocne-led-cencule-500-led--20-m--tepla-a-studena-biela---vianocne-osvetlenie-domu.jpg"},{"c":"CL0318","n":"Vianočné LED cencúle 300 LED – 12 m, modré + FLASH, IP44","u":"/vianocne-led-cencule-300-led-12-m-modre-flash/","p":34.9,"s":2,"a":["dom","balkon"],"r":"main","g":"cencule","i":"234-4_modre-vianocne-led-cencule-300-led--12-m--s-flash-efektom-na-streche-domu.jpg"},{"c":"CL0330","n":"Vianočné LED cencúle 300 LED – 13 m, studená biela + FLASH, časovač, IP44","u":"/vianocne-led-cencule-300-led-13-m-studena-biela-flash/","p":34.9,"s":1,"a":["dom","balkon"],"r":"main","g":"cencule","i":"225_vianocne-led-cencule-300-led--13-m--studena-biela-s-flash-efektom---dekoracia-odkvapov-domu.jpg"},{"c":"CL0331","n":"Vianočné LED cencúle 300 LED – 12 m, teplá biela + FLASH, časovač, IP44","u":"/vianocne-led-cencule-300-led-12-m-tepla-biela-flash/","p":34.9,"s":3,"a":["dom","balkon"],"r":"main","g":"cencule","i":"222_vianocne-led-cencule-300-led--12-m--tepla-biela-s-flash-efektom---osvetlenie-domu.png"},{"c":"CL0518","n":"Vianočné LED cencúle 500 LED – 20 m, modré + FLASH, IP44","u":"/vianocne-led-cencule-500-led-20-m-modre-flash/","p":51.9,"s":1,"a":["dom","balkon"],"r":"main","g":"cencule","i":"54-3_modre-vianocne-led-cencule-500-led--20-m-s-flash-efektom---vianocne-osvetlenie-strechy.png"},{"c":"CL0332","n":"Vianočné LED cencúle 300 LED – 12 m, teplá + studená biela, 8 režimov, ovládač, IP44","u":"/vianocne-led-cencule-300-led-12-m-tepla-studena-biela-ovladac/","p":34.9,"s":2,"a":["dom","balkon"],"r":"main","g":"cencule","i":"231-1_vianocne-led-cencule-300-led--12-m--tepla-a-studena-biela---svetelna-vyzdoba-strechy-domu.png"},{"c":"CL0319","n":"Vianočné LED cencúle 300 LED – 12 m, viacfarebné + FLASH, IP44","u":"/vianocne-led-cencule-300-led-12-m-viacfarebne-flash/","p":34.9,"s":1,"a":["dom","balkon"],"r":"main","g":"cencule","i":"228_viacfarebne-vianocne-led-cencule-300-led--12-m-s-flash-efektom-na-streche-domu.jpg"},{"c":"CL0301","n":"Vianočné LED cencúle 300 LED – 12 m, teplá biela, 8 režimov, IP44","u":"/vianocne-led-cencule-12m-300-led-tepla-biela/","p":34.9,"s":5,"a":["dom","balkon"],"r":"main","g":"cencule","i":"584-15_vianocne-led-cencule-springos-cl0301---300-led--12-m--tepla-biela--vonkajsie-vianocne-osvetlenie-ip44.png"},{"c":"CL0200","n":"Vianočné LED cencúle 200 LED – 8 m, studená biela, 8 režimov, IP44","u":"/vianocne-led-cencule-200-led-8-m-studena-biela/","p":26.9,"s":4,"a":["dom","balkon"],"r":"main","g":"cencule","i":"240_vianocne-led-cencule-200-led--8-m--studena-biela---vonkajsie-osvetlenie-strechy-domu.jpg"},{"c":"CL0201","n":"Vianočné LED cencúle 200 LED – 8 m, teplá biela, 8 režimov, IP44","u":"/vianocne-led-cencule-200-led-8-m-tepla-biela/","p":26.9,"s":5,"a":["dom","balkon"],"r":"main","g":"cencule","i":"237_vianocne-led-cencule-200-led--8-m--tepla-biela---svetelna-dekoracia-na-odkvapy-domu.jpg"},{"c":"CL0501","n":"Vianočné LED cencúle 20 m – 500 LED, teplá biela, 8 režimov, IP44","u":"/vianocne-led-cencule-20m-500-led-tepla-biela/","p":49.9,"s":5,"a":["dom","balkon"],"r":"main","g":"cencule","i":"581-64_vianocne-led-cencule-springos-cl0501---500-led--20-m--tepla-biela--vonkajsie-vianocne-osvetlenie-ip44.png"},{"c":"CL0519","n":"Vianočné LED cencúle 500 LED – 20 m, viacfarebné + FLASH, IP44","u":"/vianocne-led-cencule-500-led-20-m-viacfarebne-flash/","p":51.9,"s":3,"a":["dom","balkon"],"r":"main","g":"cencule","i":"51-2_viacfarebne-vianocne-cencule-500-led--20-m-s-flash-efektom---svetelna-dekoracia-domu.jpg"},{"c":"CL4117","n":"LED svetelná hadica 480 LED – 20 m, studená biela, 8 režimov, IP44","u":"/led-svetelna-hadica-480-led-20-m-studena-biela/","p":28.9,"s":4,"a":["dom","balkon"],"r":"main","g":"hadica","i":"243_led-svetelna-hadica-480-led---20-m--studena-biela--8-rezimov--ip44.png"},{"c":"CL4122","n":"Vianočný LED sob 100 LED – 69 cm, teplá biela, časovač, IP44","u":"/vianocny-led-sob-100-led-69-cm-tepla-biela-ip44/","p":59.9,"s":4,"a":["dom"],"r":"extra","g":"dekoracia","i":"297_vianocny-svietiaci-sob-s-led-dekoraciou.png"},{"c":"CL4116","n":"LED svetelná hadica 480 LED – 20 m, teplá biela, 8 režimov, IP44","u":"/led-svetelna-hadica-480-led-20-m-tepla-biela/","p":28.9,"s":3,"a":["dom","balkon"],"r":"main","g":"hadica","i":"246_led-svetelna-hadica-480-led---20-m--tepla-biela--8-rezimov--ip44.png"},{"c":"CL4158","n":"LED vianočný stromček 180 cm – 249 RGB LED, Bluetooth, ovládanie mobilom","u":"/led-vianocny-stromcek-180-cm-249-rgb-led-bluetooth/","p":109.9,"s":2,"a":["stromcek"],"r":"main","g":"strom","i":"563-41_zlaty-led-vianocny-stromcek-domveli-sk.png"},{"c":"CL4118","n":"LED svetelná hadica 480 LED – 20 m, viacfarebná, 8 režimov, IP44","u":"/multikolorova-svetelna-retaz-had-480-led-s-programatorom/","p":28.9,"s":3,"a":["dom","balkon"],"r":"main","g":"hadica","i":"249_led-svetelna-hadica-480-led---20-m--viacfarebna--8-rezimov--ip44.png"},{"c":"CA0730","n":"Vianočná ruža na stromček s klipom – krémovo-zlatá, 13 cm","u":"/vianocna-ruza-kremovo-zlata-s-klipom-13-cm/","p":1.9,"s":3,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"441_trblietava-zlata-poinsettia-na-vianocny-stromcek.png"},{"c":"CA0750","n":"Vianočné ozdoby na stromček – snehové vločky 10 cm, biele, trblietavé, 12 ks","u":"/vianocne-snehove-vlocky-na-stromcek-10-cm-12-ks/","p":5.9,"s":2,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"348_trblietave-snehove-vlocky---12-ks.png"},{"c":"CA1456","n":"Zelené háčiky na vianočné ozdoby – 150 ks","u":"/zelene-haciky-na-vianocne-ozdoby-150-ks/","p":6.9,"s":3,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"423-1_vianocne-zelene-haciky-v-baleni.png"},{"c":"CA0209","n":"Vianočná dekorácia – červené bobule jarabiny na drôtiku, 100 ks","u":"/vianocna-dekoracia-bobule-jarabiny-cervene-100-ks/","p":6.9,"s":2,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"411_cervene-trblietave-bobule-na-drotikoch.png"},{"c":"CA0966","n":"Vianočné ozdoby na stromček 40 ks – červené a zlaté, mix tvarov, nerozbitné","u":"/vianocne-ozdoby-na-stromcek-40-ks-cervene/","p":10.9,"s":4,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"312_vianocna-kolekcia-ozdob-40-kusov.png"},{"c":"CA1554","n":"Vianočné gule na stromček 30 ks – ružové, 4/5/6 cm, nerozbitné","u":"/vianocne-gule-30-ks-ruzove-4-5-6-cm/","p":5.9,"s":2,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"360-2_a9eea526-1255-4279-b524-18f04b376e5c.png"},{"c":"CA0870","n":"Vianočné gule na stromček 16 ks – 8 cm, zlato-biele, mix vzorov","u":"/vianocne-gule-16-ks-8-cm-zlato-biele/","p":17.9,"s":3,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"276-1_vianocna-kolekcia-16-ozdob.png"},{"c":"CA0157","n":"Vianočné ozdoby na stromček 77 ks – zlaté, 21 vzorov, nerozbitné","u":"/vianocne-ozdoby-77-ks-zlate-nerozbitne/","p":29.9,"s":1,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"270-1_vianocne-ozdoby-na-stromcek-77-ks---zlate--21-vzorov--nerozbitne.png"},{"c":"CA0732","n":"Vianočná ruža na stromček 13 cm – červená so zlatými trblietkami","u":"/vianocna-ruza-cervena-zlate-trblietky-13-cm/","p":1.9,"s":6,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"438_vianocna-trblietava-poinsettia-s-detailmi.png"},{"c":"CA0729","n":"Vianočná ruža na stromček s klipom – červeno-zlatá, 13 cm","u":"/vianocna-ruza-cerveno-zlata-s-klipom-13-cm/","p":1.9,"s":6,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"435_vianocna-cerveno-zlata-poinsettia-s-klipom.png"},{"c":"CA0723","n":"Vianočná ozdoba vianočná ruža/Poinsettia 11x11 cm","u":"/vianocna-kvetina-na-stromcek-10x10-cm-biela/","p":1.9,"s":6,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"354_trblietavy-biely-vianocny-kvet.png"},{"c":"CA1230","n":"Vianočná magnólia na stromček 24 cm – červená, trblietavá","u":"/vianocna-magnolia-na-stromcek-24-cm-cervena/","p":2.5,"s":6,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"342_vianocna-cervena-poinsettia-s-detailmi.png"},{"c":"CA1380","n":"Vianočná hviezda na stromček 15 cm – zlatá, nerozbitná","u":"/vianocna-hviezda-na-stromcek-15-cm-zlata/","p":2.9,"s":6,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"336_vianocna-hviezda-na-stromcek-15-cm---zlata--nerozbitna.png"},{"c":"CA1466","n":"Čierne háčiky na vianočné ozdoby, 60 ks","u":"/cierne-haciky-na-vianocne-ozdoby-60-ks/","p":4.5,"s":5,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"345_vianocne-cierne-s-haciky---60-kusov.png"},{"c":"CA1516","n":"Červené vianočné guľôčky na drôtikoch 6 zväzkov po 9 guľôčok - nerozbitné","u":"/vianocne-dekoracne-gulocky-cervene-6-zvazvok/","p":8.9,"s":5,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"432_vianocne-cervene-ozdobne-gulicky-v-zvazkoch.png"},{"c":"CA0173","n":"Vianočné gule na stromček 30 ks – strieborné, 4/5/6 cm, nerozbitné","u":"/vianocne-gule-30-ks-strieborne-4-5-6-cm/","p":8.9,"s":6,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"291-1_vianocna-suprava-striebornych-ozdob-30-ks.png"},{"c":"CA0172","n":"Vianočné gule na stromček 30 ks – zlaté, 4/5/6 cm, nerozbitné","u":"/vianocne-gule-na-stromcek-30-ks-zlate-4-5-6-cm/","p":8.9,"s":4,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"288-1_vianocna-kolekcia-zlatych-ozdob.png"},{"c":"CA1515","n":"Zlaté vianočné guľôčky na drôtikoch 6 zväzkov po 9 guľôčok - nerozbitné","u":"/zlate-vianocne-gulocky-na-drotikoch-6-zvazkov/","p":8.9,"s":5,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"357_zlate-vianocne-gulocky---6-zvazkov.png"},{"c":"CA1517","n":"Vianočné ozdoby na stromček 18 ks – bordové a fialové gule a hviezdy","u":"/vianocne-ozdoby-18-ks-bordove-fialove/","p":12.9,"s":3,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"366_vianocna-sada-ozdob-v-cervenej-a-ruzovej.png"},{"c":"CA1470","n":"Vianočné slamené ozdoby na stromček 48 ks – zlaté, 6/11 cm","u":"/vianocne-slamene-ozdoby-na-stromcek-48-ks-zlate/","p":13.9,"s":3,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"333_vianocne-slamene-ozdoby-na-stromcek-48-ks---zlate--6-11-cm.png"},{"c":"CA0987","n":"Vianočné gule na stromček 30 ks – červeno-biele, 5,5 cm, nerozbitné","u":"/vianocne-gule-30-ks-cerveno-biele-5-5-cm/","p":16.9,"s":3,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"363_vianocne-gule-na-stromcek-30-ks---cerveno-biele--5-5-cm--nerozbitne.png"},{"c":"CA0871","n":"Vianočné gule na stromček 16 ks – zlato-čierne, 7 cm, nerozbitné","u":"/vianocne-gule-16-ks-zlato-cierne-7-cm/","p":17.9,"s":2,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"279_vianocne-gule-na-stromcek-16-ks---zlato-cierne--7-cm--nerozbitne.png"},{"c":"CA0873","n":"Vianočné gule na stromček 30 ks – námornícka modrá, 7,5 cm, nerozbitné","u":"/vianocne-gule-30-ks-namornicka-modra-7-5-cm/","p":18.9,"s":1,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"285_suprava-modrych-vianocnych-ozdob-30-kusov.png"},{"c":"CA0878","n":"Vianočné gule na stromček 30 ks – biele, 7,5 cm, nerozbitné","u":"/vianocne-gule-30-ks-biele-7-5-cm-nerozbitne/","p":20.9,"s":4,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"282-1_vianocna-sada-bielych-ozdob-30-kusov.png"},{"c":"CA0158","n":"Vianočné ozdoby na stromček 77 ks – ružové, 21 vzorov, nerozbitné","u":"/vianocne-ozdoby-77-ks-ruzove-nerozbitne/","p":29.9,"s":2,"a":["stromcek"],"r":"extra","g":"ozdoby","i":"273_ruzova-kolekcia-vianocnych-ozdob-77-ks.png"},{"c":"CL0018","n":"LED svetelná reťaz na batérie 100 LED – 10 m, teplá biela, strieborný drôt","u":"/led-svetelna-retaz-na-baterie-100-led-10-m-tepla-biela/","p":6.9,"s":6,"a":["balkon","stromcek","interier"],"r":"main","g":"retaz10","i":"531_dekoracne-led-svetla-s-teplym-leskom.png"},{"c":"CL4023","n":"LED svetelný záves 300 LED – 3 × 3 m, studená biela, 8 režimov, ovládač","u":"/led-svetelny-zaves-300-led-3x3-m-studena-biela/","p":18.9,"s":1,"a":["balkon","interier"],"r":"main","g":"zaves","i":"306_led-svetelny-zaves-300-led---3--3-m--studena-biela--8-rezimov--ovladac.png"},{"c":"CL0021","n":"LED svetelná reťaz na batérie 100 LED – 10 m, viacfarebná, IP44","u":"/led-svetelna-retaz-na-baterie-100-led-10-m-viacfarebna/","p":6.9,"s":6,"a":["balkon","stromcek","interier"],"r":"main","g":"retaz10","i":"258-1_viacfarebne-led-svetla-v-zimnej-scenerii.png"},{"c":"CL0019","n":"LED svetelná reťaz na batérie 100 LED – 10 m, studená biela, IP44","u":"/led-svetelna-retaz-na-baterie-100-led-10-m-studena-biela/","p":6.9,"s":3,"a":["balkon","stromcek","interier"],"r":"main","g":"retaz10","i":"534_zimne-led-svetla-s-dekoraciami.png"},{"c":"CL4139","n":"Vianočná LED svetelná záclona s hviezdami, 70 LED, 2,5 m, teplá biela, 8 režimov","u":"/vianocna-led-zaclona-hviezdy-70-led-tepla-biela/","p":15.9,"s":2,"a":["interier"],"r":"main","g":"zaves","i":"510_zlate-hviezdy-v-okne.png"},{"c":"CL4022","n":"LED svetelný záves 300 LED – 3 × 3 m, teplá biela, 8 režimov, ovládač, IP44","u":"/led-svetelny-zaves-300-led-3x3-m-tepla-biela/","p":18.9,"s":6,"a":["balkon","interier"],"r":"main","g":"zaves","i":"303_teple-led-zavesne-svetla-pri-okne.png"},{"c":"CL4098","n":"LED svetelný záves 300 LED – 3 × 3 m, viacfarebný, 8 režimov, ovládač, IP44","u":"/led-svetelny-zaves-300-led-3x3-m-viacfarebny/","p":18.9,"s":1,"a":["balkon","interier"],"r":"main","g":"zaves","i":"300_farebna-led-svetelna-opona-v-obyvacke.png"},{"c":"CA0989","n":"Bordová vianočná girlanda z gulí 160 cm – 130 ozdôb","u":"/bordova-vianocna-girlanda-z-guli-160-cm/","p":36.9,"s":2,"a":["interier"],"r":"extra","g":"girlanda","i":"572_bordova-vianocna-girlanda-zo-130-ozdobnych-guli-160-cm---springos-ca0989.png"},{"c":"CA0891","n":"Perlová vianočná girlanda na stromček – krémová, 10 m, 8 mm","u":"/vianocna-perlova-retaz-8-mm-10-m-kremova/","p":7.9,"s":5,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"414_perlova-vianocna-girlanda-na-stromcek---kremova--10-m--8-mm.jpg"},{"c":"HA0200","n":"Vianočný návlek na stoličku – Mikulášska čiapka, 60 × 50 cm","u":"/vianocny-potah-na-stolicku-ciapka-santa-claus/","p":2.5,"s":6,"a":["interier"],"r":"extra","g":"textil","i":"450_7806-ha0200-pokrowiec-na-krzeslo-m1.jpg"},{"c":"CA0613","n":"Vianočný obal na fľašu – červený škriatok, 29 cm","u":"/vianocny-obal-na-flasu-cerveny-skriatok/","p":5.9,"s":3,"a":["interier"],"r":"extra","g":"dekoracia","i":"447_7721-ca0613-pokrowiec-na-butelke-32x14-cm-m1.jpg"},{"c":"614","n":"Perlová vianočná girlanda na stromček – červená, 10 m, 7 mm","u":"/vianocna-perlova-girlanda-cervena-10-m-7-mm/","p":7.9,"s":5,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"614-2_vianocna-koralkova-girlanda-na-cievke-10-m---koraliky-8-mm.png"},{"c":"CA0982","n":"Zlatá vianočná girlanda z gulí 160 cm – 130 ozdôb","u":"/zlata-vianocna-girlanda-z-guli-160-cm/","p":34.9,"s":6,"a":["interier"],"r":"extra","g":"girlanda","i":"575_zlata-vianocna-girlanda-zo-130-ozdobnych-guli--dlzka-160-cm---springos-ca0982.jpg"},{"c":"CA0983","n":"Strieborná vianočná girlanda z gulí 160 cm – 130 ozdôb","u":"/strieborna-vianocna-girlanda-z-guli-160-cm/","p":34.9,"s":4,"a":["interier"],"r":"extra","g":"girlanda","i":"569_strieborna-vianocna-girlanda-z-guli-160-cm---springos-ca0983.jpg"},{"c":"CA1388","n":"Vianočný veniec z gulí 34 cm – zlatý a ružovozlatý, 55 ozdôb","u":"/zlaty-vianocny-veniec-34-cm/","p":17.9,"s":3,"a":["interier"],"r":"extra","g":"girlanda","i":"566_ruzovozlaty-vianocny-veniec-s-priemerom-34-cm--zdobeny-55-matnymi--lesklymi-a-trblietavymi-gulami-v-ruzovozlatych-odtienoch--veniec-visi-na-tmavych-vchodovych-dverach-obklopenych-zasnezenymi-vetvickami-a-teplymi-vianocnymi-svetielkami--luxusna-vianocna-dekoracia-domveli.png"},{"c":"HA0201","n":"Vianočný návlek na stoličku – sivá mikulášska čiapka, 63 × 48 cm","u":"/vianocny-navlek-na-stolicku-siva-ciapka/","p":2.5,"s":6,"a":["interier"],"r":"extra","g":"textil","i":"459_7824-ha0201-pokrowiec-na-krzeslo-m1.jpg"},{"c":"CA0600","n":"Vianočné obaly na príbor – červené stromčeky, 2 ks","u":"/vianocne-obaly-na-pribor-cervene-stromceky-2-ks/","p":2.9,"s":6,"a":["interier"],"r":"extra","g":"dekoracia","i":"402_7633-ca0600-pokrowiec-na-sztucce-18x20-cm-2-szt-m1.jpg"},{"c":"CA0603","n":"Vianočné obaly na príbor – siví škriatkovia, 2 ks","u":"/vianocne-obaly-na-pribor-sivi-skriatkovia-2ks/","p":3.9,"s":5,"a":["interier"],"r":"extra","g":"dekoracia","i":"453_7648-ca0603-pokrowiec-na-sztucce-2-szt-m1.jpg"},{"c":"CA0072","n":"Vianočný škriatok 37 cm – sivý s bielou bradou","u":"/vianocny-skriatok-37-cm-sivy/","p":6.9,"s":4,"a":["interier"],"r":"extra","g":"dekoracia","i":"417_9019-ca0072-skrzat-gnom-37-cm-m1.jpg"},{"c":"CA1460","n":"Vianočné obliečky na vankúše 40 × 40 cm – červeno-čierne, 4 ks","u":"/vianocne-obliecky-na-vankuse-40x40-4ks/","p":9.9,"s":5,"a":["interier"],"r":"extra","g":"textil","i":"444-1_vianocne-obliecky-na-vankuse-40--40-cm---cerveno-cierne--4-ks.jpg"},{"c":"CA1459","n":"Vianočné obliečky na vankúše 40 × 40 cm – soby a vianočné motívy, 4 ks","u":"/vianocne-obliecky-na-vankuse-springos-40x40-cm-4-ks/","p":9.9,"s":5,"a":["interier"],"r":"extra","g":"textil","i":"456-2_vianocne-obliecky-na-vankuse-40--40-cm---soby-a-vianocne-motivy--4-ks.jpg"},{"c":"CA0071","n":"Vianočný škriatok 42 cm – červeno-sivý s bielou bradou","u":"/vianocny-skriatok-42-cm-cerveno-sivy/","p":17.9,"s":3,"a":["interier"],"r":"extra","g":"dekoracia","i":"420_vianocny-skriatok-42-cm---cerveno-sivy-s-bielou-bradou.jpg"},{"c":"CA1390","n":"Vianočný veniec z gulí – bielo-strieborný, 34 cm","u":"/vianocny-veniec-z-guli-bielo-strieborny-34-cm/","p":17.9,"s":3,"a":["interier"],"r":"extra","g":"girlanda","i":"426-1_luxusny-vianocny-veniec-zo-55-gul.png"},{"c":"CA0934","n":"Hustá biela vianočná reťaz na stromček 6 m – Ø 15 cm","u":"/husta-biela-vianocna-retaz-6m-15cm/","p":17.9,"s":1,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"465_husta-biela-vianocna-retaz-na-stromcek-6-m----15-cm.jpg"},{"c":"CA0933","n":"Zlatá vianočná reťaz na stromček 6 m – lesklá","u":"/zlata-vianocna-retaz-na-stromcek-6m/","p":11.9,"s":2,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"477_zlata-vianocna-retaz-na-stromcek-6-m---leskla.jpg"},{"c":"CA0935","n":"Vianočná reťaz na stromček 6 m – tmavozelená s bielymi končekmi","u":"/vianocna-retaz-6m-zasnezena-zeleno-biela/","p":17.9,"s":3,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"471_vianocna-retaz-na-stromcek-6-m---tmavozelena-s-bielymi-koncekmi.jpg"},{"c":"CA0932","n":"Modrá vianočná reťaz na stromček 6 m – lesklá","u":"/modra-vianocna-retaz-na-stromcek-6m/","p":12.9,"s":2,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"474_modra-vianocna-retaz-na-stromcek-6-m---leskla.jpg"},{"c":"CA0946","n":"Hustá vianočná reťaz na stromček 6 m – zelená, Ø 15 cm","u":"/husta-zelena-vianocna-retaz-6m-15cm/","p":17.9,"s":3,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"468_husta-vianocna-retaz-na-stromcek-6-m---zelena---15-cm.jpg"},{"c":"CA0931","n":"Vianočná reťaz na stromček 6 m – červeno-zlatá","u":"/vianocna-retaz-6m-cerveno-zlata/","p":11.9,"s":5,"a":["stromcek"],"r":"extra","g":"retaz-ozdoba","i":"462_vianocna-retaz-na-stromcek-6-m---cerveno-zlata.jpg"},{"c":"CA0765","n":"Vianočná zelená girlanda 270 cm – hustá dekorácia z PVC","u":"/vianocna-zelena-girlanda-270-cm/","p":12.9,"s":6,"a":["interier","dom"],"r":"extra","g":"girlanda","i":"399-7_vianocna-zelena-girlanda-270-cm---husta-dekoracia-z-pvc.jpg"},{"c":"537","n":"Farebné Vianoce – kompletný set LED osvetlenia domu","u":"/farebne-vianoce---kompletny-set-led-osvetlenia-domu--1480-led/","p":105.9,"s":3,"a":["dom"],"r":"set","g":"set","i":"537_farebne-vianoce-osvetleny-domospel-prosim--5.png"},{"c":"480","n":"Zlaté Vianoce – kompletný set LED osvetlenia domu","u":"/vianocny-set-zlate-vianoce-osvetlenie-domu/","p":129.9,"s":2,"a":["dom"],"r":"set","g":"set","i":"480_zlate-vianoce-svietiaci-set-pre-dom.png"},{"c":"549","n":"Ľadový balkón – vianočný set 600 LED, studená biela, 3 produkty","u":"/ladovy-balkon-vianocny-led-set-600-led/","p":53.9,"s":1,"a":["balkon"],"r":"set","g":"set","i":"549_zimny-balkon-s-led-svetlami.png"},{"c":"543","n":"Kúzelný balkón – vianočný set 600 LED, teplá biela, 3 produkty","u":"/kuzelny-balkon-vianocny-led-set-600-led/","p":53.9,"s":3,"a":["balkon"],"r":"set","g":"set","i":"543_kuzelny-balkon-vianocny-svetelny-set.png"},{"c":"540","n":"Zlatý stromček – vianočný set 500 LED + 46 zlatých ozdôb","u":"/zlaty-stromcek-500-led-46-ozdob-/","p":54.9,"s":3,"a":["stromcek"],"r":"set","g":"set","i":"540_zlaty-stromcek---vianocny-set-500-led-46-zlatych-ozdob.png"},{"c":"501","n":"Zimná rozprávka – vianočný set 30 bielych gulí, 12 vločiek a 6 m reťaze","u":"/zimna-rozpravka-vianocny-set/","p":42.9,"s":1,"a":["stromcek"],"r":"set","g":"set","i":"501_zimna-rozpravka-biely-vianocny-set.png"},{"c":"495","n":"Červená elegancia – vianočný set 40 ozdôb, 6 červených magnólií a 6 m reťaze","u":"/cervena-elegancia-vianocny-set/","p":42.9,"s":3,"a":["stromcek"],"r":"set","g":"set","i":"495_cervena-vianocna-elegancia-s-magnoliami.png"},{"c":"507","n":"Vianočný stôl – výhodný set pre 4 osoby s návlekmi na stoličky a dekoráciami","u":"/vianocny-stol-vyhodny-set/","p":17.9,"s":2,"a":["interier"],"r":"set","g":"set","i":"507_vianocny-stol-s-kompletnou-vyzdobou.png"},{"c":"504","n":"Vianočná pohoda – set 4 obliečok na vankúše, škriatka a LED svetielok","u":"/vianocna-pohoda-vyhodny-set/","p":29.9,"s":3,"a":["interier"],"r":"set","g":"set","i":"504_vianocna-pohoda-v-utulnom-domove.png"}];
  const IMG = 'https://cdn.myshoptet.com/usr/www.domveli.sk/user/shop/related/';
  const AREAS = [
    { id: 'dom', label: 'Dom a fasáda' },
    { id: 'balkon', label: 'Balkón a terasa' },
    { id: 'stromcek', label: 'Vianočný stromček' },
    { id: 'interier', label: 'Obývačka a interiér' }
  ];
  const PRESETS = [50, 100, 150, 200];
  const FREE_SHIPPING = 60;
  const GROUP = { cencule: 'cencúle', hadica: 'svetelná hadica', retaz: 'svetelná reťaz', retaz10: 'reťaz na batérie', zaves: 'svetelný záves', strom: 'LED stromček', 'girlanda-led': 'LED girlanda' };

  const eur = n => n.toFixed(2).replace('.', ',') + ' €';
  const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const maxQty = p => (p.s === null ? 3 : Math.min(p.s, 3));
  const $$ = (r, s) => r.querySelector(s);

  // zostavenie balíkov: hlavný produkt (1 až 3 ks) + doplnky z rôznych skupín do zvyšku sumy
  function fill(rest, extras) {
    const lines = []; let spent = 0; const used = new Set();
    while (lines.length < 4) {
      let best = null;
      for (const e of extras) if (!used.has(e.c) && e.p <= rest - spent + 1e-9 && (!best || e.p > best.p)) best = e;
      if (!best) break;
      used.add(best.c); lines.push({ item: best, qty: 1 }); spent += best.p;
    }
    return { lines, spent };
  }
  function packages(budget, area) {
    const ok = p => p.a.includes(area);
    const mains = DATA.filter(p => p.r === 'main' && ok(p) && p.p <= budget);
    const extras = DATA.filter(p => p.r === 'extra' && ok(p));
    const sets = DATA.filter(p => p.r === 'set' && ok(p) && p.p <= budget).sort((a, b) => b.p - a.p);
    const best = {};
    for (const m of mains) for (let q = 1; q <= maxQty(m) && m.p * q <= budget; q++) {
      const f = fill(budget - m.p * q, extras);
      const c = { lines: [{ item: m, qty: q }, ...f.lines], total: m.p * q + f.spent, g: m.g };
      if (!best[m.g] || c.total > best[m.g].total) best[m.g] = c;
    }
    const list = Object.values(best).sort((a, b) => b.total - a.total).slice(0, 3);
    if (sets[0]) list.push({ lines: [{ item: sets[0], qty: 1 }], total: sets[0].p, g: 'set', isSet: true });
    list.sort((a, b) => b.total - a.total);
    list.forEach((k, i) => { k.title = k.isSet ? 'Hotový set' : i === 0 ? 'Najlepšie využitie rozpočtu' : 'Variant: ' + (GROUP[k.g] || 'výzdoba'); });
    return list.slice(0, 4);
  }
  const cheapest = area => DATA.filter(p => p.r !== 'extra' && p.a.includes(area)).sort((a, b) => a.p - b.p)[0];

  function addOne(code, amount) {
    return new Promise(resolve => {
      let done = false;
      const fin = ok => { if (done) return; done = true; document.removeEventListener('ShoptetCartAddCartItem', okH); document.removeEventListener('ShoptetCartAddCartItemFailed', noH); resolve(ok); };
      const okH = () => fin(true), noH = () => fin(false);
      document.addEventListener('ShoptetCartAddCartItem', okH);
      document.addEventListener('ShoptetCartAddCartItemFailed', noH);
      try { window.shoptet.cartShared.addToCart({ productCode: code, amount }, true); } catch (e) { fin(false); }
      setTimeout(() => fin(true), 6000);
    });
  }

  let budget = null, area = '', calc = false, pk = [], sel = 0, root = null, prevFocus = null;
  const $ = s => root.querySelector(s);

  function build() {
    root = document.createElement('div');
    root.className = 'dv-rz';
    root.hidden = true;
    root.innerHTML = `
      <div class="dv-rz__dlg" role="dialog" aria-modal="true" aria-labelledby="dv-rz-t">
        <button type="button" class="dv-rz__x" aria-label="Zavrieť">×</button>
        <div class="dv-rz__cols">
          <div class="dv-rz__left">
            <h2 class="dv-rz__t" id="dv-rz-t">Vianoce na mieru</h2>
            <p class="dv-rz__intro">Zadajte svoj rozpočet a vyberte miesto. Nájdeme vhodné vianočné produkty za najlepšiu cenu.</p>
            <div class="dv-rz__f"><label for="dv-rz-sum">Váš rozpočet</label>
              <div class="dv-rz__qty"><button type="button" data-step="-10" aria-label="Menej">−</button><input id="dv-rz-sum" type="number" inputmode="decimal" min="5" max="2000" step="1" placeholder="napr. 150 €"><button type="button" data-step="10" aria-label="Viac">+</button></div>
              <div class="dv-rz__chips" role="group" aria-label="Rýchly výber sumy">${PRESETS.map(m => `<button type="button" data-sum="${m}">${m} €</button>`).join('')}</div>
              <p class="dv-rz__hint">Odporúčané produkty prispôsobíme vášmu rozpočtu.</p></div>
            <div class="dv-rz__f"><label for="dv-rz-area">Kde chcete vytvoriť vianočnú atmosféru?</label><select id="dv-rz-area"><option value="">Vyberte miesto</option>${AREAS.map(a => `<option value="${a.id}">${h(a.label)}</option>`).join('')}</select><p class="dv-rz__hint">Obývačka, balkón, terasa a ďalšie miesta</p></div>
            <button type="button" class="dv-rz__calc">Vypočítať vhodné produkty</button>
            <div class="dv-rz__lmsg" role="alert"></div>
          </div>
          <div class="dv-rz__right">
            <p class="dv-rz__rl">Vaša zostava</p>
            <div class="dv-rz__res" aria-live="polite"></div>
            <button type="button" class="dv-rz__cta">Pridať celú zostavu do košíka</button>
            <div class="dv-rz__msg"></div>
          </div>
      </div>`;
    document.body.appendChild(root);
    const inp = $('#dv-rz-sum');
    root.addEventListener('click', e => {
      if (e.target === root || e.target.closest('.dv-rz__x')) return close();
      const st = e.target.closest('[data-step]');
      if (st) return setBudget((budget || 0) + parseFloat(st.dataset.step));
      const chip = e.target.closest('[data-sum]');
      if (chip) return setBudget(Number(chip.dataset.sum));
      const alt = e.target.closest('[data-pk]');
      if (alt) { sel = +alt.dataset.pk; return render(); }
      if (e.target.closest('.dv-rz__calc')) return compute();
      if (e.target.closest('.dv-rz__cta')) return addAll();
    });
    inp.addEventListener('input', () => {
      const v = parseFloat(String(inp.value).replace(',', '.'));
      budget = v >= 5 && v <= 2000 ? v : null; calc = false; sel = 0; render();
    });
    inp.addEventListener('change', () => { const v = parseFloat(String(inp.value).replace(',', '.')); if (!isNaN(v)) setBudget(v); });
    $('#dv-rz-area').addEventListener('change', e => { area = e.target.value; calc = false; sel = 0; render(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') compute(); });
    document.addEventListener('keydown', e => { if (!root.hidden && e.key === 'Escape') close(); });
  }

  function setBudget(v) {
    v = Math.max(5, Math.min(2000, Math.round(v)));
    $('#dv-rz-sum').value = v;
    if (v === budget) return;
    budget = v; calc = false; sel = 0; render();
  }

  function compute() {
    const m = $('.dv-rz__lmsg');
    if (!budget) { m.textContent = 'Zadajte rozpočet aspoň 5 €.'; return; }
    if (!area) { m.textContent = 'Vyberte miesto.'; return; }
    m.textContent = ''; calc = true; sel = 0; render();
  }

  function render() {
    root.querySelectorAll('[data-sum]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.sum) === budget)));
    const cta = $('.dv-rz__cta'), msg = $('.dv-rz__msg');
    msg.textContent = '';
    if (!calc) $('.dv-rz__lmsg').textContent = '';
    if (!calc) {
      pk = [];
      $('.dv-rz__res').innerHTML = '<p class="dv-rz__empty">Zadajte rozpočet a vyberte miesto. Tu sa zobrazí vaša zostava produktov s cenou.</p>';
      cta.disabled = true; return;
    }
    pk = packages(budget, area);
    if (!pk.length) {
      const c = cheapest(area);
      $('.dv-rz__res').innerHTML = `<p class="dv-rz__empty">Za ${eur(budget)} sa v tejto kategórii nič nezmestí.${c ? ` Najlacnejšia možnosť je <a href="${h(c.u)}">${h(c.n)}</a> za ${eur(c.p)}.` : ''}</p>`;
      cta.disabled = true; return;
    }
    if (sel >= pk.length) sel = 0;
    const k = pk[sel];
    const left = Math.max(0, Math.round((budget - k.total) * 100) / 100);

    let html = `<ul class="dv-rz__items">${k.lines.map(l => {
      const av = l.item.s === null ? '<span class="dv-rz__ok">Do týždňa u vás</span>' : '<span class="dv-rz__ok">Skladom</span>';
      return `<li>${l.item.i ? `<img src="${IMG + h(l.item.i)}" alt="" loading="lazy" width="72" height="54">` : ''}<div class="dv-rz__tx"><a href="${h(l.item.u)}">${l.qty > 1 ? l.qty + '× ' : ''}${h(l.item.n)}</a><div class="dv-rz__av">${av} · ${h(l.item.c)}</div></div><span class="dv-rz__p">${eur(l.qty * l.item.p)}</span></li>`;
    }).join('')}</ul>`;
    html += `<div class="dv-rz__total"><span>${h(k.title)}</span><span class="dv-rz__price">${eur(k.total)}</span></div>`;

    const notes = [];
    if (left > 0.005) notes.push(`Z rozpočtu zostáva ${eur(left)}.`);
    if (k.total >= FREE_SHIPPING) notes.push('Doprava je pri tomto balíku <b>zadarmo</b>.');
    else if (FREE_SHIPPING - k.total <= 20) notes.push(`Do dopravy zadarmo chýba ${eur(FREE_SHIPPING - k.total)}.`);
    if (notes.length) html += `<div class="dv-rz__note">${notes.join(' ')}</div>`;

    pk.forEach((o, i) => {
      if (i === sel) return;
      html += `<div class="dv-rz__box"><span>${h(o.title)} <b>${eur(o.total)}</b> (${o.lines.length} ${o.lines.length === 1 ? 'produkt' : o.lines.length < 5 ? 'produkty' : 'produktov'})</span><button type="button" class="dv-rz__btn" data-pk="${i}">Zobraziť</button></div>`;
    });
    $('.dv-rz__res').innerHTML = html;
    cta.disabled = false; cta.textContent = 'Pridať celú zostavu do košíka';
  }

  async function addAll() {
    const k = pk[sel];
    if (!k) return;
    const cta = $('.dv-rz__cta'), msg = $('.dv-rz__msg');
    if (!(window.shoptet && shoptet.cartShared && shoptet.cartShared.addToCart)) { msg.textContent = 'Košík sa nepodarilo načítať, skúste obnoviť stránku.'; msg.style.color = 'var(--rz-warn)'; return; }
    cta.disabled = true; cta.textContent = 'Pridávam do košíka…';
    for (const l of k.lines) {
      if (!(await addOne(l.item.c, l.qty))) { msg.textContent = 'Niektorý produkt sa nepodarilo pridať. Skontrolujte prosím košík.'; msg.style.color = 'var(--rz-warn)'; cta.disabled = false; cta.textContent = 'Skúsiť znova'; return; }
    }
    close();
    const first = k.lines[0].item;
    if (window.DomveliCartPopup && window.DomveliCartPopup.open) {
      window.DomveliCartPopup.open({
        title: 'Zostava je vo vašom košíku',
        name: 'Vianoce na mieru – ' + AREAS.find(x => x.id === area).label,
        quantity: k.lines.map(l => (l.qty > 1 ? l.qty + '× ' : '') + l.item.n).join(' + '),
        price: eur(k.total),
        image: first.i ? IMG + first.i : ''
      });
    } else location.href = '/kosik/';
    cta.disabled = false; cta.textContent = 'Pridať celú zostavu do košíka';
  }

  function open() {
    if (!root) build();
    prevFocus = document.activeElement;
    root.hidden = false;
    document.body.classList.add('dv-rz-open');
    $('#dv-rz-area').value = area;
    render();
    $('#dv-rz-sum').focus();
  }
  function close() {
    if (!root) return;
    root.hidden = true;
    document.body.classList.remove('dv-rz-open');
    if (prevFocus && prevFocus.focus) prevFocus.focus();
  }

  // Banner na hlavnej stránke: úzka karta vedľa hlavného bannera (3:1), otvorí popup
  function mountBanner() {
    const sec = document.querySelector('#domveli-home .dv-promo-banners');
    if (!sec) return false;
    if (sec.querySelector('.dv-promo-card--budget')) return true;
    const card = document.createElement('article');
    card.className = 'dv-promo-card dv-promo-card--budget';
    card.innerHTML = `<img class="dv-promo-image" src="https://richard190104.github.io/domveli-be/images/svetelne-zavesy.webp" alt="" loading="lazy"><div class="dv-promo-overlay"></div><div class="dv-rzb"><span class="dv-rzb__up">Novinka</span><h2 class="dv-rzb__t">Vianoce na mieru</h2><p class="dv-rzb__d">Zadajte rozpočet a vyberte miesto. Nájdeme vhodné produkty za najlepšiu cenu.</p><div class="dv-rzb__chips">${PRESETS.map(m => `<button type="button" data-rzb-sum="${m}">${m} €</button>`).join('')}</div><button type="button" class="dv-rzb__go">Vypočítať zostavu →</button></div>`;
    sec.appendChild(card);
    sec.classList.add('dv-has-budget');
    card.addEventListener('click', e => {
      const c = e.target.closest('[data-rzb-sum]');
      if (c) { open(); setBudget(Number(c.dataset.rzbSum)); return; }
      if (e.target.closest('.dv-rzb__go')) open();
    });
    return true;
  }
  function watchBanner() {
    if (mountBanner()) return;
    const mo = new MutationObserver(() => { if (mountBanner()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => mo.disconnect(), 15000);
  }

  function init() {
    watchBanner();
    const host = document.getElementById('dv-rozpocet');
    if (!host) return;
    host.innerHTML = `<button type="button" class="dv-rz-trigger"><span class="dv-rz-trigger__ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15 9.2a3.2 3.2 0 0 0-2.6-1.2c-1.7 0-3 1.2-3 2.8m0 0c0 1.7 1.3 2.2 3 2.6s3 .9 3 2.6c0 1.6-1.3 2.8-3 2.8a3.4 3.4 0 0 1-2.9-1.4M7.8 12h6.6"/></svg></span><span class="dv-rz-trigger__tx"><b>Vianoce na mieru</b><span>Zadajte rozpočet a vyberte miesto</span></span><i>Vyskúšať</i></button>`;
    host.querySelector('.dv-rz-trigger').addEventListener('click', open);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
