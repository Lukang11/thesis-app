const categories = ['Elektronika', 'Odzież', 'Żywność', 'Książki', 'Sport', 'Dom']
const adjectives = ['Nowy', 'Stary', 'Wielki', 'Mały', 'Szybki', 'Kolorowy', 'Premium', 'Klasyczny']
const nouns = ['Produkt', 'Artykuł', 'Towar', 'Element', 'Model', 'Wariant']

export function generateProducts(count = 1000) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `${adjectives[i % adjectives.length]} ${nouns[i % nouns.length]} ${i + 1}`,
    category: categories[i % categories.length],
    price: Math.round((Math.random() * 990 + 10) * 100) / 100,
    quantity: Math.floor(Math.random() * 100),
    status: i % 3 === 0 ? 'inactive' : 'active',
  }))
}
