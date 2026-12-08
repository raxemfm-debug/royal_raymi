import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';
import imgCosecha1 from '../assets/blog_items/cosecha_1.webp';
import ArticuloCafeCacao from './ArticuloCafeCacao';

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  gallery?: { url: string; caption: string }[];
  content: string[];
  /** Si se define, el artículo se renderiza con un componente editorial propio */
  customComponent?: 'cafe-cacao';
}

const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 4,
    title: '¿Por qué se le llama “cafés especiales” al café peruano?',
    excerpt:
      'Calidad, aroma, sabor y origen del café peruano, junto con la riqueza y el potencial del cacao criollo y los cacaos nativos del país.',
    category: 'Café & Cacao',
    author: 'Equipo Royal Raymi',
    date: '4 Diciembre, 2026',
    readTime: '6 min de lectura',
    image: imgCosecha1,
    content: [],
    customComponent: 'cafe-cacao',
  },
  {
    id: 3,
    title: 'Emprendimiento familiar con identidad: El camino a los premios internacionales',
    excerpt:
      'Nuestra historia de superación y amor por la tierra que llevó a una marca familiar de Huamanga a ser condecorada internacionalmente.',
    category: 'Historia & Reconocimientos',
    author: 'Familia Royal Raymi',
    date: '10 Agosto, 2026',
    readTime: '3 min de lectura',
    image: '/assets/producers/foto_del_equipo.webp',
    content: [
      'Nacimos en Ayacucho con una convicción clara: agregar valor al fruto del esfuerzo de nuestros agricultores en vez de exportar materia prima sin procesar.',
      'Los reconocimientos obtenidos en París, Bruselas y Lima confirman que la dedicación meticulosa en cada lote compite de igual a igual con los mejores chocolates del mundo.',
    ],
  },
];

interface BlogViewProps {
  onGoToShop?: () => void;
}

export const BlogView: React.FC<BlogViewProps> = ({ onGoToShop }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Café & Cacao', 'Historia & Reconocimientos'];

  const filteredPosts =
    activeCategory === 'Todos'
      ? DEFAULT_POSTS
      : DEFAULT_POSTS.filter((p) => p.category === activeCategory);

  const openPost = (post: BlogPost) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closePost = () => {
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleResetBlog = () => {
      setSelectedPost(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('reset-blog-view', handleResetBlog);
    return () => window.removeEventListener('reset-blog-view', handleResetBlog);
  }, []);

  // ARTÍCULO EDITORIAL PERSONALIZADO
  if (selectedPost?.customComponent === 'cafe-cacao') {
    return <ArticuloCafeCacao onBack={closePost} onGoToShop={onGoToShop} />;
  }

  // VISTA ARTÍCULO INDIVIDUAL
  if (selectedPost) {
    return (
      <article className="min-h-screen bg-[#FAF7F2] text-[#2B1B17] py-12 sm:py-16 animate-fadeIn">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={closePost}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C5D38] hover:text-[#3B241C] mb-8 transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a todos los artículos
          </button>

          {/* Encabezado */}
          <header className="text-center space-y-4 mb-10">
            <span className="inline-block px-3 py-1 bg-[#F4EFE6] text-[#8C5D38] border border-[#E8DEC8] rounded-full text-xs font-semibold tracking-widest uppercase">
              {selectedPost.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#2B1B17] leading-tight">
              {selectedPost.title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-stone-500 pt-2">
              <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{selectedPost.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{selectedPost.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{selectedPost.readTime}</span>
            </div>
            <div className="w-16 h-[2px] bg-[#B58A52] mx-auto mt-4" />
          </header>

          {/* Imagen Principal (Hero) */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden shadow-lg border border-[#E8DEC8] mb-12 bg-stone-100">
            <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
          </div>

          {/* Cuerpo de texto */}
          <div className="space-y-6 text-stone-800 text-base sm:text-lg leading-relaxed font-light">
            {selectedPost.content.slice(0, 2).map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#3B241C] first-letter:leading-none'
                    : ''
                }
              >
                {p}
              </p>
            ))}

            {/* Galería opcional */}
            {selectedPost.gallery && selectedPost.gallery.length > 0 && (
              <div className={`grid grid-cols-1 ${selectedPost.gallery.length > 1 ? 'md:grid-cols-2' : ''} gap-6 my-10`}>
                {selectedPost.gallery.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden shadow-md border border-[#E8DEC8] bg-stone-100">
                      <img
                        src={item.url}
                        alt={item.caption}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    {item.caption && <p className="text-xs text-stone-500 text-center italic">{item.caption}</p>}
                  </div>
                ))}
              </div>
            )}

            {selectedPost.content.slice(2).map((p, i) => (
              <p key={i + 2}>{p}</p>
            ))}

            {/* Cierre institucional */}
            <div className="mt-12 p-8 bg-white border border-[#E8DEC8] rounded-2xl shadow-sm text-center space-y-4">
              <h3 className="font-serif text-xl sm:text-2xl text-[#3B241C]">El compromiso de Royal Raymi</h3>
              <p className="text-stone-700 text-sm sm:text-base max-w-xl mx-auto">
                Royal Raymi celebra la riqueza de los productos peruanos y el valor de los territorios que les dan origen.
              </p>
              {onGoToShop && (
                <button
                  type="button"
                  onClick={onGoToShop}
                  className="mt-4 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#3B241C] hover:bg-[#2B1B17] text-white text-sm font-medium transition-colors shadow-sm cursor-pointer"
                >
                  Explorar nuestra línea de productos
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // VISTA LISTADO GENERAL DE ARTÍCULOS
  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera del Blog */}
        <div className="text-center space-y-3 mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B241C]">El Blog de Royal Raymi</h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto font-light">
            Explora artículos sobre el origen de nuestro café, el cacao fino de aroma del VRAEM y la cultura gastronómica de Ayacucho.
          </p>
        </div>

        {/* Filtros de Categorías */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-[#3B241C] text-white shadow-sm'
                  : 'bg-white text-stone-600 border border-[#E8DEC8] hover:border-[#3B241C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grilla de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => openPost(post)}
              className="bg-white rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#8C5D38]">
                    <span>{post.category}</span>
                    <span className="text-stone-400 font-normal">{post.readTime}</span>
                  </div>
                  <h2 className="font-serif text-lg font-bold text-[#3B241C] group-hover:text-[#B58A52] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-xs text-stone-600 line-clamp-3 font-light leading-relaxed">{post.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span>{post.date}</span>
                  <span className="font-semibold text-[#3B241C] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Leer artículo &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogView;
