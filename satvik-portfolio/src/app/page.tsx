'use client';

import { useState } from 'react';
import ProfilePicker from '@/components/ProfilePicker';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Carousel from '@/components/Carousel';
import SkillsCarousel from '@/components/SkillsCarousel';
import Footer from '@/components/Footer';
import DetailModal from '@/components/DetailModal';
import { Profile, Project, Experience, Education, Role } from '@/types/cv';
import { cvData } from '@/data/cv-data';

export default function Home() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<Project | Experience | Education | Role | null>(null);
  const [selectedType, setSelectedType] = useState<'project' | 'experience' | 'education' | 'role' | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get featured project (first project)
  const featuredProject = cvData.projects[0];

  // Prepare carousel data
  const projects = cvData.projects.map(project => ({
    id: project.id,
    title: project.title,
    thumbnail: project.thumbnail,
    previewVideo: project.previewVideo,
    type: 'project' as const,
    metadata: project.dates
  }));

  const experiences = cvData.experience.map(exp => ({
    id: exp.id,
    title: exp.title,
    thumbnail: '/assets/experience/placeholder.svg', // Placeholder
    type: 'experience' as const,
    metadata: `${exp.company} • ${exp.dates}`
  }));

  const education = cvData.education.map(edu => ({
    id: edu.id,
    title: edu.title,
    thumbnail: '/assets/education/placeholder.svg', // Placeholder
    type: 'education' as const,
    metadata: `${edu.institution} • ${edu.dates}`
  }));

  const roles = cvData.roles.map(role => ({
    id: role.id,
    title: role.title,
    thumbnail: '/assets/roles/placeholder.svg', // Placeholder
    type: 'role' as const,
    metadata: `${role.organization} • ${role.dates}`
  }));

  const handleProfileSelect = (profile: Profile) => {
    setSelectedProfile(profile);
  };

  const handleLogout = () => {
    setSelectedProfile(null);
  };

  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  const handleTileClick = (id: string) => {
    // Find the item in all data sources
    let item: Project | Experience | Education | Role | undefined = cvData.projects.find(p => p.id === id);
    let type: 'project' | 'experience' | 'education' | 'role' = 'project';

    if (!item) {
      item = cvData.experience.find(e => e.id === id);
      type = 'experience';
    }

    if (!item) {
      item = cvData.education.find(e => e.id === id);
      type = 'education';
    }

    if (!item) {
      item = cvData.roles.find(r => r.id === id);
      type = 'role';
    }

    if (item) {
      setSelectedItem(item);
      setSelectedType(type);
      setIsModalOpen(true);
    }
  };

  const handleViewDetails = (project: Project) => {
    setSelectedItem(project);
    setSelectedType('project');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    setSelectedType(null);
  };

  const handleHover = (id: string | null) => {
    setHoveredId(id);
  };

  // Show profile picker if no profile is selected
  if (!selectedProfile) {
    return <ProfilePicker onProfileSelect={handleProfileSelect} />;
  }

  return (
    <div className={`min-h-screen ${isDark ? 'dark' : ''}`}>
      <div className="bg-black text-white min-h-screen">
        <Navbar
          profile={selectedProfile}
          onLogout={handleLogout}
          onThemeToggle={handleThemeToggle}
          isDark={isDark}
        />
        
        <main className="pt-16">
          {/* Hero Section */}
          <Hero
            featuredProject={featuredProject}
            onViewDetails={handleViewDetails}
          />

          {/* Carousels */}
          <div className="space-y-12 py-8">
            <Carousel
              title="Featured Projects"
              items={projects}
              onTileClick={handleTileClick}
              onHover={handleHover}
              hoveredId={hoveredId}
            />

            <Carousel
              title="Internships & Experience"
              items={experiences}
              onTileClick={handleTileClick}
              onHover={handleHover}
              hoveredId={hoveredId}
            />

            <Carousel
              title="Education & Awards"
              items={education}
              onTileClick={handleTileClick}
              onHover={handleHover}
              hoveredId={hoveredId}
            />

            <Carousel
              title="Leadership & Roles"
              items={roles}
              onTileClick={handleTileClick}
              onHover={handleHover}
              hoveredId={hoveredId}
            />

            <SkillsCarousel skills={cvData.skills} />
          </div>
        </main>

        <Footer />

        {/* Detail Modal */}
        <DetailModal
          item={selectedItem}
          type={selectedType}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  );
}