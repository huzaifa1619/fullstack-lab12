import Card from './ui/Card';

function UserCard({ user }) {
  return (
    <Card title={user.name}>
      <p className="user-email">{user.email}</p>
      <dl className="user-fields">
        <div>
          <dt>City</dt>
          <dd>{user.address?.city ?? 'Unknown city'}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{user.company?.name ?? 'Unknown company'}</dd>
        </div>
        <div>
          <dt>Latitude</dt>
          <dd>{user.address?.geo?.lat ?? 'Unknown latitude'}</dd>
        </div>
        <div>
          <dt>Longitude</dt>
          <dd>{user.address?.geo?.lng ?? 'Unknown longitude'}</dd>
        </div>
      </dl>
    </Card>
  );
}

export default UserCard;
