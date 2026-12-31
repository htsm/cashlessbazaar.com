
import {
  createListing,
  getMyListings,
  getListingById,
  updateListing,
  deleteListing,
  submitListing,
  saveListingImages,
  removeListingImage,
  setPrimaryListingImage,
} from '../services/listing-service.js';

import fs from 'node:fs/promises';

const getValidId = (value) => {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

// Create a new listing

 // Create a new listing with uploaded images.
export const createListingController = async (req, res, next) => {
  try {
    const listing = await createListing(
      req.user.id,
      req.body,
      req.files || [],
    );

    return res.status(201).json({
      success: true,
      message: 'Listing created successfully.',
      data: listing,
    });
  } catch (error) {
    // Remove uploaded files if listing creation fails.
    if (req.files?.length) {
      await Promise.all(
        req.files.map((file) =>
          fs.unlink(file.path).catch(() => {}),
        ),
      );
    }

    next(error);
  }
};


// Get all listings belonging to the logged-in user
export const getMyListingsController = async (req, res, next) => {
  try {
    const listings = await getMyListings(req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Your listings fetched successfully.',
      data: listings,
    });
  } catch (error) {
    next(error);
  }
};

// Get a listing by ID
export const getListingByIdController = async (req, res, next) => {
  try {
    const listingId = getValidId(req.params.id);

    if (!listingId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID.',
      });
    }

    const listing = await getListingById(listingId, req.user.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Listing fetched successfully.',
      data: listing,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing listing
export const updateListingController = async (req, res, next) => {
  try {
    const listingId = getValidId(req.params.id);

    if (!listingId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID.',
      });
    }

    const listing = await updateListing(
      listingId,
      req.user.id,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: 'Listing updated successfully.',
      data: listing,
    });
  } catch (error) {
    next(error);
  }
};

// Delete an existing listing
export const deleteListingController = async (req, res, next) => {
  try {
    const listingId = getValidId(req.params.id);

    if (!listingId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID.',
      });
    }

    await deleteListing(listingId, req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Listing deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// Submit a listing for admin approval
export const submitListingController = async (req, res, next) => {
  try {
    const listingId = getValidId(req.params.id);

    if (!listingId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID.',
      });
    }

    const listing = await submitListing(listingId, req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Listing submitted for approval.',
      data: listing,
    });
  } catch (error) {
    next(error);
  }
};


export const uploadListingImagesController = async (req, res, next) => {
  try {
    const listingId = Number(req.params.id);
    const userId = req.user.id;
    const files = req.files || [];

    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please select at least one image.',
      });
    }

    const images = await saveListingImages(listingId, userId, files);

    return res.status(201).json({
      success: true,
      message: 'Listing images uploaded successfully.',
      data: {
        listing_id: listingId,
        images,
      },
    });
  } catch (error) {
    // Remove uploaded files if saving to the database fails.
    if (req.files?.length) {
      await Promise.all(
        req.files.map((file) =>
          fs.unlink(file.path).catch(() => {}),
        ),
      );
    }

    next(error);
  }
};

export const removeListingImageController = async (req, res, next) => {
  try {
    const listingId = getValidId(req.params.id);
    const imageId = getValidId(req.params.imageId);
    if (!listingId || !imageId) return res.status(400).json({ success: false, message: 'Invalid listing or image ID.' });
    const removed = await removeListingImage(listingId, imageId, req.user.id);
    if (!removed) return res.status(404).json({ success: false, message: 'Listing image not found.' });
    res.status(200).json({ success: true, message: 'Listing image removed successfully.' });
  } catch (error) {
    next(error);
  }
};

export const setPrimaryListingImageController = async (req, res, next) => {
  try {
    const listingId = getValidId(req.params.id);
    const imageId = getValidId(req.params.imageId);
    if (!listingId || !imageId) return res.status(400).json({ success: false, message: 'Invalid listing or image ID.' });
    const updated = await setPrimaryListingImage(listingId, imageId, req.user.id);
    if (!updated) return res.status(404).json({ success: false, message: 'Listing image not found.' });
    res.status(200).json({ success: true, message: 'Primary listing image updated successfully.' });
  } catch (error) {
    next(error);
  }
};
