import { getFlight } from "../../lib/mockData";
import { FlightHeader } from "../../components/flight/FlightHeader";
import { FlightRouteSummary } from "../../components/flight/FlightRouteSummary";
import { FlightDetailsSidebar } from "../../components/flight/FlightDetailsSidebar";
import { UpcomingFlightsTable } from "../../components/flight/UpcomingFlightsTable";
import PastFlightsTable from "../../components/flight/PastFlightsTable";
import GlobalFlightMapContainer from "../../components/flight/GlobalFlightMapContainer";

export default async function FlightPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const flight = await getFlight(id);

    if (!flight) {
        return (
            <div className="min-h-screen flex items-center justify-center text-xl bg-gray-100 text-gray-600">
                Flight not found
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    <div className="lg:col-span-8 space-y-6">

                        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <FlightHeader flight={flight} />
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <FlightRouteSummary flight={flight} />
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <GlobalFlightMapContainer flightId={id} />
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <UpcomingFlightsTable flight={flight} />
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <PastFlightsTable flight={flight} />
                        </section>

                    </div>

                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
                            <FlightDetailsSidebar flight={flight} />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
