export function buildAutoApplication(profile, user) {
  return {
    fullName: profile.name,
    email: user.email,
    phoneNumber: profile.phone,
    resumeLink: profile.resumeLink,
    coverLetter: `Auto-applied using candidate profile. Skills: ${profile.skills}`,
    experience: profile.experience,
    education: profile.education,
    skills: profile.skills
  };
}
