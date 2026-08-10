import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/travel-guide")({
  component: TravelGuideRedirect,
});

function TravelGuideRedirect() {
  return <Navigate to="/destinations" replace />;
}