import { Layout } from "@/components/Layout";
import React from "react";
import { Link } from "react-router-dom";

export const NotFound: React.FC = () => {
  return (
    <Layout>
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
            Go Home
          </button>
        </Link>
      </div>
    </Layout>
  );
};
