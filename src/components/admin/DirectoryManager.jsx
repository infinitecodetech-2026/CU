import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyNote, PanelCard, TextField } from "@/components/admin/AdminUi";
import { useData } from "@/lib/store";

const EMPTY = {
  name: "",
  dept: "",
  role: "সদস্য",
  dob: "",
  profession: "",
  address: "",
  blood: "",
  mobile: "",
  email: "",
  spouse: "",
  children: "",
};

export default function DirectoryManager() {
  const { data, addMember, deleteMember } = useData();
  const [form, setForm] = useState(EMPTY);
  const [query, setQuery] = useState("");
  const set = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return data.members;
    return data.members.filter((member) =>
      [member.name, member.dept, member.mobile, member.profession]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(term))
    );
  }, [data.members, query]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      toast.error("A member needs a name.");
      return;
    }
    addMember({
      name: form.name.trim(),
      dept: form.dept.trim(),
      role: form.role.trim() || "সদস্য",
      dob: form.dob.trim(),
      profession: form.profession.trim(),
      address: form.address.trim(),
      blood: form.blood.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      spouse: form.spouse.trim(),
      children: form.children.trim(),
    });
    setForm(EMPTY);
    toast.success("Member added to the directory.");
  };

  return (
    <div className="space-y-5">
      <PanelCard title="Add a member" description="New members appear in the public directory immediately.">
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <TextField label="Name (Bengali)" value={form.name} onChange={set("name")} placeholder="বন্ধুর নাম" required />
          <TextField label="Department" value={form.dept} onChange={set("dept")} placeholder="অ্যাকাউন্টিং" />
          <TextField label="Role / designation" value={form.role} onChange={set("role")} placeholder="সদস্য" />
          <TextField label="Date of birth" value={form.dob} onChange={set("dob")} placeholder="১০/০৪/১৯৬৫ খ্রি." />
          <TextField label="Blood group" value={form.blood} onChange={set("blood")} placeholder="O+" />
          <TextField label="Mobile" value={form.mobile} onChange={set("mobile")} placeholder="০১৮১৩-১৭৪১৫০" />
          <TextField label="Email" value={form.email} onChange={set("email")} placeholder="name@email.com" />
          <TextField label="Profession" value={form.profession} onChange={set("profession")} placeholder="পেশা" />
          <TextField label="Address" value={form.address} onChange={set("address")} placeholder="ঠিকানা" />
          <TextField label="Spouse" value={form.spouse} onChange={set("spouse")} placeholder="স্বামী / স্ত্রী" />
          <TextField label="Children" value={form.children} onChange={set("children")} placeholder="সন্তানদের নাম" />
          <div className="flex items-end">
            <Button type="submit" className="h-10 w-full rounded-lg bg-olive text-[12.5px] font-semibold hover:bg-olive-dark">
              Add to directory
            </Button>
          </div>
        </form>
      </PanelCard>

      <PanelCard
        title="Directory members"
        description="Delete an entry if a friend asks to be removed."
        action={
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/35" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search members"
              className="h-9 pl-9 text-[12.5px]"
              aria-label="Search directory"
            />
          </div>
        }
      >
        {filtered.length === 0 ? (
          <EmptyNote>No members match that search.</EmptyNote>
        ) : (
          <div className="space-y-2">
            {filtered.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 rounded-xl border border-[#E1E6D6] px-3 py-2.5"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-olive-soft font-bengali text-[13px] font-bold text-olive">
                  {member.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bengali text-[13px] font-semibold text-ink">{member.name}</p>
                  <p className="font-bengali text-[11.5px] text-ink/45">
                    {member.dept} · {member.blood} · {member.mobile}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteMember(member.id);
                    toast.success("Member removed from the directory.");
                  }}
                  aria-label={`Delete ${member.name}`}
                  className="rounded-md p-1.5 text-ink/40 transition hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </PanelCard>
    </div>
  );
}