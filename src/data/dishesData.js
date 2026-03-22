const dishesData = [
  {
    id: '1',
    slug: 'torta-ahogada',
    name: 'Torta Ahogada',
    translation: 'The Drowned Sandwich',
    regionOfOrigin: 'Jalisco, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=1200',
    youtubeEmbedId: 'J4mB4jZXF5M',
    anatomy: [
      {
        name: 'Birote Salado',
        type: 'Base',
        description:
          'A sourdough baguette with a thick, crunchy crust that can withstand being submerged in rich salsa without disintegrating. The interior is soft and pillowy, absorbing the spicy broth perfectly.',
      },
      {
        name: 'Carnitas',
        type: 'Protein',
        description:
          'Slow-braised pork shoulder, shredded into tender, almost buttery strands. Seasoned with cumin, bay leaves, and orange for a citrusy undertone that brightens the richness.',
      },
      {
        name: 'Salsa de Jitomate',
        type: 'Salsa',
        description:
          'A fiery red salsa made from charred jalapeños and ripe tomatoes, blended to a smooth consistency. It soaks into every crevice of the birote, delivering heat with every bite.',
      },
      {
        name: 'Cebolla Encurtida',
        type: 'Topping',
        description:
          'Thinly sliced red onions pickled in lime juice and oregano. Their sharp acidity cuts through the heavy salsa and rich pork, providing essential brightness.',
      },
    ],
    history: [
      {
        year: '1920s',
        event:
          'The torta ahogada originates in the streets of Guadalajara as a working-class meal for port workers and market laborers.',
      },
      {
        year: '1950s',
        event:
          'Street vendors begin perfecting the signature salsa jitomate, adding charred jalapeños for smoke and developing the signature "drowning" technique.',
      },
      {
        year: '1980s',
        event:
          'The dish gains national recognition as a symbol of Jalisco cuisine, spreading beyond the state and into Mexico City.',
      },
      {
        year: 'Today',
        event:
          'Remains a beloved street food, with debates raging over whether the birote should be crispy or soft, and which vendor makes the definitive version.',
      },
    ],
  },
  {
    id: '2',
    slug: 'birria-de-res',
    name: 'Birria de Res',
    translation: 'The Blessed Lamb',
    regionOfOrigin: 'Jalisco, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200',
    youtubeEmbedId: 'H4e58R5W-qE',
    anatomy: [
      {
        name: 'Tortilla de Mantequilla',
        type: 'Base',
        description:
          'Corn tortillas dipped in the rich chile-infused fat from the braising liquid, then griddled until they crisp at the edges and drink in the consomé like a sponge.',
      },
      {
        name: 'Carne de Res',
        type: 'Protein',
        description:
          'Whole beef shanks and chuck roasted on the bone until they surrender their collagen and melt into strings of deep burgundy meat. The chile marinade penetrates every fiber, staining the beef the color of sunset.',
      },
      {
        name: 'Chile Guajillo',
        type: 'Salsa',
        description:
          'Dried guajillo chiles toasted on the comal until fragrant, then blended with ancho, cumin, and cloves. It is the architectural foundation of the birria, lending a sweet-spicy depth that builds with every bite.',
      },
      {
        name: 'Consomé',
        type: 'Broth',
        description:
          'The sacred cooking liquid — a deep mahogany broth served in a plastic cup alongside the tacos. It is drunk first, like a blessing, before the tacos are touched. Rich with rendered fat and chile oil, it coats the lips and demands a second sip.',
      },
    ],
    history: [
      {
        year: 'Pre-Colonial',
        event:
          'The indigenous peoples of Jalisco prepare lamb and goat in underground pit ovens called barbacoa, wrapping the meat in maguey leaves to steam in their own juices.',
      },
      {
        year: 'Colonial Era',
        event:
          'Spanish ranchers introduce cattle to Jalisco. The birria technique — slow-braising in a chile-scented liquid — transforms tough beef into something transcendent, becoming the centerpiece of wedding celebrations.',
      },
      {
        year: '1960s',
        event:
          'Street vendors in Guadalajara begin serving birria as a taco, dipping tortillas in the fat and crisping them on the comal. The tacos de birria are born, transforming a ceremonial dish into a street food.',
      },
      {
        year: 'Today',
        event:
          'Birria has conquered social media and crossed borders. Restaurants in Los Angeles, New York, and Toronto now serve birria ramen, birria burgers, and birria pizza. But in Guadalajara, Doña Margarita still wakes at dawn to tend her stone pit.',
      },
    ],
  },
  {
    id: '3',
    slug: 'al-pastor',
    name: 'Al Pastor',
    translation: 'Shepherd Style',
    regionOfOrigin: 'CDMX, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200',
    youtubeEmbedId: 'H4e58R5W-qE',
    anatomy: [
      {
        name: 'Tortilla de Maíz',
        type: 'Base',
        description:
          'Small, warm corn tortillas toasted on a comal until slightly charred. They provide the earthy foundation that holds all the rich flavors together.',
      },
      {
        name: 'Carne Al Pastor',
        type: 'Protein',
        description:
          'Marinated pork sliced thin from a vertical spit, with edges caramelized and crispy. The marinade combines dried chiles, pineapple, and achiote for a complex sweet-savory profile.',
      },
      {
        name: 'Pineapple',
        type: 'Topping',
        description:
          'A thick slice of grilled pineapple placed atop the meat, its sugars caramelizing further on the spit. It provides sweetness that contrasts the spicy chile marinade.',
      },
      {
        name: 'Cebolla y Cilantro',
        type: 'Topping',
        description:
          'Diced white onion and fresh cilantro leaves. Their sharp, bright flavors are essential for cutting through the rich, fatty pork.',
      },
      {
        name: 'Salsa Verde o Roja',
        type: 'Salsa',
        description:
          'Green tomatillo or red chile salsa, custom to each vendors closely guarded recipe. Added to taste, it brings the final layer of heat.',
      },
    ],
    history: [
      {
        year: 'Early 1900s',
        event:
          'Lebanese immigrants bring shawarma technique to Mexico, adapting it to local pork and chile.',
      },
      {
        year: '1920s',
        event:
          'The vertical spit (trompo) becomes standard, with pineapple now placed on top to baste the meat as it rotates.',
      },
      {
        year: '1960s',
        event:
          'Al pastor overtakes tacos de suadero as the most popular taco in Mexico City.',
      },
      {
        year: 'Today',
        event:
          'Every taquero claims a unique secret: some use goat, others beef, but pork remains king. The trompo is a defining symbol of Mexican street food worldwide.',
      },
    ],
  },
  {
    id: '4',
    slug: 'tlayuda-oaxena',
    name: 'Tlayuda',
    translation: 'The Oaxacan Pizza',
    regionOfOrigin: 'Oaxaca, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1200',
    youtubeEmbedId: 'HlJ_XfS8QaA',
    anatomy: [
      {
        name: 'Masa Dura',
        type: 'Base',
        description:
          'A large, crispy corn tortilla baked on a clay comal until it holds its shape like a plate. The masa is prepared with pork fat and rendered lard, giving it a brittle, almost cracker-like texture.',
      },
      {
        name: 'Asiento',
        type: 'Sauce',
        description:
          'Rendered pork fat clarified slowly over low heat until it becomes liquid gold. This is spread across the tlayuda like butter, providing richness and connecting all toppings.',
      },
      {
        name: 'Chapulines',
        type: 'Protein',
        description:
          'Grasshoppers toasted with garlic, lime, and dried chili peppers. They provide a salty, umami crunch that is inseparable from Oaxacan identity. Each bite crackles.',
      },
      {
        name: 'Quesillo',
        type: 'Topping',
        description:
          'Oaxacan string cheese, pulled into thin ribbons and draped over the tlayuda. It melts slightly from the warmth of the asiento, creating stretchy, salty pockets.',
      },
      {
        name: 'Frijoles Negros',
        type: 'Base',
        description:
          'Black beans refried with epazote and pork fat, spread in a thin layer beneath the cheese. Their earthy depth anchors the bright toppings.',
      },
    ],
    history: [
      {
        year: 'Pre-Hispanic',
        event:
          'The indigenous Zapotec and Mixtec peoples prepare similar flatbreads with local insects and beans as a staple of the Oaxacan diet.',
      },
      {
        year: 'Colonial Era',
        event:
          'Spanish colonizers introduce pork and cheese, transforming the indigenous flatbread into the tlayuda we know today.',
      },
      {
        year: '1800s',
        event:
          'Chapulines become a deliberate topping rather than incidental protein, as Oaxacan cooks embrace the insects nutritional and cultural significance.',
      },
      {
        year: 'Today',
        event:
          'The tlayuda is sold at every mercado and street corner in Oaxaca, from griddle-side vendors to high-end restaurants that reinterpret it with foie gras and truffle oil.',
      },
    ],
  },
  {
    id: '5',
    slug: 'mole-negro',
    name: 'Mole Negro',
    translation: 'The Black Mole',
    regionOfOrigin: 'Oaxaca, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=1200',
    youtubeEmbedId: 'HlJ_XfS8QaA',
    anatomy: [
      {
        name: 'Chile Mulato',
        type: 'Base',
        description:
          'The darkest and most complex of the seven chiles, the mulato is dried on rooftops until it turns nearly black. When toasted, it releases aromas of dried plum, tobacco, and dark chocolate — the soul of the mole.',
      },
      {
        name: 'Chocolate de Metate',
        type: 'Sweetener',
        description:
          'Oaxacan chocolate ground on a stone metate from the Sierra Norte, blended directly into the sauce. It does not make the mole sweet — it deepens its bitterness, adding a roundness that holds all the other flavors together.',
      },
      {
        name: 'Tomate y Jitomate',
        type: 'Acid',
        description:
          'Both red tomatoes and green tomatillos are charred on the comal until their skins blacken and split. This char is not a flaw — it is the primary source of the mole\'s smokiness, the backbone of its complexity.',
      },
      {
        name: 'Masa de Maíz',
        type: 'Thickener',
        description:
          'A small amount of raw masa dissolved directly into the sauce acts as the emulsifier. It thickens without flour, binding the oils of the fat to the water of the broth, creating a sauce that is neither thick nor thin — it coats a spoon like silk.',
      },
    ],
    history: [
      {
        year: 'Pre-Colonial',
        event:
          'The indigenous peoples of the Oaxaca valleys prepare ancestor sauces with chiles, seeds, and cacao — thick liquids offered at altars and served at feasts. The molli (sauce) is already ancient when the Spanish arrive.',
      },
      {
        year: 'Colonial Era',
        event:
          'Spanish colonizers bring cinnamon, cloves, almonds, and chocolate. Oaxacan cooks incorporate these into their ancestral chile sauces, birthing what we now call mole. The black color comes from the charring process and the burned tortilla added to the blender.',
      },
      {
        year: '1800s',
        event:
          'Mole negro becomes the centerpiece of wedding banquets in the Central Valleys. Families compete to show wealth through the number of chiles used, the quality of the chocolate, and the size of the turkey or chicken served beneath it.',
      },
      {
        year: 'Today',
        event:
          'Mole negro appears on tables from the simplest home to the most acclaimed restaurants. Chefs like Enrique Olvera have reinterpreted it as foam, gel, and powder — but on the streets of Oaxaca, it is still stirred in clay pots by women who learned from their mothers, who learned from theirs.',
      },
    ],
  },
  {
    id: '6',
    slug: 'tlacoyo-oaxeno',
    name: 'Tlacoyo',
    translation: 'The Stuffed Masa Oval',
    regionOfOrigin: 'Oaxaca, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
    youtubeEmbedId: 'J4mB4jZXF5M',
    anatomy: [
      {
        name: 'Masa de Maíz azul',
        type: 'Base',
        description:
          'Blue corn dried on rooftops and ground at the molino, the masa is pressed by hand into oval shapes with a deliberate thick center and thinner edges. The blue corn gives a faintly sweet, mineral taste that white masa lacks.',
      },
      {
        name: 'Frijoles Negros',
        type: 'Filling',
        description:
          'Black beans cooked with epazote until completely tender, then mashed with their own liquid into a coarse paste. The filling is spread across the center of the masa before the edges are pinched shut, creating a sealed pocket.',
      },
      {
        name: 'Salsa Roja de Chile Pasilla',
        type: 'Salsa',
        description:
          'Dried pasilla chiles toasted until they crack, then blended with charred tomatillos, garlic, and a pinch of cumin. The salsa is ladled over the finished tlacoyo, its deep brick-red color bleeding into the blue masa at the edges.',
      },
      {
        name: 'Queso Fresco y Nopales',
        type: 'Topping',
        description:
          'A crumbling of fresh white cheese made that morning in the Valles Centrales. Sliced nopales — paddle cactus — are added raw, their slime providing moisture and a vegetal brightness that balances the heavy beans and rich salsa.',
      },
    ],
    history: [
      {
        year: 'Pre-Hispanic',
        event:
          'The Aztecs and their predecessors prepare similar stuffed corn preparations called uchlagals and tamalli — masa folded around beans, chiles, and insects. The tlacoyo is a direct descendant of these ancient preparations.',
      },
      {
        year: 'Colonial Era',
        event:
          'Spanish colonizers introduce cheese and pork fat to the masa, transforming the indigenous preparation. The tlacoyo becomes a workday food — portable, filling, cheap — sold at market stalls by women who wake before dawn to prepare the beans and grind the corn.',
      },
      {
        year: '1950s',
        event:
          'The tlacoyo becomes associated with the Mercado 20 de Noviembre in Oaxaca, where vendors grill them on large clay comals and serve them with red or green salsa, cheese, and nopales. It is the original grab-and-go meal of the Oaxacan market.',
      },
      {
        year: 'Today',
        event:
          'Tlacoyos remain a market food, rarely found in restaurants. They are sold from plastic containers on street corners, reheated on the comal until the bottom crusts into something almost fried. In Oaxaca, finding a good tlacoyo is a matter of pride — and a secret worth keeping.',
      },
    ],
  },
  {
    id: '7',
    slug: 'cochinita-pibil',
    name: 'Cochinita Pibil',
    translation: 'The Pibil Pig',
    regionOfOrigin: 'Yucatán, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200',
    youtubeEmbedId: 'HlJ_XfS8QaA',
    anatomy: [
      {
        name: 'CerdoEntero',
        type: 'Protein',
        description:
          'A whole young pig marinated for twenty-four hours in a paste of recado rojo — achiote seeds, cumin, cloves, and bitter orange juice — until the meat turns the color of terracotta. The orange is the key: its acid tenderizes while the achiote stains.',
      },
      {
        name: 'HojadePlátano',
        type: 'Wrapper',
        description:
          'The banana leaf is not just a wrapper — it is a flavor. It steams the pig from below while the earth above insulates the heat, perfuming the meat with a vegetal sweetness that no foil can replicate. The leaf is discarded before service; the flavor remains.',
      },
      {
        name: 'CebollaMoradaEncurtida',
        type: 'Topping',
        description:
          'Thinly sliced red onion pickled in bitter orange juice and habanero, a combination so simple it borders on genius. The vinegar of the pickle cuts through the fattiness of the pork while the habanero provides the finishing heat — a heat that builds slowly and refuses to leave.',
      },
      {
        name: 'Salsa de Habanero',
        type: 'Salsa',
        description:
          'Raw habanero blended with roasted tomato and a touch of salt. Unlike the charred salsas of central Mexico, this one is fresh — bright, aggressive, and searing. A few drops are all you need. More than that and you will spend the rest of the afternoon regretting it.',
      },
    ],
    history: [
      {
        year: 'Pre-Hispanic',
        event:
          'The Maya bury turkey and dog in pits lined with hot stones, covering them with earth to steam — the original pibil. The word comes from the Mayan pibil, meaning "to bury or cook in the ground."',
      },
      {
        year: 'Colonial Era',
        event:
          'Spanish missionaries introduce pork to the Yucatán. The Maya adapt their pit-roasting technique to the new protein, coating it in recado — a paste of native achiote and spices — creating cochinita pibil as we know it.',
      },
      {
        year: '1800s',
        event:
          'Bitter orange (agrio) replaces vinegar as the tenderizing acid, becoming the defining flavor of Yucatán cuisine. The hacienda system turns cochinita pibil into a Sunday feast — a whole pig for a community.',
      },
      {
        year: 'Today',
        event:
          'Cochinita pibil has migrated north to the United States, appearing in taquerias from Houston to Los Angeles. But the versions made in Mérida — buried, shredded, served on small tortillas with pickled onion — remain in a different category entirely. There is no approximation of that banana leaf smoke.',
      },
    ],
  },
  {
    id: '8',
    slug: 'papadzules',
    name: 'Papadzules',
    translation: 'The Egg-Filled Corn Rolls',
    regionOfOrigin: 'Yucatán, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200',
    youtubeEmbedId: 'J4mB4jZXF5M',
    anatomy: [
      {
        name: 'Tortillas de Maíz',
        type: 'Base',
        description:
          'Two corn tortillas dipped in a thin bath of tomato and chile ancho sauce, then rolled around the egg filling and folded into a half-oval. The sauce colors them a deep orange — they are the most visually striking taco in the Yucatán canon.',
      },
      {
        name: 'HuevosRevueltos',
        type: 'Filling',
        description:
          'Farm eggs scrambled rough and folded into the center of each tortilla. The yolk should still be slightly wet when served — not runny, but soft. In Yucatán, the eggs are always from free-range hens, which gives them an orange yolk with a flavor that supermarket eggs cannot match.',
      },
      {
        name: 'Salsa de Pipián',
        type: 'Sauce',
        description:
          'The pipián is a sauce of toasted pumpkin seeds, green tomato, and chile verde, blended until smooth and then simmered until it thickens into something between a gravy and a velouté. It drapes over the papadzules in a pale green blanket, earthy and slightly bitter from the seeds.',
      },
      {
        name: 'Epazote',
        type: 'Herb',
        description:
          'Fresh epazote — the quintessential Mexican herb — is chopped and scattered over the top before service. It has a flavor that is simultaneously medicinal and pleasant, a soapy edge that cuts the richness of the egg and pumpkin seed sauce. It is impossible to replicate with any other herb.',
      },
    ],
    history: [
      {
        year: 'Pre-Hispanic',
        event:
          'The Maya prepare similar corn preparations with wild game and insects, dressed in sauces of pumpkin seed and chile. The base formula — corn tortilla, seed sauce, savory filling — is thousands of years old.',
      },
      {
        year: 'Colonial Era',
        event:
          'Spanish colonizers introduce eggs to the Yucatán. The Maya incorporate them into their existing tortilla-and-seed tradition, creating papadzules as a filling breakfast dish for workers in the henequen fields.',
      },
      {
        year: '1900s',
        event:
          'Papadzules become associated with Mérida and the surrounding hacienda towns, served at loncherías along the railroad lines. Each family has a version — some add hard-boiled eggs, others add pork — but the egg-and-pipián core remains inviolate.',
      },
      {
        year: 'Today',
        event:
          'Papadzules are a breakfast food, almost exclusively. In Mérida, you eat them before 10 AM, at loncherías that have been open since before the sun fully rises. They are not glamorous. They are not photogenic. But they are the most satisfying thing you will eat in the Yucatán.',
      },
    ],
  },
]

export default dishesData
