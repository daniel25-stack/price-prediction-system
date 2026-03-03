import { useState } from 'react';
import { Mail, Phone, UserCheck } from 'lucide-react';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import ConfirmationModal from '../../components/modals/ConfirmationModal';
import Input from '../../components/ui/Input';
import SettingsLayout from '../../components/layout/SettingsLayout';

const INITIAL_FORM = {
  fullName: 'John Doe',
  email: 'j.doe@university.edu',
  phone: '+1 (555) 123-4567',
};

export default function ProfileSettingsPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSaveModalOpen, setSaveModalOpen] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleCancel() {
    setForm(INITIAL_FORM);
  }

  return (
    <>
      <SettingsLayout>
        <div className="rounded-xl border border-border-default bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-primary">
            Settings <span className="mx-1 text-text-muted">&gt;</span> Personal Info
          </p>

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-text-primary">Edit Personal Details</h1>
            <p className="mt-1 text-sm text-text-secondary">
              Update your information for the prediction system records.
            </p>
          </div>

          <div className="mt-6 rounded-xl border-2 border-dashed border-border-default p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Avatar initials="JD" size="lg" className="h-16 w-16 text-lg" />
                <div>
                  <p className="text-sm font-semibold text-text-primary">Profile Picture</p>
                  <p className="mt-1 text-xs text-text-secondary">
                    PNG, JPG or GIF. Maximum file size 800KB.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="secondary" size="sm">
                  Change Photo
                </Button>
                <button
                  type="button"
                  className="text-sm font-medium text-danger transition-colors hover:text-danger/80"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>

          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSaveModalOpen(true);
            }}
          >
            <Input
              id="fullName"
              label="Full Name"
              value={form.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
            />
            <Input
              id="email"
              label="Email Address"
              type="email"
              leftIcon={Mail}
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              helperText="To change your primary academic email, please contact IT support."
            />
            <Input
              id="phone"
              label="Phone Number"
              leftIcon={Phone}
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />

            <div className="mt-2 flex items-center gap-3">
              <Button type="submit">Save Changes</Button>
              <Button type="button" variant="ghost" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border-default pt-4">
            <p className="text-xs text-text-secondary">
              {'\uD83D\uDD52'} Last updated: Oct 12, 2023 at 2:34 PM
            </p>
            <button
              type="button"
              className="text-xs font-medium text-primary transition-colors hover:text-primary-dark"
            >
              View login activity {'\u2197'}
            </button>
          </div>
        </div>
      </SettingsLayout>

      <ConfirmationModal
        isOpen={isSaveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        onConfirm={() => setSaveModalOpen(false)}
        icon={UserCheck}
        title="Save Changes to Profile?"
        body="Are you sure you want to update your personal details? These changes will be reflected across the entire prediction system."
        confirmLabel="Confirm & Save"
        cancelLabel="Cancel"
        confirmVariant="primary"
      />
    </>
  );
}
