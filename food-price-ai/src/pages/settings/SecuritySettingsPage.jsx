import { useState } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import ConfirmationModal from '../../components/modals/ConfirmationModal';
import SettingsLayout from '../../components/layout/SettingsLayout';

function PasswordField({ id, label, value, onChange, isVisible, onToggle }) {
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-text-primary">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={isVisible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          className="w-full rounded-lg border border-border-default bg-white py-3 pl-4 pr-10 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter password"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-text-muted transition-colors hover:text-text-primary"
          aria-label={isVisible ? 'Hide password' : 'Show password'}
        >
          <Icon size={16} />
        </button>
      </div>
    </div>
  );
}

export default function SecuritySettingsPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);

  return (
    <>
      <SettingsLayout>
        <Card>
          <h1 className="text-2xl font-bold text-text-primary">Security &amp; Password Settings</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your account authentication and security preferences.
          </p>

          <div className="mt-6 border-t border-border-default pt-6">
            <div className="mb-4 flex items-center gap-2">
              <KeyRound size={18} className="text-primary" />
              <h2 className="text-base font-semibold text-text-primary">Update Password</h2>
            </div>

            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setConfirmModalOpen(true);
              }}
            >
              <PasswordField
                id="currentPassword"
                label="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                isVisible={showCurrent}
                onToggle={() => setShowCurrent((v) => !v)}
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <PasswordField
                  id="newPassword"
                  label="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  isVisible={showNew}
                  onToggle={() => setShowNew((v) => !v)}
                />
                <PasswordField
                  id="confirmPassword"
                  label="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  isVisible={showConfirm}
                  onToggle={() => setShowConfirm((v) => !v)}
                />
              </div>

              <p className="text-sm text-primary">
                Use 8 or more characters with a mix of letters, numbers &amp; symbols.
              </p>

              <div>
                <Button type="submit">Update Password</Button>
              </div>
            </form>
          </div>
        </Card>
      </SettingsLayout>

      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={() => setConfirmModalOpen(false)}
        icon={KeyRound}
        title="Confirm Password Change?"
        body="Are you sure you want to update your login password? You will need to use your new password the next time you sign in."
        confirmLabel="Yes, Update Password"
        cancelLabel="No, Cancel"
        confirmVariant="primary"
      />
    </>
  );
}
