
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  FolderOpen,
  Package,
  BriefcaseBusiness,
  ChevronRight,
  LoaderCircle,
} from 'lucide-react';

import {
  getProductCategoriesApi,
  getServiceCategoriesApi,
} from '../../api/category.api';

export default function CategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialType = searchParams.get('type') || 'product';
  const initialSlug = searchParams.get('slug') || '';

  const [categoryType, setCategoryType] = useState(
    ['product', 'service'].includes(initialType) ? initialType : 'product',
  );
  const [productCategories, setProductCategories] = useState([]);
  const [serviceCategories, setServiceCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedPath, setSelectedPath] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        setError('');

        const [productResponse, serviceResponse] = await Promise.all([
          getProductCategoriesApi(),
          getServiceCategoriesApi(),
        ]);

        setProductCategories(productResponse.data?.categories || []);
        setServiceCategories(serviceResponse.data?.categories || []);
      } catch (err) {
        console.error('Category loading error:', err);
        setError(
          err.response?.data?.message ||
            'Unable to load categories. Please try again.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const categories =
    categoryType === 'product' ? productCategories : serviceCategories;

  const findCategoryPath = (items, slug, path = []) => {
    for (const item of items) {
      const currentPath = [...path, item];

      if (item.slug === slug) {
        return currentPath;
      }

      if (item.children?.length) {
        const found = findCategoryPath(item.children, slug, currentPath);
        if (found) return found;
      }
    }

    return null;
  };

  useEffect(() => {
    if (isLoading) return;

    const slug = searchParams.get('slug');
    const type = searchParams.get('type');

    if (type && ['product', 'service'].includes(type)) {
      setCategoryType(type);
    }

    if (slug) {
      const source =
        type === 'service' ? serviceCategories : productCategories;

      const path = findCategoryPath(source, slug);
      setSelectedPath(path || []);
    } else {
      setSelectedPath([]);
    }
  }, [
    isLoading,
    searchParams,
    productCategories,
    serviceCategories,
  ]);

  const visibleCategories = useMemo(() => {
    if (selectedPath.length === 0) return categories;

    const selectedCategory = selectedPath[selectedPath.length - 1];
    return selectedCategory.children || [];
  }, [categories, selectedPath]);

  const selectType = (type) => {
    setCategoryType(type);
    setSelectedPath([]);
    setSearchParams({ type });
  };

  const selectCategory = (category, path) => {
    setSelectedPath(path);
    setSearchParams({
      type: categoryType,
      slug: category.slug,
    });
  };

  const goBack = () => {
    const nextPath = selectedPath.slice(0, -1);
    setSelectedPath(nextPath);

    if (nextPath.length > 0) {
      setSearchParams({
        type: categoryType,
        slug: nextPath[nextPath.length - 1].slug,
      });
    } else {
      setSearchParams({ type: categoryType });
    }
  };

  const selectedCategory =
    selectedPath[selectedPath.length - 1] || null;

  const getCategoryPath = (category) => {
    const parentPath = selectedPath.length
      ? selectedPath
      : [];

    return [...parentPath, category];
  };

  return (
    <main className="min-h-[calc(100vh-150px)] bg-background">
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Browse marketplace
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Explore Categories
          </h1>

          <p className="mt-3 max-w-2xl text-muted-foreground">
            Discover products and services, explore different categories,
            and find something worth exchanging.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => selectType('product')}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
              categoryType === 'product'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-foreground hover:bg-accent'
            }`}
          >
            <Package size={18} />
            Products
          </button>

          <button
            type="button"
            onClick={() => selectType('service')}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
              categoryType === 'service'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-foreground hover:bg-accent'
            }`}
          >
            <BriefcaseBusiness size={18} />
            Services
          </button>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-2 text-sm">
          <Link
            to="/categories"
            onClick={() => setSearchParams({ type: categoryType })}
            className="font-medium text-primary hover:underline"
          >
            {categoryType === 'product' ? 'Products' : 'Services'}
          </Link>

          {selectedPath.map((item, index) => (
            <span
              key={item.id}
              className="flex items-center gap-2"
            >
              <ChevronRight
                size={15}
                className="text-muted-foreground"
              />

              {index === selectedPath.length - 1 ? (
                <span className="font-semibold text-foreground">
                  {item.title}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const nextPath = selectedPath.slice(0, index + 1);
                    setSelectedPath(nextPath);
                    setSearchParams({
                      type: categoryType,
                      slug: item.slug,
                    });
                  }}
                  className="text-muted-foreground hover:text-primary"
                >
                  {item.title}
                </button>
              )}
            </span>
          ))}
        </div>

        {selectedCategory && (
          <button
            type="button"
            onClick={goBack}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft size={16} />
            Back to previous categories
          </button>
        )}

        {isLoading && (
          <div className="flex min-h-64 items-center justify-center">
            <LoaderCircle
              className="animate-spin text-primary"
              size={32}
            />
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-2xl border border-destructive/20 bg-card p-10 text-center">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {!isLoading && !error && visibleCategories.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <FolderOpen
              size={36}
              className="mx-auto mb-4 text-muted-foreground"
            />

            <h2 className="text-lg font-semibold text-foreground">
              {selectedCategory
                ? 'No subcategories available'
                : 'No categories available'}
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              {selectedCategory
                ? 'There are currently no child categories under this category.'
                : 'Categories will appear here once they have been added.'}
            </p>
          </div>
        )}

        {!isLoading && !error && visibleCategories.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {visibleCategories.map((category) => {
              const hasChildren = category.children?.length > 0;

              return (
                <button
                  type="button"
                  key={category.id}
                  onClick={() => {
                    if (hasChildren) {
                      selectCategory(
                        category,
                        getCategoryPath(category),
                      );
                    }
                  }}
                  className="group rounded-2xl border border-border bg-card p-5 text-left transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-primary/10 text-primary">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <FolderOpen size={24} />
                    )}
                  </div>

                  <h3 className="font-semibold text-foreground group-hover:text-primary">
                    {category.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                    {category.subtitle ||
                      category.description ||
                      'Explore this category'}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-medium text-primary">
                      {hasChildren
                        ? `${category.children.length} subcategories`
                        : 'View category'}
                    </span>

                    <ArrowRight
                      size={16}
                      className="text-primary transition group-hover:translate-x-1"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
