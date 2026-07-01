'use client';

import React, { useState, useMemo } from 'react';
import styles from './dashboard.module.css';
import { 
  initialHackathons, 
  initialInternships, 
  initialScholarships, 
  initialContests,
  initialProfile, 
  Hackathon, 
  Internship, 
  Scholarship, 
  CodingContest,
  StudentProfile 
} from '../data';
import Timeline from '../components/Timeline';
import CalendarView from '../components/CalendarView';
import AIAssistant from '../components/AIAssistant';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [profile, setProfile] = useState<StudentProfile>(initialProfile);
  const [hackathons, setHackathons] = useState<Hackathon[]>(initialHackathons);
  const [internships, setInternships] = useState<Internship[]>(initialInternships);
  const [scholarships, setScholarships] = useState<Scholarship[]>(initialScholarships);
  const [contests, setContests] = useState<CodingContest[]>(initialContests);
  
  // Detail Overlay States
  const [selectedDetailOp, setSelectedDetailOp] = useState<any | null>(null);
  const [selectedDetailType, setSelectedDetailType] = useState<'hackathon' | 'internship' | 'scholarship' | 'contest' | null>(null);

  // Selected sub-items for active timeline trackers
  const [selectedHackathonId, setSelectedHackathonId] = useState<string | null>('h2');
  const [selectedInternshipId, setSelectedInternshipId] = useState<string | null>('i1');
  const [selectedScholarshipId, setSelectedScholarshipId] = useState<string | null>('s2');
  const [selectedContestId, setSelectedContestId] = useState<string | null>('c1');

  // Search & filter states
  const [hackathonSearch, setHackathonSearch] = useState('');
  const [hackathonTag, setHackathonTag] = useState('All');
  
  const [internshipSearch, setInternshipSearch] = useState('');
  const [internshipFilter, setInternshipFilter] = useState('All'); 

  const [contestSearch, setContestSearch] = useState('');
  const [contestPlatformFilter, setContestPlatformFilter] = useState('All');

  // Handle file uploads in timelines
  const handleUploadFile = (opportunityId: string, stageName: string, fileName: string) => {
    // 1. Check in Hackathons
    setHackathons(prev => prev.map(h => {
      if (h.id === opportunityId && h.timeline) {
        return {
          ...h,
          timeline: h.timeline.map(stage => {
            if (stage.stageName === stageName) {
              return { ...stage, status: 'Completed', fileUploaded: true, daysLeft: undefined };
            }
            return stage;
          })
        };
      }
      return h;
    }));

    // 2. Check in Internships
    setInternships(prev => prev.map(i => {
      if (i.id === opportunityId && i.timeline) {
        return {
          ...i,
          timeline: i.timeline.map(stage => {
            if (stage.stageName === stageName) {
              return { ...stage, status: 'Completed', fileUploaded: true, daysLeft: undefined };
            }
            return stage;
          })
        };
      }
      return i;
    }));

    // 3. Check in Scholarships
    setScholarships(prev => prev.map(s => {
      if (s.id === opportunityId && s.timeline) {
        return {
          ...s,
          timeline: s.timeline.map(stage => {
            if (stage.stageName === stageName) {
              return { ...stage, status: 'Completed', fileUploaded: true, daysLeft: undefined };
            }
            return stage;
          })
        };
      }
      return s;
    }));

    // 4. Check in Contests
    setContests(prev => prev.map(c => {
      if (c.id === opportunityId && c.timeline) {
        return {
          ...c,
          timeline: c.timeline.map(stage => {
            if (stage.stageName === stageName) {
              return { ...stage, status: 'Completed', fileUploaded: true, daysLeft: undefined };
            }
            return stage;
          })
        };
      }
      return c;
    }));
  };

  // Simulating applying to opportunities
  const handleApplyHackathon = (id: string) => {
    setHackathons(prev => prev.map(h => {
      if (h.id === id) {
        return {
          ...h,
          isApplied: true,
          registeredCount: h.registeredCount + 1,
          timeline: [
            { stageName: "Registration", status: "Completed", details: "Application processed" },
            { stageName: "PPT Submission", status: "Pending", deadline: new Date(Date.now() + 86400000 * 2).toISOString(), daysLeft: 2, details: "Submit hackathon presentation proposal", fileNameRequired: "presentation.pdf" },
            { stageName: "Final Evaluation", status: "Not Yet", details: "Awaited post presentation" }
          ]
        };
      }
      return h;
    }));
    setSelectedHackathonId(id);
    // Refresh modal status if it is open
    setSelectedDetailOp((prev: any) => prev && prev.id === id ? { ...prev, isApplied: true, registeredCount: prev.registeredCount + 1 } : prev);
  };

  const handleApplyInternship = (id: string) => {
    setInternships(prev => prev.map(i => {
      if (i.id === id) {
        return {
          ...i,
          isApplied: true,
          registeredCount: i.registeredCount + 1,
          timeline: [
            { stageName: "Resume Submission", status: "Completed", details: "Profile uploaded" },
            { stageName: "OA Assessment", status: "Pending", deadline: new Date(Date.now() + 86400000 * 3).toISOString(), daysLeft: 3, details: "Solve coding questions on platform" },
            { stageName: "Technical Interview", status: "Not Yet", details: "Shortlisted candidates interview" }
          ]
        };
      }
      return i;
    }));
    setSelectedInternshipId(id);
    setSelectedDetailOp((prev: any) => prev && prev.id === id ? { ...prev, isApplied: true, registeredCount: prev.registeredCount + 1 } : prev);
  };

  const handleApplyScholarship = (id: string) => {
    setScholarships(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          isApplied: true,
          registeredCount: s.registeredCount + 1,
          timeline: [
            { stageName: "Documents Upload", status: "Completed", details: "Income and Category certs verified" },
            { stageName: "Interview", status: "Pending", deadline: new Date(Date.now() + 86400000 * 5).toISOString(), daysLeft: 5, details: "Interview with trust panel" }
          ]
        };
      }
      return s;
    }));
    setSelectedScholarshipId(id);
    setSelectedDetailOp((prev: any) => prev && prev.id === id ? { ...prev, isApplied: true, registeredCount: prev.registeredCount + 1 } : prev);
  };

  const handleApplyContest = (id: string) => {
    setContests(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          isApplied: true,
          registeredCount: c.registeredCount + 1,
          timeline: [
            { stageName: "Registration", status: "Completed", details: "Contest entry confirmed" },
            { stageName: "Contest Live", status: "Pending", deadline: new Date(Date.now() + 86400000 * 1).toISOString(), daysLeft: 1, details: "Contest is starting. Solve problems on platform." }
          ]
        };
      }
      return c;
    }));
    setSelectedContestId(id);
    setSelectedDetailOp((prev: any) => prev && prev.id === id ? { ...prev, isApplied: true, registeredCount: prev.registeredCount + 1 } : prev);
  };

  // Profile fields update
  const handleProfileChange = (field: keyof StudentProfile, value: any) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Dynamic Scholarship Eligibility Matcher
  const eligibleScholarships = useMemo(() => {
    return scholarships.filter(s => {
      const matchesCategory = s.eligibility.categories.includes(profile.category) || s.eligibility.categories.includes('All' as any);
      const matchesIncome = profile.annualIncome <= s.eligibility.incomeLimit;
      const matchesState = s.eligibility.states.includes('All') || s.eligibility.states.includes(profile.state);
      const matchesGender = s.eligibility.genders.includes('All') || s.eligibility.genders.includes(profile.gender as any);
      const matchesDegree = s.eligibility.degrees.includes('All') || s.eligibility.degrees.includes(profile.degree as any);
      const matchesYear = s.eligibility.years.includes('All') || s.eligibility.years.includes(profile.year as any);

      return matchesCategory && matchesIncome && matchesState && matchesGender && matchesDegree && matchesYear;
    });
  }, [scholarships, profile]);

  // Dynamic Alert system
  const attentionAlerts = useMemo(() => {
    const list: { id: string; type: 'danger' | 'warning'; title: string; desc: string; deadlineText: string; actionTab: string; actionId: string; fileNameRequired?: string }[] = [];

    // Check Applied Hackathons
    hackathons.forEach(h => {
      if (h.isApplied && h.timeline) {
        h.timeline.forEach(stage => {
          if (stage.status === 'Pending') {
            const days = stage.daysLeft;
            list.push({
              id: `alert-h-${h.id}-${stage.stageName}`,
              type: days && days <= 2 ? 'danger' : 'warning',
              title: `⚠️ ${h.title}: ${stage.stageName}`,
              desc: stage.details || 'Task submission required.',
              deadlineText: days ? `${days} day${days > 1 ? 's' : ''} left` : 'Upcoming',
              actionTab: 'hackathons',
              actionId: h.id,
              fileNameRequired: stage.fileNameRequired
            });
          }
        });
      }
    });

    // Check Applied Internships
    internships.forEach(i => {
      if (i.isApplied && i.timeline) {
        i.timeline.forEach(stage => {
          if (stage.status === 'Pending') {
            const days = stage.daysLeft;
            list.push({
              id: `alert-i-${i.id}-${stage.stageName}`,
              type: days && days <= 2 ? 'danger' : 'warning',
              title: `⚠️ ${i.company}: ${stage.stageName}`,
              desc: stage.details || 'Assessments pending.',
              deadlineText: days ? `${days} day${days > 1 ? 's' : ''} left` : 'Upcoming',
              actionTab: 'internships',
              actionId: i.id
            });
          }
        });
      }
    });

    // Check Applied Scholarships
    scholarships.forEach(s => {
      if (s.isApplied && s.timeline) {
        s.timeline.forEach(stage => {
          if (stage.status === 'Pending') {
            const days = stage.daysLeft;
            list.push({
              id: `alert-s-${s.id}-${stage.stageName}`,
              type: days && days <= 3 ? 'danger' : 'warning',
              title: `⚠️ ${s.name}: ${stage.stageName}`,
              desc: stage.details || 'Verification pending.',
              deadlineText: days ? `${days} day${days > 1 ? 's' : ''} left` : 'Upcoming',
              actionTab: 'scholarships',
              actionId: s.id
            });
          }
        });
      }
    });

    // Check Contests
    contests.forEach(c => {
      if (c.isApplied && c.timeline) {
        c.timeline.forEach(stage => {
          if (stage.status === 'Pending') {
            const days = stage.daysLeft;
            list.push({
              id: `alert-c-${c.id}-${stage.stageName}`,
              type: days && days <= 2 ? 'danger' : 'warning',
              title: `⚠️ ${c.contestPlatform}: ${c.title}`,
              desc: stage.details || 'Contest starting.',
              deadlineText: days ? `${days} day${days > 1 ? 's' : ''} left` : 'Upcoming',
              actionTab: 'contests',
              actionId: c.id
            });
          }
        });
      }
    });

    return list;
  }, [hackathons, internships, scholarships, contests]);

  // Filters execution
  const filteredHackathons = useMemo(() => {
    return hackathons.filter(h => {
      const matchSearch = h.title.toLowerCase().includes(hackathonSearch.toLowerCase()) || 
                          h.host.toLowerCase().includes(hackathonSearch.toLowerCase());
      const matchTag = hackathonTag === 'All' || h.tags.includes(hackathonTag as any);
      return matchSearch && matchTag;
    });
  }, [hackathons, hackathonSearch, hackathonTag]);

  const filteredInternships = useMemo(() => {
    return internships.filter(i => {
      const matchSearch = i.company.toLowerCase().includes(internshipSearch.toLowerCase()) || 
                          i.role.toLowerCase().includes(internshipSearch.toLowerCase());
      let matchFilter = true;
      if (internshipFilter === 'Remote') matchFilter = i.location === 'Remote';
      else if (internshipFilter === 'Paid') matchFilter = i.stipendValue >= 30000;
      else if (internshipFilter === 'Software') matchFilter = i.field === 'Software';
      else if (internshipFilter === 'AI') matchFilter = i.field === 'AI';
      else if (internshipFilter === 'ECE') matchFilter = i.field === 'ECE';

      return matchSearch && matchFilter;
    });
  }, [internships, internshipSearch, internshipFilter]);

  const filteredContests = useMemo(() => {
    return contests.filter(c => {
      const matchSearch = c.title.toLowerCase().includes(contestSearch.toLowerCase()) || 
                          c.contestPlatform.toLowerCase().includes(contestSearch.toLowerCase());
      const matchPlatform = contestPlatformFilter === 'All' || c.contestPlatform === contestPlatformFilter;
      return matchSearch && matchPlatform;
    });
  }, [contests, contestSearch, contestPlatformFilter]);

  // Sidebar navigation click
  const handleNavigateTab = (tabId: string, opportunityId?: string) => {
    setActiveTab(tabId);
    if (opportunityId) {
      if (tabId === 'hackathons') setSelectedHackathonId(opportunityId);
      if (tabId === 'internships') setSelectedInternshipId(opportunityId);
      if (tabId === 'scholarships') setSelectedScholarshipId(opportunityId);
      if (tabId === 'contests') setSelectedContestId(opportunityId);
    }
  };

  const selectedHackathonObj = hackathons.find(h => h.id === selectedHackathonId);
  const selectedInternshipObj = internships.find(i => i.id === selectedInternshipId);
  const selectedScholarshipObj = scholarships.find(s => s.id === selectedScholarshipId);
  const selectedContestObj = contests.find(c => c.id === selectedContestId);

  // Trigger Detail drawer overlay
  const handleOpenDetails = (op: any, type: 'hackathon' | 'internship' | 'scholarship' | 'contest') => {
    setSelectedDetailOp(op);
    setSelectedDetailType(type);
  };

  const handleRegisterFromDetails = () => {
    if (!selectedDetailOp || !selectedDetailType) return;
    
    if (selectedDetailType === 'hackathon') {
      handleApplyHackathon(selectedDetailOp.id);
    } else if (selectedDetailType === 'internship') {
      handleApplyInternship(selectedDetailOp.id);
    } else if (selectedDetailType === 'scholarship') {
      handleApplyScholarship(selectedDetailOp.id);
    } else if (selectedDetailType === 'contest') {
      handleApplyContest(selectedDetailOp.id);
    }
  };

  return (
    <div className={styles.container}>
      {/* --- SIDEBAR --- */}
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.logoArea}>
            <div className={styles.logoIcon}>🎓</div>
            <div className={styles.logoText}>OptimaStudent</div>
          </div>

          <nav className={styles.navGroup}>
            <button 
              className={`${styles.navLink} ${activeTab === 'dashboard' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('dashboard')}
            >
              📊 Dashboard Overview
            </button>
            <button 
              className={`${styles.navLink} ${activeTab === 'hackathons' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('hackathons')}
            >
              🏆 Hackathons
            </button>
            <button 
              className={`${styles.navLink} ${activeTab === 'internships' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('internships')}
            >
              💼 Internships
            </button>
            <button 
              className={`${styles.navLink} ${activeTab === 'scholarships' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('scholarships')}
            >
              🎓 Scholarships
            </button>
            <button 
              className={`${styles.navLink} ${activeTab === 'contests' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('contests')}
            >
              👨💻 Coding Contests
            </button>
            <button 
              className={`${styles.navLink} ${activeTab === 'calendar' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('calendar')}
            >
              📅 Calendar Timeline
            </button>
            <button 
              className={`${styles.navLink} ${activeTab === 'ai-assistant' ? styles.navLinkActive : ''}`}
              onClick={() => handleNavigateTab('ai-assistant')}
            >
              🤖 AI Chat Assistant
            </button>
          </nav>
        </div>

        <div className={styles.sidebarFooter}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>
              {profile.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className={styles.userInfo}>
              <span className={styles.userName}>{profile.name}</span>
              <span className={styles.userRole}>{profile.degree} • {profile.year} Year</span>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className={styles.workspace}>
        {/* --- HEADER --- */}
        <header className={styles.header}>
          <div className={styles.headerTitleGroup}>
            <h1 className={styles.headerTitle}>
              {activeTab === 'dashboard' && 'Welcome back, Student!'}
              {activeTab === 'hackathons' && '🏆 Technology Hackathons'}
              {activeTab === 'internships' && '💼 Career Internships'}
              {activeTab === 'scholarships' && '🎓 Scholarships & Grants'}
              {activeTab === 'contests' && '👨💻 Coding Contests'}
              {activeTab === 'calendar' && '📅 Deadline Calendar'}
              {activeTab === 'ai-assistant' && '🤖 Opportunity Copilot'}
            </h1>
            <p className={styles.headerSubtitle}>
              {activeTab === 'dashboard' && 'Overview of your active checklists, warnings, deadlines and assistant advice.'}
              {activeTab === 'hackathons' && 'Explore active hackathons from Devfolio, Unstop, MLH, and Devpost.'}
              {activeTab === 'internships' && 'Tailored career recommendations from LinkedIn, Internshala, and corporate pages.'}
              {activeTab === 'scholarships' && 'Match your profile credentials dynamically with NSP and Buddy4Study grants.'}
              {activeTab === 'contests' && 'Weekly coding schedules on LeetCode, Codeforces, and CodeChef.'}
              {activeTab === 'calendar' && 'Consolidated schedules and deadlines synchronized with Google Calendar.'}
              {activeTab === 'ai-assistant' && 'Query your opportunity datasets conversationally using smart search keys.'}
            </p>
          </div>

          <div className={styles.headerActions}>
            <div className={styles.notifTrigger} onClick={() => handleNavigateTab('dashboard')}>
              🔔
              {attentionAlerts.length > 0 && <span className={styles.notifBadge} />}
            </div>
            <div className={styles.profilePill}>
              <span>👤</span>
              <span>{profile.category} • Income: ₹{(profile.annualIncome).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </header>

        {/* --- DYNAMIC PANE RENDERING --- */}
        
        {/* TAB 1: OVERVIEW DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Attention Alerts Section */}
            {attentionAlerts.length > 0 && (
              <section className={styles.attentionSection}>
                <span className={styles.sectionTitle}>⚠️ High Attention Required ({attentionAlerts.length})</span>
                <div className={styles.attentionContainer}>
                  {attentionAlerts.map(alert => (
                    <div 
                      key={alert.id} 
                      className={`${styles.attentionCard} ${alert.type === 'danger' ? '' : styles.attentionCardWarning}`}
                    >
                      <div className={styles.attentionIcon}>🚨</div>
                      <div className={styles.attentionContent}>
                        <div className={styles.attentionTitle}>{alert.title}</div>
                        <div className={styles.attentionDesc}>{alert.desc}</div>
                        <div className={styles.attentionActionArea}>
                          <span className={styles.attentionDeadline}>Remaining: {alert.deadlineText}</span>
                          <button 
                            className={styles.attentionBtn}
                            onClick={() => handleNavigateTab(alert.actionTab, alert.actionId)}
                          >
                            Resolve Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Quick stats row */}
            <div className={styles.statGrid}>
              <div className={`${styles.statCard} glass-panel`}>
                <span className={styles.statLabel}>Hackathons Active</span>
                <span className={styles.statVal}>{hackathons.filter(h => h.isApplied).length}</span>
                <span className={styles.statSub}>{hackathons.filter(h => !h.isApplied).length} open challenges</span>
              </div>
              <div className={`${styles.statCard} glass-panel`}>
                <span className={styles.statLabel}>Internships Active</span>
                <span className={styles.statVal}>{internships.filter(i => i.isApplied).length}</span>
                <span className={styles.statSub}>{internships.filter(i => !i.isApplied).length} recommended positions</span>
              </div>
              <div className={`${styles.statCard} glass-panel`}>
                <span className={styles.statLabel}>Coding Contests Active</span>
                <span className={styles.statVal}>{contests.filter(c => c.isApplied).length}</span>
                <span className={styles.statSub}>{contests.filter(c => !c.isApplied).length} contests scheduled</span>
              </div>
            </div>

            {/* Main Overview Grid */}
            <div className={styles.overviewGrid}>
              {/* Applied list trackers */}
              <div className={styles.overviewLeft}>
                <div className={styles.recentSection}>
                  <h3 className={styles.sectionTitle}>🏆 Active Hackathon Timeline</h3>
                  {selectedHackathonObj && selectedHackathonObj.isApplied && selectedHackathonObj.timeline ? (
                    <Timeline 
                      opportunityId={selectedHackathonObj.id}
                      opportunityName={selectedHackathonObj.title}
                      stages={selectedHackathonObj.timeline}
                      onUploadFile={handleUploadFile}
                    />
                  ) : (
                    <div className={styles.emptyState}>
                      <span className={styles.emptyTitle}>No active hackathon selected</span>
                      <span className={styles.emptyDesc}>Click on "Hackathons" in the sidebar to review registered events.</span>
                    </div>
                  )}
                </div>

                <div className={styles.recentSection}>
                  <h3 className={styles.sectionTitle}>💼 Active Internship Milestone Tracking</h3>
                  {selectedInternshipObj && selectedInternshipObj.isApplied && selectedInternshipObj.timeline ? (
                    <Timeline 
                      opportunityId={selectedInternshipObj.id}
                      opportunityName={selectedInternshipObj.company}
                      stages={selectedInternshipObj.timeline}
                      onUploadFile={handleUploadFile}
                    />
                  ) : (
                    <div className={styles.emptyState}>
                      <span className={styles.emptyTitle}>No active internship selected</span>
                      <span className={styles.emptyDesc}>Go to the Internships tab to explore technical roles.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar Upcoming & AI Recommendations */}
              <div className={styles.overviewRight}>
                <div className="glass-panel" style={{ padding: '1.25rem' }}>
                  <h4 style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                    📅 Deadlines This Week
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                      <span style={{ fontSize: '1rem' }}>💻</span>
                      <div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'white' }}>Tomorrow</div>
                        <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>• Hack4Bengal: Project Idea submission</div>
                        <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>• Codeforces Round 950 (Div. 2)</div>
                        <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>• LeetCode Weekly Contest 400</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                      <span style={{ fontSize: '1rem' }}>⏰</span>
                      <div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'white' }}>In 2 Days</div>
                        <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>• Google STEP: OA starts</div>
                        <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>• InnoGenesis SIH: Solution proposal due</div>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleNavigateTab('calendar')}
                    style={{ 
                      width: '100%', marginTop: '1rem', background: 'rgba(255,255,255,0.04)', 
                      border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', 
                      padding: '0.5rem', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '0.8rem' 
                    }}
                  >
                    Open Calendar Schedule
                  </button>
                </div>

                <div className="glass-panel" style={{ padding: '1.25rem' }}>
                  <h4 style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                    🤖 Copilot Recommendation
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: '#9ca3af', lineHeight: 1.4, marginBottom: '0.75rem' }}>
                    "Arjun, based on your profile (OBC, income under ₹2.5L), you qualify for the **National Scholarship Scheme (NSP)**. Applications close soon."
                  </p>
                  <button 
                    onClick={() => handleNavigateTab('ai-assistant')}
                    style={{ 
                      width: '100%', background: 'var(--primary)', 
                      border: 'none', borderRadius: '8px', 
                      padding: '0.5rem', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '0.8rem' 
                    }}
                  >
                    Ask Assistant
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HACKATHONS */}
        {activeTab === 'hackathons' && (
          <div className={`${styles.panesContainer} animate-fade-in`}>
            {/* Left Pane: Search and Discover */}
            <div className={styles.pane}>
              <div className={styles.paneHeader}>
                <span className={styles.paneTitle}>🚀 Discover Upcoming Hackathons</span>
                <span className={styles.paneCount}>
                  {filteredHackathons.filter(h => !h.isApplied).length} Open
                </span>
              </div>

              {/* Filters row */}
              <div className={styles.filterRow}>
                <div className={styles.searchBar}>
                  <span className={styles.searchIcon}>🔍</span>
                  <input 
                    type="text" 
                    placeholder="Search hackathons..." 
                    className={styles.searchInput}
                    value={hackathonSearch}
                    onChange={(e) => setHackathonSearch(e.target.value)}
                  />
                </div>

                <div className={styles.tagFilters}>
                  {['All', 'AI', 'Web Dev', 'Blockchain', 'Open Innovation', 'Healthcare', 'Hardware', 'IoT'].map(tag => (
                    <button 
                      key={tag}
                      className={`${styles.filterTag} ${hackathonTag === tag ? styles.filterTagActive : ''}`}
                      onClick={() => setHackathonTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hackathons List */}
              <div className={styles.opportunityList}>
                {filteredHackathons.filter(h => !h.isApplied).length === 0 ? (
                  <div className={styles.emptyState}>
                    <span className={styles.emptyTitle}>No matching hackathons found</span>
                    <span className={styles.emptyDesc}>Try resetting filters or search terms.</span>
                  </div>
                ) : (
                  filteredHackathons.filter(h => !h.isApplied).map(h => (
                    <div key={h.id} className={`${styles.opCard} glass-panel`} style={{ cursor: 'pointer' }} onClick={() => handleOpenDetails(h, 'hackathon')}>
                      <div className={styles.opCardHeader}>
                        <span className={styles.opLogoText}>🏆</span>
                        <div className={styles.opMeta}>
                          <h4 className={styles.opTitle}>{h.title}</h4>
                          <span className={styles.opHost}>{h.host} • <span style={{ color: 'var(--primary-bright)', fontWeight: 600 }}>{h.platform}</span></span>
                        </div>
                        <span className={`${styles.opPill} ${styles.opPillPrimary}`}>{h.scale}</span>
                      </div>
                      
                      <div className={styles.opCardBody}>
                        <p className={styles.opDesc}>{h.description}</p>
                        
                        {/* Unstop Metadata Indicators */}
                        <div className={styles.opMetaGrid} style={{ borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.65rem' }}>
                          <div>💰 Fee: <strong>{h.fee === 0 ? 'Free' : `₹${h.fee}`}</strong></div>
                          <div>👥 Size: <strong>{h.teamSize}</strong></div>
                          <div>📍 Location: <strong>{h.locationText.length > 25 ? `${h.locationText.slice(0, 25)}...` : h.locationText}</strong></div>
                          <div>👥 Registered: <strong>{h.registeredCount} candidates</strong></div>
                        </div>
                      </div>

                      <div className={styles.opCardFooter}>
                        <span className={styles.opDeadline}>
                          Closes: <strong>{new Date(h.registrationDeadline).toLocaleDateString()}</strong>
                        </span>
                        <button 
                          className={styles.opBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDetails(h, 'hackathon');
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Pane: Applied Timelines */}
            <div className={styles.pane}>
              <div className={styles.paneHeader}>
                <span className={styles.paneTitle}>✅ Applied Hackathons</span>
                <span className={styles.paneCount}>
                  {hackathons.filter(h => h.isApplied).length} Registered
                </span>
              </div>

              <div className={styles.opportunityList}>
                {hackathons.filter(h => h.isApplied).map(h => (
                  <div 
                    key={h.id} 
                    className={`${styles.opCard} glass-panel`}
                    style={{ 
                      borderColor: selectedHackathonId === h.id ? 'var(--primary)' : 'rgba(255,255,255,0.06)'
                    }}
                    onClick={() => setSelectedHackathonId(h.id)}
                  >
                    <div className={styles.opCardHeader}>
                      <span className={styles.opLogoText}>🏆</span>
                      <div className={styles.opMeta}>
                        <h4 className={styles.opTitle}>{h.title}</h4>
                        <span className={styles.opHost}>{h.host}</span>
                      </div>
                      <span className={`${styles.opPill} ${styles.opPillSuccess}`}>Applied</span>
                    </div>

                    <div className={styles.appliedDetails}>
                      <div className={styles.stageTrack}>
                        {h.timeline?.map((stage, idx) => (
                          <div key={idx} className={styles.stageItem}>
                            <span className={styles.stageName}>
                              {stage.status === 'Completed' ? '✅' : stage.status === 'Pending' ? '🟡' : '❌'} {stage.stageName}
                            </span>
                            <span className={`${styles.stageStatus} ${
                              stage.status === 'Completed' ? styles.statusDone :
                              stage.status === 'Pending' ? styles.statusPending :
                              styles.statusNotYet
                            }`}>
                              {stage.status === 'Pending' && stage.daysLeft 
                                ? `${stage.daysLeft} days left` 
                                : stage.status
                              }
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {selectedHackathonId === h.id && h.timeline && (
                      <div style={{ marginTop: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                        <Timeline 
                          opportunityId={h.id}
                          opportunityName={h.title}
                          stages={h.timeline}
                          onUploadFile={handleUploadFile}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INTERNSHIPS */}
        {activeTab === 'internships' && (
          <div className={`${styles.panesContainer} animate-fade-in`}>
            {/* Left Pane: Recommendations */}
            <div className={styles.pane}>
              <div className={styles.paneHeader}>
                <span className={styles.paneTitle}>🔍 Recommended Careers</span>
                <span className={styles.paneCount}>
                  {filteredInternships.filter(i => !i.isApplied).length} Positions
                </span>
              </div>

              {/* Filters */}
              <div className={styles.filterRow}>
                <div className={styles.searchBar}>
                  <span className={styles.searchIcon}>🔍</span>
                  <input 
                    type="text" 
                    placeholder="Search company or title..." 
                    className={styles.searchInput}
                    value={internshipSearch}
                    onChange={(e) => setInternshipSearch(e.target.value)}
                  />
                </div>

                <div className={styles.tagFilters}>
                  {['All', 'Remote', 'Paid', 'Software', 'AI', 'ECE'].map(f => (
                    <button 
                      key={f}
                      className={`${styles.filterTag} ${internshipFilter === f ? styles.filterTagActive : ''}`}
                      onClick={() => setInternshipFilter(f)}
                    >
                      {f === 'Paid' ? 'Stipend > ₹30k' : f}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.opportunityList}>
                {filteredInternships.filter(i => !i.isApplied).length === 0 ? (
                  <div className={styles.emptyState}>
                    <span className={styles.emptyTitle}>No matching internships</span>
                    <span className={styles.emptyDesc}>Change filters or search term keys.</span>
                  </div>
                ) : (
                  filteredInternships.filter(i => !i.isApplied).map(i => (
                    <div key={i.id} className={`${styles.opCard} glass-panel`} style={{ cursor: 'pointer' }} onClick={() => handleOpenDetails(i, 'internship')}>
                      <div className={styles.opCardHeader}>
                        <span className={styles.opLogoText}>💼</span>
                        <div className={styles.opMeta}>
                          <h4 className={styles.opTitle}>{i.role}</h4>
                          <span className={styles.opHost}>{i.company} • <span style={{ color: 'var(--primary-bright)', fontWeight: 600 }}>{i.platform}</span></span>
                        </div>
                        <span className={styles.opPill}>{i.field}</span>
                      </div>

                      <div className={styles.opCardBody}>
                        <p className={styles.opDesc}>{i.description}</p>
                        <div className={styles.opMetaGrid} style={{ borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.65rem' }}>
                          <div>💰 Stipend: <strong>{i.stipend}</strong></div>
                          <div>📍 Location: <strong>{i.locationText.length > 25 ? `${i.locationText.slice(0, 25)}...` : i.locationText}</strong></div>
                          <div>👥 Size: <strong>{i.teamSize}</strong></div>
                          <div>👥 Applied: <strong>{i.registeredCount} candidates</strong></div>
                        </div>
                      </div>

                      <div className={styles.opCardFooter}>
                        <span className={styles.opDeadline}>
                          Deadline: {new Date(i.deadline).toLocaleDateString()}
                        </span>
                        <button 
                          className={styles.opBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDetails(i, 'internship');
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Pane: Applied Milestones */}
            <div className={styles.pane}>
              <div className={styles.paneHeader}>
                <span className={styles.paneTitle}>📝 Applied Internships</span>
                <span className={styles.paneCount}>
                  {internships.filter(i => i.isApplied).length} Pending
                </span>
              </div>

              <div className={styles.opportunityList}>
                {internships.filter(i => i.isApplied).map(i => (
                  <div 
                    key={i.id} 
                    className={`${styles.opCard} glass-panel`}
                    style={{ 
                      borderColor: selectedInternshipId === i.id ? 'var(--info)' : 'rgba(255,255,255,0.06)'
                    }}
                    onClick={() => setSelectedInternshipId(i.id)}
                  >
                    <div className={styles.opCardHeader}>
                      <span className={styles.opLogoText}>💼</span>
                      <div className={styles.opMeta}>
                        <h4 className={styles.opTitle}>{i.role}</h4>
                        <span className={styles.opHost}>{i.company}</span>
                      </div>
                      <span className={`${styles.opPill} ${styles.opPillSuccess}`}>Applied</span>
                    </div>

                    <div className={styles.appliedDetails}>
                      <div className={styles.stageTrack}>
                        {i.timeline?.map((stage, idx) => (
                          <div key={idx} className={styles.stageItem}>
                            <span className={styles.stageName}>
                              {stage.status === 'Completed' ? '✅' : stage.status === 'Pending' ? '🟡' : '❌'} {stage.stageName}
                            </span>
                            <span className={`${styles.stageStatus} ${
                              stage.status === 'Completed' ? styles.statusDone :
                              stage.status === 'Pending' ? styles.statusPending :
                              styles.statusNotYet
                            }`}>
                              {stage.status === 'Pending' && stage.daysLeft 
                                ? `${stage.daysLeft} days left` 
                                : stage.status
                              }
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {selectedInternshipId === i.id && i.timeline && (
                      <div style={{ marginTop: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                        <Timeline 
                          opportunityId={i.id}
                          opportunityName={i.company}
                          stages={i.timeline}
                          onUploadFile={handleUploadFile}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SCHOLARSHIPS */}
        {activeTab === 'scholarships' && (
          <div className={`${styles.scholarshipLayout} animate-fade-in`}>
            {/* Left Filter Profile Survey */}
            <div className={`${styles.surveyPane} glass-panel`}>
              <span className={styles.surveyTitle}>📋 Eligibility Profile</span>
              <div className={styles.surveyForm}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Social Category</label>
                  <select 
                    className={styles.formSelect}
                    value={profile.category}
                    onChange={(e) => handleProfileChange('category', e.target.value)}
                  >
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                    <option value="Minority">Minority</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Annual Household Income (INR)</label>
                  <input 
                    type="number" 
                    className={styles.formInput}
                    value={profile.annualIncome}
                    onChange={(e) => handleProfileChange('annualIncome', parseInt(e.target.value) || 0)}
                  />
                  <div style={{ fontSize: '0.7rem', color: '#6b7280', marginTop: '0.15rem' }}>
                    Current: ₹{(profile.annualIncome).toLocaleString('en-IN')}
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>State of Domicile</label>
                  <select 
                    className={styles.formSelect}
                    value={profile.state}
                    onChange={(e) => handleProfileChange('state', e.target.value)}
                  >
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Delhi">Delhi</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Gender</label>
                  <select 
                    className={styles.formSelect}
                    value={profile.gender}
                    onChange={(e) => handleProfileChange('gender', e.target.value)}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Academic Degree</label>
                  <select 
                    className={styles.formSelect}
                    value={profile.degree}
                    onChange={(e) => handleProfileChange('degree', e.target.value)}
                  >
                    <option value="BTech">B.Tech Engineering</option>
                    <option value="MBA">MBA Management</option>
                    <option value="MCA">MCA Computer Apps</option>
                    <option value="Diploma">Polytechnic Diploma</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Current Study Year</label>
                  <select 
                    className={styles.formSelect}
                    value={profile.year}
                    onChange={(e) => handleProfileChange('year', e.target.value)}
                  >
                    <option value="1st">1st Year</option>
                    <option value="2nd">2nd Year</option>
                    <option value="3rd">3rd Year</option>
                    <option value="4th">4th Year</option>
                  </select>
                </div>
              </div>

              <div className={styles.surveyInfoBox}>
                ℹ️ Filters are calculated dynamically. The catalog updates instantly matching state quotas, female reservations, and income thresholds.
              </div>
            </div>

            {/* Right Pane Lists */}
            <div className={styles.pane}>
              {/* Eligible list */}
              <div>
                <div className={styles.paneHeader}>
                  <span className={styles.paneTitle}>🎓 Eligible Scholarships ({eligibleScholarships.filter(s => !s.isApplied).length})</span>
                </div>
                
                <div className={styles.opportunityList} style={{ marginTop: '1rem' }}>
                  {eligibleScholarships.filter(s => !s.isApplied).length === 0 ? (
                    <div className={styles.emptyState}>
                      <span className={styles.emptyTitle}>No eligible scholarships match your profile</span>
                      <span className={styles.emptyDesc}>Try reducing annual income or checking domicile settings.</span>
                    </div>
                  ) : (
                    eligibleScholarships.filter(s => !s.isApplied).map(s => (
                      <div key={s.id} className={`${styles.opCard} glass-panel`} style={{ cursor: 'pointer' }} onClick={() => handleOpenDetails(s, 'scholarship')}>
                        <div className={styles.opCardHeader}>
                          <span className={styles.opLogoText}>🎓</span>
                          <div className={styles.opMeta}>
                            <h4 className={styles.opTitle}>{s.name}</h4>
                            <span className={styles.opHost}>{s.provider} • <span style={{ color: 'var(--primary-bright)', fontWeight: 600 }}>{s.platform}</span></span>
                          </div>
                          <span className={`${styles.opPill} ${styles.opPillSuccess}`}>{s.amount}</span>
                        </div>

                        <div className={styles.opCardBody}>
                          <p className={styles.opDesc}>{s.description}</p>
                          <div style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'flex', flexDirection: 'column', gap: '0.25rem', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.65rem' }}>
                            <div>💰 Max Income Limit: <strong>₹{s.eligibility.incomeLimit.toLocaleString('en-IN')}</strong></div>
                            <div>👥 Domiciles: <strong>{s.eligibility.states.join(', ')}</strong></div>
                            <div>👥 Registered: <strong>{s.registeredCount} candidates</strong></div>
                          </div>
                        </div>

                        <div className={styles.opCardFooter}>
                          <span className={styles.opDeadline}>
                            Deadline: {new Date(s.deadline).toLocaleDateString()}
                          </span>
                          <button 
                            className={styles.opBtn}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenDetails(s, 'scholarship');
                            }}
                            style={{ backgroundColor: 'var(--success)' }}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Applied list */}
              <div style={{ marginTop: '2rem' }}>
                <div className={styles.paneHeader}>
                  <span className={styles.paneTitle}>📋 Applied Scholarships</span>
                </div>

                <div className={styles.opportunityList} style={{ marginTop: '1rem' }}>
                  {scholarships.filter(s => s.isApplied).length === 0 ? (
                    <div className={styles.emptyState}>
                      <span className={styles.emptyTitle}>No applied scholarships yet</span>
                      <span className={styles.emptyDesc}>Select eligible scholarships and click Apply.</span>
                    </div>
                  ) : (
                    scholarships.filter(s => s.isApplied).map(s => (
                      <div 
                        key={s.id} 
                        className={`${styles.opCard} glass-panel`}
                        style={{ 
                          borderColor: selectedScholarshipId === s.id ? 'var(--success)' : 'rgba(255,255,255,0.06)'
                        }}
                        onClick={() => setSelectedScholarshipId(s.id)}
                      >
                        <div className={styles.opCardHeader}>
                          <span className={styles.opLogoText}>🎓</span>
                          <div className={styles.opMeta}>
                            <h4 className={styles.opTitle}>{s.name}</h4>
                            <span className={styles.opHost}>{s.provider}</span>
                          </div>
                          <span className={styles.opPill} style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}>
                            Applied
                          </span>
                        </div>

                        <div className={styles.appliedDetails}>
                          <div className={styles.stageTrack}>
                            {s.timeline?.map((stage, idx) => (
                              <div key={idx} className={styles.stageItem}>
                                <span className={styles.stageName}>
                                  {stage.status === 'Completed' ? '✅' : stage.status === 'Pending' ? '🟡' : '❌'} {stage.stageName}
                                </span>
                                <span className={`${styles.stageStatus} ${
                                  stage.status === 'Completed' ? styles.statusDone :
                                  stage.status === 'Pending' ? styles.statusPending :
                                  styles.statusNotYet
                                }`}>
                                  {stage.status === 'Pending' && stage.daysLeft 
                                    ? `${stage.daysLeft} days left` 
                                    : stage.status
                                  }
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {selectedScholarshipId === s.id && s.timeline && (
                          <div style={{ marginTop: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                            <Timeline 
                              opportunityId={s.id}
                              opportunityName={s.name}
                              stages={s.timeline}
                              onUploadFile={handleUploadFile}
                            />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: CODING CONTESTS */}
        {activeTab === 'contests' && (
          <div className={`${styles.panesContainer} animate-fade-in`}>
            {/* Left Discover List */}
            <div className={styles.pane}>
              <div className={styles.paneHeader}>
                <span className={styles.paneTitle}>👨💻 Algorithm Coding Contests</span>
                <span className={styles.paneCount}>
                  {filteredContests.filter(c => !c.isApplied).length} Upcoming
                </span>
              </div>

              {/* Filters */}
              <div className={styles.filterRow}>
                <div className={styles.searchBar}>
                  <span className={styles.searchIcon}>🔍</span>
                  <input 
                    type="text" 
                    placeholder="Search contests..." 
                    className={styles.searchInput}
                    value={contestSearch}
                    onChange={(e) => setContestSearch(e.target.value)}
                  />
                </div>

                <div className={styles.tagFilters}>
                  {['All', 'Codeforces', 'LeetCode', 'CodeChef', 'HackerRank'].map(plat => (
                    <button 
                      key={plat}
                      className={`${styles.filterTag} ${contestPlatformFilter === plat ? styles.filterTagActive : ''}`}
                      onClick={() => setContestPlatformFilter(plat)}
                    >
                      {plat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contests Cards */}
              <div className={styles.opportunityList}>
                {filteredContests.filter(c => !c.isApplied).length === 0 ? (
                  <div className={styles.emptyState}>
                    <span className={styles.emptyTitle}>No matching contests found</span>
                    <span className={styles.emptyDesc}>Try resetting platform tags.</span>
                  </div>
                ) : (
                  filteredContests.filter(c => !c.isApplied).map(c => (
                    <div key={c.id} className={`${styles.opCard} glass-panel`} style={{ cursor: 'pointer' }} onClick={() => handleOpenDetails(c, 'contest')}>
                      <div className={styles.opCardHeader}>
                        <span className={styles.opLogoText}>💻</span>
                        <div className={styles.opMeta}>
                          <h4 className={styles.opTitle}>{c.title}</h4>
                          <span className={styles.opHost}>{c.host} • <span style={{ color: 'var(--primary-bright)', fontWeight: 600 }}>{c.platform}</span></span>
                        </div>
                        <span className={styles.opPill} style={{ backgroundColor: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>{c.contestPlatform}</span>
                      </div>

                      <div className={styles.opCardBody}>
                        <p className={styles.opDesc}>{c.description}</p>
                        <div className={styles.opMetaGrid} style={{ borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '0.65rem' }}>
                          <div>🕒 Time: <strong>{c.date} @ {c.time}</strong></div>
                          <div>⏳ Duration: <strong>{c.duration}</strong></div>
                          <div>👥 Size: <strong>{c.teamSize}</strong></div>
                          <div>👥 Registered: <strong>{c.registeredCount.toLocaleString()} coders</strong></div>
                        </div>
                      </div>

                      <div className={styles.opCardFooter}>
                        <span className={styles.opDeadline}>
                          Fee: <strong>{c.fee === 0 ? 'Free' : `₹${c.fee}`}</strong>
                        </span>
                        <button 
                          className={styles.opBtn}
                          style={{ background: '#a855f7' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDetails(c, 'contest');
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Applied List */}
            <div className={styles.pane}>
              <div className={styles.paneHeader}>
                <span className={styles.paneTitle}>✅ Registered Contests</span>
                <span className={styles.paneCount}>
                  {contests.filter(c => c.isApplied).length} Enrolled
                </span>
              </div>

              <div className={styles.opportunityList}>
                {contests.filter(c => c.isApplied).map(c => (
                  <div 
                    key={c.id} 
                    className={`${styles.opCard} glass-panel`}
                    style={{ 
                      borderColor: selectedContestId === c.id ? '#a855f7' : 'rgba(255,255,255,0.06)'
                    }}
                    onClick={() => setSelectedContestId(c.id)}
                  >
                    <div className={styles.opCardHeader}>
                      <span className={styles.opLogoText}>💻</span>
                      <div className={styles.opMeta}>
                        <h4 className={styles.opTitle}>{c.title}</h4>
                        <span className={styles.opHost}>{c.contestPlatform}</span>
                      </div>
                      <span className={`${styles.opPill} ${styles.opPillSuccess}`}>Registered</span>
                    </div>

                    <div className={styles.appliedDetails}>
                      <div className={styles.stageTrack}>
                        {c.timeline?.map((stage, idx) => (
                          <div key={idx} className={styles.stageItem}>
                            <span className={styles.stageName}>
                              {stage.status === 'Completed' ? '✅' : stage.status === 'Pending' ? '🟡' : '❌'} {stage.stageName}
                            </span>
                            <span className={`${styles.stageStatus} ${
                              stage.status === 'Completed' ? styles.statusDone :
                              stage.status === 'Pending' ? styles.statusPending :
                              styles.statusNotYet
                            }`}>
                              {stage.status === 'Pending' && stage.daysLeft 
                                ? `${stage.daysLeft} days left` 
                                : stage.status
                              }
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {selectedContestId === c.id && c.timeline && (
                      <div style={{ marginTop: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                        <Timeline 
                          opportunityId={c.id}
                          opportunityName={c.title}
                          stages={c.timeline}
                          onUploadFile={handleUploadFile}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CALENDAR TIMELINE */}
        {activeTab === 'calendar' && (
          <div className="animate-fade-in">
            <CalendarView 
              hackathons={hackathons}
              internships={internships}
              scholarships={scholarships}
              contests={contests}
            />
          </div>
        )}

        {/* TAB 7: AI CHAT ASSISTANT */}
        {activeTab === 'ai-assistant' && (
          <div className="animate-fade-in">
            <AIAssistant 
              hackathons={hackathons}
              internships={internships}
              scholarships={scholarships}
              contests={contests}
              profile={profile}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}
      </main>

      {/* --- DYNAMIC UNSTOP DETAILED PANEL OVERLAY MODAL --- */}
      {selectedDetailOp && selectedDetailType && (
        <div className={styles.detailOverlay} onClick={() => setSelectedDetailOp(null)}>
          <div className={styles.detailDrawer} onClick={(e) => e.stopPropagation()}>
            <button className={styles.detailCloseBtn} onClick={() => setSelectedDetailOp(null)}>✕</button>

            {/* Gradient Branding Header Banner */}
            <div className={styles.detailHeaderBanner}>
              <div className={styles.detailLogoLarge}>
                {selectedDetailType === 'hackathon' && '🏆'}
                {selectedDetailType === 'internship' && '💼'}
                {selectedDetailType === 'scholarship' && '🎓'}
                {selectedDetailType === 'contest' && '💻'}
              </div>
              <div className={styles.detailHeaderMeta}>
                <h2 className={styles.detailTitle}>{selectedDetailOp.title || selectedDetailOp.role || selectedDetailOp.name}</h2>
                <span className={styles.detailHost}>{selectedDetailOp.host || selectedDetailOp.company || selectedDetailOp.provider}</span>
                <div className={styles.detailPillRow}>
                  <span className={`${styles.opPill} ${styles.opPillPrimary}`}>📍 {selectedDetailOp.locationText}</span>
                  <span className={styles.opPill}>👥 {selectedDetailOp.teamSize}</span>
                  <span className={styles.opPill} style={{ border: '1px solid rgba(99,102,241,0.3)', color: 'var(--primary-bright)' }}>🏷️ Portal: {selectedDetailOp.platform}</span>
                </div>
              </div>
            </div>

            {/* Scrollable Layout Body */}
            <div className={styles.detailBodyScroll}>
              {/* Left Column: Details about the Hackathon / Internship */}
              <div className={styles.detailLeftContent}>
                <div className={styles.detailSection}>
                  <h3 className={styles.detailSectionTitle}>All that you need to know about {selectedDetailOp.title || selectedDetailOp.role || selectedDetailOp.name}</h3>
                  <p className={styles.detailSectionBody}>
                    {selectedDetailOp.aboutText || selectedDetailOp.description}
                  </p>
                </div>

                {/* Conditional rendering for Event tracks */}
                {selectedDetailOp.tracks && selectedDetailOp.tracks.length > 0 && (
                  <div className={styles.detailSection}>
                    <h3 className={styles.detailSectionTitle}>
                      {selectedDetailType === 'internship' ? 'Curriculum Modules' : 'Event Tracks'}
                    </h3>
                    <ul className={styles.bulletList}>
                      {selectedDetailOp.tracks.map((track: string, idx: number) => (
                        <li key={idx} className={styles.bulletItem}>{track}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Conditional rendering for Rewards & benefits */}
                {selectedDetailOp.benefits && selectedDetailOp.benefits.length > 0 && (
                  <div className={styles.detailSection}>
                    <h3 className={styles.detailSectionTitle}>Rewards & Benefits</h3>
                    <ul className={styles.bulletList}>
                      {selectedDetailOp.benefits.map((benefit: string, idx: number) => (
                        <li key={idx} className={styles.bulletItem}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Domicile eligibility for Scholarships */}
                {selectedDetailType === 'scholarship' && selectedDetailOp.eligibility && (
                  <div className={styles.detailSection}>
                    <h3 className={styles.detailSectionTitle}>Eligibility Constraints</h3>
                    <div className={styles.detailSectionBody} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <div>Social Categories: <strong>{selectedDetailOp.eligibility.categories.join(', ')}</strong></div>
                      <div>Domicile States: <strong>{selectedDetailOp.eligibility.states.join(', ')}</strong></div>
                      <div>Maximum Income Threshold: <strong>₹{selectedDetailOp.eligibility.incomeLimit.toLocaleString('en-IN')} / year</strong></div>
                      <div>Academic Degrees: <strong>{selectedDetailOp.eligibility.degrees.join(', ')}</strong></div>
                      <div>Study Years: <strong>{selectedDetailOp.eligibility.years.join(', ')}</strong></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Sticky Widget */}
              <div className={styles.detailRightSidebar}>
                <div className={styles.stickyActionWidget}>
                  <div className={styles.countdownHeader}>
                    <span style={{ fontSize: '0.85rem', color: '#9ca3af', fontWeight: '500' }}>Schedule Status</span>
                    <span className={styles.countdownDays}>
                      {selectedDetailOp.isApplied ? 'Enrolled' : 'Open'}
                    </span>
                  </div>

                  <div className={styles.priceLabel}>
                    {selectedDetailType === 'scholarship' ? 'Eligible Grant' : 'Registration Fee'}
                    <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', marginTop: '0.25rem' }}>
                      {selectedDetailType === 'scholarship' ? selectedDetailOp.amount : (selectedDetailOp.fee === 0 ? 'Free' : `₹${selectedDetailOp.fee}`)}
                    </div>
                  </div>

                  {/* Verification Pill */}
                  <div className={styles.eligibilityPill}>
                    <span className={styles.eligibilityTitle}>🟢 You're Eligible</span>
                    <span className={styles.eligibilitySub}>{profile.name} ({profile.email})</span>
                  </div>

                  {/* Dynamic action button */}
                  {selectedDetailOp.isApplied ? (
                    <button className={`${styles.registerPrimaryBtn} ${styles.registerPrimaryBtnApplied}`} disabled>
                      ✓ Registered & Applied
                    </button>
                  ) : (
                    <button className={styles.registerPrimaryBtn} onClick={handleRegisterFromDetails}>
                      Register Now
                    </button>
                  )}

                  <div className={styles.registeredStats}>
                    👤 <strong>{selectedDetailOp.registeredCount.toLocaleString()}</strong> candidates registered
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
