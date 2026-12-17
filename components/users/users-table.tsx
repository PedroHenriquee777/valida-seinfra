import { Eye, Pencil, Users } from "lucide-react";

import { RowActionButton } from "@/components/shared/row-action-button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserStatusBadge } from "@/components/users/user-status-badge";
import { formatDate } from "@/lib/formatters";
import { USER_ROLE_LABEL } from "@/lib/users";
import { cn } from "@/lib/utils";
import type { UserRecord } from "@/types/user";

type UsersTableProps = {
  items: UserRecord[];
};

const TITLE_ID = "users-list-title";

const HEAD_CLASS = "h-12 px-4 text-center font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-12 px-4 text-center break-words whitespace-normal";

const ACTIONS = [
  { label: "Editar", icon: Pencil },
  { label: "Visualizar", icon: Eye },
] as const;

function UserActions({ user, className }: { user: UserRecord; className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      {ACTIONS.map(({ label, icon }) => (
        // TEMPORÁRIO: levar para as telas do usuário quando elas existirem.
        <RowActionButton
          key={label}
          icon={icon}
          title={label}
          label={`${label} usuário ${user.name}`}
        />
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <Users aria-hidden className="size-10 text-muted-foreground" />
      <p className="font-bold text-primary">Nenhum usuário encontrado</p>
      <p className="text-sm text-muted-foreground">
        Tente ajustar a busca ou os filtros.
      </p>
    </div>
  );
}

export function UsersTable({ items }: UsersTableProps) {
  const hasItems = items.length > 0;

  return (
    <section
      aria-labelledby={TITLE_ID}
      className={cn(
        hasItems &&
          "md:overflow-hidden md:rounded-lg md:border md:border-card-border md:bg-card",
      )}
    >
      <h2
        id={TITLE_ID}
        className={cn(
          "mb-3 text-base font-bold text-gray-800",
          hasItems && "md:mb-0 md:px-4 md:pt-4",
        )}
      >
        Usuários
      </h2>

      {hasItems ? (
        <>
          <div className="hidden md:block">
            <Table aria-labelledby={TITLE_ID}>
              <TableHeader>
                <TableRow className="border-row-divider hover:bg-transparent">
                  <TableHead className={cn(HEAD_CLASS, "text-left")}>Usuário</TableHead>
                  <TableHead className={HEAD_CLASS}>Perfil</TableHead>
                  <TableHead className={HEAD_CLASS}>Último acesso</TableHead>
                  <TableHead className={HEAD_CLASS}>Status</TableHead>
                  <TableHead className={HEAD_CLASS}>Ações</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((user) => (
                  <TableRow
                    key={user.id}
                    className="border-row-divider hover:bg-table-header/50"
                  >
                    <TableCell
                      className={cn(CELL_CLASS, "text-left font-bold text-foreground")}
                    >
                      {user.name}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {USER_ROLE_LABEL[user.role]}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {formatDate(user.lastAccessAt)}
                    </TableCell>
                    <TableCell className={CELL_CLASS}>
                      <UserStatusBadge status={user.status} />
                    </TableCell>
                    <TableCell className={CELL_CLASS}>
                      <UserActions user={user} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((user) => (
              <li key={user.id} className="rounded-lg border border-card-border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 break-words font-bold text-primary">{user.name}</p>
                  <UserStatusBadge status={user.status} />
                </div>

                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Perfil</dt>
                  <dd className="text-gray-800">{USER_ROLE_LABEL[user.role]}</dd>

                  <dt className="text-muted-foreground">Último acesso</dt>
                  <dd className="text-gray-800">{formatDate(user.lastAccessAt)}</dd>
                </dl>

                <UserActions user={user} className="mt-4 justify-start" />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
