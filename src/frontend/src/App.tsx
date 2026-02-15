import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import CustomerBookingPage from './pages/CustomerBookingPage';
import BookingSuccessPage from './pages/BookingSuccessPage';
import BookingDetailsPage from './pages/BookingDetailsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import OrganizingEssentialsPage from './pages/OrganizingEssentialsPage';
import PartnerOnboardingPage from './pages/PartnerOnboardingPage';
import PartnerDashboardPage from './pages/PartnerDashboardPage';
import AdminAssignmentPage from './pages/AdminAssignmentPage';

const rootRoute = createRootRoute({
  component: AppLayout
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage
});

const bookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/book',
  component: CustomerBookingPage
});

const bookingSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/booking-success/$bookingId',
  component: BookingSuccessPage
});

const bookingDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/booking/$bookingId',
  component: BookingDetailsPage
});

const myBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/my-bookings',
  component: MyBookingsPage
});

const organizingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/organizing-essentials',
  component: OrganizingEssentialsPage
});

const partnerOnboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/partner/onboard',
  component: PartnerOnboardingPage
});

const partnerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/partner/dashboard',
  component: PartnerDashboardPage
});

const adminAssignmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/assignments',
  component: AdminAssignmentPage
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  bookingRoute,
  bookingSuccessRoute,
  bookingDetailsRoute,
  myBookingsRoute,
  organizingRoute,
  partnerOnboardingRoute,
  partnerDashboardRoute,
  adminAssignmentRoute
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

