import { Category } from '../models/quiz.models';

export const CATEGORIES: Category[] = [
  {
    id: 'peru',
    name: 'Perú',
    description: 'Cultura, lugares y tradiciones',
    image: '/categories/peru.jpg',
    topics: ['Historia', 'Lugares', 'Tradiciones'],
  },
  {
    id: 'historia',
    name: 'Historia',
    description: 'Hechos que cambiaron el mundo',
    image: '/categories/historia.jpg',
    topics: ['Civilizaciones', 'Personajes', 'Acontecimientos'],
  },
  {
    id: 'geografia',
    name: 'Geografía',
    description: 'Países, capitales y paisajes',
    image: '/categories/geografia.webp',
    topics: ['Países', 'Capitales', 'Naturaleza'],
  },
  {
    id: 'deportes',
    name: 'Deportes',
    description: 'Fútbol, tenis, olimpiadas...',
    image: '/categories/deportes.jpg',
    topics: ['Competiciones', 'Atletas', 'Reglas'],
  },
  {
    id: 'ciencia',
    name: 'Ciencia',
    description: 'Cuerpo humano, espacio y más',
    image: '/categories/ciencia.jpg',
    topics: ['Espacio', 'Naturaleza', 'Tecnología'],
  },
  {
    id: 'musica',
    name: 'Música',
    description: 'Artistas, géneros e instrumentos',
    image: '/categories/musica.jpg',
    topics: ['Artistas', 'Géneros', 'Instrumentos'],
  },
  {
    id: 'informatica',
    name: 'Informática',
    description: 'Computadoras, programación e internet',
    image: '/categories/informatica.jpg',
    topics: ['Hardware', 'Software', 'Internet'],
  },
  {
    id: 'cine-literatura',
    name: 'Cine y literatura',
    description: 'Libros, autores y películas que dejaron huella',
    image: '/categories/cine.webp',
    topics: ['Libros', 'Autores', 'Películas'],
  },
  {
    id: 'naturaleza',
    name: 'Naturaleza',
    description: 'Animales, ecosistemas y nuestro planeta',
    image: '/categories/naturaleza.webp',
    topics: ['Animales', 'Ecosistemas', 'Planeta'],
  },
];