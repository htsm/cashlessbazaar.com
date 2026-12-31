import { useEffect, useState } from 'react';

import {
  ArrowRight,
  Repeat2,
  ShieldCheck,
  Users,
  Smartphone,
  Shirt,
  Home,
  BookOpen,
  BriefcaseBusiness,
  Wrench,
  Palette,
  GraduationCap,
  Bike,
  Sofa,
  FolderOpen,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import {
  getProductCategoriesApi,
  getServiceCategoriesApi,
} from '../../api/category.api';

// Category icons and colors.
const categoryIcons = [
  {
    keywords: ['electronic', 'mobile', 'phone'],
    icon: Smartphone,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    keywords: ['fashion', 'cloth', 'wear'],
    icon: Shirt,
    color: 'bg-pink-50 text-pink-600',
  },
  {
    keywords: ['home', 'living'],
    icon: Home,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    keywords: ['book', 'education'],
    icon: BookOpen,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    keywords: ['professional', 'business'],
    icon: BriefcaseBusiness,
    color: 'bg-violet-50 text-violet-600',
  },
  {
    keywords: ['repair', 'maintenance'],
    icon: Wrench,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    keywords: ['creative', 'design', 'art'],
    icon: Palette,
    color: 'bg-fuchsia-50 text-fuchsia-600',
  },
  {
    keywords: ['learning', 'tutoring'],
    icon: GraduationCap,
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    keywords: ['sport', 'fitness', 'bike'],
    icon: Bike,
    color: 'bg-lime-50 text-lime-700',
  },
  {
    keywords: ['furniture', 'sofa'],
    icon: Sofa,
    color: 'bg-indigo-50 text-indigo-600',
  },
];

// Get suitable icon and color for a category.
const getCategoryStyle = (title = '') => {
  const normalizedTitle = title.toLowerCase();

  return (
    categoryIcons.find(({ keywords }) =>
      keywords.some((keyword) => normalizedTitle.includes(keyword)),
    ) || {
      icon: FolderOpen,
      color: 'bg-violet-50 text-violet-600',
    }
  );
};

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [categoryError, setCategoryError] = useState('');

  // Fetch product and service categories.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoadingCategories(true);
        setCategoryError('');

        const [productResponse, serviceResponse] = await Promise.all([
          getProductCategoriesApi(),
          getServiceCategoriesApi(),
        ]);

        const productCategories =
          productResponse.data?.categories || [];

        const serviceCategories =
          serviceResponse.data?.categories || [];

        setCategories([
          ...productCategories,
          ...serviceCategories,
        ]);
      } catch (error) {
        console.error('Failed to load categories:', error);

        setCategoryError(
          error.response?.data?.message ||
          'Unable to load categories. Please try again.',
        );
      } finally {
        setIsLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="overflow-hidden bg-background">

      {/* Hero Section */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">

          <div className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              <Repeat2 size={16} />
              A smarter way to exchange
            </span>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Give what you have.
              <span className="block text-primary">
                Get what you love.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground md:text-lg">
              Discover a community marketplace where you can exchange
              products, share services, find new treasures and give
              unused things a new purpose.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/categories"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Explore Marketplace
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/login"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition hover:bg-accent"
              >
                Start Exchanging
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-border pt-7">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Repeat2 size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Easy Exchanges
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Trade what you have
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Trusted Community
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Connect with people
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative grid grid-cols-2 gap-4">

              <div className="mt-12 space-y-4">
                <div className="flex aspect-[4/5] items-center justify-center rounded-3xl bg-violet-100 p-6">
                  <div className="text-center">
                    <span className="text-6xl">🎧</span>
                    <p className="mt-4 font-semibold text-violet-950">
                      Electronics
                    </p>
                    <p className="mt-1 text-sm text-violet-700">
                      Exchange gadgets
                    </p>
                  </div>
                </div>

                <div className="flex aspect-square items-center justify-center rounded-3xl bg-amber-100 p-6">
                  <div className="text-center">
                    <span className="text-5xl">📚</span>
                    <p className="mt-3 font-semibold text-amber-950">
                      Books
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex aspect-square items-center justify-center rounded-3xl bg-emerald-100 p-6">
                  <div className="text-center">
                    <span className="text-5xl">🌱</span>
                    <p className="mt-3 font-semibold text-emerald-950">
                      Lifestyle
                    </p>
                  </div>
                </div>

                <div className="flex aspect-[4/5] items-center justify-center rounded-3xl bg-fuchsia-100 p-6">
                  <div className="text-center">
                    <span className="text-6xl">🎨</span>
                    <p className="mt-4 font-semibold text-fuchsia-950">
                      Creative Skills
                    </p>
                    <p className="mt-1 text-sm text-fuchsia-700">
                      Exchange services
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-border bg-background px-5 py-3 shadow-xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Users size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">
                  One community
                </p>
                <p className="text-xs text-muted-foreground">
                  Endless possibilities
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Dynamic Categories Section */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-5">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Explore categories
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Discover what you can exchange
              </h2>

              <p className="mt-3 max-w-xl text-muted-foreground">
                Browse products and services across different categories.
                Find something useful and offer something in return.
              </p>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View all categories
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* Loading State */}
          {isLoadingCategories && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-border bg-card p-5"
                >
                  <div className="mb-5 h-12 w-12 rounded-xl bg-muted" />
                  <div className="h-4 w-3/4 rounded bg-muted" />
                  <div className="mt-3 h-3 w-1/2 rounded bg-muted" />
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {!isLoadingCategories && categoryError && (
            <div className="rounded-2xl border border-destructive/20 bg-card p-8 text-center">
              <p className="text-sm text-destructive">
                {categoryError}
              </p>
            </div>
          )}

          {/* Empty State */}
          {!isLoadingCategories &&
            !categoryError &&
            categories.length === 0 && (
              <div className="rounded-2xl border border-border bg-card p-10 text-center">
                <FolderOpen
                  className="mx-auto mb-3 text-muted-foreground"
                  size={32}
                />

                <h3 className="font-semibold text-foreground">
                  No categories available
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Categories will appear here once they have been added.
                </p>
              </div>
            )}

          {/* Categories Grid */}
          {!isLoadingCategories &&
            !categoryError &&
            categories.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

                {categories.map((category) => {
                  const { icon: Icon, color } =
                    getCategoryStyle(category.title);

                  return (
                    <Link
                      key={category.id}
                      to={`/categories?type=${category.category_type}&slug=${category.slug}`}
                      className="group rounded-2xl border border-border bg-card p-5 transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                    >
                      <div
                        className={`mb-5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl ${color}`}
                      >
                        {category.image ? (
                          <img
                            src={category.image}
                            alt={category.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Icon size={23} />
                        )}
                      </div>

                      <h3 className="font-semibold text-foreground transition group-hover:text-primary">
                        {category.title}
                      </h3>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {category.subtitle ||
                          (category.category_type === 'product'
                            ? 'Products'
                            : 'Services')}
                      </p>

                      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition group-hover:opacity-100">
                        Explore
                        <ArrowRight size={13} />
                      </div>
                    </Link>
                  );
                })}

              </div>
            )}

        </div>
      </section>

    </div>
  );
}
