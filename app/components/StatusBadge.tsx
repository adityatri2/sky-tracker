import { AlertCircle, CheckCircle2, Circle, Clock, Plane, Calendar } from "lucide-react";

interface StatusBadgeProps {
    status: string;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
    let colorClass = "bg-gray-500/20 text-gray-200 border-gray-500/30";
    let icon = <Circle className="w-3 h-3" />;

    switch (status) {
        case "Scheduled":
            colorClass = "bg-gray-500/20 text-gray-200 border-gray-500/30";
            icon = <Calendar className="w-3 h-3" />;
            break;
        case "In Air":
            colorClass = "bg-blue-500/20 text-blue-200 border-blue-500/30";
            icon = <Plane className="w-3 h-3" />;
            break;
        case "Landed":
        case "Arrived":
            colorClass = "bg-emerald-500/20 text-emerald-200 border-emerald-500/30";
            icon = <CheckCircle2 className="w-3 h-3" />;
            break;
        case "Delayed":
            colorClass = "bg-amber-500/20 text-amber-200 border-amber-500/30";
            icon = <Clock className="w-3 h-3" />;
            break;
        case "Cancelled":
            colorClass = "bg-red-500/20 text-red-200 border-red-500/30";
            icon = <AlertCircle className="w-3 h-3" />;
            break;
        case "Departed":
            colorClass = "bg-blue-500/20 text-blue-200 border-blue-500/30";
            icon = <Plane className="w-3 h-3" />;
            break;
        case "On Time":
            colorClass = "bg-emerald-500/20 text-emerald-200 border-emerald-500/30";
            icon = <CheckCircle2 className="w-3 h-3" />;
            break;
    }

    return (
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${colorClass}`}>
            {icon}
            <span>{status}</span>
        </div>
    );
};
