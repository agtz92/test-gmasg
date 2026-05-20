import { SectionHeader } from "@/components/SectionHeader";
import { Callout } from "@/components/Callout";
import { DiagListItem } from "@/components/DiagItem";
import type { RolesSection as RolesData, Role } from "@/lib/types";

function RoleCard({ role }: { role: Role }) {
  return (
    <div className={`role-card ${role.color}`}>
      <div className={`role-name ${role.color}`}>{role.name}</div>
      <div className="role-title">{role.title}</div>
      {role.domains.map((dom, i) => (
        <div key={i}>
          <div className={`role-domain ${role.color}`}>{dom.name}</div>
          <ul className="role-items">
            {dom.responsibilities.map((r, j) => (
              <li key={j}>{r}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function RolesSection({ data }: { data: RolesData }) {
  return (
    <>
      <SectionHeader
        number={data.number}
        label={data.label}
        title={data.title}
        subtitle={data.subtitle}
      />
      <Callout data={data.callout} />

      <div className="roles-container">
        <RoleCard role={data.roles[0]} />
        <div className="role-divider">
          <div className="role-divider-inner" />
        </div>
        <RoleCard role={data.roles[1]} />
      </div>

      <div className="shared-zone">
        <div className="shared-title">{data.sharedZone.title}</div>
        <div className="shared-items">
          {data.sharedZone.items.map((it, i) => (
            <div key={i} className="shared-item">
              <div className="shared-item-title">{it.title}</div>
              <div className="shared-item-detail">{it.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">{data.rules.title}</div>
        <div className="grid-2">
          <div>
            <ul className="diag-items">
              {data.rules.items.slice(0, Math.ceil(data.rules.items.length / 2)).map((r) => (
                <DiagListItem key={r.number} tone={r.severity} label={`Regla #${r.number}`} text={r.text} />
              ))}
            </ul>
          </div>
          <div>
            <ul className="diag-items">
              {data.rules.items.slice(Math.ceil(data.rules.items.length / 2)).map((r) => (
                <DiagListItem key={r.number} tone={r.severity} label={`Regla #${r.number}`} text={r.text} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
