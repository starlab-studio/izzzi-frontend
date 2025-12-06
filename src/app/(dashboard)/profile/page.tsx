"use client";

import { RoleGuard } from "@/components/auth/RoleGuard";

function About() {
  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <div>
        <h1>Profile page</h1>
        <p>The page is for user profile.</p>
      </div>
    </RoleGuard>
  );
}
export default About;
