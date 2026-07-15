import { useState, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Rating,
  Switch,
  Tooltip,
  InputAdornment,
} from '@mui/material';
import { Add, Edit, Delete, Search } from '@mui/icons-material';
import { useBooking } from '../../context/BookingContext';
import { formatPrice } from '../../utils/formatters';

const propertySchema = yup.object({
  name: yup.string().required('Name is required'),
  description: yup.string().required('Description is required'),
  location: yup.string().required('Location is required'),
  price: yup.number().typeError('Must be a number').positive('Must be positive').required('Price is required'),
  category: yup.string().required('Category is required'),
  maxGuests: yup.number().typeError('Must be a number').min(1, 'At least 1').required('Required'),
  bedrooms: yup.number().typeError('Must be a number').min(0, 'Cannot be negative').required('Required'),
  bathrooms: yup.number().typeError('Must be a number').min(0, 'Cannot be negative').required('Required'),
  amenities: yup.string().required('Enter at least one amenity'),
  imageUrl: yup.string().url('Must be a valid URL').required('Image URL is required'),
});

const defaultValues = {
  name: '',
  description: '',
  location: '',
  price: '',
  category: '',
  maxGuests: '',
  bedrooms: '',
  bathrooms: '',
  amenities: '',
  imageUrl: '',
};

export default function ManageProperties() {
  const { properties, addProperty, updateProperty, deleteProperty } = useBooking();
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(propertySchema),
    defaultValues,
  });

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return properties.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [properties, search]);

  const openAddDialog = () => {
    setEditingId(null);
    reset(defaultValues);
    setDialogOpen(true);
  };

  const openEditDialog = (property) => {
    setEditingId(property.id);
    reset({
      name: property.name,
      description: property.description,
      location: property.location,
      price: property.pricePerNight,
      category: property.category,
      maxGuests: property.maxGuests,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      amenities: property.amenities.join(', '),
      imageUrl: property.images?.[0] ?? '',
    });
    setDialogOpen(true);
  };

  const onSubmit = (data) => {
    const propertyData = {
      name: data.name,
      description: data.description,
      location: data.location,
      pricePerNight: Number(data.price),
      category: data.category,
      maxGuests: Number(data.maxGuests),
      bedrooms: Number(data.bedrooms),
      bathrooms: Number(data.bathrooms),
      amenities: data.amenities.split(',').map((a) => a.trim()).filter(Boolean),
      images: [data.imageUrl],
      available: true,
      rating: 0,
      reviews: [],
    };

    if (editingId) {
      updateProperty(editingId, propertyData);
    } else {
      addProperty(propertyData);
    }
    setDialogOpen(false);
    reset(defaultValues);
  };

  const handleDelete = () => {
    if (deleteDialog) {
      deleteProperty(deleteDialog);
      setDeleteDialog(null);
    }
  };

  const handleToggleAvailability = (property) => {
    updateProperty(property.id, { available: !property.available });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Manage Properties
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={openAddDialog}>
          Add Property
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search by name, location, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Price/Night</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((property) => (
              <TableRow key={property.id} hover>
                <TableCell>
                  <Box
                    component="img"
                    src={property.images?.[0]}
                    alt={property.name}
                    sx={{ width: 80, height: 56, objectFit: 'cover', borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell>
                  <Typography fontWeight={600}>{property.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {property.category}
                  </Typography>
                </TableCell>
                <TableCell>{property.location}</TableCell>
                <TableCell>{formatPrice(property.pricePerNight)}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Rating value={property.rating} precision={0.1} readOnly size="small" />
                    <Typography variant="body2">{property.rating}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Switch
                    checked={property.available}
                    onChange={() => handleToggleAvailability(property)}
                    color="success"
                  />
                  <Typography variant="caption" display="block" color={property.available ? 'success.main' : 'text.secondary'}>
                    {property.available ? 'Available' : 'Unavailable'}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton size="small" onClick={() => openEditDialog(property)}>
                      <Edit fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton size="small" color="error" onClick={() => setDeleteDialog(property.id)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Property' : 'Add New Property'}</DialogTitle>
        <DialogContent dividers>
          <Box component="form" id="property-form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Property Name" error={!!errors.name} helperText={errors.name?.message} fullWidth />
              )}
            />
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Description" multiline rows={3} error={!!errors.description} helperText={errors.description?.message} fullWidth />
              )}
            />
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Location" error={!!errors.location} helperText={errors.location?.message} fullWidth />
              )}
            />
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Price per Night ($)" type="number" error={!!errors.price} helperText={errors.price?.message} fullWidth />
              )}
            />
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Category" placeholder="e.g. Villa, Hotel, Lodge" error={!!errors.category} helperText={errors.category?.message} fullWidth />
              )}
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Controller
                name="maxGuests"
                control={control}
                render={({ field }) => (
                  <TextField {...field} label="Max Guests" type="number" error={!!errors.maxGuests} helperText={errors.maxGuests?.message} fullWidth />
                )}
              />
              <Controller
                name="bedrooms"
                control={control}
                render={({ field }) => (
                  <TextField {...field} label="Bedrooms" type="number" error={!!errors.bedrooms} helperText={errors.bedrooms?.message} fullWidth />
                )}
              />
              <Controller
                name="bathrooms"
                control={control}
                render={({ field }) => (
                  <TextField {...field} label="Bathrooms" type="number" error={!!errors.bathrooms} helperText={errors.bathrooms?.message} fullWidth />
                )}
              />
            </Box>
            <Controller
              name="amenities"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Amenities (comma-separated)" placeholder="e.g. Pool, Wi-Fi, Spa" error={!!errors.amenities} helperText={errors.amenities?.message} fullWidth />
              )}
            />
            <Controller
              name="imageUrl"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Image URL" error={!!errors.imageUrl} helperText={errors.imageUrl?.message} fullWidth />
              )}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button type="submit" form="property-form" variant="contained">
            {editingId ? 'Save Changes' : 'Add Property'}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={!!deleteDialog} onClose={() => setDeleteDialog(null)}>
        <DialogTitle>Delete Property</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this property? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(null)}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
