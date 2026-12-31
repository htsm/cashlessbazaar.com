
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Camera,
    Save,
    X,
    LoaderCircle,
} from 'lucide-react';

import useAuthStore from '../auth/store/authStore';
import { getUserProfileApi, updateUserProfileApi, } from '@/api/user.api';


const emptyProfile = {
    name: '',
    email: '',
    profile_image: '',
    address_line: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
};

export default function ProfilePage() {
    const setUser = useAuthStore((state) => state.setUser);

    const [profile, setProfile] = useState(emptyProfile);
    const [formData, setFormData] = useState(emptyProfile);

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await getUserProfileApi();
                const userData = response.data.user;

                const updatedProfile = {
                    ...emptyProfile,
                    ...userData,
                    name: userData.name || '',
                    email: userData.email || '',
                    profile_image: userData.profile_image || '',
                    address_line: userData.address_line || '',
                    city: userData.city || '',
                    state: userData.state || '',
                    pincode: userData.pincode || '',
                    country: userData.country || '',
                };

                setProfile(updatedProfile);
                setFormData(updatedProfile);
                setUser(userData);
            } catch (error) {
                toast.error(
                    error.response?.data?.message || 'Unable to load your profile.',
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, [setUser]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleCancel = () => {
        setFormData(profile);
        setIsEditing(false);
    };

    const handleSave = async (event) => {
        event.preventDefault();

        if (!formData.name.trim()) {
            toast.error('Please enter your full name.');
            return;
        }

        setIsSaving(true);

        try {
            const response = await updateUserProfileApi({
                name: formData.name.trim(),
                email: formData.email.trim() || null,
                profile_image: formData.profile_image.trim() || null,
                address_line: formData.address_line.trim() || null,
                city: formData.city.trim() || null,
                state: formData.state.trim() || null,
                pincode: formData.pincode.trim() || null,
                country: formData.country.trim() || null,
            });

            const updatedUser = response.data.user;

            setProfile(updatedUser);
            setFormData(updatedUser);
            setUser(updatedUser);
            setIsEditing(false);

            toast.success('Profile updated successfully.');
        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Unable to update your profile.',
            );
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoaderCircle className="animate-spin text-violet-600" size={32} />
            </div>
        );
    }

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
                    value={formData[name] || ''}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder={placeholder}
                    className={`${inputClass} ${icon ? 'pl-10' : ''}`}
                />
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 py-10">
            <div className="mx-auto max-w-5xl px-5">

                <div className="mb-8">
                    <p className="text-sm font-medium text-violet-600">
                        My Account
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-slate-900">
                        My Profile
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage your personal information and contact details.
                    </p>
                </div>

                <form onSubmit={handleSave}>

                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        <div className="flex flex-col gap-6 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

                            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-100 text-violet-700">
                                {formData.profile_image ? (
                                    <img
                                        src={formData.profile_image}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={42} />
                                )}
                            </div>

                            <div className="flex-1">
                                <h2 className="text-xl font-semibold text-slate-900">
                                    {profile.name || 'Your Name'}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    {profile.mobile}
                                </p>

                                <p className="mt-2 text-xs text-slate-400">
                                    Your profile information is visible to help other marketplace users identify you.
                                </p>
                            </div>

                            {!isEditing && (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
                                >
                                    Edit Profile
                                </button>
                            )}
                        </div>

                        <div className="p-6 sm:p-8">

                            <div className="mb-6 flex items-center gap-2">
                                <UserRound size={20} className="text-violet-600" />

                                <h3 className="text-lg font-semibold text-slate-900">
                                    Personal Information
                                </h3>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">

                                {renderField(
                                    'Full Name',
                                    'name',
                                    'Enter your full name',
                                    <UserRound size={17} />,
                                )}

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Mobile Number
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            value={profile.mobile || ''}
                                            disabled
                                            className={`${inputClass} pl-10`}
                                        />
                                    </div>

                                    <p className="mt-1 text-xs text-slate-400">
                                        Verified mobile number cannot be changed here.
                                    </p>
                                </div>

                                {renderField(
                                    'Email Address',
                                    'email',
                                    'Enter your email address',
                                    <Mail size={17} />,
                                )}

                                {renderField(
                                    'Profile Image URL',
                                    'profile_image',
                                    'Enter profile image URL',
                                    <Camera size={17} />,
                                )}

                            </div>

                            <div className="mb-6 mt-10 flex items-center gap-2">
                                <MapPin size={20} className="text-violet-600" />

                                <h3 className="text-lg font-semibold text-slate-900">
                                    Address Information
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
                                <div className="mt-10 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">

                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        disabled={isSaving}
                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                                    >
                                        <X size={16} />
                                        Cancel
                                    </button>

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

                                        {isSaving ? 'Saving...' : 'Save Changes'}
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
