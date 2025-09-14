'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useRole } from '@/context/role-context';
import type { RoleType } from '@/lib/types';

export function RoleSelector() {
  const { role, setRole } = useRole();

  const handleRoleChange = (value: string) => {
    setRole(value as RoleType);
  };

  return (
    <Select value={role} onValueChange={handleRoleChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a role" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="manager">Manager</SelectItem>
        <SelectItem value="admin">Admin</SelectItem>
        <SelectItem value="mechanic">Mechanic</SelectItem>
        <SelectItem value="driver">Driver</SelectItem>
      </SelectContent>
    </Select>
  );
}
