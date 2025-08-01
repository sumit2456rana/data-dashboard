export const getUniqueFilters = (data) => {
    return {
        "End Year": [...new Set(data.map(d => d.end_year).filter(Boolean))],
        "Topics": [...new Set(data.map(d => d.topic).filter(Boolean))],
        "Sector": [...new Set(data.map(d => d.sector).filter(Boolean))],
        "Region": [...new Set(data.map(d => d.region).filter(Boolean))],
        "PEST": [...new Set(data.map(d => d.pestle).filter(Boolean))],
        "Source": [...new Set(data.map(d => d.source).filter(Boolean))],
        "City": [...new Set(data.map(d => d.city).filter(Boolean))],
        "Country": [...new Set(data.map(d => d.country).filter(Boolean))]
    }
};