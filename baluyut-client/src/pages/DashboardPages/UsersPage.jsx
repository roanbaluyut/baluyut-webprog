import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import {
  Typography, Box, Divider, Card, CardContent, Stack,
  Button, TextField, Dialog, DialogTitle, DialogContent,
  DialogActions, MenuItem, InputAdornment, IconButton,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import userSeed from '../../assets/users-content.js';

const loadUsers = () => {
  try {
    return JSON.parse(JSON.stringify(userSeed)).map((user, index) => ({
      id: index + 1,
      firstName: String(user.firstName ?? '').trim(),
      lastName: String(user.lastName ?? '').trim(),
      age: user.age ? String(user.age) : '',
      gender: String(user.gender ?? '').trim(),
      contactNumber: String(user.contactNumber ?? '').trim(),
      email: String(user.email ?? '').trim(),
      role: String(user.role ?? '').trim(),
      username: String(user.username ?? '').trim(),
      password: String(user.password ?? '').trim(),
      address: String(user.address ?? '').trim(),
      isActive: typeof user.isActive === 'boolean' ? user.isActive : true,
    }));
  } catch {
    return [];
  }
};

const rows = loadUsers();

const columns = [
  { field: 'id', headerName: 'ID', width: 60 },
  {
    field: 'fullName',
    headerName: 'Full Name',
    width: 180,
    valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
  },
  { field: 'username', headerName: 'Username', width: 140 },
  { field: 'email', headerName: 'Email', width: 220 },
  { field: 'role', headerName: 'Role', width: 100 },
  { field: 'gender', headerName: 'Gender', width: 100 },
  {
    field: 'isActive',
    headerName: 'Status',
    width: 100,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <Box sx={{
          px: 2, py: 0.5,
          borderRadius: '999px',
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 72,
          height: 28,
          backgroundColor: params.row.isActive ? '#bbf7d0' : '#fee2e2',
          color: params.row.isActive ? '#166534' : '#991b1b',
        }}>
          {params.row.isActive ? 'Active' : 'Inactive'}
        </Box>
      </Box>
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 100,
    sortable: false,
    renderCell: (params) => (
      <Button
        size="small"
        variant="outlined"
        onClick={() => params.row._onEdit(params.row)}
        sx={{ fontSize: '10px', borderRadius: '999px', borderColor: '#18181b', color: '#18181b' }}
      >
        Edit
      </Button>
    ),
  },
];

const blankForm = {
  firstName: '', lastName: '', age: '', gender: '',
  contactNumber: '', email: '', role: '', username: '',
  password: '', address: '', isActive: true,
};

const roles = ['admin', 'editor', 'viewer'];
const genders = ['male', 'female', 'other'];

function UsersPage() {
  const [users, setUsers] = useState(loadUsers());
  const [openDialog, setOpenDialog] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ ...blankForm });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Enhancement 2 — search and filter state
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Enhancement 2 — filter logic
  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      u.firstName.toLowerCase().includes(q) ||
      u.lastName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q);
    const matchRole = !filterRole || u.role === filterRole;
    const matchGender = !filterGender || u.gender === filterGender;
    const matchStatus =
      !filterStatus ||
      (filterStatus === 'active' ? u.isActive : !u.isActive);
    return matchSearch && matchRole && matchGender && matchStatus;
  });

  const handleOpen = (user = null) => {
    if (user) {
      setEditId(user.id);
      setForm({ ...user });
    } else {
      setEditId(null);
      setForm({ ...blankForm });
    }
    setErrors({});
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Enhancement 3 — validation
  const validate = () => {
    const newErrors = {};
    const required = [
      ['firstName', 'First name'],
      ['lastName', 'Last name'],
      ['age', 'Age'],
      ['gender', 'Gender'],
      ['contactNumber', 'Contact number'],
      ['email', 'Email'],
      ['role', 'Role'],
      ['username', 'Username'],
      ['password', 'Password'],
      ['address', 'Address'],
    ];

    required.forEach(([field, label]) => {
      if (!String(form[field]).trim()) {
        newErrors[field] = `${label} is required.`;
      }
    });

    // Enhancement 3 — age must be a number only
    if (!newErrors.age && !/^\d+$/.test(String(form.age).trim())) {
      newErrors.age = 'Age must be a number only.';
    }

    // Enhancement 3 — contact number must be 11 digits
    if (!newErrors.contactNumber && !/^\d{11}$/.test(form.contactNumber)) {
      newErrors.contactNumber = 'Contact number must be exactly 11 digits.';
    }

    // Enhancement 3 — email format
    if (!newErrors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.';
    }

    // Enhancement 3 — password must be at least 8 characters
    if (!newErrors.password && form.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    }

    // Enhancement 3 — username must not contain spaces
    if (!newErrors.username && /\s/.test(form.username)) {
      newErrors.username = 'Username must not contain spaces.';
    }

    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editId) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editId ? { ...form, id: editId } : u))
      );
    } else {
      const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      setUsers((prev) => [...prev, { ...form, id: newId }]);
    }
    handleClose();
  };

  // Attach edit handler to each row for the Actions column
  const rowsWithEdit = filteredUsers.map((u) => ({
    ...u,
    _onEdit: handleOpen,
  }));

  return (
    <Box sx={{ p: 2, backgroundColor: '#f4f4f5', minHeight: '100vh' }}>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="caption" sx={{ color: '#18181b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          User Management
        </Typography>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#18181b', mt: 0.5 }}>
          Users
        </Typography>
        <Typography variant="body2" sx={{ color: '#71717a', mt: 0.5 }}>
          A complete list of all registered users in the system.
        </Typography>
      </Box>

      <Divider sx={{ mb: 4, borderColor: '#18181b', borderWidth: 2 }} />

      {/* Summary Cards */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mb: 5 }}>
        {[
          { label: 'Total Users', value: users.length },
          {
            label: 'Average Age',
            value: users.filter((u) => u.age).length > 0
              ? (users.reduce((sum, u) => sum + (Number(u.age) || 0), 0) /
                users.filter((u) => u.age).length).toFixed(1)
              : 'N/A',
          },
          {
            label: 'Active Users',
            value: users.filter((u) => u.isActive).length,
          },
          {
            label: 'Inactive Users',
            value: users.filter((u) => !u.isActive).length,
          },
        ].map((card) => (
          <Card key={card.label} sx={{
            flex: 1, borderTop: '4px solid #a1a1aa',
            borderRadius: 3, backgroundColor: '#18181b', boxShadow: 'none',
          }}>
            <CardContent>
              <Typography variant="body2" sx={{ color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '11px', fontWeight: 700 }}>
                {card.label}
              </Typography>
              <Typography variant="h4" fontWeight="bold" sx={{ color: '#ffffff', mt: 1 }}>
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Divider sx={{ mb: 4, borderColor: '#e4e4e7' }} />

      {/* Enhancement 2 — Search + Filters + Add User button */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems="center">
        <TextField
          placeholder="Search by name, email, or username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 18, color: '#71717a' }} />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select size="small" value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          displayEmpty sx={{ minWidth: 130, backgroundColor: '#ffffff', borderRadius: 2 }}
          label="Role"
        >
          <MenuItem value="">All Roles</MenuItem>
          {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
        </TextField>
        <TextField
          select size="small" value={filterGender}
          onChange={(e) => setFilterGender(e.target.value)}
          sx={{ minWidth: 130, backgroundColor: '#ffffff', borderRadius: 2 }}
          label="Gender"
        >
          <MenuItem value="">All Genders</MenuItem>
          {genders.map((g) => <MenuItem key={g} value={g}>{g}</MenuItem>)}
        </TextField>
        <TextField
          select size="small" value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          sx={{ minWidth: 130, backgroundColor: '#ffffff', borderRadius: 2 }}
          label="Status"
        >
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
        </TextField>
        <Button
          variant="contained"
          onClick={() => handleOpen()}
          sx={{ borderRadius: '999px', px: 3, backgroundColor: '#18181b', color: '#ffffff', fontWeight: 600, fontSize: '11px', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}
        >
          Add User
        </Button>
      </Stack>

      {/* Users Table */}
      <Box sx={{ mb: 1 }}>
        <Typography variant="caption" sx={{ color: '#18181b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          All Users
        </Typography>
        <Typography variant="h6" fontWeight="bold" sx={{ color: '#18181b' }}>
          User List
        </Typography>
      </Box>
      <Box sx={{ height: 600, width: '100%', borderRadius: 3, overflow: 'hidden', border: '2px solid #18181b' }}>
        <DataGrid
          rows={rowsWithEdit}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 9 } } }}
          pageSizeOptions={[5, 9]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#18181b', color: '#18181b',
              fontWeight: 700, fontSize: '12px',
              textTransform: 'uppercase', letterSpacing: '0.1em',
            },
            '& .MuiDataGrid-row:hover': { backgroundColor: '#fafafa' },
            '& .MuiCheckbox-root.Mui-checked': { color: '#facc15' },
          }}
        />
      </Box>

      {/* Add / Edit User Dialog */}
      <Dialog open={openDialog} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ backgroundColor: '#18181b', color: '#ffffff', fontWeight: 700, letterSpacing: '0.1em' }}>
          {editId ? 'Edit User' : 'Add User'}
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={2} sx={{ mt: 1 }}>

            {/* Row 1 — First + Last Name */}
            <Stack direction="row" spacing={2}>
              <TextField
                label="First Name" name="firstName" value={form.firstName}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.firstName} helperText={errors.firstName}
              />
              <TextField
                label="Last Name" name="lastName" value={form.lastName}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.lastName} helperText={errors.lastName}
              />
            </Stack>

            {/* Row 2 — Age + Gender */}
            <Stack direction="row" spacing={2}>
              <TextField
                label="Age" name="age" value={form.age}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.age} helperText={errors.age}
              />
              <TextField
                select label="Gender" name="gender" value={form.gender}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.gender} helperText={errors.gender}
              >
                {genders.map((g) => <MenuItem key={g} value={g}>{g}</MenuItem>)}
              </TextField>
            </Stack>

            {/* Row 3 — Contact + Email */}
            <Stack direction="row" spacing={2}>
              <TextField
                label="Contact Number" name="contactNumber" value={form.contactNumber}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.contactNumber} helperText={errors.contactNumber}
              />
              <TextField
                label="Email" name="email" value={form.email} type="email"
                onChange={handleChange} fullWidth size="small"
                error={!!errors.email} helperText={errors.email}
              />
            </Stack>

            {/* Row 4 — Role + Username */}
            <Stack direction="row" spacing={2}>
              <TextField
                select label="Role" name="role" value={form.role}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.role} helperText={errors.role}
              >
                {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
              </TextField>
              <TextField
                label="Username" name="username" value={form.username}
                onChange={handleChange} fullWidth size="small"
                error={!!errors.username} helperText={errors.username}
              />
            </Stack>

            {/* Password */}
            <TextField
              label="Password" name="password" value={form.password}
              onChange={handleChange} fullWidth size="small"
              type={showPassword ? 'text' : 'password'}
              error={!!errors.password} helperText={errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setShowPassword((p) => !p)}>
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Address */}
            <TextField
              label="Address" name="address" value={form.address}
              onChange={handleChange} fullWidth size="small" multiline rows={2}
              error={!!errors.address} helperText={errors.address}
            />

            {/* Status */}
            <TextField
              select label="Status" name="isActive"
              value={form.isActive ? 'active' : 'inactive'}
              onChange={(e) => setForm((prev) => ({ ...prev, isActive: e.target.value === 'active' }))}
              fullWidth size="small"
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>

          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} sx={{ color: '#71717a' }}>Cancel</Button>
          <Button
            onClick={handleSubmit} variant="contained"
            sx={{ backgroundColor: '#18181b', color: '#ffffff', borderRadius: '999px', px: 3, fontWeight: 600 }}
          >
            {editId ? 'Update User' : 'Save User'}
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}

export default UsersPage;