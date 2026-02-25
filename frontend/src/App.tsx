import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet, redirect } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AIConsultationPage from './pages/AIConsultationPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import DashboardPage from './pages/DashboardPage';
import MealPlanPage from './pages/MealPlanPage';
import RecipeLibraryPage from './pages/RecipeLibraryPage';
import ProgressTrackingPage from './pages/ProgressTrackingPage';
import ShoppingListPage from './pages/ShoppingListPage';
import AIChatPage from './pages/AIChatPage';
import SettingsPage from './pages/SettingsPage';
import AboutUsPage from './pages/AboutUsPage';
import BlogPage from './pages/BlogPage';
import ContactSupportPage from './pages/ContactSupportPage';
import { useInternetIdentity } from './hooks/useInternetIdentity';

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

// Public routes
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage });
const consultationRoute = createRoute({ getParentRoute: () => rootRoute, path: '/consultation', component: AIConsultationPage });
const featuresRoute = createRoute({ getParentRoute: () => rootRoute, path: '/features', component: FeaturesPage });
const pricingRoute = createRoute({ getParentRoute: () => rootRoute, path: '/pricing', component: PricingPage });
const recipesRoute = createRoute({ getParentRoute: () => rootRoute, path: '/recipes', component: RecipeLibraryPage });
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/about', component: AboutUsPage });
const blogRoute = createRoute({ getParentRoute: () => rootRoute, path: '/blog', component: BlogPage });
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: '/contact', component: ContactSupportPage });

// Auth-required routes
const dashboardRoute = createRoute({ getParentRoute: () => rootRoute, path: '/dashboard', component: DashboardPage });
const mealPlanRoute = createRoute({ getParentRoute: () => rootRoute, path: '/meal-plan', component: MealPlanPage });
const progressRoute = createRoute({ getParentRoute: () => rootRoute, path: '/progress', component: ProgressTrackingPage });
const shoppingListRoute = createRoute({ getParentRoute: () => rootRoute, path: '/shopping-list', component: ShoppingListPage });
const chatRoute = createRoute({ getParentRoute: () => rootRoute, path: '/chat', component: AIChatPage });
const settingsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/settings', component: SettingsPage });

const routeTree = rootRoute.addChildren([
  indexRoute,
  consultationRoute,
  featuresRoute,
  pricingRoute,
  recipesRoute,
  aboutRoute,
  blogRoute,
  contactRoute,
  dashboardRoute,
  mealPlanRoute,
  progressRoute,
  shoppingListRoute,
  chatRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
