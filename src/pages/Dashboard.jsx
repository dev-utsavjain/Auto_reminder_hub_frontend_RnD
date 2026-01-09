import StatCard from "../components/cards/StatCard";
import TaskList from "../components/tasks/TaskList";
import TeamMemberCard from "../components/cards/TeamMemberCard";

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <section className="grid md:grid-cols-3 gap-6">
        <StatCard title="Pending Tasks" value={12} icon="task_alt" />
        <StatCard title="Follow-ups Needed" value={5} icon="mark_chat_unread" />
        <StatCard title="Scheduled Events" value={3} icon="schedule" />
      </section>

      <TaskList />
      
      <section>
        <h3 className="text-lg font-bold mb-4">Team Members</h3>
        <TeamMemberCard name="Alex Morgan" role="Product Manager" />
      </section>
    </div>
  );
}
