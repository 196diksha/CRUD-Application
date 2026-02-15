import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { UserForm } from './components/UserForm';
import { UserTable } from './components/UserTable';
import { createEmptyUserValues, userFields } from './config/userFields';
import { userApi } from './services/userApi';
import type { User, UserId, UserValues } from './types/user';

const emptyValues = createEmptyUserValues();

const buildValuesFromUser = (user: User): UserValues =>
  userFields.reduce<UserValues>((accumulator, field) => {
    accumulator[field.name] = user[field.name] ?? '';
    return accumulator;
  }, {});

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<UserId | null>(null);
  const [savingUser, setSavingUser] = useState(false);
  const [deletingId, setDeletingId] = useState<UserId | null>(null);
  const [formResetToken, setFormResetToken] = useState(0);

  const isEditing = editingUserId !== null;

  const initialValues = useMemo(() => {
    if (!isEditing) {
      return emptyValues;
    }

    const editingUser = users.find((user) => user.id === editingUserId);
    return editingUser ? buildValuesFromUser(editingUser) : emptyValues;
  }, [editingUserId, isEditing, users]);

  const formKey = `${editingUserId ?? 'create'}-${formResetToken}`;

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoadingUsers(true);
        const data = await userApi.getUsers();
        setUsers(data);
        setError(null);
      } catch (requestError) {
        const message = requestError instanceof Error ? requestError.message : 'Failed to load users.';
        setError(message);
      } finally {
        setLoadingUsers(false);
      }
    };

    void loadUsers();
  }, []);

  const upsertUser = (nextUser: User) => {
    setUsers((current) => {
      const existingIndex = current.findIndex((user) => user.id === nextUser.id);

      if (existingIndex === -1) {
        return [nextUser, ...current];
      }

      const clone = [...current];
      clone[existingIndex] = nextUser;
      return clone;
    });
  };

  const handleSubmit = async (values: UserValues) => {
    try {
      setSavingUser(true);

      if (isEditing && editingUserId !== null) {
        const updatedUser = await userApi.updateUser(editingUserId, values);
        upsertUser(updatedUser);
      } else {
        const createdUser = await userApi.createUser(values);
        upsertUser(createdUser);
      }

      setEditingUserId(null);
      setFormResetToken((current) => current + 1);
      setError(null);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Failed to save user.';
      setError(message);
    } finally {
      setSavingUser(false);
    }
  };

  const handleDelete = async (id: UserId) => {
    try {
      setDeletingId(id);
      await userApi.deleteUser(id);
      setUsers((current) => current.filter((user) => user.id !== id));

      if (editingUserId === id) {
        setEditingUserId(null);
        setFormResetToken((current) => current + 1);
      }

      setError(null);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Failed to delete user.';
      setError(message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setFormResetToken((current) => current + 1);
  };

  return (
    <main className="app-shell">
      <header>
        <h1>User Management</h1>
        <p>React CRUD application with schema-driven form fields for easy extensibility.</p>
      </header>

      {error ? <p className="feedback error">{error}</p> : null}

      <UserForm
        key={formKey}
        fields={userFields}
        initialValues={initialValues}
        submitting={savingUser}
        submitLabel={isEditing ? 'Update User' : 'Create User'}
        onSubmit={handleSubmit}
        onCancel={isEditing ? handleCancelEdit : undefined}
      />

      {loadingUsers ? (
        <section className="card">
          <p className="feedback">Loading users...</p>
        </section>
      ) : (
        <UserTable
          fields={userFields}
          users={users}
          deletingId={deletingId}
          onEdit={(user) => setEditingUserId(user.id)}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default App;
