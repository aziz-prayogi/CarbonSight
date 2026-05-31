import { useState, useEffect } from "react";
import { Card, Spinner, Select } from "flowbite-react";

export default function Dashboard() {
    // State sekarang berupa Array kosong [] karena datanya akan banyak
    const [regions, setRegions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterLevel, setFilterLevel] = useState("all");

    const getColorByIndex = (index) => {
        if (index === "very low" || index === "low") {
            return "text-green-500 dark:text-green-400";
        } else if (index === "moderate") {
            return "text-yellow-500 dark:text-yellow-400";
        } else if (index === "high" || index === "very high") {
            return "text-red-600 dark:text-red-500";
        } else {
            return "text-gray-900 dark:text-white";
        }
    };


    const getTopEnergySource = (mixArray) => {
        if (!mixArray || mixArray.length === 0) return { fuel: "-", perc: 0 };
        const sortedMix = [...mixArray].sort((a, b) => b.perc - a.perc);
        return sortedMix[0];
    };

    async function getCarbonData() {
        const url = "https://api.carbonintensity.org.uk/regional";
        try {
            const response = await fetch(url);

            // Pengecekan status wajib seperti yang kamu contohkan
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();

            // Data wilayah (regions) ada di dalam result.data[0].regions
            setRegions(result.data[0].regions);
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            // Jangan lupa matikan loading kalau terjadi error
            setLoading(false);
        }
    }

    // 2. Kita tinggal panggil fungsinya di dalam useEffect
    useEffect(() => {
        getCarbonData();
    }, []);

    const filteredRegions = regions.filter((region) => {
        if (filterLevel === "all") return true;
        if (filterLevel === "low") return region.intensity.index === "very low" || region.intensity.index === "low";
        if (filterLevel === "moderate") return region.intensity.index === "moderate";
        if (filterLevel === "high") return region.intensity.index === "high" || region.intensity.index === "very high";
        return true;
    });

    return (
        <div className="max-w-6xl mx-auto mt-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-gray-800 text-dark">
                    Intensitas Karbon per Wilayah (UK)
                </h1>

                <div className="max-w-xs w-full">
                    <Select
                        id="filter"
                        value={filterLevel}
                        onChange={(e) => setFilterLevel(e.target.value)}
                    >
                        <option value="all">Tampilkan Semua Wilayah</option>
                        <option value="low">Hanya Level Low (Hijau)</option>
                        <option value="moderate">Hanya Level Moderate (Kuning)</option>
                        <option value="high">Hanya Level High (Merah)</option>
                    </Select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-10">
                    <Spinner size="xl" aria-label="Loading data..." />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                    {filteredRegions.length > 0 ? (
                        filteredRegions.map((region) => {
                            const topEnergy = getTopEnergySource(region.generationmix);

                            return (
                                <Card key={region.regionid} className="max-w-sm hover:shadow-lg transition-shadow">
                                    <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                        {region.shortname}
                                    </h5>
                                    <div className="flex flex-col gap-1 mt-2">
                                        <p className="text-gray-700 dark:text-gray-400">
                                            Level:{" "}
                                            <strong className={`uppercase ${getColorByIndex(region.intensity.index)}`}>
                                                {region.intensity.index}
                                            </strong>
                                        </p>
                                        <p className="text-gray-700 dark:text-gray-400">
                                            Prediksi: <strong>{region.intensity.forecast}</strong> gCO2/kWh
                                        </p>
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                                            Sumber Energi Utama:
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-lg font-semibold text-gray-800 dark:text-gray-200 capitalize">
                                                {topEnergy.fuel}
                                            </span>
                                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                                                {topEnergy.perc}%
                                            </span>
                                        </div>
                                    </div>
                                </Card>
                            );
                        })
                    ) : (
                        // Pesan jika tidak ada wilayah yang cocok dengan filter
                        <div className="col-span-full text-center py-10 text-gray-500">
                            Tidak ada wilayah dengan level tersebut saat ini.
                        </div>
                    )}

                </div>
            )}
        </div>
    );
}