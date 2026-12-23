import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Droplet, Mail, MapPin, Phone, User } from "lucide-react";

function Row({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex gap-3 border-b border-dashed border-border py-3 last:border-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-olive/70" />
      <div>
        <p className="font-heading text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink/40">
          {label}
        </p>
        <p className="mt-0.5 font-bengali text-[14px] leading-relaxed text-ink/80">{value}</p>
      </div>
    </div>
  );
}

export default function MemberProfileDialog({ member, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-xl gap-0 overflow-y-auto rounded-2xl border-border p-0">
        {member && (
          <>
            <div className="flex items-start gap-4 border-b border-border bg-olive-tint px-6 py-6">
              <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-olive font-bengali text-xl font-bold text-white">
                {member.name.slice(0, 1)}
              </span>
              <div className="min-w-0">
                <DialogHeader className="space-y-1 text-left">
                  <DialogTitle className="font-bengali text-[20px] font-bold leading-snug text-ink">
                    {member.name}
                  </DialogTitle>
                  <DialogDescription className="font-bengali text-[13px] text-ink/60">
                    {member.dept} · {member.role}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge className="rounded-full bg-white/80 text-[11px] font-semibold text-olive hover:bg-white">
                    <Droplet className="mr-1 h-3 w-3" /> {member.blood}
                  </Badge>
                  <Badge className="rounded-full bg-white/80 text-[11px] font-semibold text-ink/60 hover:bg-white">
                    DOB {member.dob}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="px-6 py-3">
              <Row icon={User} label="Profession" value={member.profession} />
              <Row icon={MapPin} label="Address" value={member.address} />
              <Row icon={Phone} label="Mobile" value={member.mobile} />
              <Row icon={Mail} label="Email" value={member.email} />
              <Row icon={User} label="Spouse" value={member.spouse} />
              <Row icon={User} label="Children" value={member.children} />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}