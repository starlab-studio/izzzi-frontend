"use client";

import { RoleGuard } from "@/components/auth/RoleGuard";

function About() {
  return (
    <RoleGuard allowedRoles={['admin', 'pedagogical_responsible']}>
    <div>
      <h1>Profile page</h1>
      <p>The page is for user profile.</p>
    </div>
    </RoleGuard>
  );
}
export default About;
