'use strict';

const negrinFanColors = {
  document: '#fcfcfa', stage: '#f8fbfb', ink: '#173d53', accent: '#214f69',
  father: '#4c7995', mother: '#ab895a', branches: ['#407491', '#427d82', '#a68854', '#a47558'],
  line: '#cbd9dc', unknown: '#eeefea', tentative: '#845127',
  connector: '#668797', soft: '#496778', cardLine: '#adc0c6'
};

// These existing archive records distinguish testimony about Avraham's parents
// from the qualified identification with the family named in the Ioannina records.
const negrinFanReviews = {
  avraham: {
    text: [
      'הקשר של אברהם לחיים ולרחל מופיע בעדות משפחתית. רשומות הקרבה והירושה מאיואנינה מתארות את אותה קבוצת הורים, אך הזיהוי של אברהם עם המשפחה שברשומות נותר מסויג. האחאים המוצגים מן הרשומות מסומנים כמשוערים.',
      'Family testimony names Haim and Rachel as Avraham’s parents. The Ioannina kinship and inheritance records name the same parent pair, while identification with the household in those records remains qualified. Siblings from those records are marked tentative.'
    ],
    sources: ['MN-AVRAHAM-FAMILY', 'MN-1947-L-Jacob-Kinship154',
      'MN-1949-L-Jacob-Haim-Matsa-Inheritance', 'MN-1956-L-Jacob-Matsa-Inheritance']
  }
};
