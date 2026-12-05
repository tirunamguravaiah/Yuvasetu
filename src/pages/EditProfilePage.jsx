import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { validateEmail } from '../utils/helpers';

export default function EditProfilePage() {
  const { currentUser, updateUserProfile } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    headline: currentUser?.headline || '',
    location: currentUser?.location || '',
    phone: currentUser?.phone || '',
    skills: (currentUser?.skills || []).join(', '),
    bio: currentUser?.bio || ''
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    updateUserProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      headline: form.headline.trim(),
      location: form.location.trim(),
      phone: form.phone.trim(),
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      bio: form.bio.trim()
    });
    navigate('/profile');
  };

  return (
    <DashboardLayout
      title="Edit Profile"
      subtitle="Changes are saved immediately to your browser's localStorage."
      badge="Edit Profile • Local Demo"
    >
      <div className="glass-card" style={{ padding: '2rem', maxWidth: 720 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} noValidate>
          <div className="grid grid-2">
            <FormInput
              label="Full Name"
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
            />
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
          </div>
          <FormInput
            label="Headline"
            name="headline"
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
          />
          <div className="grid grid-2">
            <FormInput
              label="Location"
              name="location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <FormInput
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <FormInput
            label="Skills (comma-separated)"
            name="skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />
          <FormInput
            as="textarea"
            rows={4}
            label="Bio"
            name="bio"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
          <div className="flex-between">
            <Button variant="ghost" onClick={() => navigate('/profile')}>Cancel</Button>
            <Button type="submit">
              <Save size={16} /> Save Changes
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
