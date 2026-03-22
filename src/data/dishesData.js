const dishesData = [
  {
    id: '1',
    slug: 'torta-ahogada',
    name: 'Torta Ahogada',
    translation: 'The Drowned Sandwich',
    regionOfOrigin: 'Jalisco, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1615557960914-3bc2dd5e36f5?w=1200',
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
    id: '3',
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
          'A large, crispy corn tortilla baked on a clay comal until it holds its shape like a plate. The masa is prepared with花生 and rendered pork fat, giving it a brittle, almost cracker-like texture.',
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
]

export default dishesData
