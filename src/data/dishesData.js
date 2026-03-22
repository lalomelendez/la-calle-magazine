const dishesData = [
  {
    id: '1',
    slug: 'torta-ahogada',
    name: 'Torta Ahogada',
    translation: 'Drowned Sandwich',
    regionOfOrigin: 'Jalisco, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1615557960914-3bc2dd5e36f5?w=1200',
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
          'The torta ahogada originates in the streets of Guadalajara as a working-class meal.',
      },
      {
        year: '1950s',
        event:
          'Street vendors begin perfecting the signature salsa jitomate, adding charred jalapeños for smoke.',
      },
      {
        year: '1980s',
        event:
          'The dish gains national recognition as a symbol of Jalisco cuisine, spreading beyond the state.',
      },
      {
        year: 'Today',
        event:
          'Remains a beloved street food, with debates raging over whether the birote should be crispy or soft.',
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
          'The vertical spit (trompo) becomes standard, with pineapple now placed on top to baste the meat.',
      },
      {
        year: '1960s',
        event:
          'Al pastor overtakes tacos de suadero as the most popular taco in Mexico City.',
      },
      {
        year: 'Today',
        event:
          'Every taquero claims a unique secret: some use goat, others beef, but pork remains king.',
      },
    ],
  },
  {
    id: '3',
    slug: 'elote',
    name: 'Elote',
    translation: 'Mexican Street Corn',
    regionOfOrigin: 'CDMX, Mexico',
    heroImage: 'https://images.unsplash.com/photo-1567683375124-ed12f3c9ebb0?w=1200',
    anatomy: [
      {
        name: 'Mazorca',
        type: 'Base',
        description:
          'Young corn on the cob, grilled until the kernels are tender and slightly charred. The smoking develops a nutty, toasty flavor that contrasts with the creamy toppings.',
      },
      {
        name: 'Mayonesa',
        type: 'Sauce',
        description:
          'A thin layer of Mexican crema or mayonnaise coats the cob, providing richness and helping the other toppings adhere.',
      },
      {
        name: 'Queso Cotija',
        type: 'Topping',
        description:
          'Crumpled aged cheese with a sharp, salty flavor. It melts slightly onto the warm corn, creating creamy, savory pockets.',
      },
      {
        name: 'Chile Powder',
        type: 'Topping',
        description:
          'A blend of ground chiles, salt, and sometimes cumin. It delivers the signature spicy-salt kick that defines elote.',
      },
      {
        name: 'Limón',
        type: 'Topping',
        description:
          'A squeeze of fresh lime adds bright acidity that balances the richness of the cheese and mayo.',
      },
    ],
    history: [
      {
        year: 'Pre-Columbian',
        event: 'Corn is domesticated in Mesoamerica and becomes the foundation of the diet.',
      },
      {
        year: '1800s',
        event:
          'Street vendors begin selling grilled corn with simple toppings like salt and lime.',
      },
      {
        year: '1940s',
        event:
          'Mayonnaise and cheese are introduced, transforming elote into the rich treat we know today.',
      },
      {
        year: 'Today',
        event:
          'Elote has spread globally, with variations like esquites (corn in a cup) gaining popularity.',
      },
    ],
  },
]

export default dishesData
