import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { roles } from '@/lib/data';

export default function RolesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Roles and Responsibilities</CardTitle>
                <CardDescription>
                    An overview of roles and their key responsibilities in the fleet management system.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Role</TableHead>
                            <TableHead>Responsibilities</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {roles.map((role) => (
                            <TableRow key={role.id}>
                                <TableCell className="font-medium whitespace-nowrap">{role.role}</TableCell>
                                <TableCell>
                                    <ul className="list-disc space-y-1 pl-4">
                                        {role.responsibilities.map((responsibility, index) => (
                                            <li key={index}>{responsibility}</li>
                                        ))}
                                    </ul>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
