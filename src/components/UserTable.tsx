import type { UserField } from '../config/userFields';
import type { User, UserId } from '../types/user';

type UserTableProps = {
  fields: UserField[];
  users: User[];
  deletingId: UserId | null;
  onEdit: (user: User) => void;
  onDelete: (id: UserId) => Promise<void>;
};

export const UserTable = ({ fields, users, deletingId, onEdit, onDelete }: UserTableProps) => {
  if (users.length === 0) {
    return (
      <section className="card">
        <h2>Users</h2>
        <p className="empty-state">No users found. Create your first user using the form.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Users</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              {fields.map((field) => (
                <th key={field.name}>{field.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                {fields.map((field) => (
                  <td key={field.name}>{user[field.name] ?? '-'}</td>
                ))}
                <td>
                  <div className="button-row compact">
                    <button type="button" className="secondary" onClick={() => onEdit(user)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="danger"
                      disabled={deletingId === user.id}
                      onClick={() => onDelete(user.id)}
                    >
                      {deletingId === user.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
