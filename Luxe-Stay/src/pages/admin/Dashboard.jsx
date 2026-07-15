import { useMemo } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Card,
  CardContent,
} from '@mui/material';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  BookOnline,
  AttachMoney,
  Hotel,
  People,
} from '@mui/icons-material';
import { useBooking } from '../../context/BookingContext';
import { users } from '../../constants/users';
import { formatPrice, formatDate, calculateNights } from '../../utils/formatters';

const BLUE = '#1565C0';
const DARK_BLUE = '#0D47A1';

const monthlyRevenueData = [
  { month: 'Jan', revenue: 12400 },
  { month: 'Feb', revenue: 18600 },
  { month: 'Mar', revenue: 15200 },
  { month: 'Apr', revenue: 22800 },
  { month: 'May', revenue: 19500 },
  { month: 'Jun', revenue: 27100 },
];

const bookingTrendData = [
  { month: 'Jan', bookings: 8 },
  { month: 'Feb', bookings: 12 },
  { month: 'Mar', bookings: 10 },
  { month: 'Apr', bookings: 18 },
  { month: 'May', bookings: 15 },
  { month: 'Jun', bookings: 22 },
];

const statusColor = {
  confirmed: 'success',
  pending: 'warning',
  cancelled: 'error',
};

function KpiCard({ icon, value, label, change, changeLabel }) {
  const isPositive = change >= 0;
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {label}
            </Typography>
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: isPositive ? 'rgba(46,125,50,0.08)' : 'rgba(211,47,47,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 0.5 }}>
          {isPositive ? (
            <TrendingUp fontSize="small" sx={{ color: 'success.main' }} />
          ) : (
            <TrendingDown fontSize="small" sx={{ color: 'error.main' }} />
          )}
          <Typography
            variant="body2"
            fontWeight={600}
            sx={{ color: isPositive ? 'success.main' : 'error.main' }}
          >
            {isPositive ? '+' : ''}
            {change}%
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {changeLabel}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { bookings, properties } = useBooking();

  const kpis = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === 'confirmed');
    const totalRevenue = confirmed.reduce((sum, b) => sum + b.totalPrice, 0);
    const totalBookedNights = confirmed.reduce(
      (sum, b) => sum + calculateNights(b.checkIn, b.checkOut),
      0
    );
    const totalPossibleNights = properties.length * 30;
    const occupancyRate = totalPossibleNights
      ? Math.round((totalBookedNights / totalPossibleNights) * 100)
      : 0;

    return {
      totalBookings: bookings.length,
      totalRevenue,
      occupancyRate,
      activeUsers: users.length,
    };
  }, [bookings, properties]);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [bookings]);

  const getProperty = (id) => properties.find((p) => p.id === id);
  const getUser = (id) => users.find((u) => u.id === id);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <KpiCard
            icon={<BookOnline sx={{ color: BLUE, fontSize: 28 }} />}
            value={kpis.totalBookings}
            label="Total Bookings"
            change={12}
            changeLabel="vs last month"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <KpiCard
            icon={<AttachMoney sx={{ color: DARK_BLUE, fontSize: 28 }} />}
            value={formatPrice(kpis.totalRevenue)}
            label="Total Revenue"
            change={18}
            changeLabel="vs last month"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <KpiCard
            icon={<Hotel sx={{ color: BLUE, fontSize: 28 }} />}
            value={`${kpis.occupancyRate}%`}
            label="Occupancy Rate"
            change={5}
            changeLabel="vs last month"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <KpiCard
            icon={<People sx={{ color: DARK_BLUE, fontSize: 28 }} />}
            value={kpis.activeUsers}
            label="Active Users"
            change={-2}
            changeLabel="vs last month"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Monthly Revenue
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatPrice(value)} />
                <Bar dataKey="revenue" fill={BLUE} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Booking Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={bookingTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke={DARK_BLUE}
                  strokeWidth={2}
                  dot={{ fill: BLUE, strokeWidth: 2, r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Recent Bookings
        </Typography>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Property</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Check-in</TableCell>
                <TableCell>Check-out</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentBookings.map((booking) => {
                const property = getProperty(booking.propertyId);
                const user = getUser(booking.userId);
                return (
                  <TableRow key={booking.id} hover>
                    <TableCell>{property?.name ?? 'N/A'}</TableCell>
                    <TableCell>{user?.name ?? 'N/A'}</TableCell>
                    <TableCell>{formatDate(booking.checkIn)}</TableCell>
                    <TableCell>{formatDate(booking.checkOut)}</TableCell>
                    <TableCell>
                      <Chip
                        label={booking.status}
                        color={statusColor[booking.status] ?? 'default'}
                        size="small"
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </TableCell>
                    <TableCell align="right" fontWeight={600}>
                      {formatPrice(booking.totalPrice)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
