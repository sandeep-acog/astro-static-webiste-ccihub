import AnnouncementsSection from "./AnnouncementsSection";
import DashboardFrame from "./DashboardFrame";
import EmployeesSection from "./EmployeesSection";
import EventsSection from "./EventsSection";
import PollsSection from "./PollsSection";

type DashboardSection = "employees" | "announcements" | "events" | "polls";

type DashboardAppProps = {
  section: DashboardSection;
};

// Section title map
const sectionTitleMap: Record<DashboardSection, string> = {
  employees: "Employee Management",
  announcements: "Announcement Management",
  events: "Upcoming Events",
  polls: "Poll of the Day",
};

const DashboardApp = ({ section }: DashboardAppProps) => {
  // function to render the appropriate section based on the current section prop
  const renderSection = () => {
    if (section === "employees") {
      return <EmployeesSection />;
    }

    if (section === "announcements") {
      return <AnnouncementsSection />;
    }

    if (section === "events") {
      return <EventsSection />;
    }

    return <PollsSection />;
  };

  return (
    <DashboardFrame title={sectionTitleMap[section]} section={section}>
      {renderSection()}
    </DashboardFrame>
  );
};

export default DashboardApp;
