import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import Spinner from '../components/ui/Spinner';
import { useAuth } from '../context/AuthContext';
import { useContacts } from '../hooks/useContacts';
import { saveUserProfile, isFirebaseConfigured } from '../services/firebase';

export default function Profile() {
  const { user, profile, logout, setProfile, demoMode } = useAuth();
  const { contacts, loading, saveContact, deleteContact } = useContacts();
  const navigate = useNavigate();

  const [name, setName] = useState(profile?.name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [saved, setSaved] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    relationship: '',
    isPrimary: false,
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleSaveProfile = async () => {
    const data = { ...profile, name, phone };
    if (user?.uid && isFirebaseConfigured() && !demoMode) {
      await saveUserProfile(user.uid, data);
    }
    setProfile(data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSaveContact = async (e) => {
    e.preventDefault();
    await saveContact(contactForm, editingId);
    setContactForm({ name: '', phone: '', relationship: '', isPrimary: false });
    setEditingId(null);
    setShowForm(false);
  };

  const startEdit = (c) => {
    setContactForm({
      name: c.name,
      phone: c.phone,
      relationship: c.relationship || '',
      isPrimary: Boolean(c.isPrimary),
    });
    setEditingId(c.id);
    setShowForm(true);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <AppLayout>
      <header className="border-b border-slate-800 px-4 py-4">
        <h1 className="text-xl font-bold text-white">Profile</h1>
        <p className="text-sm text-slate-400">
          {demoMode ? 'Demo mode' : user?.email}
        </p>
      </header>

      <main className="mx-auto max-w-lg px-4 py-4 space-y-6">
        <Card>
          <h2 className="font-semibold text-white mb-4">Your details</h2>
          <div className="space-y-3">
            <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input
              label="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91…"
            />
            <Button fullWidth onClick={handleSaveProfile}>
              {saved ? 'Saved ✓' : 'Save Profile'}
            </Button>
          </div>
        </Card>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white">Trusted Contacts</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setShowForm(!showForm);
                setEditingId(null);
                setContactForm({
                  name: '',
                  phone: '',
                  relationship: '',
                  isPrimary: false,
                });
              }}
            >
              {showForm ? 'Cancel' : '+ Add'}
            </Button>
          </div>

          {showForm && (
            <Card className="mb-4">
              <form onSubmit={handleSaveContact} className="space-y-3">
                <Input
                  label="Name"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, name: e.target.value }))
                  }
                  required
                />
                <Input
                  label="Phone (with country code)"
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="919876543210"
                  required
                />
                <Input
                  label="Relationship"
                  value={contactForm.relationship}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, relationship: e.target.value }))
                  }
                  placeholder="Family, Friend…"
                />
                <label className="flex items-center gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={contactForm.isPrimary}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, isPrimary: e.target.checked }))
                    }
                    className="rounded border-slate-600"
                  />
                  Primary SOS contact
                </label>
                <Button type="submit" fullWidth>
                  {editingId ? 'Update Contact' : 'Save Contact'}
                </Button>
              </form>
            </Card>
          )}

          {loading ? (
            <div className="flex justify-center py-8">
              <Spinner />
            </div>
          ) : contacts.length === 0 ? (
            <EmptyState
              icon="👥"
              title="No contacts"
              message="Add someone you trust for SOS alerts."
            />
          ) : (
            <ul className="space-y-3">
              {contacts.map((c) => (
                <Card key={c.id} className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{c.name}</span>
                      {c.isPrimary && <Badge variant="accent">Primary</Badge>}
                    </div>
                    <p className="text-sm text-slate-400">{c.phone}</p>
                    {c.relationship && (
                      <p className="text-xs text-slate-500">{c.relationship}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      className="text-xs text-accent-light"
                      onClick={() => startEdit(c)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-xs text-red-400"
                      onClick={() => deleteContact(c.id)}
                    >
                      Delete
                    </button>
                  </div>
                </Card>
              ))}
            </ul>
          )}
        </section>

        <Button variant="ghost" fullWidth onClick={handleLogout}>
          Log Out
        </Button>
      </main>
    </AppLayout>
  );
}
