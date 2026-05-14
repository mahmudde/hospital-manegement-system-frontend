"use client";

import { CalendarCheck, Clock, MoreVertical, Video } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminAppointments, useUpdateAppointmentStatus } from "../hooks";

export function AdminAppointmentsTable() {
  const { data: appointments, isLoading, isError } = useAdminAppointments();
  const updateStatus = useUpdateAppointmentStatus();

  const handleStatusUpdate = (appointmentId: string, status: string) => {
    toast.promise(updateStatus.mutateAsync({ appointmentId, status }), {
      loading: `Updating appointment to ${status.toLowerCase()}...`,
      success: "Appointment status updated successfully.",
      error: "Failed to update appointment status."
    });
  };

  if (isLoading) {
    return <div className="space-y-4">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-muted" />)}</div>;
  }

  if (isError) {
    return <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-8 text-center text-destructive">Unable to load appointments.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform appointments</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Appointment</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">#{item.id.slice(-6).toUpperCase()}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {item.consultationType === "ONLINE" ? <Video className="h-4 w-4 text-primary" /> : <CalendarCheck className="h-4 w-4 text-secondary" />}
                    {item.consultationType.replace("_", " ")}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    {new Date(item.scheduledAt).toLocaleString()}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={item.status === "CONFIRMED" ? "default" : item.status === "PENDING" ? "outline" : "secondary"}>
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={item.paymentStatus === "PAID" ? "outline" : "secondary"}>
                    {item.paymentStatus}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleStatusUpdate(item.id, "CONFIRMED")}>Confirm</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusUpdate(item.id, "COMPLETED")}>Complete</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => handleStatusUpdate(item.id, "CANCELLED")}>Cancel</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
