import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BookOpen,
  ChefHat,
  Clock3,
  Heart,
  Mail,
  Search,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';
import './styles.css';

const categories = ['ყველა', 'ქართული', 'იტალიური', 'აზიური', 'ხმელთაშუა'];

const recipes = [
  {
    title: 'ხინკალი მთიულურად',
    category: 'ქართული',
    time: '70 წთ',
    level: 'საშუალო',
    position: '0% 0%',
    description: 'წვნიანი გულსართი, თხელი ცომი და ნაბიჯებად ახსნილი ტექნიკა.',
  },
  {
    title: 'პასტა პომიდვრით და ბაზილიკით',
    category: 'იტალიური',
    time: '25 წთ',
    level: 'მარტივი',
    position: '100% 0%',
    description: 'სწრაფი ვახშამი რამდენიმე ინგრედიენტით და სუფთა გემოთი.',
  },
  {
    title: 'ბოსტნეულის კარი ბრინჯით',
    category: 'აზიური',
    time: '40 წთ',
    level: 'მარტივი',
    position: '0% 100%',
    description: 'თბილი სანელებლები, ქოქოსის სოუსი და ხრაშუნა ბოსტნეული.',
  },
  {
    title: 'სალათი ფეტათი და ზეთისხილით',
    category: 'ხმელთაშუა',
    time: '15 წთ',
    level: 'მარტივი',
    position: '100% 100%',
    description: 'მსუბუქი, ფერადი და სუფრის გამახალისებელი სალათი.',
  },
];

const notes = [
  'როგორ მოვამზადოთ კვირის მენიუ წინასწარ',
  'სანელებლების მცირე გზამკვლევი დამწყებთათვის',
  'სოუსები, რომლებიც ჩვეულებრივ კერძს ცვლიან',
];

function App() {
  const [activeCategory, setActiveCategory] = useState('ყველა');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState([]);
  const [subscribed, setSubscribed] = useState(false);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCategory =
        activeCategory === 'ყველა' || recipe.category === activeCategory;
      const matchesQuery = recipe.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const toggleSaved = (title) => {
    setSaved((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    );
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="გემური მთავარი გვერდი">
          <span className="brand-mark">
            <ChefHat size={22} strokeWidth={2.2} />
          </span>
          <span>გემური</span>
        </a>
        <nav aria-label="მთავარი ნავიგაცია">
          <a href="#recipes">რეცეპტები</a>
          <a href="#seasonal">სეზონური</a>
          <a href="#notes">რჩევები</a>
          <a href="#about">ჩვენ შესახებ</a>
        </nav>
        <a className="header-action" href="#newsletter">
          გამოწერა
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>მსოფლიო გემოები ქართულად</h1>
          <p>
            მარტივი, გამოცდილი რეცეპტები ყოველდღიური ვახშმისთვის, ოჯახური
            სუფრისთვის და ახალი კულინარიული იდეებისთვის.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#recipes">
              რეცეპტების ნახვა
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href="#seasonal">
              დღის იდეა
            </a>
          </div>
        </div>
        <div className="hero-image" aria-label="სხვადასხვა ქვეყნის კერძების სუფრა" />
      </section>

      <section className="recipe-section" id="recipes">
        <div className="section-heading">
          <div>
            <h2>რჩეული რეცეპტები</h2>
            <p>აირჩიე კატეგორია ან მოძებნე კერძი სახელით.</p>
          </div>
          <div className="saved-count">
            <Heart size={17} />
            {saved.length} შენახული
          </div>
        </div>

        <div className="recipe-tools">
          <label className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="მოძებნე რეცეპტი"
            />
          </label>
          <div className="category-tabs" role="tablist" aria-label="კატეგორიები">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'active' : ''}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <article className="recipe-card" key={recipe.title}>
              <div
                className="recipe-photo"
                style={{ backgroundPosition: recipe.position }}
              />
              <div className="recipe-body">
                <div className="recipe-meta">
                  <span>{recipe.category}</span>
                  <span>
                    <Clock3 size={14} />
                    {recipe.time}
                  </span>
                </div>
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <div className="recipe-footer">
                  <span>
                    <Star size={14} />
                    {recipe.level}
                  </span>
                  <button
                    type="button"
                    className={saved.includes(recipe.title) ? 'saved' : ''}
                    onClick={() => toggleSaved(recipe.title)}
                    aria-label={`${recipe.title} შენახვა`}
                  >
                    <Heart size={17} fill="currentColor" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="seasonal" id="seasonal">
        <div className="seasonal-image" />
        <div className="seasonal-copy">
          <Sparkles size={24} />
          <h2>სეზონური იდეები ახალი ინგრედიენტებით</h2>
          <p>
            ყოველ კვირას ვარჩევთ ბოსტნეულს, მწვანილს, მარცვლეულს და სანელებლებს,
            რომ სახლში უფრო მრავალფეროვანი კერძები მოამზადო.
          </p>
          <a className="text-link" href="#recipes">
            სეზონური რეცეპტები
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="notes" id="notes">
        <div className="section-heading">
          <div>
            <h2>კულინარიული რჩევები</h2>
            <p>მოკლე ჩანაწერები, რომლებიც სამზარეულოში დროს და ნერვებს ზოგავს.</p>
          </div>
        </div>
        <div className="note-list">
          {notes.map((note, index) => (
            <article className="note-item" key={note}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{note}</h3>
              <BookOpen size={20} />
            </article>
          ))}
        </div>
      </section>

      <footer className="footer" id="about">
        <div>
          <div className="footer-brand">
            <Utensils size={22} />
            <strong>გემური</strong>
          </div>
          <p>
            ქართულენოვანი რეცეპტების სივრცე მათთვის, ვისაც სურს მარტივად
            მოამზადოს როგორც ქართული, ისე მსოფლიო სამზარეულოს კერძები.
          </p>
        </div>
        <form
          className="newsletter"
          id="newsletter"
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          <label htmlFor="email">მიიღე ახალი რეცეპტები</label>
          <div>
            <Mail size={18} />
            <input id="email" type="email" placeholder="ელფოსტა" required />
            <button type="submit">{subscribed ? 'მზადაა' : 'გამოწერა'}</button>
          </div>
        </form>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
