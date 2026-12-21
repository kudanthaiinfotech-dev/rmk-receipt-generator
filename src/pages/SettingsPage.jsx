
import { useEffect, useState } from 'react';
import {
  Save,
  Upload,
  RotateCcw,
  Building2,
  Image as ImageIcon,
  FileText,
} from 'lucide-react';

import { useSettings } from '../hooks/useSettings';
import {
  showErrorAlert,
  showSuccessAlert,
} from '../utils/swal';

import {
  uploadSignature,
  saveAuthorizedSignature,
} from '../services/signatureService';

export default function SettingsPage() {
  const { settings, saveSettings } = useSettings();

  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);

  // Holds a newly selected signature temporarily.
  const [pendingSignature, setPendingSignature] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Logo upload remains as before.
  const handleImageUpload = (field, e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showErrorAlert(
        'Invalid File',
        'Please select a valid PNG, JPG, or WEBP image.'
      );
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showErrorAlert(
        'File Too Large',
        'Please choose an image smaller than 2 MB.'
      );
      e.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      handleFieldChange(field, reader.result);
    };

    reader.onerror = () => {
      showErrorAlert(
        'Upload Failed',
        'Unable to read the selected image.'
      );
    };

    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Authorized signature must be PNG because
  // the backend signature upload endpoint accepts PNG.
  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== 'image/png') {
      showErrorAlert(
        'Invalid File',
        'Please select a PNG signature image.'
      );
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showErrorAlert(
        'File Too Large',
        'Please choose a signature image smaller than 2 MB.'
      );
      e.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPendingSignature(reader.result);
    };

    reader.onerror = () => {
      showErrorAlert(
        'Upload Failed',
        'Unable to read the signature image.'
      );
    };

    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleResetSignature = () => {
    setPendingSignature('');
    handleFieldChange('signatureUrl', '');
    handleFieldChange('signaturePublicId', '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      // Do not send Base64 signature data to MongoDB.
      // Keep the existing Cloudinary URL until a new upload succeeds.
      const settingsPayload = {
        ...form,
        signatureUrl: pendingSignature
          ? settings.signatureUrl || ''
          : form.signatureUrl || '',
      };

      // Save normal business settings and logo.
      await saveSettings(settingsPayload);

      // Upload a newly selected signature to Cloudinary.
      if (pendingSignature) {
        const uploadedSignature = await uploadSignature(
          pendingSignature
        );

        // Save Cloudinary URL and public ID in MongoDB.
        await saveAuthorizedSignature(uploadedSignature);

        setPendingSignature('');
        handleFieldChange(
          'signatureUrl',
          uploadedSignature.imageUrl
        );
        handleFieldChange(
          'signaturePublicId',
          uploadedSignature.publicId
        );
      }

      await showSuccessAlert(
        'Settings Saved!',
        'Your business details, logo, authorized signature, and declaration have been updated.'
      );
    } catch (error) {
      await showErrorAlert(
        'Save Failed',
        error.message || 'Unable to save settings'
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rmk-royal/30 focus:border-rmk-royal';

  const signaturePreview =
    pendingSignature ||
    form.signatureUrl ||
    '/rmk-sign.png';

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Receipt Settings
        </h1>

        <p className="text-sm text-slate-500 mt-0.5">
          Customize the receipt header details, logo, authorized
          signature, and declaration text.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. HEADER SECTION */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-rmk-navy text-white font-semibold text-sm flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            <span>Header &amp; Business Details</span>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Business Name
              </label>

              <input
                type="text"
                required
                value={form.businessName || ''}
                onChange={(e) =>
                  handleFieldChange('businessName', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Owner / Proprietor Name
              </label>

              <input
                type="text"
                value={form.ownerName || ''}
                onChange={(e) =>
                  handleFieldChange('ownerName', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Tagline / Subtitle
              </label>

              <input
                type="text"
                value={form.tagline || ''}
                onChange={(e) =>
                  handleFieldChange('tagline', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Address / Location
              </label>

              <input
                type="text"
                value={form.address || ''}
                onChange={(e) =>
                  handleFieldChange('address', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Phone Number
              </label>

              <input
                type="text"
                value={form.phone || ''}
                onChange={(e) =>
                  handleFieldChange('phone', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Email Address
              </label>

              <input
                type="email"
                value={form.email || ''}
                onChange={(e) =>
                  handleFieldChange('email', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Website
              </label>

              <input
                type="text"
                value={form.website || ''}
                onChange={(e) =>
                  handleFieldChange('website', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Instagram Handle
              </label>

              <input
                type="text"
                value={form.instagram || ''}
                onChange={(e) =>
                  handleFieldChange('instagram', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                YouTube Channel
              </label>

              <input
                type="text"
                value={form.youtube || ''}
                onChange={(e) =>
                  handleFieldChange('youtube', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Receipt Title
              </label>

              <input
                type="text"
                value={form.receiptTitle || ''}
                onChange={(e) =>
                  handleFieldChange('receiptTitle', e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Footer Message
              </label>

              <input
                type="text"
                value={form.footerText || ''}
                onChange={(e) =>
                  handleFieldChange('footerText', e.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* 2. LOGO & AUTHORIZED SIGNATURE */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-rmk-royal text-white font-semibold text-sm flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            <span>Logo &amp; Authorized Signature</span>
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* BUSINESS LOGO */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-600">
                  Business Logo
                </span>

                {form.logoUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      handleFieldChange('logoUrl', '')
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rmk-royal"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Default</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={form.logoUrl || '/rmk-logo.jpg'}
                  alt="Logo Preview"
                  className="w-20 h-20 rounded-xl object-cover border border-slate-200 bg-[#051230]"
                />

                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-rmk-navy bg-rmk-light hover:bg-blue-100 border border-rmk-border rounded-xl transition-colors">
                  <Upload className="w-4 h-4 text-rmk-royal" />
                  <span>Upload New Logo</span>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload('logoUrl', e)
                    }
                  />
                </label>
              </div>
            </div>

            {/* AUTHORIZED SIGNATURE */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-600">
                  Authorized Signature / Seal
                </span>

                {(form.signatureUrl || pendingSignature) && (
                  <button
                    type="button"
                    onClick={handleResetSignature}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rmk-royal"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Default</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="w-28 h-20 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center p-2 overflow-hidden">
                  <img
                    src={signaturePreview}
                    alt="Authorized Signature Preview"
                    className="max-h-16 max-w-full w-auto object-contain mix-blend-multiply"
                  />
                </div>

                <div className="space-y-2">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-rmk-navy bg-rmk-light hover:bg-blue-100 border border-rmk-border rounded-xl transition-colors">
                    <Upload className="w-4 h-4 text-rmk-royal" />
                    <span>Upload Signature</span>

                    <input
                      type="file"
                      accept="image/png"
                      className="hidden"
                      onChange={handleSignatureUpload}
                    />
                  </label>

                  <p className="text-[11px] text-slate-500">
                    PNG only. Maximum file size: 2 MB.
                  </p>

                  {pendingSignature && (
                    <p className="text-[11px] font-medium text-emerald-600">
                      New signature selected. Save settings to upload.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. DECLARATION */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-rmk-navy text-white font-semibold text-sm flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span>Declaration Text</span>
          </div>

          <div className="p-5">
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
              Receipt Declaration
            </label>

            <textarea
              rows={4}
              value={form.declarationText || ''}
              onChange={(e) =>
                handleFieldChange(
                  'declarationText',
                  e.target.value
                )
              }
              className={inputClass}
            />
          </div>
        </section>

        {/* SAVE SETTINGS */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-rmk-royal hover:bg-rmk-dark text-white font-semibold text-sm rounded-xl shadow-sm transition-colors disabled:opacity-60 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />

            <span>
              {saving ? 'Saving Settings...' : 'Save Settings'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
