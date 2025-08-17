

export const getPostColorFromCategory = (category: string): string => { 
  switch (category) { 
    case 'Искусственный интеллект': 
      return 'lime';
    case 'Веб-разработка': 
      return 'cyan';
    case 'Бизнес и маркетинг': 
      return 'violet';
    case 'Технологии будущего': 
      return 'red';
    default: 
      return 'fuchsia';
  }
}


// Искусственный интеллект
// Веб-разработка
// Бизнес и маркетинг
// Технологии будущего