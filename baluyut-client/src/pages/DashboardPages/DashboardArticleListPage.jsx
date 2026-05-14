import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import {
  Typography, Box, Divider, Card, CardContent, Stack,
  Button, TextField, Dialog, DialogTitle, DialogContent,
  DialogActions, MenuItem, InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { fetchArticles, createArticle, updateArticle, toggleArticleStatus } from '../../services/ArticleService';

const columns = (handleOpen, handleToggle) => [
  { field: '_id', headerName: 'ID', width: 80,
    valueGetter: (value, row) => row._id?.slice(-5).toUpperCase() },
  { field: 'name', headerName: 'Slug', width: 180 },
  { field: 'title', headerName: 'Title', width: 220 },
  { field: 'paragraphs', headerName: 'Paragraphs', width: 100,
    valueGetter: (value, row) => row.content?.length ?? 0 },
  { field: 'preview', headerName: 'Preview', width: 250,
    valueGetter: (value, row) => row.content?.[0]?.substring(0, 60) + '...' },
  {
    field: 'isActive', headerName: 'Status', width: 100,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <Box sx={{
          px: 2, py: 0.5, borderRadius: '999px', fontSize: '10px',
          fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minWidth: 72, height: 28,
          backgroundColor: params.row.isActive ? '#bbf7d0' : '#fee2e2',
          color: params.row.isActive ? '#166534' : '#991b1b',
        }}>
          {params.row.isActive ? 'Active' : 'Inactive'}
        </Box>
      </Box>
    ),
  },
  {
    field: 'actions', headerName: 'Actions', width: 160, sortable: false, disableColumnMenu: true,
    renderCell: (params) => (
      <Box direction="row" spacing={1} alignItems="center" height="100%">
        <Button size="small" variant="outlined"
          onClick={() => handleOpen(params.row)}
          sx={{ fontSize: '10px', borderRadius: '999px', borderColor: '#18181b', color: '#18181b' }}>
          Edit
        </Button>
        <Button size="small" variant="outlined"
          onClick={() => handleToggle(params.row._id)}
          sx={{ fontSize: '10px', borderRadius: '999px',
            borderColor: params.row.isActive ? '#991b1b' : '#166534',
            color: params.row.isActive ? '#991b1b' : '#166534' }}>
          {params.row.isActive ? 'Disable' : 'Enable'}
        </Button>
      </Box>
    ),
  },
];

const blankForm = { name: '', title: '', image: '', content: '', isActive: true };

function DashArticleListPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ ...blankForm });
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => { loadArticles(); }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const { data } = await fetchArticles();
      setArticles(data.articles);
    } catch (err) {
      console.error('Failed to fetch articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = articles.filter((a) => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.name?.toLowerCase().includes(q) || a.title?.toLowerCase().includes(q);
    const matchStatus = !filterStatus || (filterStatus === 'active' ? a.isActive : !a.isActive);
    return matchSearch && matchStatus;
  });

  const handleOpen = (article = null) => {
    if (article) {
      setEditId(article._id);
      setForm({
        name: article.name,
        title: article.title,
        image: article.image,
        content: article.content.join('\n'),  // array to textarea string
        isActive: article.isActive,
      });
    } else {
      setEditId(null);
      setForm({ ...blankForm });
    }
    setErrors({});
    setOpenDialog(true);
  };

  const handleClose = () => { setOpenDialog(false); setErrors({}); };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    [['name', 'Slug'], ['title', 'Title'], ['content', 'Content']].forEach(([field, label]) => {
      if (!String(form[field]).trim()) newErrors[field] = `${label} is required.`;
    });
    if (!newErrors.name && /\s/.test(form.name))
      newErrors.name = 'Slug must not contain spaces.';
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    try {
      // convert textarea string back to array
      const payload = {
        ...form,
        content: form.content.split('\n').filter(line => line.trim() !== ''),
      };
      if (editId) {
        await updateArticle(editId, payload);
      } else {
        await createArticle(payload);
      }
      await loadArticles();
      handleClose();
    } catch (err) {
      console.error('Failed to save article:', err);
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleArticleStatus(id);
      await loadArticles();
    } catch (err) {
      console.error('Failed to toggle article status:', err);
    }
  };

  return (
    <Box sx={{ p: 2, backgroundColor: '#f4f4f5', minHeight: '100vh' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="caption" sx={{ color: '#18181b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          Content Management
        </Typography>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#18181b', mt: 0.5 }}>
          Articles
        </Typography>
        <Typography variant="body2" sx={{ color: '#71717a', mt: 0.5 }}>
          A complete list of all articles in the system.
        </Typography>
      </Box>
      <Divider sx={{ mb: 4, borderColor: '#18181b', borderWidth: 2 }} />

      {/* Summary Cards */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mb: 5 }}>
        {[
          { label: 'Total Articles', value: articles.length },
          { label: 'Active Articles', value: articles.filter((a) => a.isActive).length },
          { label: 'Inactive Articles', value: articles.filter((a) => !a.isActive).length },
        ].map((card) => (
          <Card key={card.label} sx={{ flex: 1, borderTop: '4px solid #a1a1aa', borderRadius: 3, backgroundColor: '#18181b', boxShadow: 'none' }}>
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

      {/* Search + Filter + Add */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems="center">
        <TextField
          placeholder="Search by slug or title..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          size="small" sx={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 2 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 18, color: '#71717a' }} /></InputAdornment> }}
        />
        <TextField select size="small" value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          sx={{ minWidth: 130, backgroundColor: '#ffffff', borderRadius: 2 }} label="Status">
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
        </TextField>
        <Button variant="contained" onClick={() => handleOpen()}
          sx={{ borderRadius: '999px', px: 3, backgroundColor: '#18181b', color: '#ffffff', fontWeight: 600, fontSize: '11px', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>
          Add Article
        </Button>
      </Stack>

      {/* Table */}
      <Box sx={{ mb: 1 }}>
        <Typography variant="caption" sx={{ color: '#18181b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          All Articles
        </Typography>
        <Typography variant="h6" fontWeight="bold" sx={{ color: '#18181b' }}>Article List</Typography>
      </Box>
      <Box sx={{ height: 600, width: '100%', borderRadius: 3, overflow: 'hidden', border: '2px solid #18181b' }}>
        <DataGrid
          rows={filteredArticles}
          columns={columns(handleOpen, handleToggle)}
          getRowId={(row) => row._id}
          loading={loading}
          initialState={{ pagination: { paginationModel: { pageSize: 9 } } }}
          pageSizeOptions={[5, 9]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-columnHeaders': { backgroundColor: '#18181b', color: '#18181b', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' },
            '& .MuiDataGrid-row:hover': { backgroundColor: '#fafafa' },
            '& .MuiCheckbox-root.Mui-checked': { color: '#facc15' },
          }}
        />
      </Box>

      {/* Add / Edit Dialog */}
      <Dialog open={openDialog} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ backgroundColor: '#18181b', color: '#ffffff', fontWeight: 700, letterSpacing: '0.1em' }}>
          {editId ? 'Edit Article' : 'Add Article'}
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Slug" name="name" value={form.name}
              onChange={handleChange} fullWidth size="small"
              error={!!errors.name} helperText={errors.name || 'e.g. what-is-wireframing'} />
            <TextField label="Title" name="title" value={form.title}
              onChange={handleChange} fullWidth size="small"
              error={!!errors.title} helperText={errors.title} />
            <TextField label="Image URL" name="image" value={form.image}
              onChange={handleChange} fullWidth size="small" />
            <TextField label="Content" name="content" value={form.content}
              onChange={handleChange} fullWidth size="small" multiline rows={6}
              error={!!errors.content} helperText={errors.content || 'One paragraph per line'} />
            <TextField select label="Status" name="isActive"
              value={form.isActive ? 'active' : 'inactive'}
              onChange={(e) => setForm((prev) => ({ ...prev, isActive: e.target.value === 'active' }))}
              fullWidth size="small">
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} sx={{ color: '#71717a' }}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained"
            sx={{ backgroundColor: '#18181b', color: '#ffffff', borderRadius: '999px', px: 3, fontWeight: 600 }}>
            {editId ? 'Update Article' : 'Save Article'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default DashArticleListPage;