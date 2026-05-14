import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Clock, FileText, Loader2, Video, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/features/auth/store";
import { createAppointment } from "../api";
import type { ConsultationType } from "../types";
import { initiateAppointmentPayment } from "@/features/payments/api";
import type { Doctor } from "@/features/doctors/types";
import { createReport } from "@/features/reports/api";
import type { ReportCategory } from "@/features/reports/types";

type ScheduleSlot = {
  id: string;
  dayOfWeek: string;
  startTime: string;
};

export function BookingPanel({ doctor }: { doctor: Doctor }) {
  const router = useRouter();
  const { session } = useAuthStore();
  const [consultationType, setConsultationType] = useState<ConsultationType>("ONLINE");
  const [availabilitySlotId, setAvailabilitySlotId] = useState("");
  const [reasonForVisit, setReasonForVisit] = useState("");
  const [symptomsSummary, setSymptomsSummary] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reportTitle, setReportTitle] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  const [reportCategory, setReportCategory] = useState<ReportCategory>("OTHER");
  const [reportFile, setReportFile] = useState<File | null>(null);

  const REPORT_CATEGORIES: { value: ReportCategory; label: string }[] = [
    { value: "BLOOD_TEST", label: "Blood Test" },
    { value: "XRAY", label: "X-Ray" },
    { value: "MRI", label: "MRI" },
    { value: "CT_SCAN", label: "CT Scan" },
    { value: "ULTRASOUND", label: "Ultrasound" },
    { value: "ECG", label: "ECG" },
    { value: "PRESCRIPTION", label: "Prescription" },
    { value: "DIAGNOSIS", label: "Diagnosis" },
    { value: "DISCHARGE_SUMMARY", label: "Discharge Summary" },
    { value: "OTHER", label: "Other" },
  ];

  const rawSlots = doctor.chambers?.[0]?.schedules ?? [];
  const hasRealSlots = rawSlots.length > 0;
  const slots: ScheduleSlot[] = hasRealSlots 
    ? (rawSlots as ScheduleSlot[])
    : [
        { id: "dummy-1", dayOfWeek: "Today", startTime: "19:00" },
        { id: "dummy-2", dayOfWeek: "Tomorrow", startTime: "11:30" },
        { id: "dummy-3", dayOfWeek: "Friday", startTime: "17:00" },
      ];

  // Reset slot selection when doctor changes
  useEffect(() => {
    setAvailabilitySlotId("");
  }, [doctor.id]);

  const handleBooking = async () => {
    if (!session?.user?.id) {
      toast.error("Please login to book an appointment.");
      return;
    }

    if (!availabilitySlotId || !reasonForVisit) {
      toast.error("Select an available slot and add the consultation reason.");
      return;
    }

    const selectedSlot = slots.find(s => s.id === availabilitySlotId);
    if (!selectedSlot) {
      toast.error("Invalid slot selected.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Upload report if file is selected
      if (reportFile) {
        if (!reportTitle) {
          toast.error("Please provide a report title when uploading a file.");
          setIsSubmitting(false);
          return;
        }

        if (!session.user.patientProfileId) {
          toast.error("Patient profile not found. Please complete your profile.");
          setIsSubmitting(false);
          return;
        }

        await createReport({
          title: reportTitle,
          description: reportDescription || undefined,
          file: reportFile,
          patientProfileId: session.user.patientProfileId,
          uploadedByUserId: session.user.id,
          reportCategory,
          sharedWithDoctorId: doctor.userId,
        });
        toast.success("Report uploaded successfully.");
      }

      const slotDate = new Date(selectedDate);
      const [hours, minutes] = selectedSlot.startTime.split(':').map(Number);
      const startAt = new Date(slotDate);
      startAt.setHours(hours, minutes, 0, 0);
      const endAt = new Date(startAt);
      endAt.setMinutes(endAt.getMinutes() + 30); // Assume 30-minute slots

      const appointment = await createAppointment({
        patientId: session.user.id,
        doctorId: doctor.userId,
        availabilitySlotId: hasRealSlots ? availabilitySlotId : undefined,
        consultationType,
        scheduledAt: startAt.toISOString(),
        startAt: startAt.toISOString(),
        endAt: endAt.toISOString(),
        reasonForVisit,
        symptomsSummary: symptomsSummary || undefined
      });

      toast.success("Appointment created. Redirecting to payment...");
      const payment = await initiateAppointmentPayment({ appointmentId: appointment.id });
      window.location.href = payment.redirectUrl;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to complete booking.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Book consultation</CardTitle>
        <CardDescription>Select appointment type, available slot, and continue to secure payment.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground">Consultation fee</p>
          <p className="text-3xl font-black">৳{consultationType === "ONLINE" ? doctor.consultationFeeOnline : doctor.consultationFeeInPerson}</p>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Consultation mode</label>
          <div className="grid gap-3">
            <button type="button" onClick={() => setConsultationType("ONLINE")} className={`flex items-center justify-between rounded-xl border p-3 text-left transition-colors ${consultationType === "ONLINE" ? "border-primary bg-primary/10" : "hover:bg-muted"}`}>
              <span className="flex items-center gap-2"><Video className="h-4 w-4 text-primary" /> Online video consultation</span>
            </button>
            <button type="button" onClick={() => setConsultationType("IN_PERSON")} className={`flex items-center justify-between rounded-xl border p-3 text-left transition-colors ${consultationType === "IN_PERSON" ? "border-primary bg-primary/10" : "hover:bg-muted"}`}>
              <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" /> In-person clinic visit</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Available slots</label>
          {slots.length > 0 ? (
            <div className="grid grid-cols-1 gap-2">
              {slots.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setAvailabilitySlotId(slot.id)}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-sm transition-all ${availabilitySlotId === slot.id ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`}
                >
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">{slot.dayOfWeek}</span>
                  <span className="ml-auto opacity-70">{slot.startTime}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">No slots available currently.</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="date" className="text-sm font-medium">Select date</label>
          <input
            id="date"
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="reasonForVisit" className="text-sm font-medium">Consultation reason</label>
          <Textarea id="reasonForVisit" value={reasonForVisit} onChange={(event) => setReasonForVisit(event.target.value)} placeholder="Briefly describe the main reason for this appointment." />
        </div>

        <div className="space-y-2">
          <label htmlFor="symptomsSummary" className="text-sm font-medium">Symptoms (Optional)</label>
          <Textarea id="symptomsSummary" value={symptomsSummary} onChange={(event) => setSymptomsSummary(event.target.value)} placeholder="Duration and severity if relevant." />
        </div>

        <div className="space-y-3 rounded-xl border p-4 bg-muted/30">
          <label className="text-sm font-medium flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Upload Medical Report (Optional)
          </label>
          <div className="space-y-2">
            <Input
              placeholder="Report Title"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
            />
            <select
              value={reportCategory}
              onChange={(e) => setReportCategory(e.target.value as ReportCategory)}
              className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {REPORT_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            <Textarea
              placeholder="Report Description (Optional)"
              value={reportDescription}
              onChange={(e) => setReportDescription(e.target.value)}
              rows={2}
            />
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setReportFile(file);
              }}
              className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
        </div>

        <Button className="w-full" onClick={handleBooking} disabled={isSubmitting || slots.length === 0}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Create Appointment & Pay
        </Button>

      </CardContent>
    </Card>
  );
}
