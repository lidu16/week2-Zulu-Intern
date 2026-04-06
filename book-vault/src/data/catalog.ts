import type { Book } from '../store/bookStore'

const gradients = [
  'from-indigo-500 via-violet-500 to-fuchsia-500',
  'from-emerald-500 via-cyan-500 to-blue-500',
  'from-amber-500 via-orange-500 to-rose-500',
  'from-fuchsia-500 via-pink-500 to-red-500',
  'from-sky-500 via-blue-500 to-indigo-500',
]

export const CATALOG: Book[] = [
  { id: 101, title: '1984', author: 'George Orwell', genre: 'Dystopian', rating: 5, year: 1949, coverImage: 'https://picsum.photos/seed/1984/400/600', isRead: false },
  { id: 102, title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance', rating: 4, year: 1813, coverImage: 'https://picsum.photos/seed/pride/400/600', isRead: false },
  { id: 103, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', rating: 5, year: 1937, coverImage: 'https://picsum.photos/seed/hobbit/400/600', isRead: false },
  { id: 104, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', rating: 4, year: 2011, coverImage: 'https://picsum.photos/seed/sapiens/400/600', isRead: false },
  { id: 105, title: 'The Martian', author: 'Andy Weir', genre: 'Sci-Fi', rating: 5, year: 2011, coverImage: 'https://picsum.photos/seed/martian/400/600', isRead: false },
  { id: 106, title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', rating: 5, year: 1965, coverImage: 'https://picsum.photos/seed/dune/400/600', isRead: false },
  { id: 107, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', rating: 4, year: 2018, coverImage: 'https://picsum.photos/seed/atomic/400/600', isRead: false },
  { id: 108, title: 'The Silent Patient', author: 'Alex Michaelides', genre: 'Thriller', rating: 4, year: 2019, coverImage: 'https://picsum.photos/seed/silent/400/600', isRead: false },
  { id: 109, title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', rating: 4, year: 1988, coverImage: 'https://picsum.photos/seed/alchemist/400/600', isRead: false },
  { id: 110, title: 'The Name of the Wind', author: 'Patrick Rothfuss', genre: 'Fantasy', rating: 5, year: 2007, coverImage: 'https://picsum.photos/seed/wind/400/600', isRead: false },
  { id: 111, title: 'Educated', author: 'Tara Westover', genre: 'Memoir', rating: 4, year: 2018, coverImage: 'https://picsum.photos/seed/educated/400/600', isRead: false },
  { id: 112, title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', genre: 'Mystery', rating: 4, year: 2005, coverImage: 'https://picsum.photos/seed/dragon/400/600', isRead: false },
  { id: 113, title: 'The Psychology of Money', author: 'Morgan Housel', genre: 'Finance', rating: 4, year: 2020, coverImage: 'https://picsum.photos/seed/money/400/600', isRead: false },
  { id: 114, title: 'Clean Code', author: 'Robert C. Martin', genre: 'Tech', rating: 5, year: 2008, coverImage: 'https://picsum.photos/seed/clean/400/600', isRead: false },
  { id: 115, title: 'Deep Work', author: 'Cal Newport', genre: 'Productivity', rating: 4, year: 2016, coverImage: 'https://picsum.photos/seed/deepwork/400/600', isRead: false },
  { id: 116, title: 'The Road', author: 'Cormac McCarthy', genre: 'Dystopian', rating: 4, year: 2006, coverImage: 'https://picsum.photos/seed/road/400/600', isRead: false },
  { id: 117, title: 'The Midnight Library', author: 'Matt Haig', genre: 'Fiction', rating: 4, year: 2020, coverImage: 'https://picsum.photos/seed/midnight/400/600', isRead: false },
  { id: 118, title: 'The Shining', author: 'Stephen King', genre: 'Horror', rating: 4, year: 1977, coverImage: 'https://picsum.photos/seed/shining/400/600', isRead: false },
  { id: 119, title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', genre: 'Self-Help', rating: 3, year: 2016, coverImage: 'https://picsum.photos/seed/subtle/400/600', isRead: false },
  { id: 120, title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Classic', rating: 5, year: 1960, coverImage: 'https://picsum.photos/seed/mockingbird/400/600', isRead: false },
].map((b, i) => ({ ...b, coverGradient: gradients[i % gradients.length] }))

export const ALL_GENRES = Array.from(new Set(CATALOG.map((b) => b.genre))).sort()

