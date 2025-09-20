import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { machines } from "@/lib/data"
import Link from "next/link"

const statusVariants: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  Running: "default",
  Idle: "secondary",
  Maintenance: "outline",
  Error: "destructive",
};

export default function MachineOverviewTable() {
  return (
    <div className="max-h-[300px] overflow-y-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Machine</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">OEE</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {machines.map(machine => (
            <TableRow key={machine.id}>
              <TableCell>
                <Link href="#" className="font-medium hover:underline">{machine.name}</Link>
              </TableCell>
              <TableCell>{machine.type}</TableCell>
              <TableCell>
                <Badge variant={statusVariants[machine.status] || "secondary"}>{machine.status}</Badge>
              </TableCell>
              <TableCell className="text-right">{(machine.oee.overall * 100).toFixed(1)}%</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
