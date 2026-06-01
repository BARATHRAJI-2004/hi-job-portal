import { useState } from 'react';
import { users as initialUsers } from '../../data/mockData';

export default function ManageUsers() {
  const [userList, setUserList] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [confirmModal, setConfirmModal] = useState(null);

  const filtered = userList.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleBlock = (id) => {
    setUserList(userList.map(u =>
      u.id === id ? { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' } : u
    ));
    setConfirmModal(null);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Manage Users</h1>
        <p>View and manage all registered users</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{userList.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-value">{userList.filter(u => u.role === 'Job Seeker').length}</div>
          <div className="stat-label">Job Seekers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏢</div>
          <div className="stat-value">{userList.filter(u => u.role === 'Employer').length}</div>
          <div className="stat-label">Employers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚫</div>
          <div className="stat-value">{userList.filter(u => u.status === 'Blocked').length}</div>
          <div className="stat-label">Blocked</div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-input"
            placeholder="🔍 Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: 1, minWidth: '200px' }}
          />
          <select
            className="form-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="All">All Roles</option>
            <option value="Job Seeker">Job Seekers</option>
            <option value="Employer">Employers</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Last Active</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: user.status === 'Blocked' ? 'rgba(239,68,68,0.2)' : 'var(--accent-gradient)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '13px', fontWeight: 600, flexShrink: 0,
                    }}>
                      {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{user.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge ${user.role === 'Employer' ? 'badge-info' : 'badge-primary'}`}>
                    {user.role}
                  </span>
                </td>
                <td style={{ fontSize: '13px' }}>{user.joinDate}</td>
                <td style={{ fontSize: '13px' }}>{user.lastActive}</td>
                <td>
                  <span className={`badge ${user.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                    {user.status === 'Active' ? '● Active' : '● Blocked'}
                  </span>
                </td>
                <td>
                  <button
                    className={`btn btn-sm ${user.status === 'Active' ? 'btn-danger' : 'btn-success'}`}
                    onClick={() => setConfirmModal(user)}
                  >
                    {user.status === 'Active' ? '🚫 Block' : '✅ Unblock'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confirmation Modal */}
      {confirmModal && (
        <div className="modal-overlay" onClick={() => setConfirmModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{confirmModal.status === 'Active' ? '🚫 Block User' : '✅ Unblock User'}</h2>
              <button className="modal-close" onClick={() => setConfirmModal(null)}>✕</button>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
              Are you sure you want to {confirmModal.status === 'Active' ? 'block' : 'unblock'}{' '}
              <strong>{confirmModal.name}</strong> ({confirmModal.email})?
            </p>
            {confirmModal.status === 'Active' && (
              <p style={{ color: 'rgba(239,68,68,0.8)', fontSize: '13px', marginTop: '8px' }}>
                This user will no longer be able to access the platform.
              </p>
            )}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirmModal(null)}>Cancel</button>
              <button
                className={`btn ${confirmModal.status === 'Active' ? 'btn-danger' : 'btn-success'}`}
                onClick={() => toggleBlock(confirmModal.id)}
              >
                {confirmModal.status === 'Active' ? 'Block User' : 'Unblock User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
