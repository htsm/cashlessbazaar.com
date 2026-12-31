
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  Store,
  MapPin,
  Mail,
  Phone,
  FileText,
  Save,
  X,
  LoaderCircle,
  Building2,
} from 'lucide-react';

import {
  createVendorProfileApi,
  getVendorProfileApi,
  updateVendorProfileApi,
} from '../../api/vendor.api';

const emptyVendor = {
  business_name: '',
  business_type: 'individual',
  description: '',
  business_logo: '',
  business_banner: '',
  contact_email: '',
  contact_mobile: '',
  address_line: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',
};

export default function VendorProfilePage() {
  const [vendor, setVendor] = useState(emptyVendor);
  const [formData, setFormData] = useState(emptyVendor);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isNewVendor, setIsNewVendor] = useState(false);

  useEffect(() => {
    const fetchVendorProfile = async () => {
      try {
        const response = await getVendorProfileApi();
        const vendorData = response.data.vendor;

        const updatedVendor = {
          ...emptyVendor,
          ...vendorData,
        };

        setVendor(updatedVendor);
        setFormData(updatedVendor);
      } catch (error) {
        if (error.response?.status === 404) {
          setIsNewVendor(true);
          setIsEditing(true);
        } else {
          toast.error(
            error.response?.data?.message ||
              'Unable to load vendor profile.',
          );
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchVendorProfile();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    if (isNewVendor) {
      setFormData(emptyVendor);
      return;
    }

    setFormData(vendor);
    setIsEditing(false);
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const businessName = (formData.business_name ?? '').trim();

    if (!businessName) {
      toast.error('Please enter your business name.');
      return;
    }

    setIsSaving(true);

    const payload = {
      ...formData,
      business_name: businessName,
      description: formData.description?.trim() || null,
      business_logo: formData.business_logo?.trim() || null,
      business_banner: formData.business_banner?.trim() || null,
      contact_email: formData.contact_email?.trim() || null,
      contact_mobile: formData.contact_mobile?.trim() || null,
      address_line: formData.address_line?.trim() || null,
      city: formData.city?.trim() || null,
      state: formData.state?.trim() || null,
      pincode: formData.pincode?.trim() || null,
      country: formData.country?.trim() || null,
    };

    try {
      const response = isNewVendor
        ? await createVendorProfileApi(payload)
        : await updateVendorProfileApi(payload);

      const vendorData = response.data.vendor;
      const updatedVendor = {
        ...emptyVendor,
        ...vendorData,
      };

      setVendor(updatedVendor);
      setFormData(updatedVendor);
      setIsNewVendor(false);
      setIsEditing(false);

      toast.success(
        isNewVendor
          ? 'Vendor profile created successfully.'
          : 'Vendor profile updated successfully.',
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          'Unable to save vendor profile.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-slate-50';

  const renderField = (label, name, placeholder, icon = null) => (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}

        <input
          id={name}
          name={name}
          type="text"
          value={formData[name] ?? ''}
          onChange={handleChange}
          disabled={!isEditing}
          placeholder={placeholder}
          className={`${inputClass} ${icon ? 'pl-10' : ''}`}
        />
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle
          className="animate-spin text-violet-600"
          size={32}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-5">

        <div className="mb-8">
          <p className="text-sm font-medium text-violet-600">
            Seller Account
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Vendor Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your business information and seller details.
          </p>
        </div>

        <form onSubmit={handleSave}>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex flex-col gap-5 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-100 text-violet-700">
                {formData.business_logo ? (
                  <img
                    src={formData.business_logo}
                    alt="Business logo"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Store size={36} />
                )}
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold text-slate-900">
                  {formData.business_name || 'Your Business'}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {formData.business_type}
                </p>

                {!isNewVendor && (
                  <p className="mt-2 text-xs text-slate-500">
                    Approval status: <span className="font-semibold capitalize text-violet-700">{vendor.status}</span>
                  </p>
                )}
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
                >
                  Edit Profile
                </button>
              )}
            </div>

            <div className="p-6 sm:p-8">

              <div className="mb-6 flex items-center gap-2">
                <Building2 size={20} className="text-violet-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  Business Information
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2">

                {renderField(
                  'Business Name *',
                  'business_name',
                  'Enter business name',
                  <Store size={17} />,
                )}

                <div>
                  <label
                    htmlFor="business_type"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Business Type
                  </label>

                  <select
                    id="business_type"
                    name="business_type"
                    value={formData.business_type}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={inputClass}
                  >
                    <option value="individual">Individual</option>
                    <option value="business">Business</option>
                    <option value="organization">Organization</option>
                  </select>
                </div>

                {renderField(
                  'Business Logo URL',
                  'business_logo',
                  'Enter logo image URL',
                )}

                {renderField(
                  'Business Banner URL',
                  'business_banner',
                  'Enter banner image URL',
                )}

                <div className="md:col-span-2">
                  <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Business Description
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={formData.description ?? ''}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Describe your business..."
                    className={inputClass}
                  />
                </div>

              </div>

              <div className="mb-6 mt-10 flex items-center gap-2">
                <Phone size={20} className="text-violet-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  Contact Information
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {renderField(
                  'Contact Email',
                  'contact_email',
                  'Enter contact email',
                  <Mail size={17} />,
                )}

                {renderField(
                  'Contact Mobile',
                  'contact_mobile',
                  'Enter contact mobile',
                  <Phone size={17} />,
                )}
              </div>

              <div className="mb-6 mt-10 flex items-center gap-2">
                <MapPin size={20} className="text-violet-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  Business Address
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <div className="md:col-span-2">
                  {renderField(
                    'Address',
                    'address_line',
                    'House number, street, area',
                  )}
                </div>

                {renderField('City', 'city', 'Enter city')}
                {renderField('State', 'state', 'Enter state')}
                {renderField('PIN Code', 'pincode', 'Enter PIN code')}
                {renderField('Country', 'country', 'Enter country')}

              </div>

              {isEditing && (
                <div className="mt-10 flex justify-end gap-3 border-t border-slate-100 pt-6">

                  {!isNewVendor && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  )}

                  {isNewVendor && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <X size={16} />
                      Clear Form
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-60"
                  >
                    {isSaving ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <Save size={16} />
                    )}

                    {isSaving
                      ? 'Saving...'
                      : isNewVendor
                        ? 'Create Vendor Profile'
                        : 'Save Changes'}
                  </button>

                </div>
              )}

            </div>
          </div>
        </form>

      </div>
    </div>
  );
}
