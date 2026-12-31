import {
  getAddresses,
  addAddress,
  editAddress,
  removeAddress,
} from '../services/address-service.js';

const validateAddress = (body, isUpdate = false) => {
  const fields = ['full_name', 'phone', 'line1', 'city', 'state', 'postal_code'];
  const values = {};

  for (const field of fields) {
    if (body[field] === undefined) continue;
    if (typeof body[field] !== 'string' || !body[field].trim()) {
      return { error: `${field} must be a non-empty string.` };
    }
    values[field] = body[field].trim();
  }

  if (body.is_default !== undefined) {
    if (typeof body.is_default !== 'boolean') {
      return { error: 'is_default must be true or false.' };
    }
    values.is_default = body.is_default;
  }

  for (const field of fields) {
    if (!isUpdate && values[field] === undefined) {
      return { error: `${field} is required.` };
    }
  }

  if (!isUpdate && Object.keys(values).length === 0) {
    return { error: 'Address fields are required.' };
  }
  if (isUpdate && Object.keys(values).length === 0) {
    return { error: 'Please provide at least one address field.' };
  }

  return { values };
};

const validId = (value) => {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

export const listAddresses = async (req, res, next) => {
  try {
    const addresses = await getAddresses(req.user.id);
    res.status(200).json({ success: true, message: 'Addresses fetched successfully.', data: addresses });
  } catch (error) {
    next(error);
  }
};

export const createAddress = async (req, res, next) => {
  try {
    const validation = validateAddress(req.body);
    if (validation.error) return res.status(400).json({ success: false, message: validation.error });
    const address = await addAddress(req.user.id, validation.values);
    res.status(201).json({ success: true, message: 'Address created successfully.', data: address });
  } catch (error) {
    next(error);
  }
};

export const updateAddress = async (req, res, next) => {
  try {
    const id = validId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: 'Invalid address ID.' });
    const validation = validateAddress(req.body, true);
    if (validation.error) return res.status(400).json({ success: false, message: validation.error });
    const address = await editAddress(id, req.user.id, validation.values);
    if (!address) return res.status(404).json({ success: false, message: 'Address not found.' });
    res.status(200).json({ success: true, message: 'Address updated successfully.', data: address });
  } catch (error) {
    next(error);
  }
};

export const deleteAddress = async (req, res, next) => {
  try {
    const id = validId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: 'Invalid address ID.' });
    const deleted = await removeAddress(id, req.user.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Address not found.' });
    res.status(200).json({ success: true, message: 'Address deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
