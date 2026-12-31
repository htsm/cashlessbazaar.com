
import fs from 'node:fs/promises';
import { z } from 'zod';

const imageSchema = z.object({
  image_url: z.string().url('Image URL must be a valid URL').max(500),
  alt_text: z.string().max(255).optional().nullable(),
  is_primary: z.boolean().optional(),
  order_no: z.number().int().min(0).optional(),
});

const productDetailsSchema = z.object({
  brand: z.string().max(150).optional().nullable(),
  model: z.string().max(150).optional().nullable(),

  condition_type: z.enum([
    'new',
    'like_new',
    'good',
    'fair',
    'used',
  ]).optional(),

  manufacture_year: z.number()
    .int()
    .min(1900)
    .max(new Date().getFullYear())
    .optional()
    .nullable(),

  quantity: z.number().int().min(1).optional(),

  specifications: z.record(z.string(), z.unknown()).optional().nullable(),
});

const serviceDetailsSchema = z.object({
  service_mode: z.enum([
    'online',
    'offline',
    'both',
  ]).optional(),

  duration: z.string().max(100).optional().nullable(),

  experience_years: z.number()
    .int()
    .min(0)
    .max(100)
    .optional()
    .nullable(),

  availability_description: z.string().max(5000).optional().nullable(),

  service_location: z.string().max(255).optional().nullable(),
});

const listingSchema = z.object({
  category_id: z.number().int().positive(),

  listing_type: z.enum(['product', 'service']),

  selling_mode: z.enum(['buy_exchange', 'auction', 'buy_only']).optional(),

  title: z.string().trim().min(3).max(200),

  description: z.string().trim().min(10).max(10000),

  price: z.number().nonnegative().nullable().optional(),

  currency: z.string().length(3).regex(/^[A-Z]{3}$/).optional(),

  is_price_negotiable: z.boolean().optional(),

  exchange_available: z.boolean().optional(),

  sale_available: z.boolean().optional(),

  exchange_description: z.string().max(5000).optional().nullable(),

  city: z.string().max(100).optional().nullable(),

  state: z.string().max(100).optional().nullable(),

  pincode: z.string().max(10).optional().nullable(),

  country: z.string().max(100).optional(),

  product_details: productDetailsSchema.optional(),

  service_details: serviceDetailsSchema.optional(),

  images: z.array(imageSchema).max(10).optional(),
}).superRefine((data, ctx) => {
  if (data.listing_type === 'service' && data.selling_mode && data.selling_mode !== 'buy_only') {
    ctx.addIssue({
      code: 'custom',
      path: ['selling_mode'],
      message: 'Services must use buy_only selling mode.',
    });
  }

  if (!data.exchange_available && !data.sale_available) {
    ctx.addIssue({
      code: 'custom',
      path: ['exchange_available'],
      message: 'At least one of exchange or sale must be enabled.',
    });
  }

  if (data.listing_type === 'product') {
    if (!data.product_details) {
      ctx.addIssue({
        code: 'custom',
        path: ['product_details'],
        message: 'Product details are required for product listings.',
      });
    }

    if (data.service_details) {
      ctx.addIssue({
        code: 'custom',
        path: ['service_details'],
        message: 'Service details are not allowed for product listings.',
      });
    }
  }

  if (data.listing_type === 'service') {
    if (!data.service_details) {
      ctx.addIssue({
        code: 'custom',
        path: ['service_details'],
        message: 'Service details are required for service listings.',
      });
    }

    if (data.product_details) {
      ctx.addIssue({
        code: 'custom',
        path: ['product_details'],
        message: 'Product details are not allowed for service listings.',
      });
    }
  }

  if (
    data.sale_available === true &&
    data.price == null
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['price'],
      message: 'Provide a price when sale is enabled.',
    });
  }

  if (
    data.is_price_negotiable === true &&
    data.sale_available !== true
  ) {
    ctx.addIssue({
      code: 'custom',
      path: ['is_price_negotiable'],
      message: 'Price negotiation is only applicable when sale is enabled.',
    });
  }

  if (data.images) {
    const primaryImages = data.images.filter(
      (image) => image.is_primary === true,
    );

    if (primaryImages.length > 1) {
      ctx.addIssue({
        code: 'custom',
        path: ['images'],
        message: 'Only one image can be marked as primary.',
      });
    }
  }
});

// Parse JSON fields received through multipart/form-data.
const parseJsonField = (value, fieldName) => {
  if (typeof value !== 'string') {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch {
    throw new Error(`Invalid ${fieldName} data.`);
  }
};

// Convert multipart string values into their expected data types.
const normalizeMultipartBody = (body) => {
  const normalized = {
    ...body,

    category_id: Number(body.category_id),

    price:
      body.price === undefined ||
      body.price === '' ||
      body.price === 'null'
        ? null
        : Number(body.price),
  };

  // Convert boolean values.
  for (const field of [
    'is_price_negotiable',
    'exchange_available',
    'sale_available',
  ]) {
    if (body[field] !== undefined) {
      if (!['true', 'false'].includes(body[field])) {
        throw new Error(`Invalid ${field} value.`);
      }

      normalized[field] = body[field] === 'true';
    }
  }

  // Convert product details.
  if (body.product_details) {
    const details = parseJsonField(
      body.product_details,
      'product_details',
    );

    normalized.product_details = {
      ...details,

      manufacture_year:
        details.manufacture_year == null ||
        details.manufacture_year === ''
          ? null
          : Number(details.manufacture_year),

      quantity:
        details.quantity === undefined ||
        details.quantity === ''
          ? undefined
          : Number(details.quantity),
    };
  }

  // Convert service details.
  if (body.service_details) {
    const details = parseJsonField(
      body.service_details,
      'service_details',
    );

    normalized.service_details = {
      ...details,

      experience_years:
        details.experience_years == null ||
        details.experience_years === ''
          ? null
          : Number(details.experience_years),
    };
  }

  return normalized;
};

// Remove uploaded files if validation fails.
const cleanupUploadedFiles = async (files = []) => {
  await Promise.all(
    files.map((file) =>
      fs.unlink(file.path).catch(() => {}),
    ),
  );
};

// Validate both JSON and multipart listing submissions.
export const validateListing = async (req, res, next) => {
  try {
    const body = req.is('multipart/form-data')
      ? normalizeMultipartBody(req.body)
      : req.body;

    const result = listingSchema.safeParse(body);

    if (!result.success) {
      await cleanupUploadedFiles(req.files);

      return res.status(400).json({
        success: false,
        message: 'Listing validation failed.',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
    }

    req.body = result.data;

    return next();
  } catch (error) {
    await cleanupUploadedFiles(req.files);

    return res.status(400).json({
      success: false,
      message: error.message || 'Invalid listing data.',
    });
  }
};
