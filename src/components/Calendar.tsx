import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import { useEffect, useState } from "react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Dialog } from "@mui/material";
import {DialogTitle} from "@mui/material";
import {DialogContent} from "@mui/material";
import {DialogActions} from "@mui/material";
import {Button} from "@mui/material";



export default function Calendar() {

    const [trainings, setTrainings] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

    useEffect(() => {
        fetch(import.meta.env.VITE_API_URL + "/gettrainings")
        .then(res => res.json())
        .then(data => setTrainings(data));
    }, []);

    const events = trainings.map((t: any) => {
        const dateStart = new Date(t.date);
        const dateEnd = new Date(dateStart);
        
        dateEnd.setMinutes(dateEnd.getMinutes() + t.duration);

        return {
            title: t.customer 
                ? `${t.activity} / ${t.customer.firstname} ${t.customer.lastname}`
                : t.activity,
            start: dateStart,
            end: dateEnd,
            extendedProps: {
               duration: t.duration 
            }          
        };
    });

    return (
        <div style={{ height: "70vh", width: "100%" }}>
            <h2>Calendar</h2>

            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                events={events}
                headerToolbar={{
                    left: "prev,next today",
                    center: "title",
                    right: "dayGridMonth,timeGridWeek,timeGridDay"
                }}
                eventTimeFormat={{
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }}
                slotLabelFormat={{
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }}
                eventClick={(info) => {
                    setSelectedEvent(info.event);
                    setOpen(true);
                }}
             />
             <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Training</DialogTitle>
                <DialogContent>
                    {selectedEvent && (
                        <div>
                            <p><b>Activity:</b> {selectedEvent.title}</p>
                            <p><b>Date:</b> {selectedEvent.start?.toLocaleString("fi-FI",{
                                day: "numeric",
                                month: "numeric",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit"
                                })}
                            </p>
                            <p><b>Duration:</b> {selectedEvent.extendedProps.duration} min</p>
                        </div>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>
                        Close
                    </Button>
                </DialogActions>
             </Dialog>
        </div>
    );
}