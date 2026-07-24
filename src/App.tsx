import type { ReactNode } from "react";
import {
  M3Avatar,
  M3Button,
  M3Card,
  M3Chip,
  M3List,
  M3ListItem,
  M3Provider,
  M3Typography,
} from "m3r";
import {
  IoMdBusiness,
  IoMdLink,
  IoMdPhonePortrait,
} from "react-icons/io";
import {
  MdInfoOutline,
  MdKeyboardArrowRight,
  MdOutlineEmail,
  MdOutlineFax,
  MdOutlineFileUpload,
  MdOutlineGroupWork,
  MdOutlineLocalPhone,
  MdOutlineSchool,
  MdOutlineWorkOutline,
  MdPersonOutline,
} from "react-icons/md";
import "./App.css";

const assets = {
  banner:
    "https://api.builder.io/api/v1/image/assets/TEMP/5db7fd19dec3a699b8b82872de57b401463691e7?width=3440",
  profile:
    "https://api.builder.io/api/v1/image/assets/TEMP/b0c4599176701b22d4a3bd25aff87183184d8003?width=360",
  company:
    "https://api.builder.io/api/v1/image/assets/TEMP/3497862eb277989c4aab1490c8cd8342cf005038?width=198",
  microsoft:
    "https://api.builder.io/api/v1/image/assets/TEMP/e4839e99d43d9fb113e5167ce62e51fa07b56431?width=160",
  linkedin:
    "https://api.builder.io/api/v1/image/assets/TEMP/cfdfdbab58b03360fc65094dd449dc5eb12ac08a?width=84",
  instagram:
    "https://api.builder.io/api/v1/image/assets/TEMP/e173de94f8d25649e25b465b3da21d7aa292a06c?width=84",
  pattern:
    "https://api.builder.io/api/v1/image/assets/TEMP/b3014c3e990ab153d9191d3e3a6ed4e31648f9e4?width=538",
};

const experienceDescription =
  "Leading the design of the next-generation NFC ecosystem. Spearheaded the redesign of the mobile application resulting in a 40% increase in user engagement. Managing a team of 4 junior designers.";

function SectionHeading({ icon: Icon, children }: { icon: typeof MdInfoOutline; children: string }) {
  return (
    <div className="section-heading">
      <Icon aria-hidden="true" />
      <M3Typography variant="titleLarge" component="h2" color="primary">
        {children}
      </M3Typography>
    </div>
  );
}

function ProfileCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <M3Card variant="elevated" className={`profile-card ${className}`}>{children}</M3Card>;
}

function ContactChannels() {
  const contacts = [
    { icon: MdOutlineEmail, label: "E-Mail Address", value: "olivia.wilson@microsoft.com" },
    { icon: IoMdPhonePortrait, label: "Mobile Number", value: "+971 50 123 1234" },
    { icon: MdOutlineLocalPhone, label: "Office Phone", value: "+971 02 123 1234" },
    { icon: MdOutlineFax, label: "Fax", value: "+971 02 123 1234" },
  ];

  return (
    <ProfileCard>
      <SectionHeading icon={MdOutlineGroupWork}>Contact Channels</SectionHeading>
      <M3List className="detail-list">
        {contacts.map(({ icon: Icon, label, value }, index) => (
          <M3ListItem
            key={label}
            leadingComponent={<span className="contact-icon"><Icon /></span>}
            title={label}
            subtitle={value}
            divider={index < contacts.length - 1}
          />
        ))}
      </M3List>
    </ProfileCard>
  );
}

function Socials() {
  return (
    <ProfileCard>
      <SectionHeading icon={IoMdLink}>Socials</SectionHeading>
      <M3List className="detail-list social-list">
        <M3ListItem leadingImage={assets.linkedin} imageAlt="LinkedIn" title="LinkedIn" subtitle="@username" trailingIcon={MdKeyboardArrowRight} divider />
        <M3ListItem leadingImage={assets.instagram} imageAlt="Instagram" title="Instagram" subtitle="@username" trailingIcon={MdKeyboardArrowRight} />
      </M3List>
    </ProfileCard>
  );
}

