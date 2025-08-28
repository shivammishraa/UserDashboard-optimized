import React, { useState, useCallback, useMemo, Suspense } from 'react';
import useSWR from 'swr';
import UserForm from './UserForm';
import './UserDashboard.css';

const fetcher = url => fetch(url).then(res => res.json());

const UserDetails = React.lazy(() => import('./UserDetails'));

const UsersList = React.memo(({ users, onSelectUser }) => {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          <button onClick={() => onSelectUser(user.id)}>{user.name}</button>
        </li>
      ))}
    </ul>
  );
});

const Users = () => {
  const { data: users = [], error, isLoading, mutate } = useSWR('https://jsonplaceholder.typicode.com/users', fetcher);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [search, setSearch] = useState('');

  const handleSelectUser = useCallback((id) => {
    setSelectedUserId(id);
  }, []);

  const handleAddUser = useCallback((newUser) => {
    const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
    mutate([...users, { id, ...newUser }], false);
  }, [users, mutate]);

  // Filter users by search term (name, username, email)
  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    const lower = search.toLowerCase();
    return users.filter(
      u =>
        u.name.toLowerCase().includes(lower) ||
        u.username.toLowerCase().includes(lower) ||
        u.email.toLowerCase().includes(lower) ||
        u.phone.toLowerCase().includes(lower)
    );
  }, [users, search]);

  const selectedUser = useMemo(() => users.find(u => u.id === selectedUserId), [users, selectedUserId]);

  if (isLoading) return <div>Loading users...</div>;
  if (error) return <div>Error loading users.</div>;

  return (
    <div>
      <h2>User List</h2>
      <input
        type="text"
        placeholder="Search by name, username, or email"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: 16, padding: 8, width: '60%' }}
      />
      <UsersList users={filteredUsers} onSelectUser={handleSelectUser} />
      <Suspense fallback={<div>Loading user details...</div>}>
        {selectedUser && <UserDetails user={selectedUser} />}
      </Suspense>
      <UserForm onAddUser={handleAddUser} />
    </div>
  );
}

export default Users