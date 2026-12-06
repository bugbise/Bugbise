import {
  BarChart3,
  BookOpen,
  Box,
  BriefcaseBusiness,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/contexts/ThemeContext";

const nav = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Leads", icon: Inbox },
  { label: "Services", icon: BriefcaseBusiness },
  { label: "Products", icon: Box },
  { label: "Projects", icon: FileText },
  { label: "Blog", icon: BookOpen },
  { label: "Analytics", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export default function Admin() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const leads = trpc.leads.list.useQuery(undefined, {
    enabled: Boolean(user?.role === "admin"),
  });
  const stats = [
    { label: "Total leads", value: leads.data?.length ?? 24, delta: "+18%" },
    {
      label: "New inquiries",
      value: leads.data?.filter(lead => lead.status === "NEW").length ?? 8,
      delta: "+4",
    },
    {
      label: "Qualified",
      value:
        leads.data?.filter(lead => lead.status === "QUALIFIED").length ?? 6,
      delta: "+12%",
    },
    { label: "Active projects", value: 12, delta: "+2" },
  ];

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#e8e8e3] text-xs uppercase tracking-[.18em] text-black/50">
        Loading workspace…
      </div>
    );
  if (!user)
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#e8e8e3] px-5 text-[#171717]">
        <div className="w-full max-w-md border border-black/20 bg-[#f4f4ef] p-8 md:p-12">
          <div className="eyebrow mb-5">BUGBISE / Private workspace</div>
          <h1 className="text-4xl font-semibold tracking-[-.06em]">
            Admin access.
          </h1>
          <p className="body-copy mt-4">
            Admin sign-in is currently unavailable. Public inquiries can still
            be submitted through the contact form.
          </p>
        </div>
      </div>
    );
  if (user.role !== "admin")
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#e8e8e3] px-5 text-[#171717]">
        <div className="w-full max-w-md border border-black/20 bg-[#f4f4ef] p-8 md:p-12">
          <div className="eyebrow mb-5">BUGBISE / Access denied</div>
          <h1 className="text-4xl font-semibold tracking-[-.06em]">
            Not authorised.
          </h1>
          <p className="body-copy mt-4">
            Your account is signed in, but it does not have admin permissions.
          </p>
          <button
            onClick={() => logout()}
            className="mt-8 border border-black/25 px-5 py-3 text-[10px] font-bold uppercase tracking-[.15em] text-black/70"
          >
            Sign out
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f1f0eb] text-[#151515]">
      <aside
        className={`fixed bottom-0 left-0 top-0 z-40 w-64 border-r border-black/10 bg-[#f4f4ef] p-6 text-[#171717] transition-transform md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <BrandLogo variant="stacked" />
          <button className="md:hidden" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="eyebrow mt-12">Control room / 01</div>
        <nav className="mt-6 grid gap-1">
          {nav.map(({ label, icon: Icon }, index) => (
            <button
              key={label}
              className={`flex items-center gap-3 px-3 py-3 text-left text-xs transition ${index === 0 ? "bg-[#d7b873] text-black" : "text-black/55 hover:bg-black/5 hover:text-[#171717]"}`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => logout()}
          className="absolute bottom-7 left-6 flex items-center gap-3 text-xs text-black/45 hover:text-[#d7b873]"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </aside>
      <main className="min-h-screen md:pl-64">
        <header className="flex h-20 items-center justify-between border-b border-black/10 bg-[#f1f0eb] px-5 md:px-10">
          <button className="md:hidden" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="hidden md:block">
            <span className="font-mono text-[10px] uppercase tracking-[.14em] text-black/40">
              Monday, 21 September 2026
            </span>
            <h1 className="mt-1 text-xl font-semibold tracking-[-.04em]">
              Good morning, {user.name?.split(" ")[0] || "Admin"}.
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle className="text-[#171717] dark:text-[#f2f0e9]" />
            <div className="flex h-8 w-8 items-center justify-center bg-[#d7b873] text-xs font-bold text-black">
              {(user.name || "A").charAt(0)}
            </div>
            <span className="hidden text-xs font-semibold sm:block">
              {user.name || "Admin"}
            </span>
          </div>
        </header>
        <div className="p-5 md:p-10">
          <div className="mb-8 md:hidden">
            <span className="font-mono text-[10px] uppercase tracking-[.14em] text-black/40">
              Control room
            </span>
            <h1 className="mt-1 text-2xl font-semibold tracking-[-.04em]">
              Good morning.
            </h1>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(stat => (
              <div
                key={stat.label}
                className="border border-black/10 bg-white p-5"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs text-black/50">{stat.label}</span>
                  <span className="font-mono text-[10px] text-emerald-700">
                    {stat.delta}
                  </span>
                </div>
                <div className="mt-8 text-4xl font-semibold tracking-[-.06em]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-8 xl:grid-cols-[1.4fr_.8fr]">
            <div className="border border-black/10 bg-white">
              <div className="flex items-center justify-between border-b border-black/10 p-5">
                <div>
                  <span className="eyebrow text-black/45">Inbox / Latest</span>
                  <h2 className="mt-2 text-xl font-semibold tracking-[-.04em]">
                    Recent inquiries
                  </h2>
                </div>
                <button className="text-[10px] font-bold uppercase tracking-[.12em] text-black/50 hover:text-black">
                  View all →
                </button>
              </div>
              <div className="divide-y divide-black/10">
                {(
                  leads.data?.slice(0, 5) || [
                    {
                      name: "Aarav Sharma",
                      company: "Northstar",
                      interestedIn: "Product Development",
                      status: "NEW",
                    },
                    {
                      name: "Priya Kapoor",
                      company: "Aura House",
                      interestedIn: "Branding",
                      status: "QUALIFIED",
                    },
                    {
                      name: "Kabir Singh",
                      company: "Morrow",
                      interestedIn: "Digital Marketing",
                      status: "CONTACTED",
                    },
                  ]
                ).map((lead, i) => (
                  <div
                    key={`${lead.name}-${i}`}
                    className="flex items-center justify-between gap-4 p-5"
                  >
                    <div>
                      <div className="text-sm font-semibold">{lead.name}</div>
                      <div className="mt-1 text-xs text-black/45">
                        {lead.company || "Independent"} · {lead.interestedIn}
                      </div>
                    </div>
                    <span className="border border-black/15 px-2 py-1 font-mono text-[9px] text-black/55">
                      {lead.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-black/10 bg-[#f4f4ef] p-6 text-[#171717]">
              <span className="eyebrow">Content health</span>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-.05em]">
                Keep the signal fresh.
              </h2>
              <p className="mt-3 text-sm leading-6 text-black/45">
                Your public site is seeded with demo content. Replace it with
                real stories, products and proof points as you grow.
              </p>
              <div className="mt-10 space-y-4">
                {[
                  { label: "Published projects", value: 6 },
                  { label: "Live products", value: 1 },
                  { label: "Journal posts", value: 3 },
                ].map(item => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between border-b border-black/15 pb-4 text-sm"
                  >
                    <span className="text-black/55">{item.label}</span>
                    <span className="text-[#d7b873]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
