import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  FolderKanban,
  Globe2,
  Inbox,
  Mail,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  StatCard,
  tableClasses,
} from "@/components/admin/admin-ui";
import {
  getDashboardStats,
  getEnquiries,
  getRecentActivity,
} from "@/lib/data";
import { enquiryTypes } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const typeLabels: Record<string, string> = Object.fromEntries(
  enquiryTypes.map((t) => [t.value, t.label]),
);

export default async function AdminDashboardPage() {
  const [stats, recentEnquiries, activity] = await Promise.all([
    getDashboardStats(),
    getEnquiries({ limit: 6 }),
    getRecentActivity(8),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description="A snapshot of enquiries, properties, projects and recent activity."
        actions={
          <>
            <Link
              href="/admin/properties/new"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-brand-blue"
            >
              <Plus className="h-4 w-4" /> Property
            </Link>
            <Link
              href="/admin/projects/new"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              <Plus className="h-4 w-4" /> Project
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Total enquiries"
          value={stats.totalEnquiries}
          icon={Inbox}
          accent="blue"
          href="/admin/enquiries"
        />
        <StatCard
          label="New enquiries"
          value={stats.newEnquiries}
          icon={Sparkles}
          accent="gold"
          hint="Awaiting first contact"
          href="/admin/enquiries?status=new"
        />
        <StatCard
          label="Export enquiries"
          value={stats.exportEnquiries}
          icon={Globe2}
          accent="navy"
          href="/admin/enquiries?type=export"
        />
        <StatCard
          label="Real estate enquiries"
          value={stats.realEstateEnquiries}
          icon={Building2}
          accent="emerald"
          href="/admin/enquiries?type=property"
        />
        <StatCard
          label="Total properties"
          value={stats.totalProperties}
          icon={Building2}
          accent="blue"
          href="/admin/properties"
        />
        <StatCard
          label="Active projects"
          value={stats.activeProjects}
          icon={FolderKanban}
          accent="navy"
          hint="Published developments"
          href="/admin/projects"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className={tableClasses.wrap}>
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Recent enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-navy"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentEnquiries.length ? (
            <div className="overflow-x-auto">
              <table className={tableClasses.table}>
                <thead className={tableClasses.thead}>
                  <tr>
                    <th className={tableClasses.th}>Name</th>
                    <th className={tableClasses.th}>Type</th>
                    <th className={tableClasses.th}>Status</th>
                    <th className={tableClasses.th}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEnquiries.map((enquiry) => (
                    <tr key={enquiry.id} className={tableClasses.row}>
                      <td className={tableClasses.td}>
                        <Link
                          href={`/admin/enquiries/${enquiry.id}`}
                          className="font-semibold text-navy hover:text-brand-blue"
                        >
                          {enquiry.fullName}
                        </Link>
                        <p className="text-xs text-ink/45">{enquiry.email}</p>
                      </td>
                      <td className={tableClasses.td}>
                        {typeLabels[enquiry.type] ?? enquiry.type}
                      </td>
                      <td className={tableClasses.td}>
                        <Badge status={enquiry.status} />
                      </td>
                      <td className={tableClasses.td}>
                        {formatDate(enquiry.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-sm text-ink/50">
              No enquiries yet. New enquiries will appear here.
            </div>
          )}
        </div>

        <div className="rounded-xl2 border border-line bg-white">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <Activity className="h-4 w-4 text-brand-blue" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Recent activity
            </h2>
          </div>
          {activity.length ? (
            <ul className="divide-y divide-line">
              {activity.map((item) => (
                <li key={item.id} className="flex items-start gap-3 px-4 py-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <div>
                    <p className="text-sm font-medium text-navy">
                      {item.action.replace(/[._]/g, " ")}
                    </p>
                    <p className="text-xs text-ink/45">
                      {item.actorEmail} · {formatDate(item.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-sm text-ink/50">
              Activity will be recorded as your team manages the site.
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          {
            href: "/admin/enquiries",
            icon: Inbox,
            title: "Manage enquiries",
            body: "Review, filter and follow up on enquiries.",
          },
          {
            href: "/admin/properties/new",
            icon: Building2,
            title: "Add a property",
            body: "Publish a new property or land listing.",
          },
          {
            href: "/admin/settings",
            icon: Mail,
            title: "Site settings",
            body: "Update contact details and social links.",
          },
        ].map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-xl2 border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-card"
          >
            <card.icon className="h-5 w-5 text-brand-blue" />
            <p className="mt-3 text-sm font-semibold text-navy">{card.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/55">
              {card.body}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
