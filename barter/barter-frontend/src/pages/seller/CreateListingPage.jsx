import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ImagePlus, X } from 'lucide-react';

import { createListingApi } from '../../api/seller.api';
import {
  getProductCategoriesApi,
  getServiceCategoriesApi,
} from '../../api/category.api';

const CURRENT_YEAR = new Date().getFullYear();
const MAX_IMAGES = 10;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

const initialForm = {
  listing_type: 'product',
  category_id: '',
  title: '',
  description: '',
  price: '',
  is_price_negotiable: false,
  exchange_available: false,
  sale_available: true,
  exchange_description: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',

  product_details: {
    brand: '',
    model: '',
    condition_type: 'new',
    manufacture_year: '',
    quantity: 1,
    specifications: {},
  },

  service_details: {
    service_mode: 'offline',
    duration: '',
    experience_years: '',
    availability_description: '',
    service_location: '',
  },
};

export default function CreateListingPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const previewUrlsRef = useRef([]);

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [saving, setSaving] = useState(false);

  // Revoke preview URLs when the component unmounts.
  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      previewUrlsRef.current = [];
    };
  }, []);

  // Load categories according to listing type.
  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      setLoadingCategories(true);

      try {
        const response =
          form.listing_type === 'product'
            ? await getProductCategoriesApi()
            : await getServiceCategoriesApi();

        const data = response?.data?.categories || [];

        if (active) {
          setCategories(data);
        }
      } catch (error) {
        if (active) {
          toast.error(
            error.response?.data?.message ||
              'Unable to load categories.',
          );
        }
      } finally {
        if (active) {
          setLoadingCategories(false);
        }
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, [form.listing_type]);

  // Update common form fields.
  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Update product or service details.
  const updateDetails = (section, field, value) => {
    setForm((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [field]: value,
      },
    }));
  };

  // Handle image selection.
  const handleImageSelection = (event) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    const remainingSlots = MAX_IMAGES - selectedImages.length;

    if (files.length > remainingSlots) {
      toast.error(
        `You can select only ${remainingSlots} more image(s).`,
      );

      event.target.value = '';
      return;
    }

    const validFiles = [];

    for (const file of files) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        toast.error(
          `${file.name}: Only JPEG, PNG and WebP are allowed.`,
        );

        continue;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        toast.error(
          `${file.name}: Image size must not exceed 5 MB.`,
        );

        continue;
      }

      validFiles.push(file);
    }

    const newImages = validFiles.map((file) => {
      const preview = URL.createObjectURL(file);

      previewUrlsRef.current.push(preview);

      return {
        file,
        preview,
      };
    });

    setSelectedImages((previous) => [
      ...previous,
      ...newImages,
    ]);

    event.target.value = '';
  };

  // Remove a selected image.
  const removeImage = (index) => {
    setSelectedImages((previous) => {
      const image = previous[index];

      if (image) {
        URL.revokeObjectURL(image.preview);

        previewUrlsRef.current =
          previewUrlsRef.current.filter(
            (url) => url !== image.preview,
          );
      }

      return previous.filter(
        (_, imageIndex) => imageIndex !== index,
      );
    });
  };

  // Render nested categories.
  const renderCategories = (items, level = 0) =>
    items.flatMap((category) => [
      <option key={category.id} value={category.id}>
        {'— '.repeat(level)}
        {category.title}
      </option>,

      ...(category.children?.length
        ? renderCategories(category.children, level + 1)
        : []),
    ]);

  // Submit listing and images together.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.category_id) {
      toast.error('Please select a category.');
      return;
    }

    if (form.title.trim().length < 3) {
      toast.error('Title must contain at least 3 characters.');
      return;
    }

    if (form.description.trim().length < 10) {
      toast.error('Description must contain at least 10 characters.');
      return;
    }

    if (!form.exchange_available && !form.sale_available) {
      toast.error('Select sale, exchange, or both.');
      return;
    }

    if (
      form.sale_available &&
      (
        form.price === '' ||
        !Number.isFinite(Number(form.price)) ||
        Number(form.price) <= 0 ||
        Number(form.price) > 9999999999.99
      )
    ) {
      toast.error('Enter a valid price greater than zero.');
      return;
    }

    if (
      form.listing_type === 'product' &&
      form.product_details.manufacture_year !== '' &&
      (
        Number(form.product_details.manufacture_year) < 1900 ||
        Number(form.product_details.manufacture_year) > CURRENT_YEAR
      )
    ) {
      toast.error('Enter a valid manufacture year.');
      return;
    }

    if (
      form.listing_type === 'product' &&
      (
        !Number.isInteger(Number(form.product_details.quantity)) ||
        Number(form.product_details.quantity) < 1
      )
    ) {
      toast.error('Quantity must be at least 1.');
      return;
    }

    if (
      form.listing_type === 'service' &&
      form.service_details.experience_years !== '' &&
      (
        !Number.isInteger(Number(form.service_details.experience_years)) ||
        Number(form.service_details.experience_years) < 0 ||
        Number(form.service_details.experience_years) > 100
      )
    ) {
      toast.error('Enter valid years of experience.');
      return;
    }

    const payload = {
      listing_type: form.listing_type,
      category_id: Number(form.category_id),
      title: form.title.trim(),
      description: form.description.trim(),

      price: form.sale_available
        ? Number(form.price)
        : null,

      currency: 'INR',
      is_price_negotiable: form.is_price_negotiable,
      exchange_available: form.exchange_available,
      sale_available: form.sale_available,
      exchange_description: form.exchange_description || null,

      city: form.city || null,
      state: form.state || null,
      pincode: form.pincode || null,
      country: form.country || 'India',

      product_details:
        form.listing_type === 'product'
          ? {
              ...form.product_details,

              manufacture_year:
                form.product_details.manufacture_year === ''
                  ? null
                  : Number(form.product_details.manufacture_year),

              quantity: Number(form.product_details.quantity),
            }
          : undefined,

      service_details:
        form.listing_type === 'service'
          ? {
              ...form.service_details,

              experience_years:
                form.service_details.experience_years === ''
                  ? null
                  : Number(form.service_details.experience_years),
            }
          : undefined,
    };

    // Build multipart form data.
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      // Do not send undefined or null as literal strings.
      if (value === undefined || value === null) {
        return;
      }

      if (
        key === 'product_details' ||
        key === 'service_details'
      ) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    });

    // Append every selected image using the backend field name.
    selectedImages.forEach(({ file }) => {
      formData.append('images', file);
    });

    try {
      setSaving(true);

      await createListingApi(formData);

      toast.success(
        'Listing and images saved successfully as draft.',
      );

      navigate('/seller/listings');
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          'Unable to create listing.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-5 py-10">

        <button
          type="button"
          onClick={() => navigate('/seller/listings')}
          className="text-sm text-violet-600 hover:underline"
        >
          ← Back to My Listings
        </button>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Create Listing
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Add a product or service to the marketplace.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-7 rounded-xl border bg-white p-6 shadow-sm"
        >

          {/* Listing Type */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">
              Listing Type
            </h2>

            <div className="flex gap-3">
              {['product', 'service'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setForm((previous) => ({
                      ...previous,
                      listing_type: type,
                      category_id: '',
                    }));
                  }}
                  className={`rounded-lg border px-5 py-3 text-sm font-medium capitalize ${
                    form.listing_type === type
                      ? 'border-violet-600 bg-violet-50 text-violet-700'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </section>

          {/* Basic Information */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">
              Basic Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category *
                </label>

                <select
                  required
                  value={form.category_id}
                  disabled={loadingCategories}
                  onChange={(event) =>
                    updateField('category_id', event.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3"
                >
                  <option value="">
                    {loadingCategories
                      ? 'Loading categories...'
                      : 'Select category'}
                  </option>

                  {renderCategories(categories)}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Title *
                </label>

                <input
                  required
                  minLength={3}
                  maxLength={200}
                  value={form.title}
                  onChange={(event) =>
                    updateField('title', event.target.value)
                  }
                  placeholder="Enter listing title"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description *
                </label>

                <textarea
                  required
                  minLength={10}
                  maxLength={10000}
                  rows={5}
                  value={form.description}
                  onChange={(event) =>
                    updateField('description', event.target.value)
                  }
                  placeholder="Describe your listing..."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3"
                />
              </div>
            </div>
          </section>

          {/* Product Details */}
          {form.listing_type === 'product' ? (
            <section>
              <h2 className="mb-4 text-lg font-semibold">
                Product Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={form.product_details.brand}
                  maxLength={150}
                  onChange={(event) =>
                    updateDetails('product_details', 'brand', event.target.value)
                  }
                  placeholder="Brand"
                  className="rounded-lg border px-4 py-3"
                />

                <input
                  value={form.product_details.model}
                  maxLength={150}
                  onChange={(event) =>
                    updateDetails('product_details', 'model', event.target.value)
                  }
                  placeholder="Model"
                  className="rounded-lg border px-4 py-3"
                />

                <select
                  value={form.product_details.condition_type}
                  onChange={(event) =>
                    updateDetails(
                      'product_details',
                      'condition_type',
                      event.target.value,
                    )
                  }
                  className="rounded-lg border px-4 py-3"
                >
                  <option value="new">New</option>
                  <option value="like_new">Like New</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                  <option value="used">Used</option>
                </select>

                <input
                  type="number"
                  min="1900"
                  max={CURRENT_YEAR}
                  value={form.product_details.manufacture_year}
                  onChange={(event) =>
                    updateDetails(
                      'product_details',
                      'manufacture_year',
                      event.target.value,
                    )
                  }
                  placeholder="Manufacture year"
                  className="rounded-lg border px-4 py-3"
                />

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={form.product_details.quantity}
                  onChange={(event) =>
                    updateDetails(
                      'product_details',
                      'quantity',
                      event.target.value,
                    )
                  }
                  placeholder="Quantity"
                  className="rounded-lg border px-4 py-3"
                />
              </div>
            </section>
          ) : (
            /* Service Details */
            <section>
              <h2 className="mb-4 text-lg font-semibold">
                Service Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  value={form.service_details.service_mode}
                  onChange={(event) =>
                    updateDetails(
                      'service_details',
                      'service_mode',
                      event.target.value,
                    )
                  }
                  className="rounded-lg border px-4 py-3"
                >
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                  <option value="both">Online and Offline</option>
                </select>

                <input
                  maxLength={100}
                  value={form.service_details.duration}
                  onChange={(event) =>
                    updateDetails(
                      'service_details',
                      'duration',
                      event.target.value,
                    )
                  }
                  placeholder="Service duration"
                  className="rounded-lg border px-4 py-3"
                />

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={form.service_details.experience_years}
                  onChange={(event) =>
                    updateDetails(
                      'service_details',
                      'experience_years',
                      event.target.value,
                    )
                  }
                  placeholder="Years of experience"
                  className="rounded-lg border px-4 py-3"
                />

                <input
                  maxLength={255}
                  value={form.service_details.service_location}
                  onChange={(event) =>
                    updateDetails(
                      'service_details',
                      'service_location',
                      event.target.value,
                    )
                  }
                  placeholder="Service location"
                  className="rounded-lg border px-4 py-3"
                />

                <textarea
                  rows={3}
                  maxLength={5000}
                  value={form.service_details.availability_description}
                  onChange={(event) =>
                    updateDetails(
                      'service_details',
                      'availability_description',
                      event.target.value,
                    )
                  }
                  placeholder="Availability details"
                  className="rounded-lg border px-4 py-3 sm:col-span-2"
                />
              </div>
            </section>
          )}

          {/* Listing Images */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Listing Images
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add up to 10 images. The first image will be the primary image.
                </p>
              </div>

              <span className="text-sm font-medium text-slate-500">
                {selectedImages.length}/{MAX_IMAGES}
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              hidden
              onChange={handleImageSelection}
            />

            {selectedImages.length < MAX_IMAGES && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition hover:border-violet-400 hover:bg-violet-50"
              >
                <span className="text-violet-600">
                  <ImagePlus size={30} />
                </span>

                <span className="mt-2 text-sm font-semibold text-slate-700">
                  Select Images
                </span>

                <span className="mt-1 text-xs text-slate-500">
                  JPEG, PNG or WebP · Maximum 5 MB each
                </span>
              </button>
            )}

            {selectedImages.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {selectedImages.map((image, index) => (
                  <div
                    key={image.preview}
                    className="relative overflow-hidden rounded-lg border border-slate-200"
                  >
                    <img
                      src={image.preview}
                      alt={`Listing preview ${index + 1}`}
                      className="h-32 w-full object-cover"
                    />

                    {index === 0 && (
                      <span className="absolute bottom-2 left-2 rounded bg-violet-600 px-2 py-1 text-xs font-medium text-white">
                        Primary
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      aria-label={`Remove image ${index + 1}`}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-red-600 shadow hover:bg-red-50"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Price and Exchange */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">
              Price and Exchange
            </h2>

            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.sale_available}
                  onChange={(event) => {
                    const isSaleAvailable = event.target.checked;

                    setForm((previous) => ({
                      ...previous,
                      sale_available: isSaleAvailable,
                      is_price_negotiable: isSaleAvailable
                        ? previous.is_price_negotiable
                        : false,
                      price: isSaleAvailable ? previous.price : '',
                    }));
                  }}
                />
                Available for sale
              </label>

              {form.sale_available && (
                <>
                  <input
                    type="number"
                    min="0.01"
                    max="9999999999.99"
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(event) =>
                      updateField('price', event.target.value)
                    }
                    placeholder="Price in INR (₹)"
                    className="w-full rounded-lg border px-4 py-3"
                  />

                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={form.is_price_negotiable}
                      onChange={(event) =>
                        updateField('is_price_negotiable', event.target.checked)
                      }
                    />
                    Price is negotiable
                  </label>
                </>
              )}

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.exchange_available}
                  onChange={(event) =>
                    updateField('exchange_available', event.target.checked)
                  }
                />
                Available for exchange
              </label>

              {form.exchange_available && (
                <textarea
                  rows={3}
                  maxLength={5000}
                  value={form.exchange_description}
                  onChange={(event) =>
                    updateField('exchange_description', event.target.value)
                  }
                  placeholder="What would you accept in exchange?"
                  className="w-full rounded-lg border px-4 py-3"
                />
              )}
            </div>
          </section>

          {/* Location */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">
              Location
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['city', 'City'],
                ['state', 'State'],
                ['pincode', 'Pincode'],
                ['country', 'Country'],
              ].map(([field, label]) => (
                <input
                  key={field}
                  value={form[field]}
                  onChange={(event) =>
                    updateField(field, event.target.value)
                  }
                  placeholder={label}
                  className="rounded-lg border px-4 py-3"
                />
              ))}
            </div>
          </section>

          {/* Form Actions */}
          <div className="flex flex-wrap justify-end gap-3 border-t pt-5">
            <button
              type="button"
              onClick={() => navigate('/seller/listings')}
              className="rounded-lg border px-5 py-3 text-sm font-medium"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving || loadingCategories}
              className="rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save as Draft'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
