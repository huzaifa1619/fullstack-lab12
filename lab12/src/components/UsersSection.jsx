import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import UserCard from './UserCard';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';

const exampleUser = { id: 'example', name: 'Example User', email: 'example@example.com' };

function UsersSection() {
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);

  return (
    <section id="users" className="users" aria-labelledby="users-heading">
      <div className="section-heading">
        <h2 id="users-heading">Users</h2>
      </div>
      {loading && <Spinner label="Loading users..." />}
      {error && <ErrorMessage message={`Could not load users. ${error}`} onRetry={refetch} />}
      <div className="users-grid">
        <UserCard user={exampleUser} />
        {users?.map((user) => <UserCard key={user.id} user={user} />)}
      </div>
    </section>
  );
}

export default UsersSection;
