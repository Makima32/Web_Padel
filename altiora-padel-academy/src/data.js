// Mock data for Altiora Padel Academy (placeholder copy)

export const coaches = [
  {
    id: 'lucia-fernandez',
    name: 'Lucía Fernández',
    role: 'Head Coach · WPT Pro',
    level: 'Categoría 1',
    img: '/entrenador3.webp', // woman
    bio: 'Especialista en bajadas de pared y juego de red. 12 años formando jugadores de competición.',
  },
  {
    id: 'marco-rossi',
    name: 'Marco Rossi',
    role: 'Coach · Táctica',
    level: 'Categoría 1',
    img: '/entrenador1.webp', // man
    bio: 'Enfocado en estrategia, posicionamiento y lectura de partido para nivel intermedio-avanzado.',
  },
  {
    id: 'sara-gomez',
    name: 'Sara Gómez',
    role: 'Coach · Iniciación',
    level: 'Categoría 2',
    img: '/entrenador4.webp', // woman
    bio: 'La mejor para empezar de cero: técnica de golpeo, reglas y diversión desde el primer día.',
  },
  {
    id: 'diego-martin',
    name: 'Diego Martín',
    role: 'Coach · Físico',
    level: 'Categoría 2',
    img: '/entrenador2.webp', // man
    bio: 'Preparación física específica de pádel: explosividad, agilidad y prevención de lesiones.',
  },
]

export const courtTypes = [
  { id: 'cristal', label: 'Cristal', desc: 'Pista panorámica de cristal' },
  { id: 'muro', label: 'Muro', desc: 'Pista clásica de muro de hormigón' },
  { id: 'indoor', label: 'Indoor', desc: 'Cubierta y climatizada' },
  { id: 'outdoor', label: 'Outdoor', desc: 'Al aire libre, césped artificial' },
]

export const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
  '16:00', '17:00', '18:00', '19:00', '20:00', '21:00',
]

// Some slots marked unavailable to make the grid realistic
export const bookedSlots = ['10:00', '13:00', '18:00']

export const upcomingBookings = [
  { id: 1, date: 'Lun 22 Jun', time: '18:00', court: 'Pista 3 · Indoor', coach: 'Lucía Fernández' },
  { id: 2, date: 'Jue 25 Jun', time: '20:00', court: 'Pista 1 · Cristal', coach: null },
]

export const pastBookings = [
  { id: 11, date: 'Mié 10 Jun', time: '19:00', court: 'Pista 2 · Muro', coach: 'Marco Rossi' },
  { id: 12, date: 'Sáb 06 Jun', time: '11:00', court: 'Pista 4 · Outdoor', coach: null },
  { id: 13, date: 'Lun 01 Jun', time: '18:00', court: 'Pista 3 · Indoor', coach: 'Lucía Fernández' },
]

export const paymentMethods = [
  { id: 1, brand: 'Visa', last4: '4242', exp: '08/27', primary: true },
  { id: 2, brand: 'Mastercard', last4: '8819', exp: '11/26', primary: false },
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Sobre nosotros', to: '/about' },
  { label: 'Clases', to: '/#coaches' },
  { label: 'Contáctanos', to: '/#location' },
  { label: 'Reserva', to: '/booking' },
]

// ── Real academy location (Las Palmas de Gran Canaria) ──
const ADDRESS = 'C. Paraná 5, 35014 Las Palmas de Gran Canaria'
export const location = {
  name: 'Altiora Padel Academy',
  address: ADDRESS,
  city: 'Las Palmas de Gran Canaria',
  // Google Maps embed (no API key required)
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`,
  // "Cómo llegar" → opens directions
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`,
}

// ── Stock imagery (Unsplash CDN). Swap any URL here to change the photo. ──
// Wrapped by <SmartImage>, which falls back to a styled placeholder if a URL fails.
const U = (id, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  heroCourt: U('1742804905397-5273b6fa3faa', 1600), // two padel courts (wide)
  courtRooftop: U('1742804905397-5273b6fa3faa'),
  action: U('1743456110628-6508997cf730'), // player in action
  court1: U('1646649853703-7645147474ba'),
  court2: U('1658723826297-fe4d1b1e6600'),
  court3: U('1604967438356-597a56e99a05'),
  court4: U('1657704358775-ed705c7388d2'),
  sport1: U('1526888935184-a82d2a4b7e67'),
  sport2: U('1541744573515-478c959628a0'),
}
