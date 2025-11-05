import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DigitalTicketWallet from './pages/digital-ticket-wallet';
import RegistrationFlow from './pages/registration-flow';
import MultiRoleDashboard from './pages/multi-role-dashboard';
import EventDiscoveryDetails from './pages/event-discovery-details';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<EventDiscoveryDetails />} />
        <Route path="/digital-ticket-wallet" element={<DigitalTicketWallet />} />
        <Route path="/registration-flow" element={<RegistrationFlow />} />
        <Route path="/multi-role-dashboard" element={<MultiRoleDashboard />} />
        <Route path="/event-discovery-details" element={<EventDiscoveryDetails />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
