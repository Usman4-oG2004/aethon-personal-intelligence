'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Users, 
  Trash2, 
  MapPin, 
  Clock, 
  UserPlus, 
  Eye, 
  Calendar,
  Lock,
  Globe,
  Settings,
  ChevronRight,
  Target
} from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile, RelationshipCategory } from '@/lib/types';

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Profile Form State
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [relationship, setRelationship] = useState<RelationshipCategory>('team');
  const [date, setDate] = useState('1994-06-15');
  const [time, setTime] = useState('12:00');
  const [locationName, setLocationName] = useState('New York, NY');
  const [latitude, setLatitude] = useState(40.7128);
  const [longitude, setLongitude] = useState(-74.0060);
  const [timezone, setTimezone] = useState('America/New_York');
  const [utcOffset, setUtcOffset] = useState(-4);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    refreshProfiles();
  }, []);

  const refreshProfiles = () => {
    setProfiles([...globalProfileStore.getProfiles()]);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this profile?')) {
      globalProfileStore.deleteProfile(id);
      refreshProfiles();
    }
  };

  const handleCreateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      globalProfileStore.createProfile(name, relationship, {
        date,
        time,
        latitude,
        longitude,
        locationName,
        timezone,
        utcOffset
      }, title);

      setName('');
      setTitle('');
      setShowCreateModal(false);
      refreshProfiles();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1b1b2a] pb-4">
        <div>
          <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
            Intelligence Database
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <Users className="h-6 w-6 text-emerald-400" />
            Profile Vault
          </h1>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium transition-all"
        >
          <UserPlus className="h-4 w-4" />
          Create Profile
        </button>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profiles.map((p) => {
          const sun = p.placements.find(pl => pl.body === 'Sun');
          return (
            <div 
              key={p.id}
              className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 flex flex-col justify-between hover:border-[#2b2b3a] transition-all duration-200"
            >
              <div className="space-y-3">
                
                {/* Top Meta */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold bg-[#11111a] border border-[#20202e] text-zinc-300">
                    {p.relationship}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                    <Target className="h-3.5 w-3.5 text-emerald-500" />
                    Accuracy: 94%
                  </div>
                </div>

                {/* Name & Title */}
                <div>
                  <h3 className="text-lg font-bold text-white font-mono">{p.name}</h3>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{p.title || 'Executive Dossier'}</p>
                </div>

                {/* Cognitive Summary */}
                <div className="py-2.5 px-3 rounded-lg bg-[#07070b] border border-[#171724] text-xs font-mono space-y-1">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Archetype:</span>
                    <span className="text-emerald-400 font-bold">{p.cognitiveVector.primaryArchetype}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Sun Coordinate:</span>
                    <span className="text-cyan-400">{sun?.sign} {sun?.degree}°{sun?.minute}'</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Decision Speed:</span>
                    <span className="text-zinc-300">{p.cognitiveVector.decisionVelocity}/100</span>
                  </div>
                </div>

                {/* Location Meta */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] text-zinc-500 pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {p.birthData.locationName}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {p.birthData.date} {p.birthData.time}
                  </span>
                </div>

              </div>

              {/* Card Actions */}
              <div className="flex items-center justify-between border-t border-[#181825] mt-4 pt-3.5">
                <Link
                  href={`/profiles/${p.id}`}
                  className="flex items-center gap-1 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Intelligence Dossier
                </Link>

                <div className="flex gap-2">
                  <Link
                    href={`/dossier/${p.id}`}
                    className="p-1.5 rounded bg-[#101017] hover:bg-[#1a1a27] text-zinc-400 hover:text-zinc-200 border border-[#1e1e2d] text-xs font-mono transition-all"
                    title="Export Briefing"
                  >
                    PDF
                  </Link>
                  {p.relationship !== 'self' && (
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 rounded bg-[#180f12] hover:bg-[#2e171b] border border-[#301c22] text-zinc-500 hover:text-red-400 transition-colors"
                      title="Delete Profile"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Creation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-[#1c1c2d] bg-[#0c0c14] p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1b1b2a] pb-3">
              <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-emerald-400" />
                Initialize Cognitive Profile
              </h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-zinc-500 hover:text-zinc-300 font-mono text-xs"
              >
                [ESC] CLOSE
              </button>
            </div>

            <form onSubmit={handleCreateProfile} className="space-y-4 text-xs font-mono">
              
              {/* Form Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1 col-span-2">
                  <label className="text-zinc-400">Subject Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Subject Corporate Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Head of Engineering"
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Relationship Classification</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value as RelationshipCategory)}
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  >
                    <option value="cofounder">Co-Founder / Partner</option>
                    <option value="team">Team Member</option>
                    <option value="candidate">Recruiting Candidate</option>
                    <option value="advisor">Investor / Advisor</option>
                    <option value="partner">Personal Partner</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Birth Date (UTC Reference)</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Exact Time of Birth (Local)</label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Birth Location Name</label>
                  <input
                    type="text"
                    required
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder="New York, USA"
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Target Timezone ID</label>
                  <input
                    type="text"
                    required
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    placeholder="America/New_York"
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Latitude Coordinate</label>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={latitude}
                    onChange={(e) => setLatitude(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400">Longitude Coordinate</label>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={longitude}
                    onChange={(e) => setLongitude(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
              </div>

              {/* Form Submission */}
              <div className="flex items-center justify-between border-t border-[#181825] pt-3">
                <div className="flex items-center gap-1 text-[10px] text-zinc-500">
                  <Globe className="h-3.5 w-3.5" />
                  Auto-resolving ephemeris coefficients
                </div>
                
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded bg-[#101017] hover:bg-[#1a1a27] text-zinc-400 border border-[#1e1e2d] transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold transition-all"
                  >
                    {loading ? 'Compiling Model...' : 'Generate Profile'}
                  </button>
                </div>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
