import { useState, useEffect, useCallback } from 'react';
import {
  fetchContacts,
  addContact,
  updateContact,
  removeContact,
} from '../services/firebase';
import { DEMO_CONTACT } from '../utils/demoData';
import { useAuth } from '../context/AuthContext';

export function useContacts() {
  const { user, demoMode } = useAuth();
  const [contacts, setContacts] = useState([DEMO_CONTACT]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user?.uid) {
      setContacts([DEMO_CONTACT]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await fetchContacts(user.uid);
      if (data.length > 0) {
        setContacts(data);
      } else if (demoMode) {
        setContacts([DEMO_CONTACT]);
      } else {
        setContacts([]);
      }
    } catch {
      setContacts([DEMO_CONTACT]);
    } finally {
      setLoading(false);
    }
  }, [user?.uid, demoMode]);

  useEffect(() => {
    load();
  }, [load]);

  const saveContact = async (contact, editingId) => {
    if (editingId) {
      await updateContact(editingId, contact);
      setContacts((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, ...contact } : c))
      );
      return editingId;
    }
    const created = await addContact(user.uid, contact);
    setContacts((prev) => [...prev, created]);
    return created.id;
  };

  const deleteContact = async (id) => {
    if (!id.startsWith('local-') && !id.startsWith('demo-')) {
      await removeContact(id);
    }
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return { contacts, loading, reload: load, saveContact, deleteContact };
}