function ExperienceItem() {
  return (
    <article className="experience-item">
      <img className="company-logo" src={assets.microsoft} alt="Microsoft logo" />
      <div className="experience-copy">
        <div className="experience-title-row">
          <div>
            <M3Typography variant="titleMedium" component="h3" color="primary" emphasized>Senior Dev-Ops Engineer</M3Typography>
            <M3Typography variant="bodyMedium" component="p">Microsoft CROP.</M3Typography>
          </div>
          <M3Chip label="2020 - Present" variant="outlined" />
        </div>
        <M3Typography variant="bodyMedium" component="p" className="muted-copy">{experienceDescription} {experienceDescription}</M3Typography>
      </div>
    </article>
  );
}

function EducationItem({ school }: { school: string }) {
  return (
    <article className="education-item">
      <div className="experience-title-row">
        <div>
          <M3Typography variant="titleMedium" component="h3" color="primary" emphasized>Senior Dev-Ops Engineer</M3Typography>
          <M3Typography variant="bodyMedium" component="p">{school}</M3Typography>
        </div>
        <M3Chip label="2020 - Present" variant="outlined" />
      </div>
      <M3Typography variant="bodyMedium" component="p" className="muted-copy">{experienceDescription}</M3Typography>
    </article>
  );
}

function App() {
  return (
    <M3Provider color="#7C580D" mode="light">
      <main className="profile-page">
        <img className="pattern-decoration" src={assets.pattern} alt="" />
        <header className="profile-header">
          <img className="banner-image" src={assets.banner} alt="Olivia Wilson profile banner" />
          <div className="profile-identity">
            <M3Avatar img={assets.profile} avatarAlt="Olivia Wilson" className="profile-avatar" />
            <M3Typography variant="titleLarge" component="p">Olivia Wilson</M3Typography>
          </div>
        </header>

        <div className="header-spacer" />
        <nav className="profile-actions" aria-label="Profile actions">
          <M3Button variant="filled" size="small" className="primary-action"><MdPersonOutline />Add To Connections</M3Button>
          <M3Button variant="filled" size="small" className="secondary-action"><MdOutlineFileUpload />Export VCard</M3Button>
        </nav>

        <div className="profile-content">
          <aside className="left-column">
            <ProfileCard>
              <SectionHeading icon={MdInfoOutline}>Executive Summary</SectionHeading>
              <M3Typography variant="bodyLarge" component="p">I help people land amazing jobs without applying online. Need help with your job search let us talk.</M3Typography>
              <M3Typography variant="bodyLarge" component="p" color="onSurfaceVariant">Abu Dhabi, United Arab Emirates.</M3Typography>
            </ProfileCard>
            <ProfileCard>
              <SectionHeading icon={IoMdBusiness}>Current Role</SectionHeading>
              <div className="current-role">
                <img className="role-logo" src={assets.company} alt="Microsoft logo" />
                <div>
                  <M3Typography variant="titleLarge" component="h3">Microsoft</M3Typography>
                  <M3Typography variant="bodyLarge" component="p">Senior Dev-Ops Engineer</M3Typography>
                  <a className="website-link" href="https://www.microsoft.com" target="_blank" rel="noreferrer">↗ <span>Visit Website</span></a>
                </div>
              </div>
            </ProfileCard>
            <ContactChannels />
            <Socials />
          </aside>

          <section className="center-column">
            <div className="stats-grid">
              {[['1.5k', 'Total Taps'], ['320', 'Contacts'], ['2.1k', 'Profile Visits'], ['92%', 'Retention']].map(([value, label]) => (
                <ProfileCard className="stat-card" key={label}>
                  <M3Typography variant="titleLarge" component="strong" color="primary">{value}</M3Typography>
                  <M3Typography variant="bodyLarge" component="span" color="onSecondaryContainer">{label}</M3Typography>
                </ProfileCard>
              ))}
            </div>
            <ProfileCard className="experience-card">
              <SectionHeading icon={MdOutlineWorkOutline}>Professional Experience</SectionHeading>
              <ExperienceItem />
              <ExperienceItem />
            </ProfileCard>
          </section>

          <aside className="right-column">
            <ProfileCard className="education-card">
              <SectionHeading icon={MdOutlineSchool}>Education</SectionHeading>
              <EducationItem school="Abu Dhabi University" />
              <EducationItem school="Whatever High School" />
            </ProfileCard>
          </aside>
        </div>
      </main>
    </M3Provider>
  );
}

export default App;
