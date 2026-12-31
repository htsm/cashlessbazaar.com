
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Package,
  Pencil,
  Trash2,
  Send,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'sonner';

import {
  getMyListingsApi,
  deleteListingApi,
  submitListingApi,
} from '../../api/seller.api';

const getListings = (response) => {
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.listings)) return response.data.listings;
  if (Array.isArray(response?.listings)) return response.listings;
  return [];
};

const statusStyles = {
  draft: 'bg-slate-100 text-slate-700',
  pending: 'bg-amber-100 text-amber-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
  paused: 'bg-orange-100 text-orange-700',
  expired: 'bg-slate-200 text-slate-600',
};

export default function MyListingsPage() {
  const [listings, setListings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  // Fetch listings without updating component state.
  const fetchListings = useCallback(async () => {
    const response = await getMyListingsApi();
    return getListings(response);
  }, []);

  // Refresh listings after delete or submit actions.
  const loadListings = useCallback(async () => {
    try {
      const data = await fetchListings();
      setListings(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to load listings.',
      );
    } finally {
      setLoading(false);
    }
  }, [fetchListings]);

  // Initial API request with component cleanup.
  useEffect(() => {
    let isActive = true;

    fetchListings()
      .then((data) => {
        if (isActive) {
          setListings(data);
        }
      })
      .catch((error) => {
        if (isActive) {
          toast.error(
            error.response?.data?.message || 'Unable to load listings.',
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [fetchListings]);

  const filteredListings = listings.filter((listing) => {
    if (filter === 'all') return true;

    if (filter === 'product' || filter === 'service') {
      return listing.listing_type === filter;
    }

    return listing.status === filter;
  });

  const handleDelete = async (listing) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${listing.title}"?`,
    );

    if (!confirmed) return;

    try {
      setProcessingId(listing.id);

      await deleteListingApi(listing.id);

      toast.success('Listing deleted successfully.');

      await loadListings();
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to delete listing.',
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleSubmit = async (listing) => {
    const confirmed = window.confirm(
      `Submit "${listing.title}" for admin approval?`,
    );

    if (!confirmed) return;

    try {
      setProcessingId(listing.id);

      await submitListingApi(listing.id);

      toast.success('Listing submitted for approval.');

      await loadListings();
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to submit listing.',
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/seller"
              className="text-sm text-violet-600 hover:underline"
            >
              Seller Dashboard
            </Link>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              My Listings
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your products and services.
            </p>
          </div>

          <Link
            to="/seller/listings/create"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <Plus size={18} />
            Create Listing
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            ['all', 'All'],
            ['product', 'Products'],
            ['service', 'Services'],
            ['draft', 'Drafts'],
            ['pending', 'Pending'],
            ['approved', 'Approved'],
            ['rejected', 'Rejected'],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                filter === value
                  ? 'border-violet-600 bg-violet-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-10 rounded-xl border bg-white p-10 text-center text-slate-500">
            Loading your listings...
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="mt-8 rounded-xl border bg-white p-12 text-center">
            <Package size={40} className="mx-auto text-slate-300" />

            <h2 className="mt-4 text-lg font-semibold text-slate-800">
              No listings found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create a product or service listing to get started.
            </p>

            <Link
              to="/seller/listings/create"
              className="mt-5 inline-flex rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white"
            >
              Create Listing
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => {
              const canManage = ['draft', 'rejected'].includes(
                listing.status,
              );

              return (
                <div
                  key={listing.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  {listing.primary_image ? (
                    <img
                      src={listing.primary_image}
                      alt={listing.title}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-slate-100">
                      <Package size={42} className="text-slate-300" />
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        {listing.listing_type}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[listing.status] ||
                          'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {listing.status}
                      </span>
                    </div>

                    <h2 className="mt-3 font-semibold text-slate-900">
                      {listing.title}
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      {listing.category_title || 'Uncategorised'}
                    </p>

                    {listing.price != null && (
                      <p className="mt-3 font-bold text-violet-700">
                        ₹{Number(listing.price).toLocaleString('en-IN')}
                      </p>
                    )}

                    {listing.status === 'rejected' &&
                      listing.rejection_reason && (
                        <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
                          Reason: {listing.rejection_reason}
                        </p>
                      )}

                    <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
                      <Link
                        to={`/seller/listings/${listing.id}`}
                        className="rounded-lg border px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        View
                      </Link>

                      {canManage && (
                        <>
                          <Link
                            to={`/seller/listings/${listing.id}/edit`}
                            className="inline-flex items-center gap-1 rounded-lg border border-violet-200 px-3 py-2 text-xs font-medium text-violet-700 hover:bg-violet-50"
                          >
                            <Pencil size={13} />
                            Edit
                          </Link>

                          <button
                            type="button"
                            disabled={processingId === listing.id}
                            onClick={() => handleDelete(listing)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                          >
                            <Trash2 size={13} />
                            Delete
                          </button>

                          <button
                            type="button"
                            disabled={processingId === listing.id}
                            onClick={() => handleSubmit(listing)}
                            className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-2 text-xs font-medium text-white hover:bg-violet-700 disabled:opacity-50"
                          >
                            {processingId === listing.id ? (
                              <RefreshCw
                                size={13}
                                className="animate-spin"
                              />
                            ) : (
                              <Send size={13} />
                            )}
                            Submit
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
