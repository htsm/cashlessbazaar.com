
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Clock,
  CheckCircle,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';

import { getMyListingsApi } from '../../api/seller.api';

const getListings = (response) => {
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.listings)) return response.data.listings;
  if (Array.isArray(response?.listings)) return response.listings;
  return [];
};

export default function SellerDashboard() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadListings = async () => {
      try {
        const response = await getMyListingsApi();
        setListings(getListings(response));
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to load listings.',
        );
      } finally {
        setLoading(false);
      }
    };

    loadListings();
  }, []);

  const total = listings.length;
  const pending = listings.filter(
    (item) => item.status === 'pending',
  ).length;
  const approved = listings.filter(
    (item) => item.status === 'approved',
  ).length;

  const stats = [
    {
      title: 'Total Listings',
      value: total,
      icon: Package,
    },
    {
      title: 'Pending Approval',
      value: pending,
      icon: Clock,
    },
    {
      title: 'Approved',
      value: approved,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-violet-600">
              SELLER CENTRE
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Seller Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Manage your products and services.
            </p>
          </div>

          <Link
            to="/seller/listings/create"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <Plus size={18} />
            Create Listing
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>
                  <Icon className="text-violet-600" size={22} />
                </div>

                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {loading ? '—' : stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Listings
            </h2>

            <Link
              to="/seller/listings"
              className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <p className="p-6 text-sm text-slate-500">
              Loading listings...
            </p>
          ) : listings.length === 0 ? (
            <div className="p-10 text-center">
              <Package
                size={36}
                className="mx-auto text-slate-300"
              />
              <h3 className="mt-4 font-semibold text-slate-800">
                No listings yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Start by creating your first product or service listing.
              </p>
              <Link
                to="/seller/listings/create"
                className="mt-5 inline-flex rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white"
              >
                Create your first listing
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {listings.slice(0, 5).map((listing) => (
                <div
                  key={listing.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-5"
                >
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {listing.title}
                    </h3>
                    <p className="mt-1 text-xs capitalize text-slate-500">
                      {listing.listing_type} · {listing.status}
                    </p>
                  </div>

                  <Link
                    to={`/seller/listings/${listing.id}`}
                    className="text-sm font-medium text-violet-600"
                  >
                    View details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
