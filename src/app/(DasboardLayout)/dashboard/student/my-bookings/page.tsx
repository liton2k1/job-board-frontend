// app/my-bookings/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Video, X } from "lucide-react";
import { format } from "date-fns";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableCell,
    TableHead,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Booking {
    id: number;
    name: string;
    date: string;
    time: string;
    status: "Scheduled" | "Completed";
    reviewed?: boolean;
}

const upcomingClasses: Booking[] = [
    { id: 1, name: "John Smith", date: "2026-02-06", time: "10:00 AM", status: "Scheduled" },
    { id: 2, name: "Sarah Johnson", date: "2026-02-08", time: "2:00 PM", status: "Scheduled" },
];

const pastClasses: Booking[] = [
    { id: 3, name: "Michael Brown", date: "2026-01-28", time: "11:00 AM", status: "Completed" },
    { id: 4, name: "John Smith", date: "2026-01-25", time: "3:00 PM", status: "Completed", reviewed: true },
];

export default function MyBookingsPage() {
    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

    const handleCancelClick = (booking: Booking) => {
        setSelectedBooking(booking);
        setCancelModalOpen(true);
    };

    const handleConfirmCancel = () => {
        console.log("Class canceled:", selectedBooking);
        setCancelModalOpen(false);
        setSelectedBooking(null);
    };

    const renderStatusBadge = (status: Booking["status"]) => {
        if (status === "Scheduled") {
            return <Badge className="bg-primary text-white">{status}</Badge>;
        } else if (status === "Completed") {
            return <Badge className="bg-primary text-white">{status}</Badge>
        }
        return null;
    }

    return (
        <div className="max-w-5xl mx-auto my-10">
            {/* Upcoming Classes Table */}
            <section className="mb-10">
                <h2 className="text-xl font-semibold mb-4">Upcoming Classes</h2>
                <div className="border rounded-md">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-start">Status</TableHead>
                                <TableHead className="text-center">Name</TableHead>
                                <TableHead className="text-center">Date</TableHead>
                                <TableHead className="text-center">Time</TableHead>
                                <TableHead className="text-end">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {upcomingClasses.map((booking) => (
                                <TableRow key={booking.id}>
                                    <TableCell className="text-start">{renderStatusBadge(booking.status)}</TableCell>
                                    <TableCell className="text-center">{booking.name}</TableCell>
                                    <TableCell className="text-center">{format(new Date(booking.date), "MMM dd, yyyy")}</TableCell>
                                    <TableCell className="text-center">{booking.time}</TableCell>
                                    <TableCell className="flex justify-end gap-2">
                                        <Button> <Video /></Button>
                                        <Button
                                            variant="destructive"
                                            onClick={() => handleCancelClick(booking)}
                                        >
                                            <X />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </section>

            {/* Past Classes Table */}
            <section>
                <h2 className="text-xl font-semibold mb-4">Past Classes</h2>
                <div className="border rounded-md">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-start">Status</TableHead>
                                <TableHead className="text-center">Name</TableHead>
                                <TableHead className="text-center">Date</TableHead>
                                <TableHead className="text-center">Time</TableHead>
                                <TableHead className="text-end">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pastClasses.map((booking) => (
                                <TableRow key={booking.id}>
                                    <TableCell className="text-start">
                                        {renderStatusBadge(booking.status)}
                                    </TableCell>
                                    <TableCell className="text-center">{booking.name}</TableCell>
                                    <TableCell className="text-center">{format(new Date(booking.date), "MMM dd, yyyy")}</TableCell>
                                    <TableCell className="text-center">{booking.time}</TableCell>
                                    <TableCell className="text-end">
                                        {booking.reviewed ? (
                                            <Button disabled variant="outline">Review</Button>
                                        ) : (
                                            <Button className="text-sm">Review</Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>

                    </Table>
                </div>
            </section>

            {/* Cancel Modal */}
            <Dialog open={cancelModalOpen} onOpenChange={setCancelModalOpen}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Cancel Class</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <p>Are you sure you want to cancel this class?</p>
                        <p className="mt-2 text-sm text-orange-600">
                            ⚠️ Cancelling within 24 hours will not refund your credit.
                        </p>
                    </div>
                    <DialogFooter className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setCancelModalOpen(false)}>
                            Go Back
                        </Button>
                        <Button variant="destructive" onClick={handleConfirmCancel}>
                            Yes, Cancel
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
