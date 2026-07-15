import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';
import Loader from '../components/common/Loader';

const Home = lazy(() => import('../pages/user/Home'));
const Search = lazy(() => import('../pages/user/Search'));
const PropertyDetails = lazy(() => import('../pages/user/PropertyDetails'));
const Login = lazy(() => import('../pages/user/Login'));
const Register = lazy(() => import('../pages/user/Register'));
const Checkout = lazy(() => import('../pages/user/Checkout'));
const MyBookings = lazy(() => import('../pages/user/MyBookings'));
const Profile = lazy(() => import('../pages/user/Profile'));
const NotFound = lazy(() => import('../pages/NotFound'));

const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'));
const AdminProperties = lazy(() => import('../pages/admin/ManageProperties'));
const AdminBookings = lazy(() => import('../pages/admin/ManageBookings'));
const AdminUsers = lazy(() => import('../pages/admin/ManageUsers'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<PrivateRoute />}>
            <Route path="/booking/:id" element={<Checkout />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
